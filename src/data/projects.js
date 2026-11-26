// Data project — ganti dengan data asli
// Menambah project baru cukup tambahkan satu objek ke array ini
// dan taruh gambar di public/images/projects/<slug>/

const projects = [
  {
    slug: "toko-online-modern",
    title: "Toko Online Modern",
    shortDescription:
      "Platform e-commerce dengan desain minimalis, fitur keranjang belanja, dan integrasi pembayaran.",
    description:
      "Toko Online Modern adalah platform e-commerce yang dirancang untuk memberikan pengalaman belanja yang cepat dan nyaman. Dibangun dengan fokus pada performa dan kemudahan penggunaan, website ini menampilkan katalog produk yang rapi, sistem keranjang belanja real-time, dan proses checkout yang efisien.",
    features: [
      "Katalog produk dengan filter dan pencarian",
      "Keranjang belanja real-time",
      "Integrasi payment gateway",
      "Dashboard admin untuk manajemen produk",
      "Responsif di semua perangkat",
    ],
    techStack: ["Laravel", "Tailwind CSS", "MySQL", "Midtrans"],
    role: "Full-stack Developer",
    year: "2026",
    thumbnail: "/images/projects/toko-online-modern/thumb.webp",
    images: [
      "/images/projects/toko-online-modern/1.webp",
      "/images/projects/toko-online-modern/2.webp",
    ],
    liveUrl: "https://contoh-toko.com",
    sourceUrl: "https://github.com/username/toko-online",
  },
  {
    slug: "sistem-manajemen-tugas",
    title: "Sistem Manajemen Tugas",
    shortDescription:
      "Aplikasi manajemen tugas berbasis web dengan fitur drag-and-drop, kolaborasi tim, dan notifikasi real-time.",
    description:
      "Sistem Manajemen Tugas adalah aplikasi produktivitas yang membantu tim mengelola alur kerja secara efisien. Dengan antarmuka drag-and-drop yang intuitif, pengguna dapat memindahkan tugas antar kolom status, menugaskan anggota tim, dan memantau kemajuan project secara real-time.",
    features: [
      "Board kanban dengan drag-and-drop",
      "Kolaborasi tim secara real-time",
      "Notifikasi dan pengingat deadline",
      "Laporan kemajuan project",
      "Integrasi kalender",
    ],
    techStack: ["React", "Node.js", "Socket.io", "MongoDB"],
    role: "Front-end Developer",
    year: "2025",
    thumbnail: "/images/projects/sistem-manajemen-tugas/thumb.webp",
    images: [
      "/images/projects/sistem-manajemen-tugas/1.webp",
      "/images/projects/sistem-manajemen-tugas/2.webp",
    ],
    liveUrl: "https://contoh-tugas.com",
    sourceUrl: "",
  },
  {
    slug: "landing-page-startup",
    title: "Landing Page Startup",
    shortDescription:
      "Landing page berkecepatan tinggi untuk startup teknologi dengan animasi scroll dan desain bold.",
    description:
      "Landing Page Startup adalah website pemasaran satu halaman yang dirancang untuk menarik perhatian pengunjung dalam hitungan detik. Memakai animasi scroll yang halus, tipografi bold, dan palet warna yang kuat, halaman ini berhasil meningkatkan konversi pendaftaran pengguna baru.",
    features: [
      "Animasi scroll berbasis viewport",
      "Section testimoni dengan carousel",
      "Form pendaftaran terintegrasi",
      "Optimasi SEO dan performa",
      "Desain responsif mobile-first",
    ],
    techStack: ["Next.js", "Framer Motion", "Tailwind CSS"],
    role: "Front-end Developer",
    year: "2025",
    thumbnail: "/images/projects/landing-page-startup/thumb.webp",
    images: [
      "/images/projects/landing-page-startup/1.webp",
    ],
    liveUrl: "https://contoh-startup.com",
    sourceUrl: "https://github.com/username/landing-startup",
  },
]

export default projects
