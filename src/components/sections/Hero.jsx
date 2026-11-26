import { motion } from "framer-motion"
import MaskedText from "../ui/MaskedText"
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
  return (
    <section
      id="hero"
      aria-label="Hero — perkenalan singkat"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-12 text-center overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto w-full">
        {/* Sapaan */}
        <motion.p
          className="text-text-secondary text-base md:text-lg mb-4"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          Halo, saya
        </motion.p>

        {/* Nama — masking text, ukuran besar dramatis */}
        <MaskedText
          as="h1"
          className="font-heading font-bold leading-[1.1] tracking-tight"
          style={{
            fontSize: "clamp(3rem, 10vw, 7rem)",
          }}
          triggerOnView={false}
          delay={0.15}
          stagger={0.1}
          duration={0.8}
        >
          Nama Lengkap
        </MaskedText>

        {/* Peran — masking text, warna aksen */}
        <MaskedText
          as="h2"
          className="font-heading font-semibold text-accent leading-tight mt-2 md:mt-4"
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
          Membangun pengalaman digital yang cepat, indah, dan fungsional.
          Siap mengubah ide Anda menjadi kenyataan.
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
      </div>

      {/* Indikator scroll */}
      <ScrollIndicator />
    </section>
  )
}
