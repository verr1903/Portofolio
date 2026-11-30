import { useRef } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion"
import MaskedText from "../ui/MaskedText"
import HalftoneReveal from "../ui/HalftoneReveal"
import Chip from "../ui/Chip"

const easeSmooth = [0.22, 1, 0.36, 1]

// Daftar keahlian berdasarkan CV
const skills = [
  "Laravel", "CodeIgniter", "WordPress", "Python",
  "React", "Kotlin", "Docker", "MySQL",
  "Web Development", "System Analysis", "REST API",
  "Machine Learning", "Deep Learning", "Generative AI", "Git",
]

// Variants untuk reveal saat scroll
const fadeUpVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeSmooth,
      delay: i * 0.05,
    },
  }),
}

export default function About() {
  const imgRef = useRef(null)
  const prefersReduced = useReducedMotion()

  // Parallax pada foto
  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])

  return (
    <section
      id="tentang"
      className="relative bg-bg-primary pt-12 md:pt-1 pb-1 md:pb-12 px-6 md:px-12"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section heading */}
        <MaskedText
          as="h2"
          className="text-3xl md:text-5xl font-heading font-bold mb-16 text-center"
        >
          Tentang Saya
        </MaskedText>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Foto profil dengan parallax */}
          <motion.div
            ref={imgRef}
            className="relative mx-auto lg:mx-0 w-full max-w-sm"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: easeSmooth }}
          >
            {/* Glow aksen di belakang foto */}
            <div
              className="absolute -inset-4 rounded-3xl bg-glow-accent blur-2xl opacity-40"
              aria-hidden="true"
            />
            <div
              className="relative overflow-hidden rounded-2xl border border-border-subtle aspect-[4/5]"
              style={{ height: "120%", marginRight: "-150px" }}
              role="img"
              aria-label="Foto profil — Verry Adrian"
            >
              <motion.div
                style={{ y: prefersReduced ? 0 : imgY }}
                className="w-full h-[110%]"
              >
                <HalftoneReveal
                  src="/images/erasebg-transformed.png"
                  mode="mono"
                  shape="dot"
                  cellSize={6}
                  angle={63}
                  inkColor="#171717"
                  paperColor="#FFFFFF"
                  revealRadius={160}
                  accentColor="#B89552"
                  reverse
                  className="w-full h-full"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Teks dan keahlian */}
          <div style={{
            marginLeft: "-50px"
          }}>
            {/* Paragraf profil */}
            <motion.p
              className="text-text-secondary text-base md:text-lg leading-relaxed mb-4"
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              Halo! Saya lulusan D4 Teknik Informatika{' '}
              <span className="text-text-primary font-medium">Politeknik Caltex Riau</span>{' '}
              yang berfokus membangun aplikasi dan sistem digital yang rapi, fungsional, dan mudah digunakan.
            </motion.p>

            <motion.p
              className="text-text-secondary text-base md:text-lg leading-relaxed mb-6"
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              custom={0.1}
            >
              Saya senang mengubah ide dan kebutuhan bisnis menjadi solusi nyata, mulai dari pengembangan web, integrasi data, AI, hingga aplikasi mobile. Terbuka untuk kolaborasi, proyek baru, maupun peluang karier di bidang teknologi.
            </motion.p>

            {/* Daftar keahlian */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.p
                className="text-sm text-text-secondary uppercase tracking-widest mb-4 font-medium"
                variants={fadeUpVariant}
              >
                Tech Stack
              </motion.p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <motion.div
                    key={skill}
                    variants={fadeUpVariant}
                    custom={i}
                  >
                    <Chip>{skill}</Chip>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
