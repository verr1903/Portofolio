import MaskedText from "../components/ui/MaskedText"
import Button from "../components/ui/Button"

/**
 * Home — Halaman utama (/).
 * Section-section akan diisi pada Fase 3–7.
 */
export default function Home() {
  return (
    <main>
      {/* Hero placeholder */}
      <section
        id="hero"
        className="min-h-screen flex flex-col items-center justify-center px-6 md:px-12 text-center"
      >
        <MaskedText
          as="h1"
          className="text-5xl md:text-7xl font-heading font-bold leading-tight"
          triggerOnView={false}
        >
          Nama Lengkap
        </MaskedText>
        <MaskedText
          as="p"
          className="text-xl md:text-2xl text-accent font-heading font-semibold mt-4"
          triggerOnView={false}
          delay={0.3}
        >
          Full-stack Developer
        </MaskedText>
        <p className="text-text-secondary mt-6 max-w-md">
          Placeholder hero — akan diisi pada Fase 3.
        </p>
        <div className="flex gap-4 mt-8">
          <Button variant="primary" icon href="#project">
            Lihat Project
          </Button>
          <Button variant="secondary" href="#kontak">
            Hubungi Saya
          </Button>
        </div>
      </section>

      {/* Tentang placeholder */}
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

      {/* Project placeholder */}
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

      {/* Kontak placeholder */}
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
