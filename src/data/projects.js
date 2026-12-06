const projects = [
  {
    slug: "agrismart-ptpn-gis",
    title: "AgriSmart — Web-GIS & Analisis Kesuburan Tanah Berbasis ML",
    shortDescription:
      "Platform Web-GIS berbasis Laravel 12, Livewire 4, dan Flask ML untuk pemetaan blok kebun, prediksi kesuburan tanah, rekomendasi nutrisi, chatbot AI Gemini, serta ekspor laporan PDF/Excel.",
    summary:
      "AgriSmart (PTPN GIS) adalah sistem informasi geografis untuk PTPN IV Regional III berbasis web yang mengintegrasikan Laravel 12 dan Livewire 4 dengan layanan Machine Learning Python/Flask untuk memantau kondisi unsur hara serta memprediksi status kesuburan tanah pada tiap blok perkebunan. Sistem ini dibuat dengan berkelompok yang juga dilengkapi asisten Chatbot AI berbasis Gemini API, pelacakan progres rekomendasi, serta ekspor laporan kesuburan dan riwayat nutrisi dalam format Excel maupun PDF.",
    problems: [
      {
        title: "Pemantauan kondisi unsur hara tiap blok kebun belum terpusat secara spasial",
        description:
          "Data unsur hara tanah dan informasi tiap blok perkebunan yang tersebar menyulitkan tim dalam memetakan area dengan tingkat kesuburan rendah maupun memantau riwayat perubahannya.",
      },
      {
        title: "Analisis status kesuburan dan tindak lanjut masih membutuhkan proses manual",
        description:
          "Penentuan status kesuburan berdasarkan parameter unsur hara tanah beserta rekomendasi penanganannya memerlukan model prediktif otomatis agar pengambilan keputusan pemupukan lebih cepat dan terukur.",
      },
      {
        title: "Kebutuhan pelaporan periodik dan akses informasi cepat di lapangan",
        description:
          "Pengguna membutuhkan cara praktis untuk mengekspor laporan kesuburan dan riwayat unsur hara ke Excel/PDF serta berkonsultasi langsung mengenai kondisi blok melalui antarmuka yang responsif.",
      },
    ],
    solution: {
      intro:
        "Kami membangun arsitektur terpisah antara aplikasi web Laravel 12 (Livewire 4) dan microservice Flask Machine Learning dengan modul utama:",
      items: [
        {
          title: "Peta Blok Interaktif & Detail Blok (Web-GIS)",
          description:
            "Menyajikan visualisasi peta blok perkebunan dan halaman detail tiap blok beserta riwayat data unsur hara serta tanggal tanam.",
        },
        {
          title: "Prediksi Kesuburan Tanah (Flask ML & SoilAnalysisService)",
          description:
            "Mengirim data unsur hara ke layanan Flask ML (model_kesuburan.pkl) untuk memprediksi status kesuburan, nilai probabilitas, serta mencatat progres pelaksanaan rekomendasi pada tiap sampel.",
        },
        {
          title: "Dashboard Analitik & Asisten Chatbot AI (Gemini API)",
          description:
            "Menampilkan ringkasan analitik kesuburan tanah dan menyediakan fitur chatbot interaktif terintegrasi Gemini API (gemini-2.5-flash) untuk membantu menjawab pertanyaan seputar kondisi lahan.",
        },
        {
          title: "Laporan & Ekspor Multi-Format (Excel & PDF) + Manajemen Perangkat",
          description:
            "Mendukung ekspor laporan kesuburan, riwayat unsur hara, dan rekomendasi menggunakan Maatwebsite Excel serta DomPDF, dilengkapi verifikasi sesi perangkat pengguna.",
        },
      ],
    },
    techStack: [
      "Laravel 12",
      "Livewire 4",
      "PHP 8.2",
      "Python",
      "Flask",
      "Machine Learning",
      "Tailwind CSS 4",
      "MySQL",
      "Gemini API",
      "Maatwebsite Excel",
      "DomPDF",
      "Vite",
    ],
    role: "Full-stack & ML Integration Developer",
    year: "2026",
     thumbnail: "/images/projects/agrismart-gis/t2ggbwdtcwogpnjsdggu.webp",
    media: [
      {
        type: "images",
        src: "/images/projects/agrismart-gis/t2ggbwdtcwogpnjsdggu.webp",
        caption: "Dashboard",
      },
      {
        type: "images",
        src: "/images/projects/agrismart-gis/dcwmn6myzfksokwv9gap.webp",
        caption: "Analisa kesuburan",
      },
      {
        type: "images",
        src: "/images/projects/agrismart-gis/adfhbdfz3oybe5kholxd.webp",
        caption: "Detail kesuburan",
      },
      {
        type: "images",
        src: "/images/projects/agrismart-gis/m2p6yuozdakp63ivzqwl.webp",
        caption: "Hak Akses",
      },
    ],
    githubUrl: "https://github.com/cindyardelya22/ptpn_gis",
    liveUrl: "",
  },
  {
    slug: "jaqyuu-ecommerce-umkm",
    title: "Website E-Commerce UMKM Jaqyuu (Proyek Akhir)",
    shortDescription:
      "Website e-commerce berbasis Laravel 12, Tailwind CSS 4, dan Midtrans untuk UMKM fashion Jaqyuu dengan pendekatan metode Prototyping serta evaluasi UX (USE Questionnaire & UEQ).",
    summary:
      "Proyek Akhir perkuliahan saya berupa perancangan dan pembangunan website e-commerce untuk UMKM fashion Jaqyuu (MTC Mall Panam) yang menjual baju, sweater, dan hoodie. Sistem dikembangkan menggunakan metode Prototyping agar selaras dengan kebutuhan owner, karyawan, dan pelanggan, serta dievaluasi menggunakan USE Questionnaire dan User Experience Questionnaire (UEQ). Platform ini mengintegrasikan katalog produk responsif, login Google (Socialite), keranjang belanja, pembayaran online Midtrans, hingga manajemen pesanan online/offline dan laporan penjualan Excel.",
    problems: [
      {
        title: "Pengelolaan pesanan, stok, dan transaksi masih manual",
        description:
          "Sebelumnya Jaqyuu mengandalkan penjualan offline dan media sosial dengan pencatatan transaksi serta stok menggunakan catatan tangan dan Excel, sehingga data kurang terstruktur dan menyulitkan pemilik maupun karyawan memantau operasional.",
      },
      {
        title: "Jangkauan pasar terbatas dan penurunan pendapatan",
        description:
          "Keterbatasan media pemasaran dan informasi produk yang belum tersusun secara terintegrasi turut berdampak pada tren penurunan pendapatan usaha dari Rp37.100.000 (2022), menjadi Rp34.740.000 (2023), hingga Rp26.000.000 (2024).",
      },
      {
        title: "Kebutuhan pengalaman pengguna (UX) yang mudah dan efisien",
        description:
          "Sistem tidak cukup hanya lengkap secara fitur, tetapi juga harus mudah dipelajari, membantu, efisien, nyaman digunakan, serta memberi kendali yang jelas bagi pelanggan, karyawan, dan pemilik usaha.",
      },
    ],
    solution: {
      intro:
        "Kami mengembangkan website e-commerce berbasis Laravel 12 menggunakan metode Prototyping yang melibatkan umpan balik pengguna secara iteratif, dengan modul dan evaluasi sebagai berikut:",
      items: [
        {
          title: "Katalog Produk, Pencarian & Detail Pelanggan",
          description:
            "Menyediakan halaman utama pelanggan, filter kategori produk, fitur saran pencarian (search suggest), halaman detail produk terenkripsi, banner promosi/iklan, serta ulasan produk dari pembeli.",
        },
        {
          title: "Keranjang Belanja, Alamat & Pembayaran Midtrans",
          description:
            "Memungkinkan pelanggan mengelola keranjang belanja, menyimpan serta memilih alamat pengiriman utama, melakukan checkout dengan payment gateway Midtrans, dan memantau riwayat pesanan.",
        },
        {
          title: "Autentikasi Multi-Role & Login Google (Socialite)",
          description:
            "Mendukung registrasi dan login standar maupun menggunakan akun Google melalui Laravel Socialite, dengan pemisahan hak akses antara pelanggan, karyawan, dan owner.",
        },
        {
          title: "Dashboard Admin, Kasir Offline & Laporan Penjualan",
          description:
            "Memfasilitasi pengelolaan produk dan stok, diskon, iklan, data karyawan, pemrosesan pesanan online maupun pesanan offline (kasir), serta laporan penjualan bulanan/rentang tanggal dengan ekspor Excel.",
        },
        {
          title: "Evaluasi User Experience (USE Questionnaire & UEQ)",
          description:
            "Kualitas pengalaman pengguna dievaluasi menggunakan USE Questionnaire (Learnability, Helpfulness, Efficiency, Affect, Controllability) serta User Experience Questionnaire (Attractiveness, Perspicuity, Efficiency, Dependability, Stimulation, Novelty).",
        },
      ],
    },
    techStack: [
      "Laravel 12",
      "PHP 8.2",
      "Blade",
      "Tailwind CSS 4",
      "MySQL",
      "Midtrans",
      "Laravel Socialite",
      "Maatwebsite Excel",
      "Vite",
    ],
    role: "Full-stack Developer & UI/UX Researcher (Proyek Akhir)",
    year: "2025",
    thumbnail: "/images/projects/jaqyuu-ecommerce/btw0s2kvmp4xzba5ydzm.webp",
    media: [
      {
        type: "images",
        src: "/images/projects/jaqyuu-ecommerce/btw0s2kvmp4xzba5ydzm.webp",
        caption: "Dashboard",
      },
      {
        type: "images",
        src: "/images/projects/jaqyuu-ecommerce/yco8znz4fija13ltibwm.webp",
        caption: "Detail Produk",
      },
      {
        type: "images",
        src: "/images/projects/jaqyuu-ecommerce/updd40ltbhby1cecm0oh.webp",
        caption: "Keranjang",
      },
      {
        type: "images",
        src: "/images/projects/jaqyuu-ecommerce/zdghhj72npmwp6magysd.webp",
        caption: "History",
      },
      {
        type: "images",
        src: "/images/projects/jaqyuu-ecommerce/py0chf13dou5nxqh1suu.webp",
        caption: "Dashboard admin",
      },
      {
        type: "images",
        src: "/images/projects/jaqyuu-ecommerce/bqhvvd4baq2ciumxvyeu.webp",
        caption: "Kelola Pesanan",
      },
    ],
    githubUrl: "https://github.com/verr1903/proyek_akhir-1-",
    liveUrl: "",
  },
  {
    slug: "simopu-monitoring-material",
    title: "SiMoPu — Sistem Monitoring & Inventaris Material",
    shortDescription:
      "Aplikasi web berbasis Laravel 12 untuk pengelolaan stok material, pencatatan penerimaan dan pengeluaran per unit, realisasi dengan verifikasi QR Code, serta ekspor laporan Excel.",
    summary:
      "SiMoPu adalah aplikasi web manajemen dan monitoring inventaris material pupuk untuk PTPN IV Regional III yang dibangun menggunakan Laravel 12. Sistem ini mendigitalisasi alur pencatatan stok material, penerimaan barang masuk, pengajuan dan realisasi pengeluaran antar unit, pelacakan status melalui pemindaian QR Code, notifikasi internal, hingga ekspor laporan stok ke format Excel.",
    problems: [
      {
        title: "Pelacakan stok dan arus material antar unit kurang terintegrasi",
        description:
          "Pencatatan data material, barang masuk (penerimaan), dan barang keluar (pengeluaran) secara terpisah menyulitkan pemantauan ketersediaan stok secara cepat dan akurat.",
      },
      {
        title: "Proses verifikasi dan realisasi pengeluaran masih manual",
        description:
          "Pengajuan pengeluaran material membutuhkan kontrol status dan bukti cetak realisasi yang mudah diverifikasi di lapangan tanpa harus mencocokkan dokumen fisik secara manual.",
      },
      {
        title: "Rekapitulasi laporan periodik membutuhkan waktu lama",
        description:
          "Penyusunan laporan bulanan atau tahunan stok material untuk kebutuhan evaluasi membutuhkan agregasi data otomatis agar siap diunduh dan dibagikan.",
      },
    ],
    solution: {
      intro:
        "Kami merancang sistem monitoring inventaris terpusat berbasis Laravel 12 dengan beberapa modul utama:",
      items: [
        {
          title: "Dashboard Analitik & Ekspor Laporan Excel",
          description:
            "Menampilkan ringkasan kondisi material, grafik data tahunan per tahun pilihan, serta fitur ekspor laporan stok material ke Excel menggunakan Maatwebsite Excel.",
        },
        {
          title: "Manajemen Material, Penerimaan & Pengeluaran",
          description:
            "Menyediakan pengelolaan master data material, pencatatan penerimaan barang masuk, serta pengajuan dan pembaruan status pengeluaran material berdasarkan unit terkait.",
        },
        {
          title: "Realisasi Pengeluaran, Cetak Dokumen & Scan QR Code",
          description:
            "Mendukung pencatatan realisasi pengeluaran, cetak dokumen realisasi satuan maupun massal (print multiple), serta pembaruan status otomatis melalui pemindaian QR Code.",
        },
        {
          title: "Notifikasi & Manajemen Pengguna",
          description:
            "Dilengkapi sistem notifikasi aktivitas dengan fitur tandai sudah dibaca, pengelolaan akun pengguna (kelola user), serta pembaruan profil.",
        },
      ],
    },
    techStack: [
      "Laravel 12",
      "PHP 8.2",
      "Blade",
      "Tailwind CSS 4",
      "MySQL",
      "Maatwebsite Excel",
      "Simple QRCode",
      "PHPWord",
      "Vite",
    ],
    role: "Full-stack Web Developer",
    year: "2025",
    thumbnail: "/images/projects/simopu/1788543482144.webp",
    media: [
      {
        type: "images",
        src: "/images/projects/simopu/1788543482144.webp",
        caption: "Tampilan Dashboard",
      },
      {
        type: "images",
        src: "/images/projects/simopu/1788543873385.webp",
        caption: "Tampilan Monitoring",
      },
    ],
    githubUrl: "https://github.com/verr1903/SiMoPu",
    liveUrl: "",
  },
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
    title: "Website & Sistem PSB Pondok Pesantren Abu AdDarda",
    shortDescription:
      "Website dan sistem Penerimaan Santri Baru (PSB) online berbasis Laravel 11 untuk Pondok Pesantren Abu AdDarda Pekanbaru dalam program PKM.",
    summary:
      "Aplikasi web Pondok Pesantren Abu AdDarda Pekanbaru yang dibangun menggunakan Laravel 11 sebagai bagian dari Program Pengabdian kepada Masyarakat (PKM). Sistem ini menghadirkan portal informasi publik pesantren, alur Penerimaan Santri Baru (PSB) secara online dengan dukungan ekspor/impor Excel, modul kantin, serta dashboard admin berbasis multi-role.",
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
      "MySQL",
      "Maatwebsite Excel",
      "Vite",
    ],
    role: "Full-stack Web Developer (PKM)",
    year: "2024",
    thumbnail: "/images/projects/website-pondok-pesantren-abudarda/1748276912221.webp",
    media: [
      {
        type: "images",
        src: "/images/projects/website-pondok-pesantren-abudarda/1748276912221.webp",
        caption: "Tampilan Website",
      },
      {
        type: "images",
        src: "/images/projects/website-pondok-pesantren-abudarda/1748276938668.webp",
        caption: "Hak Cipta",
      },
    ],
    githubUrl: "https://github.com/verr1903/abudarda",
    liveUrl: "",
  },
  {
    slug: "dangerous-routes-web-gis",
    title: "Dangerous Routes — Web GIS Pemetaan Daerah Rawan Kecelakaan",
    shortDescription:
      "Full-Stack Web GIS berbasis OpenLayers, Leaflet, OSRM API, dan PHP/MySQL untuk memetakan titik rawan kecelakaan di Kota Pekanbaru, menganalisis risiko rute teraman (DSS), serta moderasi pelaporan publik.",
    summary:
      "Dangerous Routes adalah aplikasi Sistem Informasi Geografis (SIG) berbasis web (Full-Stack Web GIS) untuk memetakan, menganalisis, dan mengelola titik-titik rawan kecelakaan lalu lintas di Kota Pekanbaru, Provinsi Riau. Berawal dari data survei lapangan dan wawancara yang diolah di ArcMap (ArcGIS) ke format GeoJSON dan MySQL, platform ini juga berfungsi sebagai Decision Support System (DSS) bagi pengendara untuk memeriksa rute perjalanan alternatif teraman sekaligus menyediakan pelaporan partisipatif (crowdsourcing) yang dimoderasi melalui dashboard admin.",
    problems: [
      {
        title: "Kurangnya visualisasi spasial yang mudah diakses publik",
        description:
          "Data lokasi rawan kecelakaan dari survei lapangan umumnya hanya berbentuk tabel statis atau file GIS desktop (.shp) sehingga tidak dapat diakses langsung oleh masyarakat secara interaktif.",
      },
      {
        title: "Tidak adanya analisis risiko pada rute perjalanan",
        description:
          "Aplikasi navigasi umum hanya mencari rute tercepat atau terpendek tanpa mempertimbangkan seberapa banyak titik rawan kecelakaan yang dilewati di sepanjang rute.",
      },
      {
        title: "Keterbatasan pembaruan data secara partisipatif",
        description:
          "Kondisi jalan dan tingkat kerawanan terus berubah. Tanpa jalur pelaporan masyarakat dan sistem moderasi admin yang mudah, data peta menjadi cepat usang.",
      },
      {
        title: "Pengelolaan data spasial yang kurang efisien",
        description:
          "Input koordinat Longitude dan Latitude secara manual sangat rentan salah ketik tanpa bantuan map picker interaktif dan reverse geocoding otomatis.",
      },
    ],
    solution: {
      intro:
        "Dibangun aplikasi Web GIS 3-tier yang mengintegrasikan pengolahan data spasial ArcMap/GeoJSON, antarmuka peta publik OpenLayers/Leaflet, routing OSRM, serta backend PHP & MySQL dengan keamanan sesi dan CSRF:",
      items: [
        {
          title: "Landing Page & Form Usulan Publik (index.html, usulan.php)",
          description:
            "Menampilkan navbar responsif, Live Statistics Strip real-time dari get_data.php (total titik rawan, kerawanan tinggi, kecamatan terpantau, dokumentasi foto), serta form usulan titik rawan publik dengan peta mini Leaflet dan reverse geocoding.",
        },
        {
          title: "Peta Interaktif & Analisis SIG (OpenLayers + OSRM Smart Routing)",
          description:
            "Menampilkan Spotlight Boundary Kota Pekanbaru (world ring inverse mask), mode Clustering dan Heatmap, filter tingkat kerawanan & pencarian real-time, Geolocation titik rawan terdekat, Basemap Switcher (OSM, Satelit Esri, Dark Mode), Deep Link (?id=...), serta Smart Routing OSRM API hingga 3 rute alternatif dengan skor risiko geodesik (radius 300 m, 500 m, 1.000 m).",
        },
        {
          title: "Dashboard Manajemen Admin & Moderasi (kelola.php)",
          description:
            "Dilengkapi grafik distribusi kerawanan & kecamatan (Chart.js), CRUD dengan Interactive Map Picker Leaflet dan reverse geocoding OSM Nominatim, Dual View (Tabel & Grid Kartu) + Lightbox foto, tab moderasi usulan pending (Terima/Tolak), serta ekspor dataset ke CSV dan GeoJSON.",
        },
        {
          title: "Arsitektur Modular & Keamanan Backend (PHP 8+, MySQLi, layout.js)",
          description:
            "Komponen UI terpusat di assets/js/layout.js, pemisahan config.php, autentikasi PHP Session + password_verify, prepared statements MySQLi, validasi upload gambar (getimagesize + whitelist ekstensi), dan proteksi X-CSRF-Token pada seluruh mutasi data.",
        },
      ],
      highlight: {
        label: "Nilai Jual & Keunggulan Sistem",
        items: [
          "Full-Stack GIS + Software Engineering",
          "Decision Support System (Rute Teraman)",
          "Crowdsourcing & Moderasi Admin",
          "CSRF, Prepared Statements & Ekspor GeoJSON/CSV",
        ],
      },
    },
    techStack: [
      "OpenLayers",
      "Leaflet",
      "OSRM API",
      "OSM Nominatim",
      "ArcMap / ArcGIS",
      "GeoJSON",
      "PHP 8+",
      "MySQL / MariaDB",
      "Bootstrap 5",
      "Chart.js",
      "Vite",
    ],
    role: "Full-Stack Web GIS Developer",
    year: "2026",
    thumbnail: "/images/projects/dangerous-routes/beranda.webp",
    media: [
      {
        type: "image",
        src: "/images/projects/dangerous-routes/beranda.webp",
        caption: "Halaman Utama & Live Statistics Strip",
      },
      {
        type: "image",
        src: "/images/projects/dangerous-routes/peta.webp",
        caption: "Peta Interaktif OpenLayers, Clustering, Heatmap & Smart Routing",
      },
      {
        type: "image",
        src: "/images/projects/dangerous-routes/usulan.webp",
        caption: "Form Usulan Titik Rawan Publik dengan Mini Map Leaflet",
      },
      {
        type: "image",
        src: "/images/projects/dangerous-routes/kelola-data1.webp",
        caption: "Dashboard Manajemen Admin & Visualisasi Grafik Chart.js",
      },
      {
        type: "image",
        src: "/images/projects/dangerous-routes/kelola-data2.webp",
        caption: "CRUD Map Picker, Dual View & Moderasi Usulan Masyarakat",
      },
    ],
    githubUrl: "",
    liveUrl: "",
  },
  
]

export default projects
