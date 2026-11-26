import { motion } from "framer-motion"
import MaskedText from "../ui/MaskedText"
import TechText from "../ui/TechText"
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
      className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-12 pt-20 pb-24 text-center overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto w-full">

        {/* Nama — TechText interaktif */}
        <h1 className="w-full relative h-[150px] sm:h-[200px] md:h-[260px] lg:h-[300px]">
          <TechText
            text="VERRY ADRIAN"
            fontWeight={600}
            fontSize={150}
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="type"
            introDuration={2}
            clickKick
            guides={false}
            fontFamily=""
            letterSpacing={-0.05}
            accentColor="#d9dadc"
            reach={200}
            softness={0.7}
            lineStyle="dashed"
            strokeWidth={1.5}
            speed={1}
            bounce={0.3}
            selection
            labels
            color="#4d9fff"
            align="center"
            draggable
            sweep
            className="font-heading"
          />
        </h1>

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
