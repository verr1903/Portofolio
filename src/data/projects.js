// Data project — ganti dengan data asli
// Menambah project baru cukup tambahkan satu objek ke array ini
// dan taruh gambar/video di public/images/projects/<slug>/
//
// Struktur tiap project:
//  - slug, title, shortDescription, role, year, thumbnail
//  - summary: string (Ringkasan Proyek)
//  - problems: Array<{ title: string, description: string } | string> (Permasalahan)
//  - solution: {
//      intro?: string,
//      items?: Array<{ title: string, description: string } | string>,
//      highlight?: { label: string, items: string[] }
//    } (Solusi & Implementasi)
//  - techStack: string[] (Teknologi yang Digunakan)
//  - media: Array<{ type: "image" | "video", src: string, poster?: string, caption?: string }>
//  - githubUrl?: string (Link repository GitHub jika ada)
//  - liveUrl?: string (Link demo jika ada)

const projects = [
  {
    slug: "deteksi-aktivitas-manusia-cnn",
    title: "Deteksi Aktivitas Manusia Berbasis CNN",
    shortDescription:
      "Sistem berbasis Convolutional Neural Network (CNN) untuk mendeteksi dan mengklasifikasikan 8 aktivitas manusia dari gambar statis maupun kamera langsung secara real-time.",
    summary:
      "Sistem berbasis Convolutional Neural Network (CNN) untuk mendeteksi dan mengklasifikasikan aktivitas manusia secara otomatis melalui antarmuka web. Dikembangkan sebagai proyek kelompok mata kuliah Deep Learning (Semester 6), sistem ini mendukung klasifikasi dari gambar statis maupun umpan kamera langsung (real-time).",
    problems: [
      {
        title: "Pemantauan manual yang kurang efisien",
        description:
          "Identifikasi aktivitas manusia secara manual pada gambar atau aliran video membutuhkan perhatian terus-menerus dan rawan human error, terutama untuk aktivitas spesifik seperti berkelahi atau kondisi tidak aktif/tidur.",
      },
      {
        title: "Variasi pose dan kondisi visual",
        description:
          "Perbedaan sudut pandang kamera, pencahayaan, serta kemiripan gestur antar-aktivitas (misalnya makan dan minum) menyulitkan pendekatan klasifikasi konvensional.",
      },
      {
        title: "Kebutuhan akses lintas input",
        description:
          "Pengguna membutuhkan cara yang praktis untuk menguji model baik pada foto yang sudah ada maupun secara langsung melalui kamera perangkat.",
      },
    ],
    solution: {
      intro:
        "Kami merancang alur klasifikasi berbasis deep learning yang diintegrasikan ke dalam aplikasi web dengan tiga halaman utama:",
      items: [
        {
          title: "Beranda",
          description:
            "Menyajikan ringkasan sistem, tujuan proyek, serta panduan penggunaan fitur.",
        },
        {
          title: "Upload Gambar",
          description:
            "Memungkinkan pengguna mengunggah berkas foto untuk diproses model dan menampilkan hasil prediksi kategori aktivitas.",
        },
        {
          title: "Kamera Langsung",
          description:
            "Mengakses kamera laptop atau ponsel untuk melakukan deteksi dan klasifikasi aktivitas secara real-time.",
        },
      ],
      
    },
    techStack: ["Python", "TensorFlow / Keras", "CNN", "OpenCV", "Flask / Web"],
    role: "Deep Learning & Web Developer",
    year: "2025",
    thumbnail: "/images/projects/deteksi-aktivitas-manusia-cnn/thumb.webp",
    media: [
      // Anda bisa menambahkan sebanyak mungkin gambar maupun video (MP4/WebM atau URL YouTube)
      // Taruh file di folder: public/images/projects/deteksi-aktivitas-manusia-cnn/
      {
        type: "image",
        src: "/images/projects/deteksi-aktivitas-manusia-cnn/beranda.webp",
        caption: "Halaman Beranda & Panduan Sistem",
      },
      {
        type: "image",
        src: "/images/projects/deteksi-aktivitas-manusia-cnn/upload-gambar.webp",
        caption: "Halaman Upload Gambar & Hasil Prediksi",
      },
      {
        type: "image",
        src: "/images/projects/deteksi-aktivitas-manusia-cnn/kamera-langsung.webp",
        caption: "Halaman Kamera Langsung (Real-Time)",
      },
      {
        type: "video",
        src: "/images/projects/deteksi-aktivitas-manusia-cnn/demo.mp4",
        caption: "Video Demo Klasifikasi Aktivitas Manusia",
      },
    ],
    githubUrl: "https://github.com/username/deteksi-aktivitas-cnn",
    liveUrl: "",
  },
  {
    slug: "sistem-manajemen-tugas",
    title: "Sistem Manajemen Tugas",
    shortDescription:
      "Aplikasi manajemen tugas berbasis web dengan fitur drag-and-drop, kolaborasi tim, dan notifikasi real-time.",
    summary:
      "Sistem Manajemen Tugas adalah aplikasi produktivitas yang membantu tim mengelola alur kerja secara efisien. Dengan antarmuka drag-and-drop yang intuitif, pengguna dapat memindahkan tugas antar kolom status, menugaskan anggota tim, dan memantau kemajuan project secara real-time.",
    problems: [
      {
        title: "Koordinasi tugas tim yang terpecah",
        description:
          "Pelacakan progres pekerjaan lewat spreadsheet atau pesan singkat sering membuat status tugas tidak sinkron antar anggota tim.",
      },
      {
        title: "Pembaruan status tidak real-time",
        description:
          "Anggota tim perlu memuat ulang halaman atau menanyakan progres secara manual untuk mengetahui perubahan tugas.",
      },
    ],
    solution: {
      intro:
        "Dikembangkan aplikasi web kolaboratif dengan sinkronisasi real-time berbasis WebSocket dan papan kanban interaktif:",
      items: [
        {
          title: "Board Kanban Drag-and-Drop",
          description:
            "Memudahkan pemindahan tugas antar tahapan kerja (To Do, In Progress, Done) secara visual.",
        },
        {
          title: "Kolaborasi & Notifikasi Real-Time",
          description:
            "Setiap perubahan tugas dan pengingat tenggat langsung tersinkronisasi ke seluruh anggota tim melalui Socket.io.",
        },
        {
          title: "Laporan Kemajuan & Kalender",
          description:
            "Menyediakan ringkasan progres project serta tampilan jadwal deadline yang terintegrasi.",
        },
      ],
    },
    techStack: ["React", "Node.js", "Socket.io", "MongoDB"],
    role: "Front-end Developer",
    year: "2025",
    thumbnail: "/images/projects/sistem-manajemen-tugas/thumb.webp",
    media: [
      {
        type: "image",
        src: "/images/projects/sistem-manajemen-tugas/1.webp",
        caption: "Tampilan Board Kanban",
      },
      {
        type: "image",
        src: "/images/projects/sistem-manajemen-tugas/2.webp",
        caption: "Detail Tugas & Kolaborasi",
      },
    ],
    githubUrl: "",
    liveUrl: "https://contoh-tugas.com",
  },
  {
    slug: "landing-page-startup",
    title: "Landing Page Startup",
    shortDescription:
      "Landing page berkecepatan tinggi untuk startup teknologi dengan animasi scroll dan desain bold.",
    summary:
      "Landing Page Startup adalah website pemasaran satu halaman yang dirancang untuk menarik perhatian pengunjung dalam hitungan detik. Memakai animasi scroll yang halus, tipografi bold, dan palet warna yang kuat, halaman ini berhasil meningkatkan konversi pendaftaran pengguna baru.",
    problems: [
      {
        title: "Tingkat konversi halaman awal rendah",
        description:
          "Informasi produk sebelumnya terlalu padat dan kurang menonjolkan proposisi nilai utama secara visual.",
      },
      {
        title: "Performa & SEO kurang optimal",
        description:
          "Waktu muat halaman yang lambat pada perangkat seluler mengurangi retensi pengunjung sebelum mencapai tombol pendaftaran.",
      },
    ],
    solution: {
      intro:
        "Merancang ulang halaman pemasaran dengan arsitektur modern yang berfokus pada kecepatan muat dan narasi visual:",
      items: [
        {
          title: "Animasi Scroll Berbasis Viewport",
          description:
            "Menuntun perhatian pengunjung secara bertahap dari pengenalan produk hingga ajakan bertindak (CTA).",
        },
        {
          title: "Optimasi Performa & SEO",
          description:
            "Menggunakan Next.js dan aset terkompresi untuk mencapai skor performa tinggi serta indeksasi mesin pencari yang baik.",
        },
        {
          title: "Form Pendaftaran & Testimoni",
          description:
            "Menyediakan carousel testimoni interaktif dan formulir pendaftaran yang responsif di perangkat mobile.",
        },
      ],
    },
    techStack: ["Next.js", "Framer Motion", "Tailwind CSS"],
    role: "Front-end Developer",
    year: "2025",
    thumbnail: "/images/projects/landing-page-startup/thumb.webp",
    media: [
      {
        type: "image",
        src: "/images/projects/landing-page-startup/1.webp",
        caption: "Tampilan Utama Landing Page",
      },
    ],
    githubUrl: "https://github.com/username/landing-startup",
    liveUrl: "https://contoh-startup.com",
  },
]

export default projects
