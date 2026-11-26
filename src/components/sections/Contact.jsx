import { motion } from "framer-motion"
import { MessageCircle, Mail, ArrowUpRight } from "lucide-react"
import MaskedText from "../ui/MaskedText"
import { contact } from "../../data/contact"

const easeSmooth = [0.22, 1, 0.36, 1]

/** Ikon LinkedIn kustom */
function LinkedinIcon({ size = 24, ...props }) {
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

const contactButtons = [
  {
    ...contact.whatsapp,
    icon: MessageCircle,
    description: "Chat langsung via WhatsApp",
  },
  {
    ...contact.email,
    icon: Mail,
    description: "Kirim email untuk kolaborasi",
  },
  {
    ...contact.linkedin,
    icon: LinkedinIcon,
    description: "Terhubung di LinkedIn",
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeSmooth, delay: i * 0.1 },
  }),
}

export default function Contact() {
  return (
    <section
      id="kontak"
      className="relative bg-bg-primary py-24 md:py-32 px-6 md:px-12"
    >
      <div className="mx-auto max-w-[1200px] text-center">
        {/* Heading */}
        <MaskedText
          as="h2"
          className="text-3xl md:text-5xl font-heading font-bold mb-4"
        >
          Mari Bekerja Sama
        </MaskedText>

        <motion.p
          className="text-text-secondary text-base md:text-lg max-w-lg mx-auto mb-12"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          custom={0.2}
        >
          Punya project menarik atau ingin berdiskusi? Hubungi saya melalui
          salah satu kanal di bawah ini.
        </motion.p>

        {/* Tiga tombol besar */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          {contactButtons.map((item) => {
            const Icon = item.icon
            const externalProps = item.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {}

            return (
              <motion.a
                key={item.label}
                href={item.url}
                aria-label={item.ariaLabel}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="group flex flex-col items-center gap-3 p-6 md:p-8
                           rounded-2xl bg-surface-card border border-border-subtle
                           hover:border-accent/40 hover:shadow-[0_0_30px_rgba(77,159,255,0.12)]
                           transition-colors duration-300 cursor-pointer
                           focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                {...externalProps}
              >
                {/* Icon circle */}
                <span
                  className="flex items-center justify-center w-14 h-14 rounded-full
                             bg-accent/10 text-accent group-hover:bg-accent group-hover:text-bg-primary
                             transition-colors duration-300"
                >
                  <Icon size={24} />
                </span>

                {/* Label */}
                <span className="font-heading font-semibold text-lg text-text-primary">
                  {item.label}
                </span>

                {/* Description */}
                <span className="text-text-secondary text-sm">
                  {item.description}
                </span>

                {/* Arrow hint */}
                <ArrowUpRight
                  size={16}
                  className="text-text-secondary group-hover:text-accent transition-colors duration-300"
                />
              </motion.a>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
