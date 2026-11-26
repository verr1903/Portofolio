import { Link } from "react-router-dom"
import { Mail, MessageCircle } from "lucide-react"
import { contact } from "../../data/contact"

/** Ikon LinkedIn kustom (lucide tidak menyediakan ikon brand) */
function LinkedinIcon({ size = 20, ...props }) {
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
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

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

  return (
    <footer className="border-t border-border-subtle bg-bg-primary">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Copyright */}
        <p className="text-sm text-text-secondary text-center md:text-left">
          © {year}{" "}
          <Link to="/" className="hover:text-accent transition-colors">
            Portofolio
          </Link>
          . Hak cipta dilindungi.
        </p>

        {/* Social links */}
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => {
            const Icon = link.icon
            const externalProps = link.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {}

            return (
              <a
                key={link.label}
                href={link.url}
                aria-label={link.ariaLabel}
                className="
                  p-2 rounded-lg text-text-secondary
                  hover:text-accent hover:bg-surface-card
                  transition-colors min-h-[44px] min-w-[44px]
                  flex items-center justify-center
                "
                {...externalProps}
              >
                <Icon size={20} />
              </a>
            )
          })}
        </div>
      </div>
    </footer>
  )
}
