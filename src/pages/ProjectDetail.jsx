import { useRef, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion"
import { ArrowLeft, ArrowRight, ExternalLink, Code, CheckCircle } from "lucide-react"
import projects from "../data/projects"
import NotFound from "./NotFound"
import MaskedText from "../components/ui/MaskedText"
import Chip from "../components/ui/Chip"
import Button from "../components/ui/Button"
import ImageWithSkeleton from "../components/ui/ImageWithSkeleton"

const easeSmooth = [0.22, 1, 0.36, 1]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeSmooth, delay },
  }),
}

/**
 * ProjectDetail — Halaman detail project (/projects/:slug).
 */
export default function ProjectDetail() {
  const { slug } = useParams()
  const projectIndex = projects.findIndex((p) => p.slug === slug)
  const project = projects[projectIndex]

  // Update document title
  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Portofolio`
    }
    return () => {
      document.title = "Portofolio"
    }
  }, [project])

  if (!project) return <NotFound />

  // Previous / Next navigation
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null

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

        {/* Tech stack chips */}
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

        {/* Main image with parallax */}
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

        {/* Description */}
        <motion.div
          className="mt-12 max-w-3xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
        >
          <h2 className="font-heading font-semibold text-xl md:text-2xl mb-4">
            Tentang Project
          </h2>
          <p className="text-text-secondary leading-relaxed text-base md:text-lg">
            {project.description}
          </p>
        </motion.div>

        {/* Features */}
        {project.features && project.features.length > 0 && (
          <motion.div
            className="mt-10 max-w-3xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              className="font-heading font-semibold text-xl md:text-2xl mb-6"
              variants={fadeUp}
            >
              Fitur Utama
            </motion.h2>
            <ul className="space-y-3">
              {project.features.map((feature, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-3 text-text-secondary"
                  variants={fadeUp}
                  custom={i * 0.08}
                >
                  <CheckCircle
                    size={18}
                    className="text-accent mt-0.5 shrink-0"
                  />
                  <span className="leading-relaxed">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Gallery */}
        {project.images && project.images.length > 0 && (
          <motion.div
            className="mt-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            <motion.h2
              className="font-heading font-semibold text-xl md:text-2xl mb-6"
              variants={fadeUp}
            >
              Screenshot
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {project.images.map((img, i) => (
                <motion.div
                  key={i}
                  className="rounded-2xl overflow-hidden border border-border-subtle"
                  variants={fadeUp}
                >
                  <ImageWithSkeleton
                    src={img}
                    alt={`${project.title} screenshot ${i + 1}`}
                    aspectRatio="16/10"
                    className="w-full"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* CTA buttons */}
        <motion.div
          className="flex flex-wrap gap-4 mt-12"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
        >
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
          {project.sourceUrl && (
            <Button
              variant="secondary"
              href={project.sourceUrl}
              external
              aria-label={`Lihat kode sumber ${project.title}`}
            >
              <span className="flex items-center gap-2">
                <Code size={16} />
                Source Code
              </span>
            </Button>
          )}
        </motion.div>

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
