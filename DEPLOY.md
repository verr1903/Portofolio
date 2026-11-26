# Panduan Deploy & Ganti Data

## Cara Mengganti Data Placeholder

### 1. Data Kontak
Edit file `src/data/contact.js`:
- Ganti `62XXXXXXXXXX` dengan nomor WhatsApp (format internasional, tanpa + dan tanpa 0 di depan)
- Ganti `email@contoh.com` dengan alamat email asli
- Ganti `username` di URL LinkedIn dengan username LinkedIn asli

### 2. Data Profil (Hero & Tentang)
Edit file `src/components/sections/Hero.jsx`:
- Baris `Nama Lengkap` → ganti dengan nama asli
- Baris `Full-stack Developer` → ganti dengan peran/jabatan asli
- Kalimat pitch → sesuaikan

Edit file `src/components/sections/About.jsx`:
- Array `skills` → ganti dengan keahlian asli
- Dua paragraf profil → ganti dengan teks asli

### 3. Data Project
Edit file `src/data/projects.js`:
- Ganti setiap objek dengan data project asli
- Setiap project butuh: `slug`, `title`, `shortDescription`, `description`, `features`, `techStack`, `role`, `year`, `thumbnail`, `images`, `liveUrl`, `sourceUrl`

### 4. Gambar
Taruh gambar di folder `public/images/`:
- `profile.webp` — foto profil (rasio 4:5, disarankan 400×500px)
- `og-image.webp` — gambar Open Graph (1200×630px)
- `projects/<slug>/thumb.webp` — thumbnail per project (rasio 16:10, disarankan 800×500px)
- `projects/<slug>/1.webp`, `2.webp`, ... — screenshot per project

> **Tips:** Gunakan format WebP untuk performa optimal. Ukuran file disarankan < 200KB per gambar.

### 5. Logo / Inisial Navbar
Edit file `src/components/layout/Navbar.jsx`:
- Baris `{"<V />"}` → ganti dengan inisial atau logo Anda

### 6. Favicon
Ganti file `public/favicon.svg` dengan favicon Anda sendiri.

---

## Cara Deploy ke Vercel

### Langkah:
1. **Push ke GitHub:**
   ```bash
   git remote add origin https://github.com/USERNAME/REPO.git
   git branch -M main
   git push -u origin main
   ```

2. **Impor ke Vercel:**
   - Buka [vercel.com](https://vercel.com) dan login
   - Klik "Add New Project" → pilih repo GitHub
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Klik **Deploy**

3. **Selesai!** Website akan live di `https://REPO.vercel.app`

> File `vercel.json` sudah ada di repo untuk menangani SPA routing — refresh di `/projects/:slug` tidak akan 404.

### Setelah Deploy:
- Buka semua rute di URL produksi dan pastikan tidak ada error
- Cek di mobile dan desktop
- Jalankan [Lighthouse](https://pagespeed.web.dev) untuk memastikan skor Performance ≥ 90 dan Accessibility ≥ 90
