import { useRef } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion"

/**
 * SectionDivider — Garis pemisah animasi antara section.
 *
 * Saat user scroll mendekati divider:
 *  - Garis horizontal melebar dari tengah
 *  - Dot aksen muncul di tengah
 *  - Efek glow halus
 *
 * Props:
 *  - accent: warna aksen (default: #4d9fff)
 */
export default function SectionDivider({ accent = "#4d9fff" }) {
  const ref = useRef(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end 0.7"],
  })

  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])
  const dotScale = useTransform(scrollYProgress, [0.3, 0.8], [0, 1])
  const dotOpacity = useTransform(scrollYProgress, [0.3, 0.8], [0, 1])

  if (prefersReduced) {
    return (
      <div className="flex justify-center py-8" aria-hidden="true">
        <div
          className="w-16 h-[1px]"
          style={{ backgroundColor: accent, opacity: 0.3 }}
        />
      </div>
    )
  }

  return (
    <div ref={ref} className="relative flex items-center justify-center py-12" aria-hidden="true">
      {/* Garis utama */}
      <motion.div
        className="h-[1px] w-full max-w-[280px]"
        style={{
          scaleX,
          background: `linear-gradient(90deg, transparent, ${accent}40, ${accent}, ${accent}40, transparent)`,
        }}
      />

      {/* Dot aksen di tengah */}
      <motion.div
        className="absolute w-2 h-2 rounded-full"
        style={{
          backgroundColor: accent,
          scale: dotScale,
          opacity: dotOpacity,
          boxShadow: `0 0 12px ${accent}60, 0 0 24px ${accent}30`,
        }}
      />
    </div>
  )
}
