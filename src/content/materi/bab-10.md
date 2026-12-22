# Bab 10: Pipeline dan Multiprosesor

> **Target Pembelajaran:** Mahasiswa mampu menjelaskan 5 tahap pipeline, menghitung speedup, mengatasi 3 jenis hazard, serta membedakan *single/multiprocessor*, taksonomi Flynn, dan *parallel processing*.

## 1. Lima Tahap *Instruction Pipelining* dan Rumus Kinerja

***Instruction Pipelining*** meningkatkan *throughput* instruksi dengan membagi eksekusi menjadi beberapa stasiun kerja yang berjalan tumpang tindih (*overlapping*), mirip lini perakitan pabrik. Lima tahap pipeline RISC klasik adalah:

| Tahap | Kepanjangan | Aktivitas Utama |
| :--- | :--- | :--- |
| **`IF`** | *Instruction Fetch* | Mengambil instruksi dari memori instruksi / cache `L1` |
| **`ID`** | *Instruction Decode* | Menerjemahkan *opcode* dan membaca register sumber |
| **`EX`** | *Execute* | Melakukan operasi ALU atau menghitung alamat efektif |
| **`MEM`** | *Memory Access* | Membaca atau menulis RAM pada instruksi `LOAD` / `STORE` |
| **`WB`** | *Write-Back* | Menyimpan hasil akhir kembali ke register tujuan |

```text
Siklus Clock:   1    2    3    4    5    6    7
Instruksi 1:  [IF] [ID] [EX] [MEM][WB]
Instruksi 2:       [IF] [ID] [EX] [MEM][WB]
Instruksi 3:            [IF] [ID] [EX] [MEM][WB]
```

### Rumus Siklus Clock & Speedup Pipeline Ideal

Untuk **`k`** tahap pipeline dan **`N`** jumlah instruksi:

- **Tanpa Pipeline (*Non-pipelined*):** `Total Siklus = k × N`
- **Dengan Pipeline (Ideal):** `Total Siklus = k + N - 1`
- **Speedup:** `(k × N) / (k + N - 1)`

> **Contoh Perhitungan (`k = 5`, `N = 100`):**
> - *Non-pipelined*: `5 × 100 = 500` siklus
> - *Pipelined*: `5 + 100 - 1 = 104` siklus
> - *Speedup*: `500 / 104 ≈ 4,81×` lebih cepat (mendekati ideal `5×`)

---

## 2. Tiga Jenis *Pipeline Hazard* dan Solusinya

Hambatan yang menyebabkan jeda (*stall* / *bubble*) di dalam pipeline terbagi menjadi tiga jenis:

| Jenis Hazard | Penyebab Terjadinya *Stall / Bubble* | Solusi Arsitektur Modern |
| :--- | :--- | :--- |
| **Structural Hazard** | Dua instruksi berebut sumber daya hardware yang sama pada siklus *clock* yang sama | Memisahkan L1 *Instruction Cache* dan L1 *Data Cache* (arsitektur Harvard internal) |
| **Data Hazard** | Suatu instruksi membutuhkan data hasil instruksi sebelumnya yang belum selesai tahap *Write-Back* | ***Forwarding / Bypassing*** (kirim hasil ALU langsung ke input instruksi berikutnya) atau *stall* |
| **Control Hazard** | Instruksi percabangan (`branch`/`if-else`) mengubah alur `PC` sehingga instruksi yang terlanjur di-fetch salah | ***Branch Prediction*** (memprediksi arah lompatan) dan *flushing* bila prediksi meleset |

---

## 3. *Single Processor*, *Multiprosesor*, dan *Parallel Processing*

- **Single Processor (*Single-Core*):** Hanya memiliki satu inti pemroses. Peningkatan performa lewat kenaikan frekuensi *clock* (GHz) akhirnya terbentur batas panas dan konsumsi daya (***Power Wall***).
- **Multiprocessor (*Multi-Core* / SMP):** Menempatkan dua atau lebih inti prosesor dalam satu sistem dengan memori utama bersama (*Symmetric Multiprocessing* / **SMP**). Memberikan peningkatan *throughput*, skalabilitas, dan keandalan (*fault tolerance*).
- **Parallel Processing & Taksonomi Flynn:** Klasifikasi arsitektur paralel berdasarkan jumlah aliran instruksi (*Instruction Stream*) dan aliran data (*Data Stream*):

| Kategori | Kepanjangan | Deskripsi & Contoh |
| :--- | :--- | :--- |
| **SISD** | *Single Instruction, Single Data* | Satu instruksi, satu data (*single processor* klasik) |
| **SIMD** | *Single Instruction, Multiple Data* | Satu instruksi mengolah banyak data sekaligus (**GPU** & instruksi vektor) |
| **MISD** | *Multiple Instruction, Single Data* | Banyak instruksi pada satu data (jarang; sistem *fault-tolerant*) |
| **MIMD** | *Multiple Instruction, Multiple Data* | Banyak instruksi & banyak data simultan (CPU ***multi-core*** & klaster server) |

---

## Ringkasan Inti

- Urutan 5 tahap pipeline klasik: **`IF → ID → EX → MEM → WB`**.
- **Speedup** ideal pipeline: `(k × N) / (k + N - 1)`.
- Tiga hazard utama: **Structural**, **Data** (*Forwarding/Bypassing*), dan **Control** (*Branch Prediction*).
- Batas kenaikan frekuensi *clock* disebut ***Power Wall***; pada Taksonomi Flynn, **GPU** = **SIMD**, CPU *multi-core* = **MIMD**.
