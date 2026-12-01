// Data kredensial & sertifikasi — gambar dari public/images/kredensial/

const credentials = [
  {
    id: "ccnav7-srwe",
    category: "Jaringan",
    title: "CCNAv7: Switching, Routing, and Wireless Essentials (SRWE)",
    issuer: "Cisco Networking Academy",
    image: "/images/kredensial/CCNAv7-SRWE.webp",
    shortDescription:
      "Sertifikasi jaringan komputer tingkat menengah yang mencakup konfigurasi switching, VLAN, routing, serta keamanan jaringan nirkabel.",
    description:
      "Sertifikasi dari Cisco Networking Academy yang memvalidasi pemahaman konsep dan praktik konfigurasi switch, VLAN, inter-VLAN routing, Spanning Tree Protocol (STP), EtherChannel, DHCP, serta keamanan dasar jaringan dan WLAN pada skala jaringan kecil hingga menengah.",
    topics: ["Switching & VLAN", "Routing", "WLAN", "Network Security"],
  },
  {
    id: "cybersecurity-essentials",
    category: "Keamanan Siber",
    title: "Cybersecurity Essentials",
    issuer: "Cisco Networking Academy",
    image: "/images/kredensial/Cybersecurity Essentials.webp",
    shortDescription:
      "Sertifikasi dasar keamanan siber mengenai prinsip kerahasiaan, integritas, ketersediaan data, dan mitigasi ancaman jaringan.",
    description:
      "Program sertifikasi dari Cisco Networking Academy yang membahas prinsip fundamental keamanan informasi (CIA Triad), teknik enkripsi, kontrol akses, deteksi ancaman siber, serta langkah-langkah pengamanan sistem dan jaringan dari serangan umum.",
    topics: ["Cybersecurity", "CIA Triad", "Encryption", "Threat Mitigation"],
  },
  {
    id: "ehe",
    category: "Keamanan Siber",
    title: "Ethical Hacking Essentials (EHE)",
    issuer: "EC-Council",
    image: "/images/kredensial/EHE.webp",
    shortDescription:
      "Sertifikasi fundamental ethical hacking dan penetration testing dari EC-Council untuk mengidentifikasi celah keamanan sistem.",
    description:
      "Sertifikasi resmi dari EC-Council yang membekali pemahaman dasar mengenai metodologi ethical hacking, footprinting, scanning jaringan, enumerasi kerentanan, serta prinsip pengujian keamanan aplikasi web dan sistem secara etis dan legal.",
    topics: ["Ethical Hacking", "Vulnerability Assessment", "Web Security", "Pentesting"],
  },
  {
    id: "ibm-data-classification-summarization",
    category: "AI & Bahasa",
    title: "Data Classification and Summarization Using IBM Granite",
    issuer: "IBM SkillsBuild",
    image: "/images/kredensial/IBM - data classification and summarization.webp",
    shortDescription:
      "Sertifikasi penerapan Generative AI menggunakan model IBM Granite untuk klasifikasi dan peringkasan data secara otomatis.",
    description:
      "Kredensial dari IBM yang berfokus pada pemanfaatan Large Language Model (LLM) IBM Granite untuk menyelesaikan tugas klasifikasi teks, ekstraksi informasi, dan peringkasan data terstruktur maupun tidak terstruktur dalam alur kerja AI modern.",
    topics: ["Generative AI", "IBM Granite", "LLM", "Data Classification"],
  },
  {
    id: "mtcna",
    category: "Jaringan",
    title: "MikroTik Certified Network Associate (MTCNA)",
    issuer: "MikroTik",
    image: "/images/kredensial/MTCNA.webp",
    shortDescription:
      "Sertifikasi internasional MikroTik untuk instalasi, konfigurasi, manajemen bandwidth, firewall, dan routing RouterOS.",
    description:
      "Sertifikasi resmi MikroTik yang membuktikan kompetensi dalam mengoperasikan perangkat MikroTik RouterOS, meliputi konfigurasi routing statis, bridging, firewall filter & NAT, manajemen bandwidth (Queues), DHCP, serta VPN dasar.",
    topics: ["MikroTik RouterOS", "Firewall & NAT", "Bandwidth Management", "Routing"],
  },
  {
    id: "nde",
    category: "Keamanan Siber",
    title: "Network Defense Essentials (NDE)",
    issuer: "EC-Council",
    image: "/images/kredensial/NDE.webp",
    shortDescription:
      "Sertifikasi EC-Council mengenai pertahanan jaringan, monitoring lalu lintas, kontrol akses, dan respons insiden keamanan.",
    description:
      "Kredensial dari EC-Council yang mencakup konsep pertahanan jaringan berlapis (defense-in-depth), konfigurasi firewall dan IDS/IPS, pengamanan akses jarak jauh, serta pemantauan dan penanganan insiden keamanan jaringan.",
    topics: ["Network Defense", "Firewall & IDS", "Access Control", "Incident Response"],
  },
  {
    id: "toefl-prediction",
    category: "AI & Bahasa",
    title: "TOEFL Prediction Test (Skor 543)",
    issuer: "Language Training Institution",
    image: "/images/kredensial/Sertifikat_Toefl.webp",
    shortDescription:
      "Sertifikat kemahiran bahasa Inggris TOEFL Prediction Test dengan Overall Score 543.",
    description:
      "Sertifikat pencapaian TOEFL Prediction Test dari Language Training Institution dengan rincian skor: Listening Comprehension (45), Structure & Written Expression (59), Reading Comprehension (59), dan Overall Score 543.",
    topics: ["English Proficiency", "Listening", "Structure & Written", "Reading"],
  },
  {
    id: "transkrip-nilai-akademik",
    category: "Akademik",
    title: "Transkrip Nilai Akademik — D4 Teknik Informatika",
    issuer: "Politeknik Caltex Riau",
    image: "/images/kredensial/Transkrip_VerryAdrian.webp",
    shortDescription:
      "Transkrip nilai resmi Program Studi D4 Teknik Informatika Politeknik Caltex Riau dengan IPK 3.63.",
    description:
      "Dokumen transkrip nilai akademik resmi Program Studi D4 Teknik Informatika di Politeknik Caltex Riau (2022–2026) yang merangkum capaian mata kuliah rekayasa perangkat lunak, pengembangan web, basis data, jaringan komputer, dan kecerdasan buatan dengan IPK akhir 3.63.",
    topics: ["D4 Teknik Informatika", "IPK 3.63", "Politeknik Caltex Riau"],
  },
  {
    id: "uji-kompetensi-bnsp-programmer",
    category: "Akademik",
    title: "Sertifikasi Uji Kompetensi BNSP — Skema Programmer (KOMPETEN)",
    issuer: "LSP Politeknik Caltex Riau • BNSP",
    pdf: "/PDF/kredensial/SK%20Penetapan%20Hasil%20Peserta%20Uji%20Kompetensi%2014%20juni2022.docx.pdf",
    downloadName: "SK-Penetapan-Uji-Kompetensi-BNSP-Verry-Adrian.pdf",
    shortDescription:
      "Surat Keputusan resmi LSP P1 Politeknik Caltex Riau berlisensi BNSP yang menetapkan status KOMPETEN pada skema Programmer.",
    description:
      "Keputusan Direktur LSP Politeknik Caltex Riau (No. Lisensi BNSP-LSP-564-ID) Nomor 005/SK-LSP/PCR/2026 tentang Penetapan Hasil Uji Kompetensi Tahun 2026 di TUK Programming dan Database, yang menetapkan Verry Adrian (No. 186) dinyatakan KOMPETEN pada Skema Programmer.",
    topics: ["BNSP", "LSP PCR", "Skema Programmer", "Kompeten"],
  },
]

export default credentials
