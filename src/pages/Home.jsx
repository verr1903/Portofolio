import Hero from "../components/sections/Hero"
import About from "../components/sections/About"
import Projects from "../components/sections/Projects"
import Credentials from "../components/sections/Credentials"
import Contact from "../components/sections/Contact"
import StickySection from "../components/layout/StickySection"
import SectionReveal from "../components/layout/SectionReveal"
import SectionDivider from "../components/layout/SectionDivider"
import useSEO from "../hooks/useSEO"

/**
 * Home — Halaman utama (/).
 *
 * Layout:
 *  - Hero (parallax scroll-away)
 *  - About (sticky overlap + reveal dari bawah)
 *  - Divider animasi
 *  - Projects (sticky overlap + reveal dari kanan)
 *  - Divider animasi
 *  - Contact (sticky overlap terakhir + reveal dari bawah)
 */
export default function Home() {
  useSEO(
    null,
    "Portofolio pribadi — menampilkan profil, keahlian, dan kumpulan project."
  )

  return (
    <main>
      <Hero />

      <StickySection index={0} roundedTop>
         <SectionDivider />
        <SectionReveal direction="up" offset={80}>
          <About />
        </SectionReveal>
      </StickySection>

      <StickySection index={1} roundedTop>
        <SectionDivider />
        <SectionReveal direction="up" offset={60}>
          <Projects />
        </SectionReveal>
      </StickySection>

      <StickySection index={2} roundedTop>
        <SectionDivider />
        <SectionReveal direction="up" offset={60}>
          <Credentials />
        </SectionReveal>
      </StickySection>

      <StickySection index={3} roundedTop isLast>
        <SectionDivider />
        <SectionReveal direction="up" offset={60}>
          <Contact />
        </SectionReveal>
      </StickySection>
    </main>
  )
}
