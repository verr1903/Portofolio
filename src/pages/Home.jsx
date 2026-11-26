import Hero from "../components/sections/Hero"
import About from "../components/sections/About"
import Projects from "../components/sections/Projects"
import Contact from "../components/sections/Contact"

/**
 * Home — Halaman utama (/).
 * Semua section utama sudah lengkap (Fase 3–6).
 */
export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Contact />
    </main>
  )
}
