# REPO - Platform Pembelajaran Interaktif Arsitektur dan Organisasi Komputer

Media pembelajaran interaktif berbasis web untuk mata kuliah **Arsitektur dan Organisasi Komputer**, dikembangkan untuk tugas besar **Interaksi Manusia dan Komputer (IMK)**.

---

> [!IMPORTANT]
> **Pemberitahuan Tim Pengembang:**  
> Seluruh konten materi 10 bab (`src/content/materi/`) dan 100 soal evaluasi quiz (`src/content/quiz/quizzes.js`) bersifat statis dan telah disusun ringkas sesuai kurikulum. **Tim wajib memverifikasi kebenaran isi materi dan kunci jawaban soal sebelum pelaksanaan presentasi/demo.**

---

## 🚀 Panduan Menjalankan Aplikasi Secara Lokal

Aplikasi ini dirancang untuk dijalankan secara lokal (*localhost*) untuk kebutuhan presentasi dan evaluasi demo.

### 1. Prasyarat
- **Node.js**: Versi `>= 18.x` (direkomendasikan v20.x atau v22.x)
- **NPM**: Versi `>= 9.x`

### 2. Instalasi Dependensi
```bash
npm install
```

### 3. Konfigurasi Lingkungan (`.env`)
Salin file `.env.example` menjadi `.env`:
```bash
cp .env.example .env
```
Isi konfigurasi Supabase (sudah terisi otomatis pada repo lokal):
```env
VITE_SUPABASE_URL=https://guabruucisjqomiqtvbv.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 4. Mode Pengembangan (Development)
Untuk mengembangkan fitur dengan Hot Module Replacement (HMR):
```bash
npm run dev
```
Akses di browser: `http://localhost:5173`

### 5. Mode Build Produksi & Preview (Untuk Demo & Pengujian PWA/Offline)
> Mode ini digunakan untuk mendemokan instalasi PWA serta pengujian cache materi saat offline.
```bash
# 1. Build berkas produksi
npm run build

# 2. Jalankan server preview lokal
npm run preview
```
Akses di browser: `http://localhost:4173`

---

## ⚙️ Tindakan Manual yang Perlu Dilakukan di Supabase Dashboard

1. **Matikan Confirm Email** (untuk kelancaran alur registrasi dan login saat demo):
   - Buka [Supabase Dashboard](https://supabase.com/dashboard/project/guabruucisjqomiqtvbv) pada project **R4pppY's Project** (`guabruucisjqomiqtvbv`).
   - Masuk ke menu **Authentication** > **Providers** > **Email**.
   - Matikan opsi **"Confirm email"** (toggle ke posisi OFF / disabled).
   - Klik **Save**.
   *(Dengan mematikan konfirmasi email, akun yang baru didaftarkan di halaman `/daftar` dapat langsung login dan masuk ke Dashboard tanpa verifikasi link email).*

2. **Jalankan Migrasi NRP** (agar registrasi & login menggunakan Email atau NRP aktif):
   - Buka menu **SQL Editor** di Supabase Dashboard.
   - Salin dan jalankan seluruh isi file `supabase/migrations/20261220_add_nrp_to_profiles.sql` (menambahkan kolom `nrp` unik, memperbarui trigger `handle_new_user`, serta membuat RPC `is_nrp_taken` dan `get_email_by_nrp`).

---

## 🏛️ Arsitektur & Tech Stack

- **Framework**: [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/) (Mobile-first, Responsive HP/Tablet/Laptop, Color Tokens dari Figma)
- **Routing**: [Vue Router 4](https://router.vuejs.org/) dengan Route Guard (`requiresAuth`, `guestOnly`)
- **State Management**: [Pinia](https://pinia.vuejs.org/) (`authStore`, `progressStore`, `quizStore`)
- **Backend & Database**: [Supabase](https://supabase.com/) (Auth, PostgreSQL Database, Row Level Security / RLS)
- **PWA & Offline Cache**: [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) (Service Worker precaching materi & assets)
- **Markdown Renderer**: [marked](https://marked.js.org/) untuk menyajikan materi berformat Markdown

---

## 📐 Keputusan Desain & Asumsi Default

1. **Wajib Login**: Pengguna wajib memiliki akun dan login (tanpa guest mode) untuk memastikan progres bab, riwayat pengerjaan quiz, dan perolehan badge tersimpan di database pengguna.
2. **Quiz Tersusun per Bab**: Masing-masing dari 10 bab materi memiliki quiz evaluasi tersendiri (10 soal per bab, total 100 butir soal).
3. **Pembukaan Bab Bebas**: Seluruh 10 bab materi bebas dibuka kapan saja tanpa harus berurutan, memberikan kebebasan eksplorasi bagi mahasiswa.
4. **Aturan Pembukaan Quiz**: Quiz suatu bab berstatus **Terkunci** dan baru **Terbuka** setelah pengguna menekan tombol **"Tandai Selesai"** pada bab terkait (selaras dengan HTA 1.1.5.3).
5. **Fitur Stretch**: Login Google, reset password via email/OTP tidak diimplementasikan pada fase ini dan disiapkan modal informatif yang ramah.

---

## 📁 Struktur Folder Proyek

```
project-imk-repo/
├── public/                    # Aset statis PWA (favicon, pwa-192x192, pwa-512x512)
├── src/
│   ├── assets/                # Aset gambar dan gaya
│   ├── components/            # Komponen reusable (Button, Card, Modal, ProgressBar, Sidebar, BottomNav, Navbar, StatusState)
│   ├── content/
│   │   ├── chapters.js        # Metadata 10 bab materi
│   │   ├── materi/            # File teks materi Markdown (bab-1.md s/d bab-10.md)
│   │   └── quiz/
│   │       └── quizzes.js     # Bank 100 butir soal pilihan ganda & pembahasan
│   ├── lib/
│   │   └── supabase.js        # Inisialisasi klien Supabase
│   ├── router/
│   │   └── index.js           # Vue Router & navigasi guards
│   ├── stores/
│   │   ├── authStore.js       # Store autentikasi & profil pengguna
│   │   ├── progressStore.js   # Store progres membaca bab (cloud + local sync)
│   │   └── quizStore.js       # Store riwayat quiz & perolehan badge
│   ├── views/                 # Layar-layar aplikasi sesuai kode alur
│   │   ├── S01Splash.vue      # S01: Splash Screen
│   │   ├── S02Onboarding.vue  # S02: Onboarding Carousel
│   │   ├── S03Login.vue       # S03: Halaman Masuk
│   │   ├── S04Daftar.vue      # S04: Pendaftaran Akun
│   │   ├── S08Dashboard.vue   # S08: Dashboard Utama
│   │   ├── S09DaftarBab.vue   # S09: Daftar Bab Materi
│   │   ├── S10BacaMateri.vue  # S10: Detail & Membaca Materi
│   │   ├── S11DaftarSimulasi.vue  # S11: Daftar Simulasi
│   │   ├── S12JalankanSimulasi.vue # S12: Simulasi Konversi Biner & Gerbang Logika
│   │   ├── S13DaftarQuiz.vue  # S13: Daftar Quiz Bab
│   │   ├── S14PetunjukQuiz.vue# S14: Petunjuk Pengerjaan Quiz
│   │   ├── S15KerjakanQuiz.vue# S15: Pengerjaan Quiz (Timer & Navigasi Soal)
│   │   ├── S16HasilQuiz.vue   # S16: Hasil Evaluasi & Pembahasan
│   │   ├── S17Profil.vue      # S17: Profil Akun, Statistik, & Logout
│   │   └── S18StatusKhusus.vue# S18: Komponen Status (Offline, Kosong, Error)
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── supabase/
│   └── schema.sql             # Salinan skema DDL tabel PostgreSQL & kebijakan RLS
├── .env.example
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🗺️ Pemetaan Layar dan Hierarchical Task Analysis (HTA)

| Node HTA | Deskripsi Tindakan | Layar Terkait | Status |
| :--- | :--- | :--- | :---: |
| **0** | Mengoperasikan Aplikasi Pembelajaran REPO | Seluruh Aplikasi | ✅ Selesai |
| **1** | **Login ke Akun** | `S03Login.vue` | ✅ Selesai |
| **1.1** | **Mempelajari Materi** | `S09DaftarBab.vue`, `S10BacaMateri.vue` | ✅ Selesai |
| 1.1.1 s/d 1.1.5 | Akses Materi Bab 1 s/d 5 | `S10BacaMateri.vue` | ✅ Selesai |
| 1.1.x.1 | Membaca Materi Pembelajaran (Markdown) | `S10BacaMateri.vue` | ✅ Selesai |
| 1.1.x.2 | Menekan Tombol "Tandai Selesai" | `S10BacaMateri.vue` | ✅ Selesai |
| 1.1.x.3 | Melanjutkan ke Materi Berikutnya | `S10BacaMateri.vue` | ✅ Selesai |
| 1.1.5.3 | Melanjutkan ke Quiz Bab (Bab Terakhir) | `S10BacaMateri.vue` -> `S14PetunjukQuiz.vue` | ✅ Selesai |
| 1.1.x.4 | Kembali ke Halaman Daftar Materi | `S10BacaMateri.vue` | ✅ Selesai |
| 1.1.6 | Kembali ke Dashboard Utama | Navigasi / Header | ✅ Selesai |
| **1.2** | **Melakukan Simulasi** | `S11DaftarSimulasi.vue`, `S12JalankanSimulasi.vue` | ✅ Selesai |
| 1.2.1 | Simulasi Konversi Biner 8-Bit | `S12JalankanSimulasi.vue` | ✅ Selesai |
| 1.2.1.1 | Membaca / Menutup Petunjuk Singkat | `S12JalankanSimulasi.vue` | ✅ Selesai |
| 1.2.1.2 | Mengubah Input Biner (Toggle 8-bit & Desimal) Real-Time | `S12JalankanSimulasi.vue` | ✅ Selesai |
| 1.2.1.3 | Menekan Tombol Reset Input Biner | `S12JalankanSimulasi.vue` | ✅ Selesai |
| 1.2.1.4 | Kembali ke Halaman Daftar Simulasi | `S12JalankanSimulasi.vue` | ✅ Selesai |
| 1.2.2 | Simulasi Gerbang Logika (AND, OR, NOT, NAND, NOR, XOR) | `S12JalankanSimulasi.vue` | ✅ Selesai |
| 1.2.2.1 | Membaca / Menutup Petunjuk Gerbang Logika | `S12JalankanSimulasi.vue` | ✅ Selesai |
| 1.2.2.2 | Mengubah Switch Input A & B, Menyorot Truth Table | `S12JalankanSimulasi.vue` | ✅ Selesai |
| 1.2.2.3 | Menekan Tombol Reset Input Gerbang | `S12JalankanSimulasi.vue` | ✅ Selesai |
| 1.2.2.4 | Kembali ke Halaman Daftar Simulasi | `S12JalankanSimulasi.vue` | ✅ Selesai |
| 1.2.3 | Kembali ke Daftar Simulasi | Navigasi / Breadcrumbs | ✅ Selesai |
| **1.3** | **Mengerjakan Quiz dan Evaluasi** | `S13DaftarQuiz.vue` s/d `S16HasilQuiz.vue` | ✅ Selesai |
| 1.3.1 | Memilih Quiz yang Terbuka dari Daftar Quiz | `S13DaftarQuiz.vue` | ✅ Selesai |
| 1.3.2 | Membaca Petunjuk Quiz (Soal, Waktu, Aturan Skor) | `S14PetunjukQuiz.vue` | ✅ Selesai |
| 1.3.3 | Memilih Jawaban & Berpindah Soal via Nomor Soal | `S15KerjakanQuiz.vue` | ✅ Selesai |
| 1.3.4 | Menekan Tombol Kirim & Menyetujui Konfirmasi Dialog | `S15KerjakanQuiz.vue` | ✅ Selesai |
| 1.3.5 | Meninjau Skor, Benar/Salah, & Pembahasan | `S16HasilQuiz.vue` | ✅ Selesai |
| 1.3.6 | Ulangi Quiz / Kembali ke Daftar Quiz / Dashboard | `S16HasilQuiz.vue` | ✅ Selesai |
| **1.4** | **Melihat Profil Pengguna & Poin/Badge** | `S17Profil.vue` | ✅ Selesai |
| **1.5** | **Keluar dari Sistem (Logout dengan Konfirmasi)** | `S17Profil.vue` | ✅ Selesai |
| **2** | **Pendaftaran Akun (Register)** | `S04Daftar.vue` | ✅ Selesai |
| 2.1 | Mengisi Form Daftar (Nama, Email, Password, Konfirmasi) | `S04Daftar.vue` | ✅ Selesai |
| 2.2 | Menekan Tombol Daftar | `S04Daftar.vue` | ✅ Selesai |
| 2.3 | Kembali ke Halaman Login | `S04Daftar.vue` | ✅ Selesai |

---

## 📋 Checklist Skenario Demo (Rabu, 25 November 2026)

- [x] **1. Alur Registrasi**: Buka `/daftar`, input nama, email valid, password minimal 8 karakter, konfirmasi cocok, klik Daftar. Akun otomatis terdaftar di Supabase dan dialihkan ke Dashboard.
- [x] **2. Alur Login & Logout**: Keluar via menu Profil (dialog konfirmasi muncul), lalu login kembali via `/login`.
- [x] **3. Dashboard**: Periksa sapaan nama dinamis, kartu *"Lanjutkan Belajar"*, kartu ringkasan progres, dan daftar bab preview.
- [x] **4. Membaca Materi**: Buka Bab 1, baca teks Markdown lengkap dengan subjudul, tekan *"Tandai Selesai Baca"* (progres bertambah), klik *"Lanjut ke Materi Berikutnya"*.
- [x] **5. Simulasi Konversi Biner**: Buka `/simulasi/biner`, toggle 8 bit sakelar secara interaktif, amati pembaruan nilai desimal, heksadesimal, dan rincian langkah perhitungan. Tekan Reset.
- [x] **6. Simulasi Gerbang Logika**: Buka `/simulasi/gerbang-logika`, pilih gerbang (AND, OR, NOT, NAND, NOR, XOR), nyalakan switch input A dan B, amati sorotan baris aktif pada Tabel Kebenaran.
- [x] **7. Evaluasi Quiz**: Buka Bab materi yang sudah selesai, masuk ke Quiz bab tersebut, baca petunjuk (waktu 10 menit, 10 soal), jawab soal, navigasi antar nomor, kirim dengan dialog konfirmasi.
- [x] **8. Tinjauan Hasil Quiz**: Amati skor (0-100), feedback benar/salah berwarna hijau/merah, pembahasan jawaban, dan badge yang diperoleh.
- [x] **9. Profil & Pencapaian**: Lihat rincian total quiz yang diselesaikan, akumulasi poin, koleksi badge, serta data akun pengguna.
- [x] **10. Status Khusus & PWA**: Buka `/status/offline` untuk melihat implementasi status khusus. Uji PWA pada mode build produksi (`npm run preview`) dan periksa ketersediaan materi saat offline.
