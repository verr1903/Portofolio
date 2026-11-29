import { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/**
 * ParallaxSection — Wrapper section dengan efek parallax GSAP murni.
 *
 * Menggerakkan konten section secara halus dengan kecepatan berbeda saat di-scroll
 * untuk menciptakan efek kedalaman (depth) tanpa animasi transisi section lainnya.
 *
 * Props:
 *  - children: konten section
 *  - speed: intensitas parallax (positif = bergerak sedikit lebih lambat/naik saat scroll). Default 0.12
 *  - className: class tambahan
 */
export default function ParallaxSection({
  children,
  speed = 0.12,
  className = "",
}) {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mediaQuery.matches) return

    const section = sectionRef.current
    const content = contentRef.current
    if (!section || !content) return

    const offset = speed * 100

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content,
        { y: offset },
        {
          y: -offset,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      )
    }, section)

    return () => ctx.revert()
  }, [speed])

  return (
    <div ref={sectionRef} className={`relative overflow-hidden ${className}`}>
      <div ref={contentRef} className="will-change-transform">
        {children}
      </div>
    </div>
  )
}
