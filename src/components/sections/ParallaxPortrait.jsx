import { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/**
 * ParallaxPortrait — Efek parallax berlapis menggunakan 5 gambar potongan
 * (rambut, wajah, dasi, kemeja, jas) yang bergerak dengan kecepatan berbeda
 * saat di-scroll, menciptakan efek kedalaman 3D.
 *
 * Ditempatkan di antara Hero dan About sebagai transisi visual.
 */

// Layer dari belakang ke depan, masing-masing dengan speed parallax berbeda
const LAYERS = [
  { src: "/images/files/1-jas.png", speed: 0.15, alt: "Jas" },
  { src: "/images/files/2-kemeja.png", speed: 0.25, alt: "Kemeja" },
  { src: "/images/files/3-dasi.png", speed: 0.35, alt: "Dasi" },
  { src: "/images/files/4-wajah.png", speed: 0.45, alt: "Wajah" },
  { src: "/images/files/5-rambut.png", speed: 0.55, alt: "Rambut" },
]

export default function ParallaxPortrait() {
  const containerRef = useRef(null)
  const layerRefs = useRef([])

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mediaQuery.matches) return

    const container = containerRef.current
    if (!container) return

    const ctx = gsap.context(() => {
      LAYERS.forEach((layer, i) => {
        const el = layerRefs.current[i]
        if (!el) return

        // Setiap layer bergerak dengan kecepatan berbeda
        // Layer belakang (jas) bergerak paling lambat, rambut paling cepat
        const yOffset = layer.speed * 200

        gsap.fromTo(
          el,
          { y: yOffset },
          {
            y: -yOffset,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        )
      })

      // Fade in saat masuk viewport
      gsap.fromTo(
        container,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: container,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      )
    }, container)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      aria-label="Parallax portrait"
      className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden flex items-center justify-center"
    >
      {/* Container untuk semua layer */}
      <div className="relative w-[280px] h-[400px] sm:w-[340px] sm:h-[480px] md:w-[420px] md:h-[560px] lg:w-[480px] lg:h-[640px]">
        {LAYERS.map((layer, i) => (
          <img
            key={layer.src}
            ref={(el) => {
              layerRefs.current[i] = el
            }}
            src={layer.src}
            alt={layer.alt}
            draggable={false}
            className="absolute inset-0 w-full h-full object-contain will-change-transform select-none pointer-events-none"
            style={{ zIndex: i + 1 }}
          />
        ))}
      </div>

      {/* Gradient overlay atas dan bawah untuk blending dengan sections */}
      <div
        className="absolute inset-x-0 top-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, var(--color-bg-primary), transparent)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, var(--color-bg-primary), transparent)",
        }}
        aria-hidden="true"
      />
    </section>
  )
}
