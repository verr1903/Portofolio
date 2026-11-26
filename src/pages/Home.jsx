import Hero from "../components/sections/Hero"
import About from "../components/sections/About"
import Projects from "../components/sections/Projects"
import MaskedText from "../components/ui/MaskedText"

/**
 * Home — Halaman utama (/).
 * Hero (Fase 3), About (Fase 4), Projects (Fase 5) sudah lengkap.
 */
export default function Home() {
  return (
    <main>
      {/* Hero — Fase 3 */}
      <Hero />

      {/* Tentang Saya — Fase 4 */}
      <About />

      {/* Project — Fase 5 */}
      <Projects />

      {/* Kontak placeholder — Fase 6 */}
      <section
        id="kontak"
        className="min-h-[60vh] flex items-center justify-center px-6 md:px-12"
      >
        <div className="text-center">
          <MaskedText
            as="h2"
            className="text-3xl md:text-4xl font-heading font-bold"
          >
            Kontak
          </MaskedText>
          <p className="text-text-secondary mt-4">
            Placeholder — akan diisi pada Fase 6.
          </p>
        </div>
      </section>
    </main>
  )
}
