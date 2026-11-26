import { motion } from "framer-motion"
import ProjectCard from "./ProjectCard"

/**
 * ProjectGrid — Grid responsif untuk project cards.
 * Desktop: 3 kolom, tablet: 2 kolom, mobile: 1 kolom.
 * Cards muncul berurutan dengan stagger saat masuk viewport.
 */
export default function ProjectGrid({ projects }) {
  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.12 },
        },
      }}
    >
      {projects.map((project, i) => (
        <ProjectCard key={project.slug} project={project} index={i} />
      ))}
    </motion.div>
  )
}
