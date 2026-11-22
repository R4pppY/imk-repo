# Bab 1: Sejarah dan Komponen Komputer

## 1. Pengantar dan Perkembangan Komputer
Komputer yang kita gunakan saat ini merupakan hasil evolusi panjang selama beberapa dekade. Istilah *komputer* pada awalnya merujuk pada manusia yang pekerjaannya melakukan perhitungan aritmatika. Namun, seiring meningkatnya kompleksitas data dan kebutuhan komputasi, mesin mekanik dan elektronik mulai dirancang untuk menggantikan kalkulasi manual.

Perkembangan generasi komputer umumnya dibagi menjadi lima tahap:
1. **Generasi Pertama (1940-1956): Tabung Vakum (Vacuum Tubes)**
   Komputer era ini seperti ENIAC dan UNIVAC berukuran sangat masif, memakan daya listrik tinggi, menghasilkan panas besar, dan menggunakan pita magnetik sebagai media penyimpanan data.
2. **Generasi Kedua (1956-1963): Transistor**
   Ditemukannya transistor menggantikan tabung vakum. Komputer menjadi jauh lebih kecil, lebih cepat, hemat energi, dan mulai mengenal bahasa pemrograman tingkat tinggi seperti FORTRAN dan COBOL.
3. **Generasi Ketiga (1964-1971): Integrated Circuit (IC)**
   Semikonduktor silikon mengintegrasikan ratusan komponen elektronik ke dalam satu chip kecil, melahirkan sistem operasi yang memungkinkan komputer menjalankan beberapa tugas (multitasking).
4. **Generasi Keempat (1971-Sekarang): Mikroprosesor (VLSI)**
   Teknologi Very Large Scale Integration (VLSI) memungkinkan jutaan hingga miliaran transistor ditempatkan pada satu mikroprosesor, melahirkan era Personal Computer (PC) dan laptop modern.
5. **Generasi Kelima (Masa Kini & Masa Depan): Kecerdasan Buatan dan Komputasi Kuantum**
   Fokus bergeser pada pemrosesan paralel masif, kecerdasan buatan (AI), pembelajaran mesin, serta komputasi kuantum.

---

## 2. Arsitektur Von Neumann
Mayoritas komputer modern mengadopsi model **Von Neumann** yang diperkenalkan pada tahun 1945 oleh matematikawan John von Neumann. Karakteristik utama arsitektur ini adalah konsep *stored-program*, di mana data instruksi dan data komputasi disimpan bersama di dalam satu memori utama yang sama.

Struktur dasar Von Neumann terdiri dari:
- **Central Processing Unit (CPU):** Terdiri dari Arithmetic Logic Unit (ALU) dan Control Unit (CU).
- **Memori Utama (Main Memory):** Menyimpan instruksi program yang sedang berjalan serta data yang sedang dioperasikan.
- **Unit Input/Output (I/O):** Antarmuka komunikasi antara komputer dengan dunia luar.
- **Sistem Bus:** Kumpulan jalur transmisi fisik yang menghubungkan seluruh komponen.

---

## 3. Komponen Utama Sistem Komputer Modern
Sistem komputer bekerja melalui harmonisasi tiga komponen inti:

### A. Perangkat Keras (Hardware)
Perangkat fisik yang memproses arus listrik dan sinyal logika digital. Terbagi menjadi:
- **Input Device:** Keyboard, mouse, pemindai barcode, sensor digital.
- **Processing Unit:** CPU, GPU (Graphics Processing Unit), dan chipset motherboard.
- **Storage Device:** RAM (memori volatil), SSD/HDD (penyimpanan non-volatil sekunder).
- **Output Device:** Monitor, printer, speaker.

### B. Perangkat Lunak (Software)
Kumpulan kode instruksi yang mengatur perilaku perangkat keras. Terdiri atas:
- **System Software:** Sistem operasi (Linux, Windows, macOS) dan driver perangkat keras.
- **Application Software:** Program yang dirancang untuk kebutuhan spesifik pengguna (browser, perkantoran, media player).

### C. Manusia (Brainware)
Pengguna yang mengoperasikan, memprogram, dan mengelola sistem komputer mulai dari end-user, analis sistem, hingga programmer tingkat rendah.

---

## Contoh Kasus: Siklus Input-Proses-Output
Ketika pengguna menekan tombol huruf 'A' pada keyboard:
1. Keyboard mengirim sinyal scan code biner ke antarmuka I/O.
2. I/O Controller memicu interupsi ke CPU.
3. CPU membaca nilai kode ASCII huruf 'A' ke dalam register.
4. Program teks memproses dan menyimpannya di memori RAM.
5. GPU merender matriks piksel huruf 'A' dan menampilkannya ke layar monitor secara seketika.
