import { motion } from "framer-motion"
import ProjectCard from "./ProjectCard"
import InfiniteCarousel from "../ui/InfiniteCarousel"

const easeSmooth = [0.22, 1, 0.36, 1]

/**
 * ProjectGrid — Carousel responsif 3 kartu (desktop) / 2 (tablet) / 1 (mobile)
 * untuk project cards dengan panah samping dan infinite loop.
 */
export default function ProjectGrid({ projects }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: easeSmooth }}
    >
      <InfiniteCarousel
        items={projects}
        ariaLabel="Daftar project portofolio"
        renderItem={(project) => <ProjectCard project={project} />}
      />
    </motion.div>
  )
}
