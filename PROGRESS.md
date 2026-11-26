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
- [ ] Fase 10: Konten asli dan deploy

## Sedang dikerjakan
(tidak ada)

## Keputusan dan Catatan
- Framework: Vite + React (JSX)
- Styling: Tailwind CSS v4 dengan @tailwindcss/vite plugin
- Font heading: Space Grotesk (600-700)
- Font body: Inter (400-500)
- Ikon: lucide-react
- Animasi: framer-motion
- Routing: react-router-dom
- Palet: bg #2B2D31, teks #D9DADC, aksen #4D9FFF
- Token warna didefinisikan via @theme di src/styles/index.css
- Komponen UI: Button (fill sweep + tap), Chip, Skeleton, ImageWithSkeleton, MaskedText
- Data: 3 project dummy di projects.js, kontak placeholder di contact.js
- Layout: Navbar (scroll hide/show, hamburger mobile), Footer (ikon sosial), PageTransition (AnimatePresence), ScrollToTop
- Pages: Home (placeholder sections), ProjectDetail (placeholder), NotFound (404)
- Routing: BrowserRouter, 3 rute (/, /projects/:slug, *)
- Ikon LinkedIn: custom SVG inline (lucide tidak punya ikon brand)
- Hero: MaskedText pada nama + peran, fade-up pitch + tombol, ScrollIndicator bounce
- MaskedText mendukung prop `style` untuk clamp font-size
- About: foto parallax (useScroll+useTransform), glow di belakang foto, skeleton shimmer, 16 chip keahlian, fade-up reveal
- About menghormati prefers-reduced-motion (parallax dimatikan)
- ProjectCard: hover y:-8, border aksen, glow, gambar zoom 1.06, overlay "Lihat Detail" slide-up, tap feedback
- ProjectGrid: stagger reveal, grid 1/2/3 kolom (mobile/tablet/desktop)
- Projects section: heading MaskedText + ProjectGrid dari data projects.js
- Contact section: 3 tombol besar (WA, Email, LinkedIn) dari contact.js, hover y:-6, ikon circle, stagger reveal
- Kontak konsisten di 3 tempat: section Kontak, Navbar (tombol CTA), Footer (ikon sosial)
- StickySection wrapper: position sticky, z-index bertingkat, scale 1→0.95 + opacity 1→0.6, rounded-t 32/48px, shadow
- Overlapping: section tidak dimodifikasi, hanya dibungkus StickySection di Home.jsx
- StickySection menghormati prefers-reduced-motion (scale/opacity statis)
- ProjectDetail: tombol kembali, MaskedText judul, meta (tahun+peran), chips, HeroImage parallax+skeleton, deskripsi, fitur (CheckCircle), galeri grid, CTA (Live Demo + Source Code), navigasi prev/next
- HeroImage: parallax useScroll/useTransform, reduced-motion safe, rounded-3xl, border
- Document title diperbarui per project
- useSEO hook: update document title, meta description, OG title/desc per halaman
- useReducedMotionSafe hook: wrapper di atas useReducedMotion
- MagneticWrap: efek magnetic pada tombol hero (strength 0.25), reduced-motion safe
- Favicon: SVG custom "V" (#4D9FFF di atas #2B2D31), rounded rect
- index.html: lang="id", OG meta, font-display: swap, preconnect fonts
- Semua section punya aria-label/id semantik
- Navbar: aria-label, aria-expanded, min touch target 44px
- Footer: aria-label pada semua tautan sosial
- Contact: aria-label pada setiap tombol
- Button: min-h/min-w 44px, focus-visible ring accent
- ImageWithSkeleton: loading="lazy", alt text wajib
- App.jsx berisi router dengan Navbar + Footer wrapping semua halaman

## Placeholder yang Belum Diganti
- Foto profil
- Nomor WhatsApp
- Alamat email
- URL LinkedIn
- Data project asli (judul, deskripsi, gambar, link live demo)
- Nama lengkap dan peran/jabatan
- Kalimat pitch
- Paragraf "Tentang Saya"
- Daftar keahlian
- Gambar Open Graph
