import { useState, useEffect, useCallback } from "react"
import { Link, useLocation } from "react-router-dom"
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useScroll,
} from "framer-motion"
import { Menu, X, ArrowUpRight } from "lucide-react"
import Button from "../ui/Button"
import StarBorder from "../ui/StarBorder"
import { contact } from "../../data/contact"
import useReducedMotionSafe from "../../hooks/useReducedMotionSafe"

const navLinks = [
  { id: "tentang", label: "Tentang", href: "/#tentang" },
  { id: "project", label: "Project", href: "/#project" },
  { id: "kredensial", label: "Kredensial", href: "/#kredensial" },
  { id: "kontak", label: "Kontak", href: "/#kontak" },
]

const sectionLabels = {
  hero: "Beranda",
  tentang: "Tentang",
  project: "Project",
  kredensial: "Kredensial",
  kontak: "Kontak",
}

const islandSpring = {
  type: "spring",
  stiffness: 380,
  damping: 32,
  mass: 0.8,
}

export default function Navbar() {
  const { scrollY } = useScroll()
  const prefersReduced = useReducedMotionSafe()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")
  const [hoveredId, setHoveredId] = useState(null)
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 768px)").matches
      : true
  )
  const location = useLocation()

  // Mount hanya StarBorder yang aktif (desktop ATAU mobile) agar hemat canvas & listener
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const onChange = (e) => {
      setIsDesktop(e.matches)
      if (e.matches) setMobileOpen(false)
    }
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  // Hide on scroll down, show on scroll up (kecuali saat mobile island terbuka)
  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious()
    setScrolled(latest > 40)
    if (mobileOpen) {
      setHidden(false)
      return
    }
    if (latest > prev && latest > 100) {
      setHidden(true)
    } else {
      setHidden(false)
    }
  })

  // Track active section di halaman utama (memakai wrapper non-sticky agar akurat)
  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection("")
      return
    }

    const updateActive = () => {
      const ids = ["hero", "tentang", "project", "kredensial", "kontak"]
      const scrollPos = window.scrollY + window.innerHeight * 0.35
      let current = "hero"

      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const target = el.closest("[data-sticky-wrapper]") || el
        const top = target.getBoundingClientRect().top + window.scrollY
        if (scrollPos >= top) {
          current = id
        }
      }
      setActiveSection(current)
    }

    updateActive()
    window.addEventListener("scroll", updateActive, { passive: true })
    return () => window.removeEventListener("scroll", updateActive)
  }, [location.pathname])

  // Tutup mobile island saat rute berubah atau tekan Escape
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [mobileOpen])

  const scrollToTarget = useCallback((id) => {
    const el = document.getElementById(id)
    if (!el) return
    const target = el.closest("[data-sticky-wrapper]") || el
    const top = target.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top, behavior: "smooth" })
  }, [])

  const handleNavClick = (e, href) => {
    if (href === "/" && location.pathname === "/") {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else if (href.startsWith("/#") && location.pathname === "/") {
      e.preventDefault()
      scrollToTarget(href.slice(2))
    }
    setMobileOpen(false)
  }

  const currentIndicatorId = hoveredId || activeSection
  const mobileStatusLabel =
    location.pathname === "/"
      ? sectionLabels[activeSection] || "Beranda"
      : "Detail"

  return (
    <>
      {/* Backdrop saat Mobile Dynamic Island terbuka */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="md:hidden fixed inset-0 z-40 bg-bg-primary/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <motion.header
        className="fixed top-3 md:top-5 inset-x-0 z-50 flex justify-center px-3 md:px-6 pointer-events-none"
        animate={
          prefersReduced
            ? { opacity: hidden ? 0 : 1 }
            : {
              y: hidden ? -96 : 0,
              opacity: hidden ? 0 : 1,
              scale: hidden ? 0.94 : 1,
            }
        }
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* ================= DESKTOP DYNAMIC ISLAND ================= */}
        {isDesktop ? (
          <StarBorder
            as={motion.nav}
            aria-label="Navigasi utama"
            layout={!prefersReduced}
            transition={islandSpring}
            color="#B89552"
            trailColor="#171717"
            duration={7}
            direction="clockwise"
            stars={1}
            trailLength={0.3}
            thickness={1.5}
            radius={24}
            glow={0.7}
            hover="none"
            sparkle
            clickPulse={false}
            theme="light"
            backgroundColor="rgba(255, 255, 255, 0.85)"
            textColor="#171717"
            borderColor={
              scrolled
                ? "rgba(184, 149, 82, 0.3)"
                : "rgba(23, 23, 23, 0.12)"
            }
            className={`
              hidden md:flex items-center pointer-events-auto
              backdrop-blur-xl
              shadow-[0_12px_36px_rgba(23,23,23,0.1),0_0_20px_rgba(184,149,82,0.08)]
              ${scrolled
                ? "px-2.5 py-1.5 gap-3"
                : "px-3 py-1.5 gap-6"
              }
            `}
          >
            {/* Logo + Live Dot */}
            <Link
              to="/"
              onClick={(e) => handleNavClick(e, "/")}
              aria-label="Beranda"
              className="flex items-center gap-2.5 pl-3 pr-2 min-h-[44px] rounded-full
                         font-heading text-base font-bold text-text-primary
                         hover:text-accent transition-colors shrink-0"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {!prefersReduced && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                )}
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span>{"<V />"}</span>
            </Link>

            {/* Nav Links dengan Sliding Pill */}
            <ul
              className="flex items-center gap-1"
              onMouseLeave={() => setHoveredId(null)}
            >
              {navLinks.map((link) => {
                const isHighlighted = currentIndicatorId === link.id
                const isActive = activeSection === link.id

                return (
                  <li key={link.id} className="relative">
                    <Link
                      to={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      onMouseEnter={() => setHoveredId(link.id)}
                      className={`
                        relative z-10 flex items-center gap-1.5 px-4 min-h-[44px] rounded-full
                        text-sm font-medium transition-colors duration-200
                        ${isActive || isHighlighted
                          ? "text-text-primary"
                          : "text-text-secondary hover:text-text-primary"
                        }
                      `}
                    >
                      {isActive && (
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>{link.label}</span>
                    </Link>

                    {isHighlighted && (
                      <motion.span
                        layoutId="desktop-island-pill"
                        transition={
                          prefersReduced ? { duration: 0.01 } : islandSpring
                        }
                        className="
                          absolute inset-0 z-0 rounded-full
                          bg-surface-card border border-border-subtle
                        "
                        aria-hidden="true"
                      />
                    )}
                  </li>
                )
              })}
            </ul>


          </StarBorder>
        ) : (
          /* ================= MOBILE DYNAMIC ISLAND ================= */
          <StarBorder
          as={motion.nav}
          aria-label="Navigasi mobile"
          layout={!prefersReduced}
          transition={islandSpring}
          color="#B89552"
          trailColor="#171717"
          duration={7}
          direction="clockwise"
          stars={1}
          trailLength={0.3}
          thickness={1.5}
          radius={24}
          glow={0.7}
          hover="none"
          sparkle
          clickPulse={false}
          theme="light"
          backgroundColor="rgba(255, 255, 255, 0.9)"
          textColor="#171717"
          borderColor={
            mobileOpen
              ? "rgba(184, 149, 82, 0.35)"
              : "rgba(23, 23, 23, 0.12)"
          }
          className={`
            flex md:hidden flex-col items-stretch justify-start gap-0 p-0
            pointer-events-auto backdrop-blur-xl
            shadow-[0_14px_40px_rgba(23,23,23,0.12),0_0_24px_rgba(184,149,82,0.1)]
            ${mobileOpen
              ? "w-[min(calc(100vw-24px),380px)]"
              : "w-auto min-w-[250px] max-w-[330px]"
            }
          `}
        >
          {/* Island Header Bar (selalu terlihat, morphing saat expand) */}
          <div className="flex items-center justify-between gap-3 px-2 py-1.5 min-h-[54px]">
            {/* Logo + Dot */}
            <Link
              to="/"
              onClick={(e) => handleNavClick(e, "/")}
              aria-label="Beranda"
              className="flex items-center gap-2 pl-2.5 pr-1 min-h-[44px] rounded-full
                         font-heading text-base font-bold text-text-primary
                         hover:text-accent transition-colors shrink-0"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {!prefersReduced && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                )}
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span>{"<V />"}</span>
            </Link>

            {/* Center Status Badge (tap untuk buka/tutup island) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex-1 flex items-center justify-center min-h-[44px] px-2 cursor-pointer"
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu navigasi"}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={mobileOpen ? "menu-open" : mobileStatusLabel}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="text-xs font-medium tracking-wide text-text-secondary"
                >
                  {mobileOpen ? "Menu" : mobileStatusLabel}
                </motion.span>
              </AnimatePresence>
            </button>

            {/* Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileOpen}
              className={`
                min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center
                transition-colors duration-200 cursor-pointer shrink-0
                ${mobileOpen
                  ? "bg-accent text-bg-primary"
                  : "bg-surface-card border border-border-subtle text-text-primary hover:text-accent"
                }
              `}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={18} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={18} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* Expanded Island Body */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="px-3 pb-3 pt-1 border-t border-border-subtle/70">
                  <ul className="flex flex-col gap-1 py-2">
                    <li>
                      <Link
                        to="/"
                        onClick={(e) => handleNavClick(e, "/")}
                        className={`
                          flex items-center justify-between px-4 min-h-[44px] rounded-2xl
                          text-sm font-medium transition-colors
                          ${location.pathname === "/" && activeSection === "hero"
                            ? "bg-accent/15 text-text-primary border border-accent/25"
                            : "text-text-secondary hover:bg-surface-card hover:text-text-primary"
                          }
                        `}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${location.pathname === "/" && activeSection === "hero"
                              ? "bg-accent"
                              : "bg-text-secondary/40"
                              }`}
                            aria-hidden="true"
                          />
                          Beranda
                        </span>
                        <ArrowUpRight size={15} className="opacity-50" />
                      </Link>
                    </li>

                    {navLinks.map((link) => {
                      const isActive =
                        location.pathname === "/" && activeSection === link.id

                      return (
                        <li key={link.id}>
                          <Link
                            to={link.href}
                            onClick={(e) => handleNavClick(e, link.href)}
                            className={`
                              flex items-center justify-between px-4 min-h-[44px] rounded-2xl
                              text-sm font-medium transition-colors
                              ${isActive
                                ? "bg-accent/15 text-text-primary border border-accent/25"
                                : "text-text-secondary hover:bg-surface-card hover:text-text-primary"
                              }
                            `}
                          >
                            <span className="flex items-center gap-2.5">
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${isActive
                                  ? "bg-accent"
                                  : "bg-text-secondary/40"
                                  }`}
                                aria-hidden="true"
                              />
                              {link.label}
                            </span>
                            <ArrowUpRight size={15} className="opacity-50" />
                          </Link>
                        </li>
                      )
                    })}
                  </ul>

                  {/* Mobile CTA di dalam Island */}
                  <div className="pt-2 border-t border-border-subtle/70">
                    <Button
                      variant="primary"
                      icon
                      href={contact.whatsapp.url}
                      external
                      aria-label={contact.whatsapp.ariaLabel}
                      className="w-full !rounded-2xl text-sm"
                    >
                      Hubungi Saya
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </StarBorder>
        )}
      </motion.header>
    </>
  )
}
