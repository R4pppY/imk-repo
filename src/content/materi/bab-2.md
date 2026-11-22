# Bab 2: Arsitektur dan Cara Kerja CPU

## 1. Pengertian dan Peran CPU
Central Processing Unit (CPU) sering disebut sebagai "otak" dari sistem komputer. Tugas fundamental CPU adalah mengeksekusi instruksi-instruksi berurutan yang tersimpan di dalam memori utama. Setiap program, mulai dari peramban web sederhana hingga simulasi grafis 3D yang kompleks, pada dasarnya diterjemahkan menjadi serangkaian instruksi biner tingkat rendah yang dipahami oleh prosesor.

---

## 2. Komponen Internal Utama CPU
Di dalam sebuah silikon mikroprosesor modern, terdapat empat komponen esensial:

### A. Arithmetic Logic Unit (ALU)
ALU bertanggung jawab atas seluruh operasi matematis dan logis. Operasi matematis meliputi penambahan, pengurangan, perkalian, dan pembagian. Operasi logis meliputi evaluasi gerbang logika seperti AND, OR, NOT, XOR, serta perbandingan relasional (apakah nilai A lebih besar dari nilai B).

### B. Control Unit (CU)
Control Unit bertindak sebagai pengatur lalu lintas dan dirigen orkestra di dalam chip CPU. CU menginterpretasikan instruksi biner yang diambil dari memori, kemudian mengaktifkan jalur sinyal kontrol ke ALU, register, atau memori eksternal sesuai kebutuhan instruksi tersebut.

### C. Register
Register adalah lokasi penyimpanan memori berkecepatan paling tinggi di seluruh sistem komputer, namun memiliki kapasitas yang sangat kecil (hitungan byte hingga kilobyte). Register berada langsung di dalam die silikon CPU. Contoh register krusial:
- **Program Counter (PC):** Menyimpan alamat memori instruksi berikutnya yang akan dieksekusi.
- **Instruction Register (IR):** Menyimpan instruksi biner yang saat ini sedang didekode.
- **Memory Address Register (MAR):** Menyimpan alamat memori yang akan dibaca atau ditulis.
- **Memory Data Register (MDR) / MBR:** Menyimpan data yang baru dibaca dari atau hendak dikirim ke memori.
- **Accumulator (AC):** Menyimpan hasil sementara dari operasi perhitungan ALU.

### D. Bus Internal CPU
Jalur kawat internal yang menghubungkan register-register, ALU, dan CU untuk transfer data berkecepatan gigahertz.

---

## 3. Siklus Instruksi (Instruction Cycle)
Setiap instruksi mesin diproses melalui tahapan berulang yang disebut siklus mesin atau siklus instruksi:

1. **Fetch (Pengambilan):**
   Control Unit membaca alamat dari Program Counter (PC), mengirimkannya ke bus alamat, dan mengambil instruksi dari memori utama ke Instruction Register (IR). Nilai PC kemudian dinaikkan (*increment*) ke alamat instruksi berikutnya.
2. **Decode (Penerjemahan):**
   Control Unit memecah instruksi biner di dalam IR menjadi opcode (kode operasi) dan operan (data atau referensi alamat). CU menentukan operasi apa yang harus dilakukan dan register mana yang terlibat.
3. **Execute (Eksekusi):**
   Sinyal kontrol dikirimkan ke ALU atau register untuk menjalankan perintah, misalnya menjumlahkan isi register A dan register B.
4. **Write-back / Store (Penyimpanan):**
   Hasil perhitungan disimpan kembali ke register yang dituju atau dituliskan kembali ke RAM jika diinstruksikan.

---

## 4. Perbedaan Arsitektur CISC vs RISC
Dalam sejarah arsitektur komputer, terdapat dua filosofi set instruksi utama:
- **CISC (Complex Instruction Set Computer):** Contohnya arsitektur x86 Intel/AMD. Memiliki ratusan instruksi kompleks, di mana satu instruksi dapat melakukan pembacaan memori, perhitungan, dan penyimpanan sekaligus.
- **RISC (Reduced Instruction Set Computer):** Contohnya ARM dan RISC-V. Menggunakan instruksi berukuran tetap yang disederhanakan, menekankan eksekusi cepat dalam satu siklus clock, dan sangat hemat konsumsi daya (populer di smartphone dan laptop modern).
