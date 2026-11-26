import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion, useMotionValueEvent, useScroll } from "framer-motion"
import { Menu, X } from "lucide-react"
import Button from "../ui/Button"
import { contact } from "../../data/contact"

const navLinks = [
  { label: "Tentang", href: "/#tentang" },
  { label: "Project", href: "/#project" },
  { label: "Kontak", href: "/#kontak" },
]

export default function Navbar() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  // Hide on scroll down, show on scroll up
  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious()
    setScrolled(latest > 50)
    if (latest > prev && latest > 100) {
      setHidden(true)
      setMobileOpen(false)
    } else {
      setHidden(false)
    }
  })

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  // Handle anchor navigation from project detail page
  const handleNavClick = (e, href) => {
    if (href.startsWith("/#")) {
      const id = href.slice(2)
      // If we're already on home page, scroll to section
      if (location.pathname === "/") {
        e.preventDefault()
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: "smooth" })
      }
      // If on another page, Link will navigate to / and then we scroll
    }
    setMobileOpen(false)
  }

  return (
    <motion.header
      className={`
        fixed top-0 left-0 right-0 z-50
        transition-colors duration-300
        ${scrolled ? "bg-bg-primary/80 backdrop-blur-md border-b border-border-subtle" : "bg-transparent"}
      `}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav
        className="mx-auto max-w-[1200px] flex items-center justify-between px-6 md:px-12 h-16"
        aria-label="Navigasi utama"
      >
        {/* Logo / Inisial */}
        <Link
          to="/"
          className="font-heading text-xl font-bold text-text-primary hover:text-accent transition-colors"
          aria-label="Beranda"
        >
          {"<V />"}
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                to={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button
            variant="primary"
            href={contact.whatsapp.url}
            external
            aria-label={contact.whatsapp.ariaLabel}
            className="text-xs px-4 py-2"
          >
            Hubungi Saya
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-text-primary hover:text-accent transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <motion.div
        className="md:hidden overflow-hidden bg-bg-primary/95 backdrop-blur-md border-b border-border-subtle"
        initial={false}
        animate={{
          height: mobileOpen ? "auto" : 0,
          opacity: mobileOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <ul className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                to={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block py-3 text-text-secondary hover:text-text-primary transition-colors text-base"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Button
              variant="primary"
              href={contact.whatsapp.url}
              external
              aria-label={contact.whatsapp.ariaLabel}
              className="w-full text-sm"
            >
              Hubungi Saya
            </Button>
          </li>
        </ul>
      </motion.div>
    </motion.header>
  )
}
