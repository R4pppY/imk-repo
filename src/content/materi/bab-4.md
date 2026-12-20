# Bab 4: Operasi Aritmatika dan Logika

## 1. Representasi Data dan Sistem Bilangan

Di tingkat perangkat keras, komputer digital hanya mengenali dua kondisi tegangan listrik: tinggi (logika `1`) dan rendah (logika `0`). Satu digit biner disebut **bit** (*binary digit*). Kumpulan **8 bit** membentuk **1 byte**, yang mampu merepresentasikan **256** (`2⁸`) kombinasi nilai unik (rentang `0` hingga `255` untuk bilangan tak bertanda).

Tiga sistem bilangan utama dalam organisasi komputer:

| Sistem Bilangan | Basis | Simbol Digit | Contoh Nilai 240 |
| :--- | :--- | :--- | :--- |
| **Biner** | Basis 2 | `0`, `1` | `1111 0000` |
| **Desimal** | Basis 10 | `0` – `9` | `240` |
| **Heksadesimal** | Basis 16 | `0`–`9`, `A`–`F` (`A=10` … `F=15`) | `F0` |

> **Tips Konversi Cepat:** Setiap **1 digit heksadesimal** tepat mewakili **4 bit biner (1 nibble)**. Karena itu, biner `1111 0000` langsung dapat ditulis sebagai hex **`F0`** (`1111 = F`, `0000 = 0`). Kamu juga dapat mempraktikkannya langsung di menu **Simulasi Konversi Biner**!

---

## 2. Bilangan Bulat Bertanda (*Two's Complement*)

Untuk merepresentasikan bilangan positif dan negatif dalam biner, komputer modern menggunakan standar **Two's Complement (Komplemen Dua)**:

- Bit paling kiri (**MSB** / *Most Significant Bit*) menandakan tanda: `0` untuk positif, `1` untuk negatif.
- Rentang bilangan 8-bit bertanda adalah **`-128` hingga `+127`**.

### Langkah Mencari Nilai Negatif (`-N`)
1. Balik seluruh bit (`0 → 1`, `1 → 0`) untuk mendapatkan ***One's Complement***.
2. Tambahkan angka **`1`** pada hasil inversi tersebut.

> **Contoh (`+5` menjadi `-5` dalam 8-bit):**
> - `+5` = `0000 0101`
> - *One's Complement* (dibalik) = `1111 1010`
> - Tambah `1` → **`1111 1011`** (`-5`)
>
> Keunggulan utamanya: operasi pengurangan cukup dijalankan dengan sirkuit penambah yang sama: **`A − B = A + (−B)`**.

---

## 3. Gerbang Logika Dasar dan Turunan

Sirkuit digital di dalam ALU dibangun dari kombinasi gerbang logika berikut:

| Gerbang | Simbol / Logika | Output `Q = 1` Ketika… | Keterangan |
| :--- | :--- | :--- | :--- |
| **AND** | `Q = A · B` | **Semua** input bernilai `1` | Perkalian logika |
| **OR** | `Q = A + B` | **Salah satu atau semua** input `1` | Penjumlahan logika |
| **NOT** | `Q = ¬A` | Input bernilai `0` | Membalik nilai (*inverter*) |
| **NAND** | `Q = ¬(A · B)` | Tidak semua input bernilai `1` | **Gerbang universal** |
| **NOR** | `Q = ¬(A + B)` | **Semua** input bernilai `0` | **Gerbang universal** |
| **XOR** | `Q = A ⊕ B` | Kedua input **berbeda** (`0,1` atau `1,0`) | Inti sirkuit *adder* |

> **Coba Sendiri:** Buka menu **Simulasi Gerbang Logika** untuk menekan tombol switch input `A` dan `B` serta melihat baris aktif pada tabel kebenaran secara real-time.

---

## 4. Sirkuit Penjumlah (*Adder*)

Operasi penjumlahan biner di dalam ALU disusun dari blok dasar berikut:

- **Half Adder:** Menjumlahkan dua bit input (`A` dan `B`). Menghasilkan bit **`Sum = A ⊕ B`** dan bit sisa bawaan **`Carry = A · B`**. Belum dapat menerima bit bawaan dari kolom sebelumnya.
- **Full Adder:** Menjumlahkan tiga bit sekaligus (**`A`**, **`B`**, dan **`C_in`** dari kolom bit sebelumnya), menghasilkan **`Sum`** dan **`C_out`**.
- **Multi-Bit Adder:** Dengan merangkai 8, 32, atau 64 *Full Adder* secara beruntun (*Ripple Carry Adder* atau *Carry Lookahead Adder*), ALU mampu menjumlahkan bilangan multi-bit dalam satu siklus *clock*.

---

## Ringkasan Inti

- **1 byte = 8 bit** dengan `256` kombinasi nilai (`0`–`255` *unsigned* atau `-128`–`+127` *signed*).
- **Two's Complement** menyatukan operasi penjumlahan dan pengurangan pada satu rangkaian *adder*.
- **NAND** dan **NOR** disebut **gerbang universal** karena dapat membentuk seluruh gerbang logika lain.
- **Full Adder** memperluas *Half Adder* dengan input `C_in` agar bisa dirangkai menjadi penjumlah multi-bit.
