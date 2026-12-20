# Bab 1: Sejarah dan Komponen Komputer

## 1. Pengantar dan Perkembangan Komputer

Istilah **komputer** pada awalnya merujuk pada manusia yang pekerjaannya melakukan perhitungan aritmatika. Seiring meningkatnya kompleksitas data dan kebutuhan komputasi, mesin mekanik hingga elektronik mulai dirancang untuk menggantikan kalkulasi manual secara cepat dan akurat.

Perkembangan generasi komputer secara umum dibagi menjadi **lima tahap utama**:

| Generasi | Periode | Teknologi Utama | Ciri Khas & Contoh |
| :--- | :--- | :--- | :--- |
| **Generasi 1** | 1940–1956 | Tabung Vakum (*Vacuum Tube*) | Ukuran sangat besar, boros daya, panas tinggi (ENIAC, UNIVAC) |
| **Generasi 2** | 1956–1963 | Transistor | Lebih kecil, cepat, hemat energi, bahasa FORTRAN & COBOL |
| **Generasi 3** | 1964–1971 | *Integrated Circuit* (IC) | Chip silikon terpadu, mendukung *multitasking* & sistem operasi |
| **Generasi 4** | 1971–Sekarang | Mikroprosesor (VLSI) | Jutaan–miliaran transistor dalam satu chip, era PC & laptop |
| **Generasi 5** | Masa Kini–Depan | AI & Komputasi Paralel | *Machine learning*, pemrosesan masif, komputasi kuantum |

---

## 2. Arsitektur Von Neumann

Mayoritas komputer modern mengadopsi model **Von Neumann** yang diperkenalkan oleh matematikawan John von Neumann pada tahun 1945. Karakteristik utama arsitektur ini adalah konsep ***stored-program***, yaitu instruksi program dan data komputasi disimpan bersama di dalam satu memori utama yang sama.

Struktur dasar arsitektur Von Neumann terdiri dari empat bagian:

- **Central Processing Unit (CPU):** Pusat pemrosesan yang terdiri atas *Arithmetic Logic Unit* (ALU) dan *Control Unit* (CU).
- **Memori Utama (Main Memory):** Menyimpan instruksi program yang sedang dijalankan beserta data yang sedang diolah.
- **Unit Input/Output (I/O):** Antarmuka komunikasi antara komputer dengan pengguna dan perangkat eksternal.
- **Sistem Bus:** Jalur transmisi fisik yang menghubungkan seluruh komponen, terbagi menjadi **Address Bus** (jalur alamat), **Data Bus** (jalur data), dan **Control Bus** (jalur sinyal kendali).

> **Catatan Penting:** Keterbatasan klasik pada arsitektur Von Neumann dikenal sebagai ***Von Neumann Bottleneck***, yaitu kondisi ketika kecepatan CPU terhambat oleh bandwidth jalur bus tunggal yang dipakai bergantian untuk mengambil instruksi dan data.

---

## 3. Komponen Utama Sistem Komputer Modern

Sistem komputer bekerja melalui harmonisasi tiga komponen inti yang saling bergantung:

### A. Perangkat Keras (*Hardware*)
Perangkat fisik yang memproses arus listrik dan sinyal logika digital:
- **Input Device:** Keyboard, mouse, pemindai *barcode*, sensor digital.
- **Processing Unit:** CPU, GPU (*Graphics Processing Unit*), dan *chipset motherboard*.
- **Storage Device:** RAM (penyimpanan volatil) serta SSD/HDD (penyimpanan sekunder non-volatil).
- **Output Device:** Monitor, printer, speaker.

### B. Perangkat Lunak (*Software*)
Kumpulan kode instruksi yang mengatur perilaku perangkat keras:
- **System Software:** Sistem operasi (Linux, Windows, macOS) dan *driver* perangkat keras.
- **Application Software:** Program untuk kebutuhan spesifik pengguna (*browser*, pengolah kata, pemutar media).

### C. Manusia (*Brainware*)
Pengguna yang mengoperasikan, memprogram, dan mengelola sistem komputer—mulai dari pengguna akhir (*end-user*), analis sistem, hingga *programmer* tingkat rendah.

---

## 4. Contoh Kasus: Siklus Input–Proses–Output

> **Skenario:** Apa yang terjadi ketika kamu menekan tombol huruf **`A`** pada keyboard?
>
> 1. Keyboard mengirim sinyal *scan code* biner ke antarmuka I/O.
> 2. *I/O Controller* memicu sinyal **interupsi** kepada CPU.
> 3. CPU membaca representasi kode **ASCII** huruf `A` (`01000001` / `65`) ke dalam register.
> 4. Program pengolah teks memproses karakter tersebut dan menyimpannya sementara di **RAM**.
> 5. **GPU** merender matriks piksel huruf `A` dan menampilkannya ke layar monitor dalam hitungan milidetik.

---

## Ringkasan Inti

- Evolusi komputer berkembang dari **tabung vakum → transistor → IC → mikroprosesor VLSI → AI & paralel**.
- **Arsitektur Von Neumann** memperkenalkan konsep *stored-program* dengan empat elemen: CPU, Memori Utama, I/O, dan Sistem Bus.
- Sistem komputer utuh membutuhkan kerja sama antara **Hardware**, **Software**, dan **Brainware**.
