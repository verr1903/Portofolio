import { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/**
 * ParallaxSection — Wrapper section dengan efek parallax GSAP.
 *
 * Konten di dalam section bergerak lebih lambat dari scroll,
 * menciptakan kedalaman (depth). Setiap section juga memiliki
 * efek reveal halus saat masuk viewport.
 *
 * Props:
 *  - children: konten section
 *  - speed: kecepatan parallax konten (0 = ikut scroll, 1 = sangat lambat). Default 0.15
 *  - className: class tambahan
 *  - fadeIn: apakah konten fade-in saat masuk viewport (default: true)
 */
export default function ParallaxSection({
  children,
  speed = 0.15,
  className = "",
  fadeIn = true,
}) {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    // Cek prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mediaQuery.matches) return

    const section = sectionRef.current
    const content = contentRef.current
    if (!section || !content) return

    const ctx = gsap.context(() => {
      // Parallax: konten bergerak lebih lambat dari scroll
      gsap.to(content, {
        yPercent: -speed * 100,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      })

      // Fade-in saat masuk viewport
      if (fadeIn) {
        gsap.fromTo(
          content,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        )
      }
    }, section)

    return () => ctx.revert()
  }, [speed, fadeIn])

  return (
    <section ref={sectionRef} className={`relative overflow-hidden ${className}`}>
      <div ref={contentRef}>
        {children}
      </div>
    </section>
  )
}
