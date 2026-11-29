import { useRef } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion"

/**
 * SectionReveal — Wrapper yang menambahkan efek reveal pada konten section
 * saat masuk viewport (scroll ke bawah).
 *
 * Efek:
 *  - Konten naik dari bawah (translateY) + fade-in
 *  - Garis dekoratif vertikal muncul di sisi kiri
 *  - Smooth parallax pada elemen anak
 *
 * Props:
 *  - children: konten section
 *  - direction: "up" | "left" | "right" — arah reveal (default: "up")
 *  - offset: jarak translate awal dalam px (default: 60)
 *  - className: class tambahan
 */
export default function SectionReveal({
  children,
  direction = "up",
  offset = 60,
  className = "",
}) {
  const ref = useRef(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.3"],
  })

  // Mapping arah
  const translateMap = {
    up: { x: 0, y: offset },
    left: { x: -offset, y: 0 },
    right: { x: offset, y: 0 },
  }

  const initial = translateMap[direction] || translateMap.up

  // Transform values
  const translateY = useTransform(scrollYProgress, [0, 1], [initial.y, 0])
  const translateX = useTransform(scrollYProgress, [0, 1], [initial.x, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1])

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={`will-change-transform ${className}`}
      style={{
        y: translateY,
        x: translateX,
        opacity,
      }}
    >
      {children}
    </motion.div>
  )
}
