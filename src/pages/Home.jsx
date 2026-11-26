import Hero from "../components/sections/Hero"
import About from "../components/sections/About"
import Projects from "../components/sections/Projects"
import Contact from "../components/sections/Contact"
import StickySection from "../components/layout/StickySection"

/**
 * Home — Halaman utama (/).
 * Semua section utama lengkap (Fase 3–6).
 * Overlapping sticky layout diterapkan pada Tentang, Project, Kontak (Fase 7).
 */
export default function Home() {
  return (
    <main>
      {/* Hero — tidak sticky, biarkan scroll normal */}
      <Hero />

      {/* Section Tentang, Project, Kontak — overlapping sticky */}
      <StickySection index={0} roundedTop={true}>
        <About />
      </StickySection>

      <StickySection index={1} roundedTop={true}>
        <Projects />
      </StickySection>

      <StickySection index={2} roundedTop={true} isLast>
        <Contact />
      </StickySection>
    </main>
  )
}
