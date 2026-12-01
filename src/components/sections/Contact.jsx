import { useRef, useState } from "react"
import { motion } from "framer-motion"
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react"
import MaskedText from "../ui/MaskedText"
import LinkedinIcon from "../ui/LinkedinIcon"
import { contact } from "../../data/contact"
import useReducedMotionSafe from "../../hooks/useReducedMotionSafe"

const easeSmooth = [0.22, 1, 0.36, 1]

const contactChannels = [
  {
    ...contact.whatsapp,
    icon: MessageCircle,
    cta: "Chat via WhatsApp",
    description: "Respons cepat untuk diskusi project maupun konsultasi teknis.",
  },
  {
    ...contact.email,
    icon: Mail,
    cta: "Kirim Email",
    description: "Cocok untuk penawaran kerja sama, rekrutmen, atau detail proyek.",
  },
  {
    ...contact.linkedin,
    icon: LinkedinIcon,
    cta: "Terhubung di LinkedIn",
    description: "Lihat pengalaman profesional, sertifikasi, dan jaringan karier.",
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: easeSmooth, delay },
  }),
}

/**
 * ContactCard — Kartu saluran kontak dengan efek spotlight lembut,
 * tombol salin cepat (copy-to-clipboard), dan animasi hover elegan.
 */
function ContactCard({ item, index, prefersReduced }) {
  const cardRef = useRef(null)
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, visible: false })
  const [copied, setCopied] = useState(false)

  const Icon = item.icon
  const externalProps = item.external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {}

  const handleMouseMove = (e) => {
    if (prefersReduced || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setSpotlight({ x, y, visible: true })
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.copyValue)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Abaikan bila clipboard API tidak tersedia
    }
  }

  return (
    <motion.div
      ref={cardRef}
      variants={fadeUp}
      custom={0.1 + index * 0.1}
      whileHover={prefersReduced ? undefined : { y: -6 }}
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, visible: false }))}
      className="group relative rounded-2xl overflow-hidden bg-surface-card border border-border-subtle
                 hover:border-accent/45 hover:shadow-[0_16px_40px_rgba(23,23,23,0.07),0_0_28px_rgba(184,149,82,0.14)]
                 transition-all duration-300 flex flex-col text-left"
    >
      {/* Pointer spotlight lembut */}
      {!prefersReduced && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.visible ? 1 : 0,
            background: `radial-gradient(340px circle at ${spotlight.x}% ${spotlight.y}%, rgba(184, 149, 82, 0.12), transparent 65%)`,
          }}
        />
      )}

      {/* Garis aksen tipis di atas saat hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] z-20 origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
        }}
      />

      {/* Tombol salin cepat di pojok kanan atas */}
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Salin ${item.label}: ${item.copyValue}`}
        title={copied ? "Tersalin!" : `Salin ${item.label}`}
        className="absolute top-4 right-4 md:top-5 md:right-5 z-20 inline-flex items-center gap-1.5 px-3 py-2 md:px-2.5 md:py-1.5 rounded-lg
                   text-xs md:text-[11px] font-medium bg-bg-primary/90 text-text-secondary border border-border-subtle
                   hover:border-accent/50 hover:text-accent transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check size={12} className="text-accent" />
            <span className="text-accent">Tersalin</span>
          </>
        ) : (
          <>
            <Copy size={12} />
            <span>Salin</span>
          </>
        )}
      </button>

      {/* Link utama kartu */}
      <a
        href={item.url}
        aria-label={item.ariaLabel}
        className="relative z-10 flex flex-col flex-1 p-5 md:p-7
                   focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
        {...externalProps}
      >
        {/* Icon container */}
        <span
          className="flex items-center justify-center w-12 h-12 rounded-xl mb-5
                     bg-accent/12 text-accent border border-accent/20
                     group-hover:bg-accent group-hover:text-bg-primary group-hover:scale-105
                     transition-all duration-300"
        >
          <Icon size={22} />
        </span>

        {/* Label & handle */}
        <span className="text-xs uppercase tracking-wider font-medium text-accent mb-1">
          {item.label}
        </span>

        <h3 className="font-heading font-semibold text-base md:text-lg text-text-primary break-all mb-2.5">
          {item.displayValue}
        </h3>

        <p className="text-text-secondary text-sm leading-relaxed mb-6">
          {item.description}
        </p>

        {/* Bottom CTA row */}
        <div className="mt-auto pt-4 border-t border-border-subtle/70 flex items-center justify-between text-xs font-medium text-text-primary group-hover:text-accent transition-colors">
          <span>{item.cta}</span>
          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
      </a>
    </motion.div>
  )
}

export default function Contact() {
  const prefersReduced = useReducedMotionSafe()

  return (
    <section
      id="kontak"
      aria-label="Kontak dan Kolaborasi"
      className="relative bg-bg-primary pt-16 pb-20 md:pt-1 md:pb-24 px-5 md:px-12 overflow-hidden"
    >
      {/* Ambient glow halus di latar belakang */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[320px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(184, 149, 82, 0.35), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        {/* Header block */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
          {/* Status badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            custom={0}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-card border border-border-subtle text-xs font-medium text-text-secondary mb-6"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!prefersReduced && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-65" />
              )}
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span>Terbuka untuk Kolaborasi &amp; Peluang Karier</span>
          </motion.div>

          <MaskedText
            as="h2"
            className="text-3xl md:text-5xl font-heading font-bold mb-4"
          >
            Mari Bekerja Sama
          </MaskedText>

          <motion.p
            className="text-text-secondary text-base md:text-lg leading-relaxed mb-4"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            custom={0.15}
          >
            Punya ide proyek, kebutuhan pengembangan sistem web, atau ingin berdiskusi lebih lanjut? Silakan hubungi saya melalui salah satu saluran di bawah.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            custom={0.22}
            className="inline-flex items-center gap-1.5 text-xs md:text-sm text-text-secondary"
          >
            <MapPin size={14} className="text-accent" />
            <span>Pekanbaru, Indonesia</span>
          </motion.div>
        </div>

        {/* Tiga kartu saluran kontak */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 max-w-5xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {contactChannels.map((item, i) => (
            <ContactCard
              key={item.label}
              item={item}
              index={i}
              prefersReduced={prefersReduced}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
