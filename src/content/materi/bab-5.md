# Bab 5: Pipeline dan Pemrosesan Paralel

## 1. Konsep Pipelining pada Prosesor
Dalam arsitektur prosesor non-pipelined kuno, instruksi kedua baru boleh diambil dari memori setelah instruksi pertama menyelesaikan seluruh tahapannya (Fetch, Decode, Execute, Write-back). Pendekatan ini membuat banyak unit perangkat keras menganggur selama sebagian besar siklus.

**Pipelining** adalah teknik implementasi di mana beberapa instruksi dieksekusi secara tumpang tindih (*overlap*). Analogi yang paling akurat adalah lini perakitan pabrik mobil atau proses mencuci pakaian di binatu:
- Sambil mesin pengering mengeringkan cucian batch 1, mesin cuci dapat mulai mencuci batch 2, dan petugas dapat menyetrika batch 0.
- Meskipun waktu untuk menyelesaikan satu instruksi secara keseluruhan (latensi) tetap sama, throughput sistem (jumlah instruksi yang selesai per satuan waktu) meningkat drastis mendekati satu instruksi per siklus clock.

---

## 2. Tahapan Pipeline Klasik RISC (5 Tahap)
Banyak mikroprosesor modern menerapkan atau mengembangkan variasi pipeline 5 tahap:
1. **IF (Instruction Fetch):** Mengambil instruksi dari memori instruksi / cache L1.
2. **ID (Instruction Decode & Register Fetch):** Menerjemahkan opcode dan membaca data dari register sumber.
3. **EX (Execute / Address Calculation):** ALU melakukan perhitungan operasi aritmatika atau menghitung alamat memori efektif.
4. **MEM (Memory Access):** Mengakses data dari memori RAM/Cache (khusus instruksi load atau store).
5. **WB (Write Back):** Menuliskan hasil akhir kembali ke dalam file register tujuan.

---

## 3. Bahaya Pipeline (Pipeline Hazards)
Pipelining tidak selalu berjalan mulus. Kondisi di mana instruksi berikutnya tidak dapat dieksekusi pada siklus clock yang dijadwalkan disebut **Pipeline Hazard**:

1. **Structural Hazard:** Konflik perangkat keras ketika dua instruksi membutuhkan komponen fisik yang sama pada siklus yang sama (misalnya jika memori data dan memori instruksi berbagi bus tunggal).
2. **Data Hazard:** Terjadi ketika instruksi membutuhkan hasil data dari instruksi sebelumnya yang masih berada di dalam saluran pipeline dan belum selesai ditulis (Read-After-Write / RAW). Solusi: teknik *Forwarding/Bypassing* atau menyisipkan jeda *stall / bubble*.
3. **Control Hazard (Branch Hazard):** Terjadi akibat instruksi percabangan bersyarat (*if-else* atau *loop*), di mana prosesor belum mengetahui alamat instruksi mana yang harus diambil selanjutnya sampai kondisi percabangan dihitung di tahap EX. Solusi: *Branch Prediction* dan *Speculative Execution*.

---

## 4. Pemrosesan Paralel dan Taksonomi Flynn
Untuk terus meningkatkan performa melampaui batas frekuensi clock (dilema konsumsi daya dan panas), industri komputer beralih ke komputasi paralel.

Michael J. Flynn mengklasifikasikan arsitektur komputer menjadi empat kategori:
1. **SISD (Single Instruction, Single Data):** Komputer sekuensial uniprocessor konvensional.
2. **SIMD (Single Instruction, Multiple Data):** Satu instruksi seragam dieksekusi secara serentak pada banyak data berbeda. Sangat dominan pada GPU (pemrosesan grafis) dan instruksi vektor CPU (Intel AVX / ARM Neon).
3. **MISD (Multiple Instruction, Single Data):** Banyak instruksi memproses satu aliran data tunggal (jarang digunakan, biasanya untuk sistem redundansi penerbangan luar angkasa).
4. **MIMD (Multiple Instruction, Multiple Data):** Beberapa prosesor independen secara simultan mengeksekusi instruksi berbeda pada data yang berbeda. Ini adalah fondasi prosesor Multi-Core modern dan cluster superkomputer saat ini.
