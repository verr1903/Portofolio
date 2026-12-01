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
      className="relative bg-bg-primary pt-16 pb-20 md:pt-1 md:pb-36 px-5 md:px-12"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section heading */}
        <MaskedText
          as="h2"
          className="text-3xl md:text-5xl font-heading font-bold mb-4 text-center"
        >
          Project
        </MaskedText>

        <p className="text-text-secondary text-sm md:text-base text-center max-w-2xl mx-auto mb-8 md:mb-12">
          Berikut merupakan beberapa project yang pernah saya kerjakan:
        </p>

        {/* Grid */}
        <ProjectGrid projects={projects} />
      </div>
    </section>
  )
}
