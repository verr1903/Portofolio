import { forwardRef } from "react"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

const easeSmooth = [0.22, 1, 0.36, 1]

/**
 * Button — Tombol utama dan sekunder dengan animasi fill-sweep, tap, dan fokus.
 *
 * Props:
 *  - variant: "primary" | "secondary" (default: "primary")
 *  - icon: boolean — tampilkan ikon panah (default: false)
 *  - href: string — jika diisi, render sebagai <a>
 *  - external: boolean — target="_blank" + rel
 *  - children: label teks
 *  - className: class tambahan
 *  - ...rest: props lain diteruskan ke elemen
 */
const Button = forwardRef(function Button(
  {
    variant = "primary",
    icon = false,
    href,
    external = false,
    children,
    className = "",
    ...rest
  },
  ref
) {
  const isPrimary = variant === "primary"

  const baseClasses = `
    group relative inline-flex items-center justify-center gap-2
    rounded-xl px-6 py-3 text-sm font-medium
    overflow-hidden cursor-pointer select-none
    transition-colors duration-300
    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
    min-h-[44px] min-w-[44px]
  `

  const variantClasses = isPrimary
    ? "bg-accent text-bg-primary"
    : "bg-transparent text-text-primary border border-border-subtle"

  const classes = `${baseClasses} ${variantClasses} ${className}`.replace(
    /\s+/g,
    " "
  )

  const linkProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {}

  const content = (
    <>
      {/* Fill sweep overlay — slides up from bottom on hover */}
      <span
        className={`
          absolute inset-0 z-0
          translate-y-full group-hover:translate-y-0
          transition-transform duration-500
          ${isPrimary ? "bg-bg-primary" : "bg-accent"}
        `}
        style={{ transitionTimingFunction: `cubic-bezier(${easeSmooth})` }}
        aria-hidden="true"
      />

      {/* Label */}
      <span
        className={`
          relative z-10
          transition-colors duration-500
          ${isPrimary ? "group-hover:text-accent" : "group-hover:text-bg-primary"}
        `}
      >
        {children}
      </span>

      {/* Arrow icon */}
      {icon && (
        <motion.span
          className={`
            relative z-10
            transition-colors duration-500
            ${isPrimary ? "group-hover:text-accent" : "group-hover:text-bg-primary"}
          `}
          initial={{ x: 0 }}
          whileHover={{ x: 5 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          <ArrowRight size={16} />
        </motion.span>
      )}
    </>
  )

  const motionProps = {
    whileTap: { scale: 0.96 },
    transition: { type: "spring", stiffness: 500, damping: 30 },
  }

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        className={classes}
        {...linkProps}
        {...motionProps}
        {...rest}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button ref={ref} className={classes} {...motionProps} {...rest}>
      {content}
    </motion.button>
  )
})

export default Button
