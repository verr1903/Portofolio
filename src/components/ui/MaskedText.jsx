import { motion } from "framer-motion"

const easeSmooth = [0.22, 1, 0.36, 1]

/**
 * MaskedText — Komponen reusable untuk animasi masking text.
 *
 * Setiap kata dibungkus kontainer overflow:hidden, dan teks bergerak
 * dari y: 110% ke y: 0 dengan stagger antar kata.
 *
 * Props:
 *  - as: tag HTML ("h1", "h2", "h3", "p", "span", dll.) — default "h2"
 *  - children: string teks
 *  - className: class untuk elemen luar
 *  - wordClassName: class tambahan per kata
 *  - stagger: jeda antar kata (default: 0.08)
 *  - duration: durasi animasi per kata (default: 0.7)
 *  - delay: delay awal sebelum animasi dimulai (default: 0)
 *  - once: animasi hanya sekali (default: true)
 *  - triggerOnView: dipicu saat masuk viewport, atau langsung (default: true)
 *  - viewportMargin: margin viewport (default: "-50px")
 */
export default function MaskedText({
  as: Tag = "h2",
  children,
  className = "",
  wordClassName = "",
  style,
  stagger = 0.08,
  duration = 0.7,
  delay = 0,
  once = true,
  triggerOnView = true,
  viewportMargin = "-50px",
}) {
  if (typeof children !== "string") {
    return <Tag className={className} style={style}>{children}</Tag>
  }

  const words = children.split(" ")

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  }

  const wordVariants = {
    hidden: { y: "110%" },
    visible: {
      y: "0%",
      transition: {
        duration,
        ease: easeSmooth,
      },
    },
  }

  const motionProps = triggerOnView
    ? {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once, margin: viewportMargin },
      }
    : {
        initial: "hidden",
        animate: "visible",
      }

  return (
    <Tag className={className} style={style}>
      <motion.span
        className="inline-flex flex-wrap"
        variants={containerVariants}
        {...motionProps}
      >
        {words.map((word, i) => (
          <span
            key={i}
            className="inline-block overflow-hidden"
          >
            <motion.span
              className={`inline-block ${wordClassName}`}
              variants={wordVariants}
            >
              {word}
            </motion.span>
            {/* Spasi antar kata */}
            {i < words.length - 1 && (
              <span className="inline-block">&nbsp;</span>
            )}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
