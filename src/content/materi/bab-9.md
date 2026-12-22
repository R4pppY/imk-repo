# Bab 9: Arsitektur CISC dan RISC

> **Target Pembelajaran:** Mahasiswa mampu menguraikan filosofi, karakteristik teknis, perbandingan eksekusi kode, serta penerapan CISC dan RISC pada perangkat komputasi modern.

## 1. Latar Belakang dan Filosofi Desain

- **CISC (*Complex Instruction Set Computer*):** Lahir pada era 1970-an ketika **memori RAM sangat mahal dan lambat**. Instruksi kompleks dirancang agar satu instruksi mesin dapat menyelesaikan operasi multi-langkah sekaligus untuk menghemat memori program.
- **RISC (*Reduced Instruction Set Computer*):** Muncul pada era 1980-an setelah riset menunjukkan bahwa **80% waktu eksekusi program hanya memakai 20% instruksi sederhana**. RISC menyederhanakan set instruksi agar cepat, seragam, dan sangat mendukung *pipelining*.

---

## 2. Perbandingan Mendalam Karakteristik CISC vs RISC

| Karakteristik | CISC (*Complex Instruction Set*) | RISC (*Reduced Instruction Set*) |
| :--- | :--- | :--- |
| **Jumlah & Kompleksitas** | Banyak dan kompleks; satu instruksi bisa menjalankan beberapa langkah | Sedikit dan sederhana; satu instruksi menjalankan satu operasi dasar |
| **Ukuran Instruksi** | Bervariasi (*variable-length*, misal `1–15 byte` pada x86) | Tetap (*fixed-length*, umumnya `32-bit`), memudahkan *decoding* |
| **Akses Memori** | Banyak instruksi dapat langsung memproses operand di memori | Arsitektur ***Load/Store***: ALU hanya bekerja pada register |
| **Jumlah Register** | Relatif sedikit | Banyak register *general-purpose* (mengurangi akses RAM) |
| **Desain Control Unit** | Umumnya *Microprogrammed* (fleksibel namun lebih lambat) | *Hardwired* (rangkaian logika langsung, sangat cepat) |
| **Eksekusi & Efisiensi** | Multi-siklus per instruksi; daya lebih besar | Target `1` instruksi per siklus (`CPI ≈ 1`); sangat hemat daya |
| **Contoh Arsitektur** | Intel / AMD `x86-64` | **ARM** (Apple M-series, Snapdragon), **RISC-V** (*open-source*) |

---

## 3. Contoh Perbandingan Eksekusi Kode (`A = A × B`)

Perhatikan perbedaan pendekatan ketika mengalikan dua nilai yang tersimpan di memori:

```text
; Gaya CISC (1 instruksi kompleks):
MUL A, B        ; Langsung baca A & B dari RAM, kalikan, simpan hasil ke RAM A

; Gaya RISC (4 instruksi Load/Store sederhana):
LOAD  R1, A     ; Muat data A ke register R1
LOAD  R2, B     ; Muat data B ke register R2
MUL   R1, R1, R2; Kalikan di dalam ALU (hanya antar register)
STORE A, R1     ; Simpan hasil dari R1 kembali ke memori A
```

Pada CISC, satu instruksi kompleks mewakili tugas besar dan menghemat ukuran kode program. Pada RISC, instruksi dipecah menjadi operasi kecil yang seragam agar mudah di-*pipeline* secara paralel.

---

## 4. Penerapan dan Konvergensi Modern

- **RISC** (terutama **ARM**) mendominasi *smartphone*, tablet, mikrokontroler **IoT**, dan laptop hemat daya berkat efisiensi *watt* per performa.
- **RISC-V** hadir sebagai arsitektur set instruksi **terbuka (*open-source*) dan bebas royalti** yang semakin luas digunakan di riset dan industri.
- **CISC (`x86-64`)** tetap dominan pada PC desktop, *gaming*, dan server karena **kompatibilitas perangkat lunak lawas** (*legacy software*) yang sangat besar.

> **Konvergensi Modern:** Secara internal, prosesor `x86` modern menerjemahkan instruksi kompleks menjadi mikro-instruksi sederhana (***micro-ops***) bergaya RISC agar dapat dieksekusi secara paralel dan super cepat.

---

## Ringkasan Inti

- **CISC** = *Complex Instruction Set Computer* (hemat memori program di era RAM mahal, contoh `x86-64`).
- **RISC** = *Reduced Instruction Set Computer* (instruksi sederhana, seragam, mendukung *pipeline*, contoh **ARM** dan **RISC-V**).
- **RISC-V** bersifat terbuka dan bebas royalti; CPU `x86` modern menerjemahkan instruksi kompleks menjadi **`micro-ops`** di dalam decoder.
