# Bab 3: Sistem Memori Komputer

## 1. Konsep Hierarki Memori

Perancang komputer selalu menghadapi kompromi tiga faktor: **kecepatan, kapasitas, dan biaya**. Memori tercepat (register & SRAM) berharga mahal per bit, sedangkan memori berkapasitas besar (SSD & HDD) jauh lebih lambat.

Untuk menyeimbangkan ketiganya, memori disusun dalam **Hierarki Memori** berikut:

| Level | Jenis Memori | Estimasi Latensi | Kapasitas Umum | Sifat Data |
| :--- | :--- | :--- | :--- | :--- |
| **Level 0** | Register (di inti CPU) | `< 1 ns` | Hitungan byte | Volatil |
| **Level 1** | Cache `L1`, `L2`, `L3` (SRAM) | `1–10 ns` | Beberapa MB | Volatil |
| **Level 2** | Memori Utama / RAM (DRAM) | `50–100 ns` | `8–64 GB` | Volatil |
| **Level 3** | Penyimpanan Sekunder (SSD/HDD) | `µs – ms` | `256 GB – TB` | Non-volatil |
| **Level 4** | Penyimpanan Tersier / *Cloud* | Detik–menit | Tak terbatas | Non-volatil |

> **Prinsip Utama:** Semakin ke **atas** hierarki, kecepatan akses semakin tinggi dan biaya per gigabyte semakin mahal, tetapi kapasitasnya semakin kecil.

---

## 2. Memori Utama: RAM dan ROM

### A. RAM (*Random Access Memory*)
Memori baca-tulis yang bersifat **volatil** (isi hilang saat listrik padam). Disebut *random access* karena waktu akses ke setiap alamat sel memori relatif sama. RAM dibagi menjadi dua jenis utama:

| Karakteristik | SRAM (*Static RAM*) | DRAM (*Dynamic RAM*) |
| :--- | :--- | :--- |
| **Struktur Sel** | *Flip-flop* 6 transistor per bit | 1 transistor + 1 kapasitor per bit |
| **Kebutuhan Refresh** | Tidak perlu *refresh* berkala | Perlu *refresh* ribuan kali/detik |
| **Kecepatan & Biaya** | Sangat cepat, harga mahal | Lebih lambat, densitas tinggi & murah |
| **Penerapan Umum** | Cache CPU (`L1`/`L2`/`L3`) | Kepingan RAM utama komputer |

### B. ROM (*Read-Only Memory*)
Memori **non-volatil** yang isinya tetap tersimpan meskipun daya dimatikan. Digunakan untuk menyimpan *firmware* dasar seperti **BIOS/UEFI** serta kode *bootstrap* awal saat komputer menyala.

---

## 3. Cache Memory dan Prinsip Lokalitas

**Cache memory** menjadi jembatan penyangga antara CPU yang sangat cepat dan RAM yang relatif lambat. Efektivitas cache didukung oleh **Prinsip Lokalitas** (*Principle of Locality*):

- **Lokalitas Temporal:** Data atau instruksi yang baru saja diakses cenderung akan segera diakses kembali dalam waktu dekat. *Contoh: variabel penghitung di dalam perulangan (`loop`).*
- **Lokalitas Spasial:** Jika suatu alamat memori diakses, alamat-alamat di sekitarnya cenderung segera ikut diakses. *Contoh: pembacaan elemen `array` secara berurutan.*

Ketika data yang dicari CPU langsung ditemukan di cache, terjadi **Cache Hit**. Sebaliknya, jika data tidak ada di cache dan harus diambil dari RAM, terjadi **Cache Miss** yang memaksa CPU menunggu (*stall*).

---

## 4. Konsep Memori Virtual

**Memori virtual** adalah mekanisme manajemen memori sistem operasi yang menggabungkan RAM fisik dengan ruang penyimpanan sekunder (*swap* / *pagefile*). Dengan memori virtual, setiap aplikasi merasa memiliki ruang alamat memori yang luas dan terisolasi dari proses lain.

- Data dibagi menjadi blok berukuran tetap bernama **Page**.
- *Page* dipetakan ke **Page Frame** pada RAM fisik melalui **Page Table**.
- Proses penerjemahan alamat virtual ke fisik dipercepat oleh perangkat keras **MMU** (*Memory Management Unit*) serta buffer cepat **TLB** (*Translation Lookaside Buffer*).

> **Analogi Sederhana:** Bayangkan **meja belajar** sebagai RAM (cepat tapi terbatas) dan **rak buku** sebagai SSD/HDD (luas tapi lebih lambat). Buku yang sedang dibaca ditaruh di meja, sedangkan buku lain tetap disimpan rapi di rak.

---

## Ringkasan Inti

- **Hierarki Memori** memadukan kecepatan tinggi di dekat CPU dan kapasitas besar di penyimpanan sekunder.
- **SRAM** dipakai untuk cache karena cepat tanpa *refresh*; **DRAM** dipakai untuk RAM utama karena murah dan padat.
- **Cache Hit** mempercepat eksekusi berkat **lokalitas temporal** dan **lokalitas spasial**.
- **Memori virtual** memetakan *Page* ke *Page Frame* menggunakan *Page Table* dan **MMU**.
