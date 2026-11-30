import { useRef } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion"

/**
 * StickySection — Wrapper section dengan efek scroll premium.
 *
 * Efek saat di-scroll:
 *  - Section yang tertimpa mengecil (scale 0.92) + meredup (opacity 0.5) + blur
 *  - Section baru muncul dengan garis aksen horizontal di atas
 *  - Rounded top corner dengan shadow dramatis
 *  - Inner content fade-in saat section masuk viewport
 *
 * Props:
 *  - children: konten section
 *  - index: urutan section (0, 1, 2) untuk z-index
 *  - isLast: boolean — section terakhir tidak perlu efek scale/dim
 *  - className: class tambahan
 *  - roundedTop: sudut atas melengkung
 *  - accent: warna aksen garis dekoratif (default: #4d9fff)
 */
export default function StickySection({
  children,
  index = 0,
  isLast = false,
  className = "",
  roundedTop = true,
  accent = "#ff4d4dff",
}) {
  const sectionRef = useRef(null)
  const prefersReduced = useReducedMotion()

  // Track scroll saat section ini melewati viewport
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  // === Efek saat section TERTIMPA (di-scroll keluar) ===
  // Scale mengecil lebih dramatis: 1 → 0.92
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92])
  // Opacity turun: 1 → 0.4
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4])
  // Border radius meningkat saat mengecil
  const borderRadius = useTransform(scrollYProgress, [0, 0.5, 1], [0, 8, 16])
  // Filter blur saat tertimpa
  const filter = useTransform(
    scrollYProgress,
    [0, 0.8, 1],
    ["blur(0px)", "blur(0px)", "blur(4px)"]
  )

  // Safe values jika prefers-reduced-motion
  const safeScale = prefersReduced ? 1 : scale
  const safeOpacity = prefersReduced ? 1 : opacity
  const safeBorderRadius = prefersReduced ? 0 : borderRadius
  const safeFilter = prefersReduced ? "none" : filter

  return (
    <div
      ref={sectionRef}
      data-sticky-wrapper
      className="relative"
      style={{ zIndex: index + 1 }}
    >
      <motion.div
        className={`sticky top-0 will-change-transform ${className}`}
        style={
          isLast
            ? {} // Section terakhir tidak perlu scale/dim
            : {
                scale: safeScale,
                opacity: safeOpacity,
                borderRadius: safeBorderRadius,
                filter: safeFilter,
              }
        }
      >
        {/* Container section dengan rounded top + shadow */}
        <div
          className={`
            bg-bg-primary overflow-hidden
            ${roundedTop ? "rounded-t-[32px] md:rounded-t-[48px]" : ""}
          `}
          style={
            roundedTop
              ? {
                  boxShadow: `
                    0 -1px 0 0 rgba(77, 159, 255, 0.15),
                    0 -8px 30px rgba(0, 0, 0, 0.4),
                    0 -20px 60px rgba(0, 0, 0, 0.2)
                  `,
                }
              : {}
          }
        >
          {/* Garis aksen dekoratif di atas section */}
          {roundedTop && (
            <div
              className="relative h-[1px] mx-auto"
              style={{
                maxWidth: "200px",
                marginTop: "-0.5px",
                background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
                opacity: 0.6,
              }}
              aria-hidden="true"
            />
          )}
          {children}
        </div>
      </motion.div>
    </div>
  )
}
