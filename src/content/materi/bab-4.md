# Bab 4: Operasi Aritmatika dan Logika

## 1. Representasi Data Biner
Di tingkat perangkat keras, komputer digital hanya mengenali dua status fisik: ada tegangan tinggi (logika 1) dan tegangan rendah / nol (logika 0). Satu digit biner disebut **bit** (*binary digit*). Kumpulan 8 bit membentuk 1 **byte**, yang mampu merepresentasikan 256 ($2^8$) kombinasi nilai yang unik.

Sistem bilangan yang sering digunakan dalam organisasi komputer:
1. **Biner (Basis 2):** Simbol 0 dan 1.
2. **Desimal (Basis 10):** Simbol 0 sampai 9.
3. **Heksadesimal (Basis 16):** Simbol 0-9 dan A-F (di mana A=10, B=11, C=12, D=13, E=14, F=15). Heksadesimal sangat disukai karena setiap digit heksadesimal tepat mewakili 4 digit biner (nibble).
   *Contoh:* Biner `1111 0000` = Hex `F0` = Desimal `240`.

---

## 2. Representasi Bilangan Bulat Bertanda (Signed Numbers)
Untuk merepresentasikan angka negatif dalam format biner, komputer menggunakan standar **Two's Complement (Komplemen Dua)**:
- Bit paling kiri (Most Significant Bit / MSB) berfungsi sebagai bit tanda: `0` untuk positif, `1` untuk negatif.
- Cara mencari representasi negatif dari suatu bilangan biner:
  1. Balik seluruh bit (inversi: 0 menjadi 1, 1 menjadi 0) -> disebut *One's Complement*.
  2. Tambahkan angka 1 pada hasil inversi tersebut.
  *Contoh:* Dalam 8 bit, angka +5 adalah `00000101`. Inversinya adalah `11111010`. Ditambah 1 menjadi `11111011` (-5 dalam Two's Complement).

Kelebihan utama Two's Complement adalah operasi pengurangan dapat dilakukan menggunakan sirkuit penambah (adder) yang sama persis: $A - B = A + (-B)$.

---

## 3. Gerbang Logika Dasar dan Turunan
Sirkuit digital di dalam ALU dibangun dari kombinasi gerbang-gerbang logika dasar:

1. **AND:** Menghasilkan output 1 hanya jika **semua** input bernilai 1.
2. **OR:** Menghasilkan output 1 jika **salah satu atau kedua** input bernilai 1.
3. **NOT (Inverter):** Membalik nilai input tunggal (0 menjadi 1, 1 menjadi 0).
4. **NAND:** Kebalikan dari AND (NOT-AND). Merupakan gerbang *universal* yang dapat merekonstruksi semua gerbang lain.
5. **NOR:** Kebalikan dari OR (NOT-OR). Juga merupakan gerbang universal.
6. **XOR (Exclusive OR):** Menghasilkan output 1 jika nilai input **berbeda** (misalnya 0 dan 1, atau 1 dan 0). Gerbang ini merupakan fondasi sirkuit penjumlahan biner (Half Adder dan Full Adder).

---

## 4. Sirkuit Penjumlah (Adder)
- **Half Adder:** Menjumlahkan dua bit input tunggal ($A$ dan $B$), menghasilkan bit Sum ($S = A \oplus B$) dan bit Carry ($C = A \cdot B$). Half adder belum bisa menerima bit bawaan dari operasi sebelumnya.
- **Full Adder:** Menjumlahkan tiga bit (input $A$, input $B$, dan $C_{in}$ dari posisi kolom bit sebelumnya), menghasilkan Sum dan $C_{out}$.
- Dengan merangkai 8 atau 32 atau 64 Full Adder secara beruntun (*Ripple Carry Adder* atau *Carry Lookahead Adder*), ALU dapat menjumlahkan bilangan multi-bit dalam satu siklus waktu clock.
