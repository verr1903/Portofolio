import MaskedText from "../ui/MaskedText"
import ProjectGrid from "../project/ProjectGrid"
import projects from "../../data/projects"

/**
 * Projects — Section grid project di halaman utama.
 */
export default function Projects() {
  return (
    <section
      id="project"
      className="relative bg-bg-primary py-24 md:py-32 px-6 md:px-12"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section heading */}
        <MaskedText
          as="h2"
          className="text-3xl md:text-5xl font-heading font-bold mb-16 text-center"
        >
          Project
        </MaskedText>

        {/* Grid */}
        <ProjectGrid projects={projects} />
      </div>
    </section>
  )
}
