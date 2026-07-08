# BizTranslate AI | IT to Strategic Business Communication

**BizTranslate AI** adalah aplikasi web modern berbasis Next.js yang dirancang khusus untuk menjembatani kesenjangan komunikasi antara tim IT/Teknis dan jajaran eksekutif/manajemen bisnis. Aplikasi ini mengubah log teknis yang rumit, metrik performa, rincian pengujian A/B, metrik Machine Learning (ML), hingga isu Technical SEO menjadi laporan strategis, ringkasan eksekutif, dan rekomendasi bisnis yang siap dipahami oleh para stakeholder bisnis.

---

## 🌟 Fitur Utama (Key Features)

- **Translasi Log Multi-Kategori (Multi-Category Log Translation):**
  - **A/B Testing & Product Metrics:** Mengubah metrik konversi dan hasil uji statis menjadi peluang pertumbuhan produk dan keuntungan bisnis.
  - **System Alerts & Infrastructure:** Menerjemahkan log error, latensi server, dan crash rate menjadi dampak kerugian finansial atau risiko retensi pengguna.
  - **Technical SEO Reports:** Mengubah nilai Core Web Vitals, kegagalan crawling, dan struktur sitemap menjadi metrik visibilitas brand dan potensi hilangnya prospek penjualan.
  - **Machine Learning & Data Metrics:** Menerjemahkan akurasi model, precision, recall, dan nilai F1-score ke dalam keputusan bisnis yang dapat ditindaklanjuti.

- **Kustomisasi Output Eksekutif (Executive Output Customization):**
  - **Target Audiens:** Sesuaikan narasi khusus untuk *Board of Directors (BoD)*, *Finance/CFO*, *Marketing/CMO*, atau *Product Management*.
  - **Gaya Presentasi:** Pilih format ringkasan mulai dari *Executive Summary (Satu Paragraf)*, *Rekomendasi Bisnis Terstruktur*, hingga *Slide Deck Pitch Outline*.
  - **Pengaturan Nada (Tone):** Pilihan nada formal/konservatif, persuasif, mendesak (urgent), maupun optimis/visioner.

- **Interactive Follow-up Chat:**
  - Dilengkapi asisten AI interaktif untuk mendiskusikan hasil analisis, menjawab pertanyaan tindak lanjut, dan membantu merancang strategi komunikasi bisnis lebih lanjut.

- **Keamanan & Manajemen Kuota Terintegrasi:**
  - Penanganan eror yang andal termasuk deteksi otomatis batas kuota API (*Rate Limiting*) guna menjamin kestabilan aplikasi.

---

## 🎨 Desain dan Estetika (Design Philosophy)

Aplikasi ini dirancang dengan estetika premium yang berfokus pada keterbacaan tinggi dan kenyamanan mata:
- **Lightning Theme / Cosmic Slate**: Kombinasi warna biru elektrik (#2563eb) dan slate gelap (#3730a3) memberikan nuansa profesional, modern, dan canggih.
- **Tipografi Harmonis**: Menggunakan font sans-serif untuk antarmuka umum dan "JetBrains Mono" untuk elemen kode/data log teknis.
- **Mikro-Animasi**: Transisi halus bertenaga `motion/react` pada elemen interaktif untuk meningkatkan pengalaman pengguna.

---

## 🛠️ Teknologi yang Digunakan (Tech Stack)

- **Framework**: [Next.js 15+ (App Router)](https://nextjs.org/)
- **Bahasa**: TypeScript (Type Safe)
- **Styling**: Tailwind CSS & @tailwindcss/postcss
- **Animasi**: Framer Motion (`motion/react`)
- **AI Engine**: @google/genai SDK (Gemini AI integration)
- **Komponen**: Lucide Icons & Custom Dynamic SVG Assets

---

## 🚀 Memulai (Getting Started)

### Prasyarat (Prerequisites)
Pastikan Anda memiliki Node.js versi 18 ke atas dan npm terinstal pada komputer Anda.

### Instalasi & Konfigurasi (Setup & Configuration)

1. **Kloning repositori:**
   ```bash
   git clone https://github.com/victoryantonio/IT-to-Business-Translator.git
   cd IT-to-Business-Translator
   ```

2. **Instal dependensi:**
   ```bash
   npm install
   ```

3. **Konfigurasi Environment Variables:**
   Buat file `.env.local` di root direktori atau konfigurasikan Secrets di panel hosting Anda:
   ```env
   # API Key untuk Gemini AI (Wajib di sisi server)
   GEMINI_API_KEY="masukkan_api_key_gemini_anda"
   
   # URL Aplikasi (Opsional untuk callback)
   APP_URL="http://localhost:3000"
   ```

4. **Jalankan server pengembangan (Development Server):**
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) pada browser Anda untuk melihat aplikasi berjalan secara lokal.

---

## 📄 Lisensi (License)

Proyek ini berada di bawah kepemilikan pribadi oleh **Antonio Victory Sembiring**. Semua hak dilindungi undang-undang.
