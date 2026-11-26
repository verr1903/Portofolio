import Button from "./components/ui/Button"
import Chip from "./components/ui/Chip"
import Skeleton from "./components/ui/Skeleton"
import ImageWithSkeleton from "./components/ui/ImageWithSkeleton"
import MaskedText from "./components/ui/MaskedText"
import projects from "./data/projects"
import { contact } from "./data/contact"

/**
 * Halaman uji sementara — Fase 1
 * Akan dihapus atau diganti pada Fase 2.
 */
function App() {
  return (
    <main className="min-h-screen px-6 py-12 md:px-12 max-w-[1200px] mx-auto space-y-16">
      {/* === MaskedText === */}
      <section>
        <p className="text-text-secondary text-xs uppercase tracking-widest mb-4">
          MaskedText
        </p>
        <MaskedText
          as="h1"
          className="text-5xl md:text-7xl font-bold font-heading leading-tight"
          triggerOnView={false}
        >
          Selamat Datang di Portofolio
        </MaskedText>
        <MaskedText
          as="h2"
          className="text-2xl md:text-3xl font-heading font-semibold mt-4 text-accent"
          triggerOnView={false}
          delay={0.4}
        >
          Full-stack Developer
        </MaskedText>
      </section>

      {/* === Button === */}
      <section>
        <p className="text-text-secondary text-xs uppercase tracking-widest mb-4">
          Button
        </p>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary" icon>
            Lihat Project
          </Button>
          <Button variant="secondary">Hubungi Saya</Button>
          <Button
            variant="primary"
            href={contact.whatsapp.url}
            external
            aria-label={contact.whatsapp.ariaLabel}
          >
            WhatsApp
          </Button>
          <Button variant="secondary" href={contact.email.url}>
            Email
          </Button>
        </div>
      </section>

      {/* === Chip === */}
      <section>
        <p className="text-text-secondary text-xs uppercase tracking-widest mb-4">
          Chip
        </p>
        <div className="flex flex-wrap gap-2">
          {projects[0].techStack.map((tech) => (
            <Chip key={tech}>{tech}</Chip>
          ))}
        </div>
      </section>

      {/* === Skeleton === */}
      <section>
        <p className="text-text-secondary text-xs uppercase tracking-widest mb-4">
          Skeleton
        </p>
        <div className="space-y-3 max-w-md">
          <Skeleton width="100%" height="180px" borderRadius="16px" />
          <Skeleton width="60%" height="1.25rem" />
          <Skeleton width="90%" height="0.875rem" />
          <div className="flex gap-2">
            <Skeleton width="60px" height="24px" borderRadius="9999px" />
            <Skeleton width="80px" height="24px" borderRadius="9999px" />
            <Skeleton width="50px" height="24px" borderRadius="9999px" />
          </div>
        </div>
      </section>

      {/* === ImageWithSkeleton === */}
      <section>
        <p className="text-text-secondary text-xs uppercase tracking-widest mb-4">
          ImageWithSkeleton
        </p>
        <div className="max-w-lg rounded-2xl overflow-hidden border border-border-subtle">
          <ImageWithSkeleton
            src="https://placehold.co/800x500/2B2D31/4D9FFF?text=Project+Thumbnail"
            alt="Contoh thumbnail project"
            aspectRatio="16/10"
          />
        </div>
      </section>

      {/* === Data Check === */}
      <section>
        <p className="text-text-secondary text-xs uppercase tracking-widest mb-4">
          Data ({projects.length} project)
        </p>
        <div className="space-y-3">
          {projects.map((p) => (
            <div
              key={p.slug}
              className="p-4 rounded-2xl bg-surface-card border border-border-subtle"
            >
              <h3 className="font-heading font-semibold">{p.title}</h3>
              <p className="text-text-secondary text-sm mt-1">
                {p.shortDescription}
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {p.techStack.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* === Kontak === */}
      <section>
        <p className="text-text-secondary text-xs uppercase tracking-widest mb-4">
          Kontak
        </p>
        <ul className="text-sm text-text-secondary space-y-1">
          {Object.values(contact).map((c) => (
            <li key={c.label}>
              {c.label}:{" "}
              <a href={c.url} className="text-accent underline">
                {c.url}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default App
