import { useParams, Link } from "react-router-dom"
import projects from "../data/projects"
import NotFound from "./NotFound"
import MaskedText from "../components/ui/MaskedText"
import Chip from "../components/ui/Chip"
import Button from "../components/ui/Button"
import { ArrowLeft } from "lucide-react"

/**
 * ProjectDetail — Halaman detail project (/projects/:slug).
 * Template lengkap akan diisi pada Fase 8.
 */
export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) return <NotFound />

  return (
    <main className="min-h-screen pt-24 pb-16 px-6 md:px-12 max-w-[1200px] mx-auto">
      {/* Back button */}
      <Link
        to="/#project"
        className="inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors mb-8 group"
      >
        <ArrowLeft
          size={18}
          className="group-hover:-translate-x-1 transition-transform"
        />
        <span className="text-sm">Kembali ke Project</span>
      </Link>

      {/* Title */}
      <MaskedText
        as="h1"
        className="text-4xl md:text-5xl font-heading font-bold leading-tight"
        triggerOnView={false}
      >
        {project.title}
      </MaskedText>

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-3 mt-4">
        <span className="text-text-secondary text-sm">{project.year}</span>
        <span className="text-border-subtle">•</span>
        <span className="text-text-secondary text-sm">{project.role}</span>
      </div>

      {/* Tech stack chips */}
      <div className="flex flex-wrap gap-2 mt-4">
        {project.techStack.map((tech) => (
          <Chip key={tech}>{tech}</Chip>
        ))}
      </div>

      {/* Description placeholder */}
      <div className="mt-8 max-w-3xl">
        <p className="text-text-secondary leading-relaxed">
          {project.description}
        </p>
        <p className="text-text-secondary mt-4 text-sm italic">
          Halaman detail lengkap akan diisi pada Fase 8.
        </p>
      </div>

      {/* CTA */}
      <div className="flex flex-wrap gap-4 mt-8">
        <Button
          variant="primary"
          icon
          href={project.liveUrl}
          external
          aria-label={`Lihat demo ${project.title}`}
        >
          Live Demo
        </Button>
        {project.sourceUrl && (
          <Button
            variant="secondary"
            href={project.sourceUrl}
            external
            aria-label={`Lihat kode sumber ${project.title}`}
          >
            Source Code
          </Button>
        )}
      </div>
    </main>
  )
}
