# Bab 3: Sistem Memori Komputer

## 1. Konsep Hierarki Memori
Dalam merancang sistem komputer, arsitek menghadapi dilema klasik tripartit: **kecepatan, kapasitas, dan biaya**. Memori yang sangat cepat (seperti register dan SRAM) berharga mahal dan memakan area chip yang besar, sedangkan memori berkapasitas besar (seperti hard drive dan SSD) memiliki latensi akses yang relatif lambat.

Untuk mengatasi kesenjangan ini, komputer dirancang menggunakan struktur **Hierarki Memori**:
1. **Level 0 - Register:** Di dalam inti prosesor (< 1 nanodetik, hitungan byte).
2. **Level 1 - Cache L1, L2, L3:** Memori SRAM on-chip (1 - 10 nanodetik, hitungan megabyte).
3. **Level 2 - Memori Utama (RAM):** DRAM off-chip (50 - 100 nanodetik, 8 - 64 gigabyte).
4. **Level 3 - Penyimpanan Sekunder:** NVMe SSD, SATA SSD, HDD (mikrodetik hingga milidetik, terabyte).
5. **Level 4 - Penyimpanan Tersier / Cloud:** Pita magnetik, NAS, cold storage.

Semakin ke atas hierarki, kecepatan akses meningkat drastis, biaya per gigabyte semakin mahal, dan kapasitasnya semakin terbatas.

---

## 2. Memori Utama: RAM dan ROM
- **RAM (Random Access Memory):**
  Memori baca-tulis bersifat **volatil** (seluruh data akan hilang saat daya listrik terputus). Disebut *random access* karena waktu yang dibutuhkan untuk mengakses alamat sel memori manapun relatif sama, terlepas dari lokasi fisiknya.
  - **SRAM (Static RAM):** Menggunakan flip-flop 6-transistor per bit, sangat cepat, tidak memerlukan penyegaran listrik berkala, digunakan untuk cache CPU.
  - **DRAM (Dynamic RAM):** Menggunakan kombinasi 1 transistor dan 1 kapasitor per bit, berdensitas tinggi dan murah, namun muatan kapasitor bocor sehingga memerlukan siklus *refresh* berkala ribuan kali per detik. Digunakan untuk kepingan RAM utama.
- **ROM (Read-Only Memory):**
  Memori non-volatil yang isinya tidak hilang ketika listrik mati. Digunakan untuk menyimpan firmware tingkat rendah seperti BIOS/UEFI dan kode bootstrap sistem.

---

## 3. Mekanisme Cache Memory dan Prinsip Lokalitas
Cache memori bekerja sebagai jembatan penahan antara CPU yang super cepat dan RAM yang lebih lambat. Keberhasilan cache bergantung pada fenomena empiris yang disebut **Prinsip Lokalitas (Principle of Locality)**:
- **Lokalitas Temporal (Temporal Locality):** Jika suatu data atau instruksi baru saja diakses oleh program, kemungkinan besar data tersebut akan diakses kembali dalam waktu dekat (contohnya variabel dalam perulangan / loop).
- **Lokalitas Spasial (Spatial Locality):** Jika suatu alamat memori diakses, kemungkinan besar alamat-alamat memori di sekitarnya juga akan segera diakses (contohnya elemen-elemen array atau baris kode berurutan).

Ketika CPU mencari data dan menemukannya di dalam cache, kondisi ini disebut **Cache Hit**. Sebaliknya jika data tidak ditemukan dan CPU terpaksa membaca dari RAM, terjadi **Cache Miss**, yang menyebabkan prosesor harus menunggu (stall).

---

## 4. Konsep Memori Virtual
Memori virtual adalah teknik manajemen memori sistem operasi yang mengombinasikan RAM fisik dengan ruang penyimpanan disk (swap/pagefile). Memori virtual memberikan ilusi kepada setiap aplikasi seolah-olah memiliki ruang alamat memori kontigu yang luas dan terisolasi dari proses lain. Data dibagi menjadi blok-blok berukuran tetap yang disebut **Pages**, yang dipetakan ke **Page Frames** pada RAM fisik menggunakan tabel halaman (Page Table) dan dipercepat oleh perangkat keras MMU (Memory Management Unit).
