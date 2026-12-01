import { useEffect, useRef, useState } from "react"
import { useParams, Link } from "react-router-dom"
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion"
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Layers,
  FileText,
  Lightbulb,
  Image as ImageIcon,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  X,
  VideoOff,
} from "lucide-react"
import projects from "../data/projects"
import NotFound from "./NotFound"
import MaskedText from "../components/ui/MaskedText"
import Chip from "../components/ui/Chip"
import Button from "../components/ui/Button"
import ImageWithSkeleton from "../components/ui/ImageWithSkeleton"
import useSEO from "../hooks/useSEO"

const easeSmooth = [0.22, 1, 0.36, 1]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeSmooth, delay },
  }),
}

/** Ikon GitHub kustom */
function GithubIcon({ size = 16, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

/** Mengonversi URL YouTube biasa ke URL embed jika diperlukan */
function getEmbedVideoUrl(url) {
  if (!url) return null
  const ytMatch = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/
  )
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`
  return null
}

/** Deteksi apakah URL mengarah ke file video */
function isVideoSource(src = "") {
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(src) || Boolean(getEmbedVideoUrl(src))
}

/** Menormalkan daftar media dari `media`, `images`, dan `videos` */
function normalizeMediaItems(project) {
  const raw = []

  if (Array.isArray(project.media)) {
    project.media.forEach((entry, i) => {
      if (typeof entry === "string") {
        raw.push({
          type: isVideoSource(entry) ? "video" : "image",
          src: entry,
          caption: `${project.title} media ${i + 1}`,
        })
      } else if (entry && entry.src) {
        raw.push({
          type: entry.type || (isVideoSource(entry.src) ? "video" : "image"),
          src: entry.src,
          poster: entry.poster,
          caption: entry.caption,
        })
      }
    })
  }

  if (Array.isArray(project.images)) {
    project.images.forEach((entry, i) => {
      const src = typeof entry === "string" ? entry : entry?.src
      if (!src) return
      raw.push({
        type: "image",
        src,
        caption:
          (typeof entry === "object" && entry.caption) ||
          `${project.title} screenshot ${i + 1}`,
      })
    })
  }

  if (Array.isArray(project.videos)) {
    project.videos.forEach((entry, i) => {
      const src = typeof entry === "string" ? entry : entry?.src
      if (!src) return
      raw.push({
        type: "video",
        src,
        poster: typeof entry === "object" ? entry.poster : undefined,
        caption:
          (typeof entry === "object" && entry.caption) ||
          `${project.title} video ${i + 1}`,
      })
    })
  }

  return raw
}

/**
 * SectionHeading — Heading tiap bagian detail project dengan ikon konsisten.
 */
function SectionHeading({ icon: Icon, children }) {
  return (
    <h2 className="flex items-center gap-2.5 font-heading font-semibold text-xl md:text-2xl text-text-primary mb-5">
      <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-accent/12 text-accent shrink-0">
        <Icon size={18} />
      </span>
      <span>{children}</span>
    </h2>
  )
}

/**
 * VideoPlayer — Menampilkan video lokal MP4/WebM atau embed YouTube,
 * dengan fallback rapi jika file video belum tersedia.
 */
function VideoPlayer({ src, poster, title, className = "" }) {
  const [error, setError] = useState(false)
  const embedUrl = getEmbedVideoUrl(src)

  if (embedUrl) {
    return (
      <div className={className} style={{ aspectRatio: "16/10" }}>
        <iframe
          src={embedUrl}
          title={title}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  if (error) {
    return (
      <div
        className={`w-full flex flex-col items-center justify-center gap-2 bg-surface-card text-text-secondary p-4 text-center ${className}`}
        style={{ aspectRatio: "16/10" }}
      >
        <VideoOff size={24} className="opacity-50" />
        <span className="text-xs opacity-70">Preview video belum tersedia</span>
      </div>
    )
  }

  return (
    <video
      src={src}
      poster={poster}
      controls
      playsInline
      preload="metadata"
      onError={() => setError(true)}
      className={`w-full object-cover bg-black/5 ${className}`}
      style={{ aspectRatio: "16/10" }}
    />
  )
}

/**
 * ProjectDetail — Halaman detail project (/projects/:slug).
 */
export default function ProjectDetail() {
  const { slug } = useParams()
  const projectIndex = projects.findIndex((p) => p.slug === slug)
  const project = projects[projectIndex]
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const summaryText = project?.summary || project?.description || ""

  // SEO per halaman
  useSEO(project?.title, project?.shortDescription || summaryText.slice(0, 160))

  const mediaItems = project ? normalizeMediaItems(project) : []

  // Keyboard navigation untuk lightbox
  useEffect(() => {
    if (lightboxIndex === null) return

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightboxIndex(null)
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev !== null ? (prev + 1) % mediaItems.length : null
        )
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev !== null
            ? (prev - 1 + mediaItems.length) % mediaItems.length
            : null
        )
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [lightboxIndex, mediaItems.length])

  if (!project) return <NotFound />

  const githubUrl = project.githubUrl || project.sourceUrl

  // Previous / Next navigation
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null

  const activeLightboxItem =
    lightboxIndex !== null ? mediaItems[lightboxIndex] : null

  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: easeSmooth }}
        >
          <Link
            to="/#project"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors mb-8 group"
          >
            <ArrowLeft
              size={18}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span className="text-sm">Kembali ke Project</span>
          </Link>
        </motion.div>

        {/* Title */}
        <MaskedText
          as="h1"
          className="text-4xl md:text-6xl font-heading font-bold leading-tight"
          triggerOnView={false}
          duration={0.8}
        >
          {project.title}
        </MaskedText>

        {/* Meta: year, role */}
        <motion.div
          className="flex flex-wrap items-center gap-3 mt-4"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.3}
        >
          <span className="text-text-secondary text-sm">{project.year}</span>
          <span className="text-border-subtle">•</span>
          <span className="text-text-secondary text-sm">{project.role}</span>
        </motion.div>

        {/* Quick tech stack chips */}
        {project.techStack && project.techStack.length > 0 && (
          <motion.div
            className="flex flex-wrap gap-2 mt-4"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.4}
          >
            {project.techStack.map((tech) => (
              <Chip key={tech}>{tech}</Chip>
            ))}
          </motion.div>
        )}

        {/* Main image with parallax */}
        {project.thumbnail && (
          <motion.div
            className="mt-10"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.5}
          >
            <HeroImage
              src={project.thumbnail}
              alt={`Screenshot utama ${project.title}`}
            />
          </motion.div>
        )}

        {/* 1. Ringkasan Proyek */}
        {summaryText && (
          <motion.section
            className="mt-12 max-w-4xl"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
          >
            <SectionHeading icon={FileText}>Ringkasan Proyek</SectionHeading>
            <p className="text-text-secondary leading-relaxed text-base md:text-lg">
              {summaryText}
            </p>
          </motion.section>
        )}

        {/* 2. Permasalahan */}
        {project.problems && project.problems.length > 0 && (
          <motion.section
            className="mt-12 max-w-4xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            <motion.div variants={fadeUp}>
              <SectionHeading icon={AlertCircle}>Permasalahan</SectionHeading>
            </motion.div>
            <div className="space-y-4">
              {project.problems.map((problem, i) => {
                const isObj = typeof problem === "object" && problem !== null
                return (
                  <motion.div
                    key={i}
                    className="p-5 rounded-2xl bg-surface-card border border-border-subtle"
                    variants={fadeUp}
                    custom={i * 0.08}
                  >
                    {isObj ? (
                      <>
                        <h3 className="font-heading font-semibold text-base md:text-lg text-text-primary mb-1.5">
                          {problem.title}
                        </h3>
                        <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                          {problem.description}
                        </p>
                      </>
                    ) : (
                      <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                        {problem}
                      </p>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </motion.section>
        )}

        {/* 3. Solusi & Implementasi */}
        {(project.solution || (project.features && project.features.length > 0)) && (
          <motion.section
            className="mt-12 max-w-4xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            <motion.div variants={fadeUp}>
              <SectionHeading icon={Lightbulb}>
                Solusi &amp; Implementasi
              </SectionHeading>
            </motion.div>

            {project.solution?.intro && (
              <motion.p
                className="text-text-secondary leading-relaxed text-base md:text-lg mb-6"
                variants={fadeUp}
                custom={0.05}
              >
                {project.solution.intro}
              </motion.p>
            )}

            {/* Daftar item solusi atau fallback features */}
            <div className="space-y-4">
              {(project.solution?.items || project.features || []).map(
                (item, i) => {
                  const isObj = typeof item === "object" && item !== null
                  return (
                    <motion.div
                      key={i}
                      className="flex items-start gap-3.5 p-5 rounded-2xl bg-surface-card border border-border-subtle"
                      variants={fadeUp}
                      custom={i * 0.08}
                    >
                      <CheckCircle
                        size={18}
                        className="text-accent mt-1 shrink-0"
                      />
                      <div>
                        {isObj ? (
                          <>
                            <h3 className="font-heading font-semibold text-base md:text-lg text-text-primary mb-1">
                              {item.title}
                            </h3>
                            <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                              {item.description}
                            </p>
                          </>
                        ) : (
                          <span className="text-text-secondary leading-relaxed">
                            {item}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  )
                }
              )}
            </div>

            {/* Highlight (contoh: Kelas Aktivitas yang Dikenali) */}
            {project.solution?.highlight &&
              project.solution.highlight.items?.length > 0 && (
                <motion.div
                  className="mt-6 p-5 rounded-2xl border border-accent/25 bg-accent/5"
                  variants={fadeUp}
                  custom={0.2}
                >
                  <p className="font-heading font-semibold text-sm md:text-base text-text-primary mb-3">
                    {project.solution.highlight.label}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.solution.highlight.items.map((cls) => (
                      <Chip key={cls}>{cls}</Chip>
                    ))}
                  </div>
                </motion.div>
              )}
          </motion.section>
        )}

        {/* 4. Teknologi yang Digunakan */}
        {project.techStack && project.techStack.length > 0 && (
          <motion.section
            className="mt-12 max-w-4xl"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
          >
            <SectionHeading icon={Layers}>Teknologi yang Digunakan</SectionHeading>
            <div className="flex flex-wrap gap-2.5">
              {project.techStack.map((tech) => (
                <Chip key={tech}>{tech}</Chip>
              ))}
            </div>
          </motion.section>
        )}

        {/* 5. Dokumentasi (Gambar & Video) */}
        {mediaItems.length > 0 && (
          <motion.section
            className="mt-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            <motion.div variants={fadeUp}>
              <SectionHeading icon={ImageIcon}>
                Gambar &amp; Video
              </SectionHeading>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {mediaItems.map((item, i) => (
                <motion.figure
                  key={i}
                  className="group relative rounded-2xl overflow-hidden border border-border-subtle bg-surface-card"
                  variants={fadeUp}
                >
                  {item.type === "video" ? (
                    <VideoPlayer
                      src={item.src}
                      poster={item.poster}
                      title={item.caption || `${project.title} video ${i + 1}`}
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(i)}
                      aria-label={`Perbesar ${item.caption || `gambar ${i + 1}`}`}
                      className="relative block w-full text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <ImageWithSkeleton
                        src={item.src}
                        alt={
                          item.caption || `${project.title} screenshot ${i + 1}`
                        }
                        aspectRatio="16/10"
                        className="w-full"
                        imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span
                        className="absolute top-3 right-3 z-20 flex items-center justify-center w-9 h-9 rounded-full
                                   bg-bg-primary/85 text-text-primary border border-border-subtle backdrop-blur-sm
                                   opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        aria-hidden="true"
                      >
                        <Maximize2 size={15} />
                      </span>
                    </button>
                  )}
                  {item.caption && (
                    <figcaption className="px-4 py-3 text-xs md:text-sm text-text-secondary border-t border-border-subtle flex items-center justify-between gap-2">
                      <span>{item.caption}</span>
                      {item.type === "video" && (
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(i)}
                          aria-label={`Perbesar ${item.caption}`}
                          className="text-xs text-accent hover:underline shrink-0 cursor-pointer"
                        >
                          Perbesar
                        </button>
                      )}
                    </figcaption>
                  )}
                </motion.figure>
              ))}
            </div>
          </motion.section>
        )}

        {/* 6. Link GitHub & Live Demo (jika ada) */}
        {(project.liveUrl || githubUrl) && (
          <motion.div
            className="flex flex-wrap gap-4 mt-12"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
          >
            {project.liveUrl && (
              <Button
                variant="primary"
                icon
                href={project.liveUrl}
                external
                aria-label={`Lihat demo ${project.title}`}
              >
                <span className="flex items-center gap-2">
                  <ExternalLink size={16} />
                  Live Demo
                </span>
              </Button>
            )}
            {githubUrl && (
              <Button
                variant={project.liveUrl ? "secondary" : "primary"}
                href={githubUrl}
                external
                aria-label={`Lihat repository GitHub ${project.title}`}
              >
                <span className="flex items-center gap-2">
                  <GithubIcon size={16} />
                  GitHub Repository
                </span>
              </Button>
            )}
          </motion.div>
        )}

        {/* Prev / Next navigation */}
        <nav
          className="mt-16 pt-8 border-t border-border-subtle"
          aria-label="Navigasi project"
        >
          <div className="flex justify-between items-stretch gap-4">
            {/* Previous */}
            {prevProject ? (
              <Link
                to={`/projects/${prevProject.slug}`}
                className="group flex-1 max-w-xs p-4 rounded-xl bg-surface-card border border-border-subtle
                           hover:border-accent/40 transition-colors text-left"
              >
                <span className="text-xs text-text-secondary uppercase tracking-widest flex items-center gap-1">
                  <ArrowLeft size={12} />
                  Sebelumnya
                </span>
                <p className="font-heading font-semibold mt-2 text-text-primary group-hover:text-accent transition-colors line-clamp-1">
                  {prevProject.title}
                </p>
              </Link>
            ) : (
              <div className="flex-1" />
            )}

            {/* Next */}
            {nextProject ? (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="group flex-1 max-w-xs p-4 rounded-xl bg-surface-card border border-border-subtle
                           hover:border-accent/40 transition-colors text-right ml-auto"
              >
                <span className="text-xs text-text-secondary uppercase tracking-widest flex items-center justify-end gap-1">
                  Berikutnya
                  <ArrowRight size={12} />
                </span>
                <p className="font-heading font-semibold mt-2 text-text-primary group-hover:text-accent transition-colors line-clamp-1">
                  {nextProject.title}
                </p>
              </Link>
            ) : (
              <div className="flex-1" />
            )}
          </div>
        </nav>
      </div>

      {/* Lightbox Modal untuk Gambar & Video */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.caption || "Preview media"}
          >
            <motion.div
              className="relative w-full max-w-5xl rounded-2xl overflow-hidden bg-bg-primary border border-border-subtle shadow-2xl"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: easeSmooth }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-border-subtle">
                <p className="text-sm font-medium text-text-primary truncate">
                  {activeLightboxItem.caption || project.title}
                </p>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs text-text-secondary">
                    {lightboxIndex + 1} / {mediaItems.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Tutup preview"
                    className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-card transition-colors cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="relative bg-black/5">
                {activeLightboxItem.type === "video" ? (
                  <VideoPlayer
                    src={activeLightboxItem.src}
                    poster={activeLightboxItem.poster}
                    title={activeLightboxItem.caption || project.title}
                  />
                ) : (
                  <img
                    src={activeLightboxItem.src}
                    alt={activeLightboxItem.caption || project.title}
                    className="w-full max-h-[75vh] object-contain mx-auto"
                  />
                )}

                {/* Prev / Next arrows */}
                {mediaItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + mediaItems.length) %
                            mediaItems.length
                        )
                      }
                      aria-label="Media sebelumnya"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full
                                 bg-bg-primary/90 text-text-primary border border-border-subtle shadow-md
                                 hover:border-accent hover:text-accent transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % mediaItems.length)
                      }
                      aria-label="Media berikutnya"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full
                                 bg-bg-primary/90 text-text-primary border border-border-subtle shadow-md
                                 hover:border-accent hover:text-accent transition-colors cursor-pointer"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

/**
 * HeroImage — Gambar utama project dengan parallax ringan dan skeleton shimmer.
 */
function HeroImage({ src, alt }) {
  const imgRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"])

  return (
    <div
      ref={imgRef}
      className="relative overflow-hidden rounded-2xl md:rounded-3xl border border-border-subtle"
      style={{ aspectRatio: "16/9" }}
    >
      <motion.div
        style={{ y: prefersReduced ? 0 : imgY }}
        className="w-full h-[120%] absolute top-[-10%] left-0"
      >
        <ImageWithSkeleton
          src={src}
          alt={alt}
          aspectRatio="16/9"
          className="w-full h-full"
          imgClassName="scale-105"
        />
      </motion.div>
    </div>
  )
}
