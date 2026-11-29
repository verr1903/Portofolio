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

## Sedang dikerjakan
(tidak ada — semua fase selesai)

## Keputusan dan Catatan
- Framework: Vite + React (JSX)
- Styling: Tailwind CSS v4 dengan @tailwindcss/vite plugin
- Font heading: Space Grotesk (600-700)
- Font body: Inter (400-500)
- Ikon: lucide-react (+ custom SVG untuk LinkedIn)
- Animasi: framer-motion
- Routing: react-router-dom (BrowserRouter, 3 rute)
- Palet: bg #2B2D31, teks #D9DADC, aksen #4D9FFF
- Token warna: @theme di src/styles/index.css
- Komponen UI: Button, Chip, Skeleton, ImageWithSkeleton, MaskedText, MagneticWrap, ScrollIndicator
- Layout: Navbar (scroll hide/show, hamburger), Footer, PageTransition, ScrollToTop, StickySection
- Sections: Hero, About, Projects, Contact
- Project: ProjectCard (hover effects), ProjectGrid (stagger)
- Pages: Home, ProjectDetail (parallax, fitur, galeri, prev/next), NotFound
- Hooks: useReducedMotionSafe, useSEO
- Overlapping: StickySection wrapper (scale/dim, rounded-t, shadow)
- SEO: useSEO per halaman, OG meta, favicon, lang="id"
- Aksesibilitas: aria-label, aria-expanded, semantic HTML, focus-visible, touch 44px
- Magnetic: MagneticWrap pada tombol hero
- Semua gambar: SVG placeholder (siap diganti WebP asli)
- DEPLOY.md: panduan lengkap ganti data dan deploy ke Vercel

## Placeholder yang Belum Diganti
- Foto profil (public/images/profile.webp)
- Nomor WhatsApp (src/data/contact.js)
- Alamat email (src/data/contact.js)
- URL LinkedIn (src/data/contact.js)
- Data project asli (src/data/projects.js) — 3 project dummy
- Nama lengkap (src/components/sections/Hero.jsx)
- Peran/jabatan (src/components/sections/Hero.jsx)
- Kalimat pitch (src/components/sections/Hero.jsx)
- Paragraf "Tentang Saya" (src/components/sections/About.jsx)
- Daftar keahlian (src/components/sections/About.jsx)
- Logo/inisial navbar (src/components/layout/Navbar.jsx)
- Gambar Open Graph (public/images/og-image.webp)
- Screenshot project (public/images/projects/*/*)

Lihat DEPLOY.md untuk panduan lengkap mengganti semua placeholder.
