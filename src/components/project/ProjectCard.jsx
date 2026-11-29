import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import ImageWithSkeleton from "../ui/ImageWithSkeleton"
import Chip from "../ui/Chip"

const easeSmooth = [0.22, 1, 0.36, 1]

/**
 * ProjectCard — Card project dengan hover effects:
 * - Card naik 8px (y: -8)
 * - Border berubah ke aksen
 * - Glow aksen halus
 * - Gambar zoom pelan (scale 1 → 1.06)
 * - Label "Lihat Detail" muncul dari bawah
 * - Tap feedback pada perangkat sentuh
 */
export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.6,
            ease: easeSmooth,
            delay: index * 0.1,
          },
        },
      }}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="group block rounded-2xl overflow-hidden bg-surface-card border border-border-subtle
                   transition-all duration-500 hover:border-accent/40 hover:shadow-[0_0_30px_rgba(184,149,82,0.18)]
                   focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        aria-label={`Lihat detail project ${project.title}`}
      >
        <motion.div
          whileHover={{ y: -8 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
          {/* Thumbnail */}
          <div className="relative overflow-hidden">
            <motion.div
              className="transition-transform duration-700 ease-out"
              whileHover={{ scale: 1.06 }}
            >
              <ImageWithSkeleton
                src={project.thumbnail}
                alt={`Screenshot ${project.title}`}
                aspectRatio="16/10"
                className="w-full"
              />
            </motion.div>

            {/* "Lihat Detail" overlay — slides up on hover */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-transparent
                         flex items-end justify-end p-4
                         opacity-0 group-hover:opacity-100 transition-opacity duration-400"
              aria-hidden="true"
            >
              <span
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent
                           translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                style={{ transitionTimingFunction: `cubic-bezier(${easeSmooth})` }}
              >
                Lihat Detail
                <ArrowUpRight size={16} />
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-5 md:p-6">
            <h3 className="font-heading font-semibold text-lg md:text-xl text-text-primary mb-2 line-clamp-1">
              {project.title}
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">
              {project.shortDescription}
            </p>

            {/* Tech stack chips — max 4 */}
            <div className="flex flex-wrap gap-2">
              {project.techStack.slice(0, 4).map((tech) => (
                <Chip key={tech}>{tech}</Chip>
              ))}
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}
