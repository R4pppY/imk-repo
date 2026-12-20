# Bab 2: Arsitektur dan Cara Kerja CPU

## 1. Pengertian dan Peran CPU

**Central Processing Unit (CPU)** sering dijuluki sebagai "otak" dari sistem komputer. Tugas fundamental CPU adalah mengambil dan mengeksekusi instruksi secara berurutan dari memori utama. Setiap aplikasi—mulai dari peramban web hingga simulasi grafis 3D—diterjemahkan menjadi rangkaian instruksi biner tingkat rendah agar dapat dijalankan oleh prosesor.

---

## 2. Komponen Internal Utama CPU

Di dalam sebuah *die* silikon mikroprosesor modern, terdapat empat komponen esensial yang bekerja bersama:

### A. Arithmetic Logic Unit (ALU)
Bertanggung jawab menjalankan seluruh **operasi aritmatika** (penjumlahan, pengurangan, perkalian, pembagian) serta **operasi logika dan perbandingan** (`AND`, `OR`, `NOT`, `XOR`, serta pengecekan kondisi seperti lebih besar atau sama dengan).

### B. Control Unit (CU)
Bertindak sebagai pengatur lalu lintas dan koordinator di dalam CPU. CU menerjemahkan instruksi biner yang diambil dari memori, lalu mengirimkan sinyal kendali ke ALU, register, dan bus sistem sesuai perintah instruksi tersebut.

### C. Register
Memori internal berkecepatan **paling tinggi** di seluruh sistem komputer, dengan kapasitas sangat kecil (hitungan byte hingga kilobyte). Beberapa register krusial:

| Nama Register | Singkatan | Fungsi Utama |
| :--- | :--- | :--- |
| **Program Counter** | `PC` | Menyimpan alamat memori instruksi berikutnya yang akan dieksekusi |
| **Instruction Register** | `IR` | Menyimpan instruksi biner yang saat ini sedang didekode |
| **Memory Address Register** | `MAR` | Menyimpan alamat memori yang akan dibaca atau ditulis |
| **Memory Data Register** | `MDR` / `MBR` | Menyimpan data yang baru dibaca dari atau hendak dikirim ke memori |
| **Accumulator** | `AC` | Menyimpan hasil sementara dari operasi perhitungan ALU |

### D. Bus Internal CPU
Jalur komunikasi internal berkecepatan gigahertz yang menghubungkan register, ALU, dan CU untuk memindahkan data serta sinyal kendali secara instan.

---

## 3. Siklus Instruksi (*Instruction Cycle*)

Setiap instruksi mesin dieksekusi melalui empat tahapan berulang yang disebut **siklus instruksi**:

1. **Fetch (Pengambilan):** Control Unit membaca alamat dari `PC`, mengirimkannya lewat *Address Bus*, lalu mengambil instruksi dari memori utama ke `IR`. Nilai `PC` dinaikkan (*increment*) menuju alamat instruksi berikutnya.
2. **Decode (Penerjemahan):** Control Unit memecah instruksi biner di dalam `IR` menjadi **opcode** (jenis operasi) dan **operan** (data atau referensi alamat register/memori).
3. **Execute (Eksekusi):** Sinyal kontrol dikirimkan ke ALU atau unit terkait untuk menjalankan perintah, misalnya menjumlahkan isi register A dan register B.
4. **Write-Back / Store (Penyimpanan):** Hasil eksekusi ditulis kembali ke register tujuan atau ke memori RAM apabila diinstruksikan.

> **Contoh Alur Sederhana:** Saat CPU mengeksekusi perintah `ADD R1, R2` (jumlahkan nilai `R1` dan `R2`), `PC` menunjuk alamat instruksi → instruksi di-fetch ke `IR` → CU mengenali opcode `ADD` → ALU menjumlahkan kedua register → hasilnya disimpan kembali ke register tujuan.

---

## 4. Perbandingan Arsitektur CISC vs RISC

Dua filosofi desain *Instruction Set Architecture* (ISA) paling berpengaruh di industri prosesor:

| Aspek | CISC (*Complex Instruction Set*) | RISC (*Reduced Instruction Set*) |
| :--- | :--- | :--- |
| **Contoh Arsitektur** | x86 / x86-64 (Intel, AMD) | ARM, RISC-V, Apple Silicon |
| **Kompleksitas Instruksi** | Ratusan instruksi kompleks | Instruksi sederhana & seragam |
| **Ukuran Instruksi** | Bervariasi (*variable-length*) | Tetap (*fixed-length*) |
| **Fokus Desain** | Satu instruksi mengerjakan banyak hal | Eksekusi cepat (≈ 1 siklus *clock*) |
| **Konsumsi Daya** | Relatif lebih tinggi | Sangat efisien & hemat daya |

---

## Ringkasan Inti

- Komponen utama CPU terdiri dari **ALU**, **Control Unit (CU)**, **Register**, dan **Bus Internal**.
- Setiap perintah mesin melalui siklus **`Fetch → Decode → Execute → Store (Write-Back)`**.
- **CISC** mengutamakan instruksi kaya dan kompleks, sedangkan **RISC** mengutamakan kesederhanaan, kecepatan *pipeline*, dan efisiensi daya.
