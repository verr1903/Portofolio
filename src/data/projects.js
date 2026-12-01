const projects = [
  {
    slug: "deteksi-aktivitas-manusia-cnn",
    title: "Deteksi Aktivitas Manusia Berbasis - (ActScan)",
    shortDescription:
      "Sistem berbasis Convolutional Neural Network (CNN) untuk mendeteksi dan mengklasifikasikan 8 aktivitas manusia dari gambar statis maupun kamera langsung secara real-time.",
    summary:
      "Sistem berbasis Convolutional Neural Network (CNN) untuk mendeteksi dan mengklasifikasikan aktivitas manusia secara otomatis melalui antarmuka web. Dikembangkan sebagai proyek mata kuliah Deep Learning (Semester 6), sistem ini mendukung klasifikasi dari gambar statis maupun umpan kamera langsung (real-time).",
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
    thumbnail: "/images/projects/deteksi-aktivitas-manusia-cnn/1754617865670.webp",
    media: [
      {
        type: "image",
        src: "/images/projects/deteksi-aktivitas-manusia-cnn/1754617865670.webp",
        caption: "Halaman Beranda",
      },
      {
        type: "image",
        src: "/images/projects/deteksi-aktivitas-manusia-cnn/175461787842.webp",
        caption: "Halaman Upload Gambar",
      },
      {
        type: "image",
        src: "/images/projects/deteksi-aktivitas-manusia-cnn/1754617904990.webp",
        caption: "Hasil Prediksi gambar",
      },
      {
        type: "image",
        src: "/images/projects/deteksi-aktivitas-manusia-cnn/1754619269953.webp",
        caption: "Halaman Kamera langsung",
      },
      {
        type: "video",
        src: "/images/projects/deteksi-aktivitas-manusia-cnn/ActScan - Live.mp4",
        caption: "Video Demo Klasifikasi Aktivitas Manusia",
      },
    ],
    githubUrl: "https://github.com/verr1903/ActScan",
    liveUrl: "",
  },
  {
    slug: "website-pondok-pesantren-abudarda",
    title: "Website Resmi & Sistem PSB Pondok Pesantren Abu AdDarda",
    shortDescription:
      "Website resmi dan sistem Penerimaan Santri Baru (PSB) online berbasis Laravel 11 untuk Pondok Pesantren Abu AdDarda Pekanbaru dalam program PKM.",
    summary:
      "Aplikasi web resmi Pondok Pesantren Abu AdDarda Pekanbaru yang dibangun menggunakan Laravel 11 sebagai bagian dari Program Pengabdian kepada Masyarakat (PKM). Sistem ini menghadirkan portal informasi publik pesantren, alur Penerimaan Santri Baru (PSB) secara online dengan dukungan ekspor/impor Excel, modul kantin, serta dashboard admin berbasis multi-role.",
    problems: [
      {
        title: "Akses informasi pesantren yang masih terbatas",
        description:
          "Calon santri, orang tua, dan masyarakat membutuhkan portal terpusat untuk mengakses profil yayasan, sejarah, kurikulum SMP/SMA, program Reguler dan Takhassush, bidang Tahfidz, kesantrian, berita, serta pengumuman resmi.",
      },
      {
        title: "Administrasi pendaftaran santri baru secara manual",
        description:
          "Proses Penerimaan Santri Baru (PSB) yang belum terdigitalisasi menyulitkan calon santri saat mengisi maupun memperbarui data formulir, serta memperlambat rekapitulasi panitia.",
      },
      {
        title: "Pengelolaan konten lintas bidang oleh banyak pengelola",
        description:
          "Pesantren memiliki beberapa unit pengelola (admin utama, kurikulum, tahfidz, dan kesantrian) sehingga dibutuhkan pembagian hak akses agar pembaruan informasi berjalan tertib dan terstruktur.",
      },
    ],
    solution: {
      intro:
        "Kami membangun platform web terintegrasi berbasis Laravel 11 dan Blade dengan beberapa modul utama:",
      items: [
        {
          title: "Portal Profil, Akademik & Informasi Publik",
          description:
            "Menyajikan halaman beranda dinamis (slideshow, sejarah, yayasan, fasilitas, kegiatan, prestasi), informasi program studi (Reguler & Takhassush), kurikulum SMP/SMA, bidang Tahfidz & Kesantrian, serta halaman berita dan pengumuman.",
        },
        {
          title: "Sistem Penerimaan Santri Baru (PSB) Online",
          description:
            "Menyediakan halaman alur PSB, pengisian formulir pendaftaran calon santri baru, pembaruan data formulir oleh pendaftar, halaman penyelesaian pendaftaran, serta fitur Export dan Import Excel menggunakan Maatwebsite Excel untuk memudahkan rekap data panitia.",
        },
        {
          title: "Dashboard Admin Multi-Role",
          description:
            "Mengatur hak akses pengguna dengan middleware khusus per bidang (admin utama, kurikulum, tahfidz, dan kesantrian) disertai manajemen akun staf dan orang tua serta pengelolaan seluruh konten situs secara dinamis.",
        },
        {
          title: "Modul Kantin & Profil Pengguna",
          description:
            "Menyediakan halaman manajemen kantin (top up, tarik saldo, riwayat transaksi, ubah kata sandi) serta halaman profil pengguna yang dapat diperbarui.",
        },
      ],
    },
    techStack: [
      "Laravel 11",
      "PHP 8.2",
      "Blade",
      "Bootstrap 5",
      "Sass",
      "MySQL",
      "Maatwebsite Excel",
      "Vite",
    ],
    role: "Full-stack Web Developer (PKM)",
    year: "2024",
    thumbnail: "",
    media: [
      // Taruh gambar/video hasil project di: public/images/projects/website-pondok-pesantren-abudarda/
      // Contoh:
      // { type: "image", src: "/images/projects/website-pondok-pesantren-abudarda/1.webp", caption: "Halaman Beranda" },
    ],
    githubUrl: "https://github.com/verr1903/abudarda",
    liveUrl: "",
  },
]

export default projects
