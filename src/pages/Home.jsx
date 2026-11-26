import Hero from "../components/sections/Hero"
import MaskedText from "../components/ui/MaskedText"

/**
 * Home — Halaman utama (/).
 * Hero sudah lengkap (Fase 3). Section lainnya masih placeholder.
 */
export default function Home() {
  return (
    <main>
      {/* Hero — Fase 3 */}
      <Hero />

      {/* Tentang placeholder — Fase 4 */}
      <section
        id="tentang"
        className="min-h-[60vh] flex items-center justify-center px-6 md:px-12"
      >
        <div className="text-center">
          <MaskedText
            as="h2"
            className="text-3xl md:text-4xl font-heading font-bold"
          >
            Tentang Saya
          </MaskedText>
          <p className="text-text-secondary mt-4">
            Placeholder — akan diisi pada Fase 4.
          </p>
        </div>
      </section>

      {/* Project placeholder — Fase 5 */}
      <section
        id="project"
        className="min-h-[60vh] flex items-center justify-center px-6 md:px-12"
      >
        <div className="text-center">
          <MaskedText
            as="h2"
            className="text-3xl md:text-4xl font-heading font-bold"
          >
            Project
          </MaskedText>
          <p className="text-text-secondary mt-4">
            Placeholder — akan diisi pada Fase 5.
          </p>
        </div>
      </section>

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
