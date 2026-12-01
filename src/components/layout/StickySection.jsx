import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion"

/**
 * StickySection — Wrapper section dengan efek scroll premium.
 *
 * Pada desktop (>= 768px): section sticky dengan transformasi GPU compositor-only
 * (scale + opacity + borderRadius) tanpa re-blur layer agar scroll tetap 60fps+.
 * Pada mobile (< 768px): mengalir natural tanpa sticky agar section panjang tetap nyaman dibaca.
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
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 768px)").matches
      : true
  )

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const onChange = (e) => setIsDesktop(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  // Track scroll saat section ini melewati viewport
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  // === Efek saat section TERTIMPA (compositor-only, tanpa filter blur berat) ===
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4])
  const borderRadius = useTransform(scrollYProgress, [0, 0.5, 1], [0, 8, 16])

  const disableEffects = prefersReduced || !isDesktop || isLast

  return (
    <div
      ref={sectionRef}
      data-sticky-wrapper
      className="relative"
      style={{ zIndex: index + 1 }}
    >
      <motion.div
        className={`md:sticky md:top-0 will-change-transform ${className}`}
        style={
          disableEffects
            ? {}
            : {
                scale,
                opacity,
                borderRadius,
              }
        }
      >
        {/* Container section dengan rounded top + shadow */}
        <div
          className={`
            bg-bg-primary overflow-hidden
            ${roundedTop ? "rounded-t-[28px] md:rounded-t-[48px]" : ""}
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
