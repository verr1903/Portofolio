import Hero from "../components/sections/Hero"
import About from "../components/sections/About"
import Projects from "../components/sections/Projects"
import Contact from "../components/sections/Contact"
import StickySection from "../components/layout/StickySection"
import useSEO from "../hooks/useSEO"

/**
 * Home — Halaman utama (/).
 */
export default function Home() {
  useSEO(
    null,
    "Portofolio pribadi — menampilkan profil, keahlian, dan kumpulan project."
  )

  return (
    <main>
      <Hero />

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
