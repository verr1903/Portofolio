# PRD: Website Portofolio Pribadi

Dokumen ini ditulis untuk diberikan ke Antigravity sebagai acuan pembuatan website. Bagian bertanda [ASUMSI] adalah keputusan default yang boleh diubah. Bagian bertanda [ISI] adalah data pribadi yang harus diganti dengan data asli.

## 1. Ringkasan

Website portofolio satu pemilik (single-owner) yang menampilkan profil, keahlian, dan kumpulan project. Website bersifat statis penuh: tanpa backend, tanpa database, di-deploy ke Vercel. Fokus utama ada pada kesan visual: animasi halus, tema gelap, dan interaksi yang terasa premium.

- Bahasa website: Bahasa Indonesia
- Stack: React.js, hosting Vercel, tanpa database
- Kontak: WhatsApp, Email (mailto), LinkedIn
- Konten project: card di halaman utama, halaman detail per project dengan keterangan dan link live demo

## 2. Tujuan dan Non-Tujuan

### Tujuan
- Menampilkan identitas profesional dan project secara meyakinkan dalam satu kunjungan singkat.
- Memudahkan recruiter atau klien menghubungi pemilik dalam satu klik (WhatsApp, Email, LinkedIn).
- Memberi kesan visual yang kuat lewat animasi, tanpa mengorbankan kecepatan dan keterbacaan.
- Mudah diperbarui: menambah project baru cukup dengan menambah satu objek data.

### Non-Tujuan
- Tidak ada login, dashboard admin, CMS, atau database.
- Tidak ada form kontak (email hanya lewat link mailto:).
- Tidak ada blog dan tidak ada multi-bahasa.

## 3. Target Pengguna
- Recruiter dan HRD yang menilai kandidat developer.
- Calon klien yang mencari jasa pembuatan website.
- Sesama developer atau rekan kerja yang ingin melihat karya.

Pengguna membuka dari desktop maupun HP, jadi desain wajib responsif (mobile first).

## 4. Tech Stack
- Framework: React.js dengan Vite [ASUMSI]
- Bahasa: JavaScript (JSX) [ASUMSI], boleh TypeScript jika Antigravity lebih nyaman
- Routing: React Router (dua rute: / dan /projects/:slug)
- Styling: Tailwind CSS [ASUMSI], dengan design token di konfigurasi Tailwind
- Animasi: Framer Motion (framer-motion) untuk sebagian besar animasi; CSS murni untuk shimmer
- Ikon: lucide-react atau react-icons [ASUMSI]
- Data: file statis src/data/projects.js (tanpa database, tanpa API)
- Hosting: Vercel (deploy dari repo GitHub)

## 5. Design System

### 5.1 Palet Warna
Hanya tiga warna utama yang boleh dipakai. Variasi (hover, border, permukaan card) dibuat dari tiga warna ini dengan opacity atau color-mix, bukan warna baru.

- Background utama: #2B2D31
- Teks dan elemen terang: #D9DADC
- Aksen (tombol utama, link, highlight, fokus): #4D9FFF

Turunan yang diperbolehkan:
- Permukaan card: #D9DADC dengan opacity 4% sampai 8% di atas background
- Border halus: #D9DADC dengan opacity 10% sampai 15%
- Teks sekunder: #D9DADC dengan opacity 65% sampai 70%
- Glow aksen: #4D9FFF dengan opacity 20% sampai 35%

Kontras teks #D9DADC di atas #2B2D31 sudah memenuhi standar keterbacaan. Teks di atas tombol aksen #4D9FFF memakai #2B2D31.

### 5.2 Tipografi [ASUMSI]
- Heading: Space Grotesk atau Sora (bobot 600 sampai 700)
- Body: Inter (bobot 400 sampai 500)
- Heading hero berukuran besar (clamp 3rem sampai 7rem) agar efek masking text terlihat dramatis.

### 5.3 Spasi dan Layout
- Lebar konten maksimum 1200px, padding horizontal 24px (mobile) dan 48px (desktop).
- Radius card 16px sampai 24px.
- Breakpoint: 640px, 768px, 1024px, 1280px.

## 6. Struktur Halaman

### 6.1 Halaman Utama (/)
Susunan section dari atas ke bawah. Section 2 sampai 4 memakai efek overlapping (lihat bagian 7.1).

1. Navbar (fixed): logo atau inisial, tautan anchor (Tentang, Project, Kontak), tombol kontak. Pada mobile menjadi menu hamburger.
2. Hero: sapaan, nama [ISI], peran [ISI], satu kalimat pitch, dua tombol (Lihat Project dan Hubungi Saya), indikator scroll.
3. Tentang Saya: foto [ISI], paragraf singkat, daftar keahlian (tech stack) berupa chip atau ikon.
4. Project: grid card project (lihat bagian 8).
5. Kontak: ajakan singkat dan tiga tombol besar: WhatsApp, Email, LinkedIn.
6. Footer: hak cipta dan tautan ulang ke tiga kontak.

### 6.2 Halaman Detail Project (/projects/:slug)
- Tombol kembali ke daftar project.
- Judul project, tahun [ISI], peran, dan tech stack.
- Gambar utama (dengan parallax ringan dan skeleton shimmer saat memuat).
- Deskripsi project: latar belakang, fitur utama, tantangan atau hasil.
- Galeri screenshot tambahan (opsional per project).
- Tombol utama Live Demo (membuka tab baru) dan tombol opsional Source Code jika ada.
- Navigasi ke project sebelumnya atau berikutnya.
- Jika slug tidak ditemukan, tampilkan halaman 404 bergaya sama dengan tombol kembali ke beranda.

## 7. Spesifikasi Animasi
Semua animasi memakai easing halus (misalnya cubic-bezier(0.22, 1, 0.36, 1)) dan durasi 0.4 sampai 0.9 detik kecuali dinyatakan lain. Hanya animasikan properti transform dan opacity agar performa tetap 60fps.

### 7.1 Overlapping Section
- Section Tentang, Project, dan Kontak ditumpuk dengan position: sticky; top: 0, sehingga section berikutnya naik menimpa section sebelumnya saat di-scroll.
- Section yang tertimpa sedikit mengecil (scale 1 menjadi 0.95) dan meredup (opacity atau overlay gelap) memakai useScroll dan useTransform dari Framer Motion.
- Section yang menimpa memiliki sudut atas melengkung (radius 32px sampai 48px) dan bayangan tipis ke atas agar tumpukan terlihat jelas.
- Pastikan tidak ada overflow: hidden pada elemen induk sticky yang merusak efek.

### 7.2 Masking Text Animation
- Dipakai pada heading hero dan judul tiap section.
- Setiap baris atau kata dibungkus kontainer dengan overflow: hidden; teks di dalamnya bergerak dari y: 110% ke y: 0 sehingga tampak terungkap dari balik topeng.
- Antar baris atau kata diberi stagger 0.06 sampai 0.1 detik.
- Judul section dipicu saat masuk viewport (whileInView, once: true); hero berjalan otomatis saat halaman dimuat.
- Buat komponen reusable, misalnya <MaskedText as="h1">Teks</MaskedText>.

### 7.3 Button Animation
- Tombol utama: latar #4D9FFF, teks #2B2D31. Saat hover, lapisan isian bergeser dari bawah memenuhi tombol (fill sweep) dan warnanya berbalik; panah atau ikon bergeser ke kanan 4px sampai 6px.
- Efek magnetic (opsional): tombol besar sedikit mengikuti arah kursor dalam radius kecil, memakai useMotionValue dan useSpring.
- Tombol sekunder: outline #D9DADC; saat hover garis bawah atau latar terisi dengan transisi halus.
- Saat ditekan: whileTap={{ scale: 0.96 }}.
- Fokus keyboard: ring #4D9FFF yang jelas terlihat.

### 7.4 Card Hover (Project Card)
- Saat hover: card naik 6px sampai 8px (y: -8), border berubah menjadi #4D9FFF dengan opacity, dan glow aksen halus muncul.
- Gambar di dalam card melakukan zoom pelan (scale 1 menjadi 1.06) di dalam bingkai overflow: hidden.
- Muncul label atau ikon panah "Lihat Detail" yang bergeser masuk dari bawah.
- Pada perangkat sentuh (tanpa hover), efek diganti dengan feedback tap singkat.

### 7.5 Skeleton Shimmer
- Dipakai sebagai placeholder saat gambar project dan foto profil belum selesai dimuat (onLoad), serta saat transisi ke halaman detail.
- Bentuk skeleton mengikuti layout card: kotak gambar, dua baris teks, dan beberapa chip.
- Efek shimmer: gradien miring (#D9DADC dengan opacity rendah) bergerak dari kiri ke kanan berulang setiap 1.5 detik, dibuat dengan CSS keyframes pada background-position atau transform: translateX.
- Setelah gambar siap, skeleton memudar (fade out) dan konten asli memudar masuk (fade in).
- Buat komponen reusable <Skeleton /> dan <ImageWithSkeleton />.

### 7.6 Image Parallax
- Dipakai pada gambar utama di halaman detail, foto di section Tentang, dan latar gambar di hero atau pemisah section [ASUMSI].
- Gambar dibuat sedikit lebih tinggi dari bingkainya (sekitar 120%), lalu digeser vertikal berlawanan dengan arah scroll memakai useScroll({ target, offset }) dan useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]).
- Pada layar kecil, intensitas parallax dikurangi atau dimatikan agar nyaman.

### 7.7 Animasi Pendukung
- Reveal saat scroll: elemen non-teks (card, chip, paragraf) muncul dengan fade dan naik 24px, dengan stagger antar item.
- Transisi halaman: perpindahan antara / dan /projects/:slug memakai AnimatePresence (fade dan slide singkat). Scroll kembali ke atas saat berpindah rute.
- Navbar: menyembunyikan diri saat scroll turun dan muncul lagi saat scroll naik.

### 7.8 Aksesibilitas Animasi
- Hormati prefers-reduced-motion: bila aktif, matikan parallax, magnetic, dan overlapping scale; animasi lain cukup berupa fade sederhana. Gunakan useReducedMotion dari Framer Motion.

## 8. Komponen Project Card dan Data

### 8.1 Isi Card
- Gambar thumbnail (rasio 16:10) dengan skeleton shimmer
- Judul project
- Deskripsi singkat satu sampai dua baris
- Chip tech stack (maksimal 4)
- Seluruh card dapat diklik dan menuju /projects/:slug

### 8.2 Layout Grid
- Desktop: 2 atau 3 kolom, tablet: 2 kolom, mobile: 1 kolom
- Card muncul berurutan dengan stagger saat masuk viewport

### 8.3 Struktur Data
Semua project disimpan di src/data/projects.js. Setiap objek memiliki bentuk berikut:

```js
{
  slug: "nama-project",
  title: "Nama Project",
  shortDescription: "Satu sampai dua kalimat ringkasan.",
  description: "Penjelasan lengkap project.",
  features: ["Fitur 1", "Fitur 2"],
  techStack: ["Laravel", "Tailwind CSS"],
  role: "Full-stack Developer",
  year: "2026",
  thumbnail: "/images/projects/nama-project/thumb.webp",
  images: ["/images/projects/nama-project/1.webp"],
  liveUrl: "https://contoh.com",
  sourceUrl: "" // opsional
}
```

Menambah project baru cukup dengan menambah satu objek ke array ini dan menaruh gambar di folder public/images/projects/.

### 8.4 Contoh Konten Awal [ISI]
Siapkan minimal 3 project sebagai data awal (judul, deskripsi, gambar, link live demo). Jika belum ada, Antigravity boleh membuat data dummy yang jelas ditandai agar mudah diganti.

## 9. Kontak
Tiga tautan harus tampil konsisten di section Kontak, Navbar (tombol), dan Footer.

- WhatsApp: `https://wa.me/62XXXXXXXXXX?text=Halo%2C%20saya%20melihat%20portofolio%20Anda` (format internasional tanpa tanda plus dan tanpa nol di depan) [ISI]
- Email: `mailto:email@contoh.com?subject=Halo%20dari%20Portofolio` [ISI]
- LinkedIn: `https://www.linkedin.com/in/username` [ISI]

Aturan:
- WhatsApp dan LinkedIn dibuka di tab baru dengan target="_blank" dan rel="noopener noreferrer".
- Semua kontak disimpan di satu file konfigurasi src/data/contact.js agar mudah diganti.
- Setiap tautan memiliki aria-label yang jelas.

## 10. Persyaratan Non-Fungsional
- Responsif: nyaman dipakai dari lebar 360px sampai layar desktop lebar.
- Performa: target Lighthouse Performance 90 ke atas di mobile. Gambar memakai format WebP, loading="lazy" untuk gambar di bawah fold, dan ukuran gambar sesuai kebutuhan. Font memakai font-display: swap.
- Aksesibilitas: HTML semantik (header, main, section, footer), alt text pada semua gambar, navigasi keyboard berfungsi, fokus terlihat, target sentuh minimal 44px.
- SEO dasar: judul dan meta description per halaman, Open Graph (gambar pratinjau untuk dibagikan di WhatsApp dan LinkedIn), favicon, lang="id" pada tag html.
- Kompatibilitas: versi terbaru Chrome, Edge, Firefox, Safari, serta Chrome Android dan Safari iOS.

## 11. Deployment ke Vercel
- Repo di GitHub, lalu impor ke Vercel. Preset framework: Vite. Build command npm run build, output directory dist.
- Karena memakai React Router (SPA), tambahkan vercel.json agar refresh pada /projects/:slug tidak menghasilkan 404.
- Tidak ada environment variable dan tidak ada database yang diperlukan.

## 12. Struktur Folder yang Disarankan
```
src/
  components/
    layout/        (Navbar, Footer, PageTransition)
    ui/            (Button, MaskedText, Skeleton, ImageWithSkeleton, Chip)
    sections/      (Hero, About, Projects, Contact)
    project/       (ProjectCard, ProjectGrid)
  pages/           (Home, ProjectDetail, NotFound)
  data/            (projects.js, contact.js)
  hooks/           (useReducedMotionSafe, dll)
  styles/          (index.css, token warna)
public/
  images/
```

## 13. Kriteria Penerimaan
Pekerjaan dianggap selesai bila:
1. Website berjalan di Vercel dan semua rute dapat dibuka langsung maupun di-refresh tanpa error.
2. Hanya palet #2B2D31, #D9DADC, dan #4D9FFF (beserta turunan opacity-nya) yang dipakai.
3. Tiga tautan kontak (WhatsApp, Email, LinkedIn) berfungsi dan membuka tujuan yang benar.
4. Card project tampil di grid, dan klik card membuka halaman detail berisi keterangan serta tombol Live Demo yang berfungsi.
5. Keenam animasi wajib terimplementasi: overlapping section, button animation, card hover, skeleton shimmer, masking text, dan image parallax.
6. Tampilan rapi di mobile (360px), tablet, dan desktop tanpa scroll horizontal.
7. Mode prefers-reduced-motion ditangani.
8. Lighthouse mobile: Performance 90 ke atas, Accessibility 90 ke atas.
9. Menambah project baru cukup lewat projects.js tanpa mengubah komponen.
