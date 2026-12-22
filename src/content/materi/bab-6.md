# Bab 6: Set Instruksi dan Proses Kerja CPU

> **Target Pembelajaran:** Mahasiswa mampu merinci elemen instruksi mesin, jenis operand, mode pengalamatan, format alamat, serta proses kerja CPU dengan interupsi.

## 1. Elemen Instruksi Mesin dan ISA

**Instruction Set Architecture (ISA)** adalah kumpulan lengkap instruksi mesin yang dipahami oleh CPU. Setiap instruksi umumnya memiliki **empat elemen dasar**:

1. **Operation Code (*Opcode*):** Menentukan operasi yang harus dijalankan oleh CPU (misalnya penjumlahan, pemindahan data, atau percabangan).
2. **Source Operand Reference:** Menunjuk sumber data masukan yang akan diproses.
3. **Result Operand Reference:** Menentukan tempat hasil operasi disimpan.
4. **Next Instruction Reference:** Menunjuk alamat instruksi berikutnya yang akan dieksekusi setelah instruksi saat ini selesai.

---

## 2. Kategori Instruksi dan Jenis Operand

Secara garis besar, instruksi mesin dikelompokkan ke dalam **empat kategori utama**:

| Kategori Instruksi | Fungsi Utama | Contoh Instruksi *Assembly* |
| :--- | :--- | :--- |
| **Transfer Data** | Memindahkan data antar register atau antara register dan memori | `MOV`, `LOAD`, `STORE`, `PUSH`, `POP` |
| **Aritmatika / Logika** | Melakukan perhitungan matematis dan operasi bitwise | `ADD`, `SUB`, `MUL`, `DIV`, `AND`, `OR`, `XOR` |
| **Kontrol Alur** | Mengubah urutan eksekusi instruksi (percabangan & pemanggilan) | `JMP`, `BEQ`, `BNE`, `CALL`, `RET` |
| **Sistem & I/O** | Berkomunikasi dengan perangkat masukan/keluaran atau sistem | `IN`, `OUT` |

Adapun jenis data atau **operand** yang umum diolah oleh mesin meliputi:

- **Alamat (*Addresses*):** Bilangan bulat tak bertanda (*unsigned integer*) yang merujuk lokasi memori.
- **Angka (*Numbers*):** Bilangan bulat (*integer*) maupun pecahan (*floating-point*).
- **Karakter (*Characters*):** Representasi teks seperti **ASCII** atau **Unicode**.
- **Data Logika (*Logical Data*):** Nilai *boolean* atau kumpulan *bit field*.

---

## 3. Mode Pengalamatan (*Addressing Modes*)

Mode pengalamatan menentukan bagaimana CPU menemukan lokasi operand sebenarnya (*Effective Address* / `EA`) dari sebuah instruksi:

| Mode Pengalamatan | Cara Mendapatkan Operand (`EA`) | Akses Memori Ekstra | Catatan |
| :--- | :--- | :--- | :--- |
| **Immediate** | Nilai operand tertulis langsung di field instruksi (misal `ADD R1, #10`) | `0` kali | Paling cepat |
| **Direct** | Field alamat berisi alamat efektif langsung di memori utama (`EA = A`) | `1` kali | Sederhana |
| **Indirect** | Field alamat menunjuk sel memori yang berisi alamat sebenarnya (`EA = (A)`) | `2` kali | Fleksibel untuk pointer |
| **Register** | Operand tersimpan di dalam register CPU (`EA = R`) | `0` kali | Sangat cepat |
| **Register Indirect** | Register berisi alamat memori tempat operand berada (`EA = (R)`) | `1` kali | Hemat bit alamat |
| **Displacement / Indexed** | Offset dijumlahkan dengan isi register (`EA = A + (R)`) | `1` kali | Ideal untuk *array* |

---

## 4. Format Jumlah Alamat dan Siklus Interupsi

Instruksi dapat dikelompokkan berdasarkan **jumlah alamat operand** yang disebutkannya:

| Format Alamat | Contoh Instruksi | Arti Operasi |
| :--- | :--- | :--- |
| **3-Address** | `ADD A, B, C` | `A = B + C` |
| **2-Address** | `ADD A, B` | `A = A + B` |
| **1-Address** | `ADD X` | `AC = AC + X` (menggunakan *Accumulator* secara implisit) |
| **0-Address** | `PUSH`, `POP`, `ADD` | Arsitektur *Stack* (operand di puncak tumpukan) |

Pada proses kerja CPU, selain siklus **Fetch** dan **Execute**, terdapat tahap **Interrupt Check** di akhir siklus instruksi untuk menanggapi sinyal interupsi dari perangkat atau sistem.

> **Tahapan Penanganan Interupsi (*Interrupt Handling*):**
> 1. **Interrupt Check:** CPU memeriksa apakah ada permintaan interupsi di akhir siklus instruksi.
> 2. **Context Saving:** CPU menyimpan nilai `PC` dan register saat ini ke dalam **Stack**.
> 3. **Eksekusi ISR:** CPU melompat dan menjalankan *Interrupt Service Routine* (**ISR**).
> 4. **Context Restore:** Setelah ISR selesai, CPU memulihkan konteks dari Stack agar program utama berlanjut tanpa terganggu.

---

## Ringkasan Inti

- Empat elemen instruksi: **Opcode**, **Source Operand Reference**, **Result Operand Reference**, dan **Next Instruction Reference**.
- **Mode *Immediate*** dan ***Register*** tercepat (`0` akses memori ekstra); mode ***Indirect*** membutuhkan `2` akses memori ekstra.
- Format **1-address** menggunakan register ***Accumulator*** secara implisit; format **3-address** `ADD A, B, C` berarti `A = B + C`.
- Saat interupsi terjadi, konteks CPU disimpan ke **Stack**, menjalankan **ISR**, lalu dipulihkan kembali.
