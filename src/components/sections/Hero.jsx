import { useRef } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion"
import MaskedText from "../ui/MaskedText"
import MaskedHeading from "../ui/MaskedHeading"
import Button from "../ui/Button"
import MagneticWrap from "../ui/MagneticWrap"
import ScrollIndicator from "../ui/ScrollIndicator"

const easeSmooth = [0.22, 1, 0.36, 1]

// Fade-up variants for non-MaskedText elements
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeSmooth, delay },
  }),
}

export default function Hero() {
  const heroRef = useRef(null)
  const prefersReduced = useReducedMotion()

  // Parallax scroll-away: konten Hero naik + fade saat di-scroll
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const contentScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.95])

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Hero — perkenalan singkat"
      className="relative min-h-[100dvh] md:min-h-screen flex flex-col items-center justify-center px-5 md:px-12 pt-24 md:pt-20 pb-20 md:pb-24 text-center overflow-hidden"
    >
      <motion.div
        className="max-w-[1200px] mx-auto w-full will-change-transform"
        style={
          prefersReduced
            ? {}
            : { y: contentY, opacity: contentOpacity, scale: contentScale }
        }
      >

        {/* Nama — MaskedHeading interaktif */}
        <MaskedHeading
          text="VERRY ADRIAN"
          tag="h1"
          mediaType="image"
          src="/images/port.jpeg"
          fillScale={1.3}
          parallax={34}
          reveal="scale"
          trigger="mount"
          spotlight
          spotlightRadius={200}
          outline
          drift={10}
          hoverZoom={0.06}
          outlineWidth={0.5}
          weight={800}
          tracking={-0.04}
          tint="#b89552"
          className="font-heading"
        />

        {/* Peran — masking text, warna aksen */}
        <MaskedText
          as="h2"
          className="font-heading font-semibold text-accent leading-tight mt-1 md:mt-2"
          style={{
            fontSize: "clamp(1.25rem, 4vw, 2.5rem)",
          }}
          triggerOnView={false}
          delay={0.5}
          stagger={0.08}
          duration={0.7}
        >
          Full-stack Developer
        </MaskedText>

        {/* Kalimat pitch */}
        <motion.p
          className="text-text-secondary text-base md:text-lg max-w-xl mx-auto mt-6 leading-relaxed"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.8}
        >
          Selamat Datang Di Website Portofolio Saya!
        </motion.p>

        {/* Dua tombol dengan magnetic effect */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 mt-8"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1.0}
        >
          <MagneticWrap strength={0.25}>
            <Button variant="primary" icon href="#project">
              Lihat Project
            </Button>
          </MagneticWrap>
          <MagneticWrap strength={0.25}>
            <Button variant="secondary" href="#kontak">
              Hubungi Saya
            </Button>
          </MagneticWrap>
        </motion.div>
      </motion.div>

      {/* Indikator scroll */}
      <ScrollIndicator />
    </section>
  )
}
