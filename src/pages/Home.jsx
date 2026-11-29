import Hero from "../components/sections/Hero"
import About from "../components/sections/About"
import Projects from "../components/sections/Projects"
import Contact from "../components/sections/Contact"
import ParallaxSection from "../components/layout/ParallaxSection"
import useSEO from "../hooks/useSEO"

/**
 * Home — Halaman utama (/).
 *
 * Layout:
 *  - Hero (parallax GSAP saat scroll)
 *  - About (parallax GSAP)
 *  - Projects (parallax GSAP)
 *  - Contact (parallax GSAP)
 */
export default function Home() {
  useSEO(
    null,
    "Portofolio pribadi — menampilkan profil, keahlian, dan kumpulan project."
  )

  return (
    <main>
      <Hero />

      <ParallaxSection speed={0.45}>
        <About />
      </ParallaxSection>

      <ParallaxSection speed={0.45}>
        <Projects />
      </ParallaxSection>

      <ParallaxSection speed={0.35}>
        <Contact />
      </ParallaxSection>
    </main>
  )
}
