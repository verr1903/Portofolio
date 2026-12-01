import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion"
import {
  Download,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  X,
} from "lucide-react"
import MaskedText from "../ui/MaskedText"
import HalftoneReveal from "../ui/HalftoneReveal"
import Chip from "../ui/Chip"
import Button from "../ui/Button"
import MagneticWrap from "../ui/MagneticWrap"
import useReducedMotionSafe from "../../hooks/useReducedMotionSafe"

const easeSmooth = [0.22, 1, 0.36, 1]
const CV_URL = "/PDF/CV/Cv%20-%20Verry%20Adrian.pdf"
const CV_DOWNLOAD_NAME = "CV - Verry Adrian.pdf"

// Daftar keahlian berdasarkan CV
const skills = [
  "Laravel", "CodeIgniter", "WordPress", "Python",
  "React", "Kotlin", "Docker", "MySQL",
  "Web Development", "System Analysis", "REST API",
  "Machine Learning", "Deep Learning", "Generative AI", "Git",
]

// Variants untuk reveal saat scroll
const fadeUpVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeSmooth,
      delay: i * 0.05,
    },
  }),
}

export default function About() {
  const imgRef = useRef(null)
  const prefersReduced = useReducedMotionSafe()
  const [cvModalOpen, setCvModalOpen] = useState(false)

  // Parallax pada foto
  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])

  // Tutup modal CV dengan Escape & kunci scroll body
  useEffect(() => {
    if (!cvModalOpen) return undefined

    const onKeyDown = (e) => {
      if (e.key === "Escape") setCvModalOpen(false)
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [cvModalOpen])

  return (
    <section
      id="tentang"
      className="relative bg-bg-primary py-16 md:pt-1 md:pb-24 px-5 md:px-12"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section heading */}
        <MaskedText
          as="h2"
          className="text-3xl md:text-5xl font-heading font-bold mb-10 md:mb-16 text-center"
        >
          Tentang Saya
        </MaskedText>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Foto profil dengan parallax */}
          <motion.div
            ref={imgRef}
            className="relative mx-auto lg:mx-0 w-full max-w-[300px] sm:max-w-sm"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: easeSmooth }}
          >
            {/* Glow aksen di belakang foto */}
            <div
              className="absolute -inset-4 rounded-3xl bg-glow-accent blur-2xl opacity-40"
              aria-hidden="true"
            />
            <div
              className="relative overflow-hidden rounded-2xl border border-border-subtle aspect-[4/5] lg:h-[120%] lg:-mr-[150px]"
              role="img"
              aria-label="Foto profil — Verry Adrian"
            >
              <motion.div
                style={{ y: prefersReduced ? 0 : imgY }}
                className="w-full h-full lg:h-[110%]"
              >
                <HalftoneReveal
                  src="/images/erasebg-transformed.png"
                  mode="mono"
                  shape="dot"
                  cellSize={6}
                  angle={63}
                  inkColor="#171717"
                  paperColor="#FFFFFF"
                  revealRadius={160}
                  accentColor="#B89552"
                  reverse
                  className="w-full h-full"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Teks, Pendidikan/IPK, Keahlian, dan CV */}
          <div className="lg:-ml-[50px]">
            {/* Paragraf profil */}
            <motion.p
              className="text-text-secondary text-base md:text-lg leading-relaxed mb-4"
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              Halo! Saya{" "}
              <span className="text-text-primary font-medium">
                Verry Adrian
              </span>{" "}
              yang berfokus membangun aplikasi dan sistem digital yang rapi,
              fungsional, dan mudah digunakan.
            </motion.p>

            <motion.p
              className="text-text-secondary text-base md:text-lg leading-relaxed mb-6"
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              custom={0.1}
            >
              Saya senang mengubah ide dan kebutuhan bisnis menjadi solusi nyata,
              mulai dari pengembangan web, integrasi data, AI, hingga aplikasi
              mobile. Terbuka untuk kolaborasi, proyek baru, maupun peluang
              karier di bidang teknologi.
            </motion.p>

            {/* Kartu ringkas Pendidikan & IPK */}
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              custom={0.15}
              className="mb-7 p-4 rounded-2xl bg-surface-card border border-border-subtle flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent/12 text-accent border border-accent/20 shrink-0">
                  <GraduationCap size={20} />
                </span>
                <div>
                  <p className="font-heading font-semibold text-sm md:text-base text-text-primary">
                    Politeknik Caltex Riau
                  </p>
                  <p className="text-xs md:text-sm text-text-secondary">
                    D4 Teknik Informatika • 2022 – 2026
                  </p>
                </div>
              </div>

              <div className="px-3.5 py-1.5 rounded-xl bg-accent/10 border border-accent/25 text-right">
                <span className="block text-[10px] uppercase tracking-wider text-text-secondary font-medium">
                  IPK Akhir
                </span>
                <span className="font-heading font-bold text-base md:text-lg text-accent">
                  3.63 <span className="text-xs font-normal text-text-secondary">/ 4.00</span>
                </span>
              </div>
            </motion.div>

            {/* Daftar keahlian */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.p
                className="text-sm text-text-secondary uppercase tracking-widest mb-4 font-medium"
                variants={fadeUpVariant}
              >
                Tech Stack
              </motion.p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <motion.div
                    key={skill}
                    variants={fadeUpVariant}
                    custom={i}
                  >
                    <Chip>{skill}</Chip>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Tombol Lihat & Download CV */}
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              custom={0.25}
              className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-3.5 mt-8"
            >
              <MagneticWrap strength={0.2}>
                <Button
                  variant="primary"
                  href={CV_URL}
                  download={CV_DOWNLOAD_NAME}
                  aria-label="Download CV Verry Adrian (PDF)"
                  className="w-full sm:w-auto"
                >
                  <span className="flex items-center gap-2">
                    <Download size={16} />
                    Download CV
                  </span>
                </Button>
              </MagneticWrap>

              <MagneticWrap strength={0.2}>
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => setCvModalOpen(true)}
                  aria-label="Lihat preview CV Verry Adrian"
                  className="w-full sm:w-auto"
                >
                  <span className="flex items-center gap-2">
                    <Eye size={16} />
                    Lihat CV
                  </span>
                </Button>
              </MagneticWrap>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Modal Preview CV (portal ke document.body agar selalu tepat di tengah viewport) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {cvModalOpen && (
              <motion.div
                className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 backdrop-blur-md p-4 md:p-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReduced ? 0.01 : 0.22 }}
                onClick={() => setCvModalOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label="Preview CV Verry Adrian"
              >
                <motion.div
                  initial={
                    prefersReduced ? false : { opacity: 0, scale: 0.94, y: 16 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.95, y: 12 }
                  }
                  transition={
                    prefersReduced
                      ? { duration: 0.01 }
                      : { type: "spring", stiffness: 320, damping: 28 }
                  }
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-5xl h-[88dvh] rounded-3xl overflow-hidden bg-bg-primary border border-border-subtle shadow-2xl flex flex-col"
                >
                  {/* Header Modal CV */}
                  <div className="flex flex-wrap items-center justify-between gap-3 px-5 md:px-6 py-4 border-b border-border-subtle">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-accent/12 text-accent shrink-0">
                        <FileText size={18} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-heading font-semibold text-sm md:text-base text-text-primary truncate">
                          Curriculum Vitae — Verry Adrian
                        </h3>
                        <p className="text-xs text-text-secondary truncate">
                          {CV_DOWNLOAD_NAME}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={CV_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium
                                   border border-border-subtle bg-surface-card text-text-primary
                                   hover:border-accent hover:text-accent transition-colors"
                      >
                        <ExternalLink size={14} />
                        <span className="hidden sm:inline">Tab Baru</span>
                      </a>

                      <a
                        href={CV_URL}
                        download={CV_DOWNLOAD_NAME}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium
                                   bg-accent text-bg-primary hover:opacity-90 transition-opacity"
                      >
                        <Download size={14} />
                        <span>Download</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setCvModalOpen(false)}
                        aria-label="Tutup preview CV"
                        className="p-2 rounded-xl border border-border-subtle bg-surface-card text-text-primary
                                   hover:border-accent hover:text-accent transition-colors cursor-pointer"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>

                  {/* PDF Embed */}
                  <div className="flex-1 bg-surface-card relative flex flex-col">
                    <div className="md:hidden px-4 py-2.5 text-xs text-text-secondary bg-bg-primary border-b border-border-subtle flex items-center justify-between gap-2">
                      <span>Jika PDF tidak tampil di browser HP, gunakan tombol di atas.</span>
                    </div>
                    <iframe
                      src={CV_URL}
                      title="Curriculum Vitae Verry Adrian"
                      className="w-full flex-1 border-0"
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  )
}
