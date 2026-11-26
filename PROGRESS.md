# Progress Portofolio

## Status Fase
- [x] Fase 0: Setup proyek
- [x] Fase 1: Data dan komponen dasar
- [x] Fase 2: Layout dan routing
- [x] Fase 3: Section Hero
- [x] Fase 4: Section Tentang Saya
- [x] Fase 5: Section Project (card)
- [x] Fase 6: Section Kontak
- [x] Fase 7: Overlapping section
- [x] Fase 8: Halaman detail project
- [x] Fase 9: Polish
- [x] Fase 10: Konten asli dan deploy
- [x] Ekstra: TechText Blueprint Interactive (React Bits) pada nama Hero
- [x] Ekstra: Navbar Dynamic Island (Mobile & Desktop) dengan morphing pill & backdrop blur
- [x] Ekstra: WebGL Particles Background (React Bits) interaktif (parallax, drift, clickBurst)

## Sedang dikerjakan
(selesai — siap uji coba lokal dan deploy)

## Keputusan dan Catatan
- Framework: Vite + React (JSX)
- Styling: Tailwind CSS v4 dengan @tailwindcss/vite plugin
- Font heading: Space Grotesk (600-700)
- Font body: Inter (400-500)
- Ikon: lucide-react (+ custom SVG untuk LinkedIn)
- Animasi: framer-motion + Canvas 2D (TechText) + WebGL2 (Particles)
- Routing: react-router-dom (BrowserRouter, 3 rute)
- Palet: bg #2B2D31, teks #D9DADC, aksen #4D9FFF
- Token warna: @theme di src/styles/index.css
- Komponen UI: Button, Chip, Skeleton, ImageWithSkeleton, MaskedText, MagneticWrap, ScrollIndicator, TechText, Particles
- Layout: Dynamic Island Navbar (floating morphing pill, active indicator, mobile island sheet), Footer, PageTransition, ScrollToTop, StickySection (backdrop blur & scale/dim)
- Background: WebGL2 Particles (650 partikel, glow 0.9, twinkle, drift down, parallax hover, clickBurst)
- Sections: Hero, About, Projects, Contact
- Project: ProjectCard (hover effects), ProjectGrid (stagger)
- Pages: Home, ProjectDetail (parallax, fitur, galeri, prev/next), NotFound
- Hooks: useReducedMotionSafe, useSEO
- Overlapping: StickySection wrapper (scale/dim, rounded-t, shadow, frosted backdrop)
- SEO: useSEO per halaman, OG meta, favicon, lang="id"
- Aksesibilitas: aria-label, aria-expanded, semantic HTML, focus-visible, touch 44px
- Magnetic: MagneticWrap pada tombol hero
- DEPLOY.md: panduan lengkap ganti data dan deploy ke Vercel

## Placeholder yang Belum Diganti
- Foto profil (public/images/profile.webp)
- URL LinkedIn (src/data/contact.js) — WhatsApp & Email sudah diisi
- Data project asli (src/data/projects.js) — 3 project dummy
- Kalimat pitch / bio tambahan (src/components/sections/About.jsx)
- Paragraf "Tentang Saya" (src/components/sections/About.jsx)
- Daftar keahlian (src/components/sections/About.jsx)
- Logo/inisial navbar (src/components/layout/Navbar.jsx)
- Gambar Open Graph (public/images/og-image.webp)
- Screenshot project (public/images/projects/*/*)

Lihat DEPLOY.md untuk panduan lengkap mengganti semua placeholder.
