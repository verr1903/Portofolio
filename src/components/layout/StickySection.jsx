import { useRef } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion"

/**
 * StickySection — Wrapper yang membuat section-nya sticky dan menerapkan
 * efek overlapping: section yang tertimpa mengecil (scale 0.95) dan meredup.
 *
 * Props:
 *  - children: konten section
 *  - index: urutan section (0, 1, 2) untuk z-index
 *  - isLast: boolean — section terakhir tidak perlu efek scale/dim
 *  - className: class tambahan
 *  - roundedTop: apakah section punya sudut atas melengkung (default: true kecuali pertama)
 */
export default function StickySection({
  children,
  index = 0,
  isLast = false,
  className = "",
  roundedTop = true,
}) {
  const sectionRef = useRef(null)
  const prefersReduced = useReducedMotion()

  // Track scroll progress of this section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  // Section yang tertimpa: scale 1 → 0.95, opacity 1 → 0.6
  // Hanya terjadi saat section ini sudah di-scroll melewati top
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.6])

  // Jika reduced motion, tidak ada scale transform
  const safeScale = prefersReduced ? 1 : scale
  const safeOpacity = prefersReduced ? 1 : opacity

  return (
    <div
      ref={sectionRef}
      data-sticky-wrapper
      className="relative"
      style={{ zIndex: index + 1 }}
    >
      <motion.div
        className={`sticky top-0 ${className}`}
        style={
          isLast
            ? {} // Section terakhir tidak perlu scale/dim
            : { scale: safeScale, opacity: safeOpacity }
        }
      >
        {/* Rounded top + shadow untuk section yang menimpa */}
        <div
          className={`
            bg-bg-primary/85 backdrop-blur-md
            ${roundedTop ? "rounded-t-[32px] md:rounded-t-[48px] shadow-[0_-8px_30px_rgba(0,0,0,0.3)]" : ""}
          `}
        >
          {children}
        </div>
      </motion.div>
    </div>
  )
}
