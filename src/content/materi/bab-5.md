# Bab 5: Pipeline dan Pemrosesan Paralel

## 1. Konsep Pipelining pada Prosesor

Pada prosesor *non-pipelined* klasik, instruksi kedua baru boleh diambil setelah instruksi pertama selesai melewati seluruh tahapan (*Fetch → Decode → Execute → Write-Back*). Akibatnya, banyak unit perangkat keras di dalam CPU menganggur pada tiap siklus *clock*.

**Pipelining** mengatasi hal ini dengan mengeksekusi beberapa instruksi secara **tumpang tindih (*overlap*)**.

> **Analogi Lini Perakitan / Binatu:** Sambil mesin pengering memproses cucian batch 1, mesin cuci dapat langsung mencuci batch 2, dan petugas menyetrika batch 0. Waktu proses satu cucian (**latensi**) tetap sama, tetapi jumlah cucian selesai per jam (**throughput**) meningkat drastis.

---

## 2. Tahapan Pipeline Klasik RISC (5 Tahap)

Prosesor RISC modern umumnya menggunakan atau mengembangkan lima tahapan pipeline berikut:

| Tahap | Kepanjangan | Aktivitas Utama |
| :--- | :--- | :--- |
| **`IF`** | *Instruction Fetch* | Mengambil instruksi dari memori instruksi / cache `L1` |
| **`ID`** | *Instruction Decode* | Menerjemahkan *opcode* dan membaca register sumber |
| **`EX`** | *Execute* | ALU menjalankan operasi aritmatika atau menghitung alamat efektif |
| **`MEM`** | *Memory Access* | Membaca/menulis data di RAM atau cache (instruksi *load*/*store*) |
| **`WB`** | *Write Back* | Menulis hasil akhir kembali ke register tujuan |

```text
Siklus Clock:   1    2    3    4    5    6    7
Instruksi 1:  [IF] [ID] [EX] [MEM][WB]
Instruksi 2:       [IF] [ID] [EX] [MEM][WB]
Instruksi 3:            [IF] [ID] [EX] [MEM][WB]
```

Dengan pipeline ideal, setelah tahap pengisian awal, **satu instruksi selesai setiap siklus *clock***.

---

## 3. Bahaya Pipeline (*Pipeline Hazards*)

Dalam praktik nyata, instruksi berikutnya tidak selalu dapat berjalan mulus pada siklus yang dijadwalkan. Hambatan ini disebut **Pipeline Hazard**:

| Jenis Hazard | Penyebab Utama | Solusi Umum |
| :--- | :--- | :--- |
| **Structural Hazard** | Dua instruksi berebut unit perangkat keras yang sama pada siklus yang sama | Memisahkan cache instruksi & cache data (*Harvard cache*), duplikasi unit |
| **Data Hazard** | Instruksi membutuhkan hasil dari instruksi sebelumnya yang belum selesai ditulis (*RAW*) | *Forwarding / Bypassing* atau menyisipkan jeda (*stall / bubble*) |
| **Control Hazard** | Instruksi percabangan (`if-else`, `loop`) membuat alamat instruksi berikutnya belum pasti | *Branch Prediction* dan *Speculative Execution* |

---

## 4. Pemrosesan Paralel dan Taksonomi Flynn

Karena peningkatan frekuensi *clock* terbatasi oleh panas dan konsumsi daya (*Power Wall*), industri beralih ke **pemrosesan paralel**. Michael J. Flynn mengklasifikasikan arsitektur komputer menjadi **4 kategori utama**:

| Kategori | Kepanjangan | Cara Kerja | Contoh Nyata |
| :--- | :--- | :--- | :--- |
| **SISD** | *Single Instruction, Single Data* | Satu instruksi memproses satu data (sekuensial) | CPU *single-core* klasik |
| **SIMD** | *Single Instruction, Multiple Data* | Satu instruksi seragam diterapkan ke banyak data sekaligus | **GPU**, instruksi vektor AVX / NEON |
| **MISD** | *Multiple Instruction, Single Data* | Banyak instruksi berbeda mengolah satu aliran data | Sistem redundansi aviasi/luar angkasa |
| **MIMD** | *Multiple Instruction, Multiple Data* | Banyak prosesor menjalankan instruksi & data berbeda bersamaan | Prosesor **Multi-Core** modern & klaster *supercomputer* |

---

## Ringkasan Inti

- **Pipelining** meningkatkan ***throughput*** (jumlah instruksi selesai per satuan waktu), bukan memperpendek latensi satu instruksi tunggal.
- 5 tahap pipeline RISC klasik: **`IF → ID → EX → MEM → WB`**.
- Tiga *hazard* utama adalah **Structural**, **Data**, dan **Control Hazard**.
- **Taksonomi Flynn** mengelompokkan arsitektur menjadi **SISD**, **SIMD**, **MISD**, dan **MIMD**.
