import { Link, useLocation } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowUp, Mail, MessageCircle } from "lucide-react"
import LinkedinIcon from "../ui/LinkedinIcon"
import { contact } from "../../data/contact"
import useReducedMotionSafe from "../../hooks/useReducedMotionSafe"

const easeSmooth = [0.22, 1, 0.36, 1]

const navItems = [
  { label: "Beranda", href: "/#hero", sectionId: "hero" },
  { label: "Tentang", href: "/#tentang", sectionId: "tentang" },
  { label: "Project", href: "/#project", sectionId: "project" },
  { label: "Kredensial", href: "/#kredensial", sectionId: "kredensial" },
  { label: "Kontak", href: "/#kontak", sectionId: "kontak" },
]

const socialLinks = [
  {
    ...contact.whatsapp,
    icon: MessageCircle,
  },
  {
    ...contact.email,
    icon: Mail,
  },
  {
    ...contact.linkedin,
    icon: LinkedinIcon,
  },
]

export default function Footer() {
  const year = new Date().getFullYear()
  const location = useLocation()
  const prefersReduced = useReducedMotionSafe()

  const handleAnchorClick = (e, item) => {
    if (location.pathname !== "/") return
    const target = document.getElementById(item.sectionId)
    if (!target) return
    e.preventDefault()
    target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" })
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    })
  }

  return (
    <footer className="relative bg-bg-primary">
      {/* Garis pemisah elegan dengan animasi scaleX */}
      <motion.div
        initial={prefersReduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: easeSmooth }}
        className="h-[1px] w-full origin-center"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--color-border-subtle) 20%, rgba(184, 149, 82, 0.35) 50%, var(--color-border-subtle) 80%, transparent)",
        }}
        aria-hidden="true"
      />

      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: easeSmooth }}
        className="mx-auto max-w-[1200px] px-5 md:px-12 py-10 md:py-14"
      >
        {/* Top Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_auto] gap-10 md:gap-8 items-start pb-10 border-b border-border-subtle">
          {/* Brand & Short Bio */}
          <div>
            <Link
              to="/"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2.5 font-heading text-lg font-bold text-text-primary hover:text-accent transition-colors mb-3"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              <span>&lt;V /&gt; Verry Adrian</span>
            </Link>
            <p className="text-sm text-text-secondary max-w-sm leading-relaxed">
              Full-stack Developer yang berfokus membangun aplikasi web yang rapi, fungsional, dan mudah digunakan.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <p className="text-xs uppercase tracking-widest text-text-secondary font-medium mb-3">
              Navigasi
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {navItems.map((item) => (
                <li key={item.sectionId}>
                  <Link
                    to={item.href}
                    onClick={(e) => handleAnchorClick(e, item)}
                    className="text-sm text-text-secondary hover:text-accent transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Icons + Back to Top */}
          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="flex items-center gap-2.5">
              {socialLinks.map((link) => {
                const Icon = link.icon
                const externalProps = link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {}

                return (
                  <motion.a
                    key={link.label}
                    href={link.url}
                    aria-label={link.ariaLabel}
                    whileHover={prefersReduced ? undefined : { y: -3 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 350, damping: 24 }}
                    className="p-2.5 rounded-xl bg-surface-card border border-border-subtle text-text-secondary
                               hover:text-accent hover:border-accent/40 hover:shadow-[0_6px_18px_rgba(184,149,82,0.14)]
                               transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                    {...externalProps}
                  >
                    <Icon size={18} />
                  </motion.a>
                )
              })}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Kembali ke atas halaman"
              className="group inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-accent transition-colors cursor-pointer"
            >
              <span>Kembali ke atas</span>
              <ArrowUp
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-secondary">
          <p>© {year} Verry Adrian. Hak cipta dilindungi.</p>
          <p className="text-text-secondary/80">{contact.email.displayValue}</p>
        </div>
      </motion.div>
    </footer>
  )
}
