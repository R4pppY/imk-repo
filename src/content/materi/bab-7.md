# Bab 7: Input/Output dan Direct Memory Access

> **Target Pembelajaran:** Mahasiswa mampu menjelaskan fungsi modul I/O, membandingkan 3 mekanisme I/O (*Programmed*, *Interrupt*, *DMA*), teknik pemetaan I/O, serta *I/O Channel* / IOP.

## 1. Mengapa Perangkat Periferal Membutuhkan Modul I/O?

Perangkat eksternal (periferal) tidak dihubungkan langsung ke bus sistem CPU karena adanya **perbedaan kecepatan transfer (*data transfer rate*)**, **perbedaan format data dan panjang kata**, serta **perbedaan mekanisme kontrol fisik**.

Untuk menjembatani perbedaan tersebut, **Modul I/O** menjalankan **lima fungsi utama**:

1. **Control & Timing:** Mengatur dan menyinkronkan aliran trafik antara sumber daya internal dan perangkat eksternal.
2. **Komunikasi dengan CPU:** Menerima perintah dari CPU, bertukar data, dan melaporkan status perangkat.
3. **Komunikasi dengan Perangkat:** Mengirim perintah, informasi status, dan data ke periferal.
4. **Data Buffering:** Menampung data sementara untuk menyamakan perbedaan kecepatan CPU/RAM dengan periferal.
5. **Deteksi Kesalahan:** Mendeteksi galat transmisi seperti *parity error* atau *checksum*.

---

## 2. Tiga Mekanisme Transfer I/O

Ada tiga pendekatan utama untuk memindahkan data antara periferal dan sistem komputer:

| Mekanisme | Prinsip Kerja Utama | Kelebihan & Kekurangan |
| :--- | :--- | :--- |
| **Programmed I/O** | CPU aktif memeriksa (*polling*) register status modul I/O berulang kali hingga siap | Sederhana, tetapi membuang waktu CPU (*busy-waiting*) |
| **Interrupt-Driven I/O** | CPU memberi perintah I/O lalu mengerjakan tugas lain; modul I/O mengirim sinyal **interrupt** saat siap | Efisien untuk perangkat lambat/kecil (misal keyboard); kurang efisien untuk transfer file besar karena CPU tetap menyalin tiap kata |
| **Direct Memory Access (DMA)** | *DMA Controller* mengambil alih bus sistem untuk memindahkan blok data langsung antara I/O dan RAM | Sangat efisien untuk SSD NVMe, GPU, dan LAN; CPU hanya terlibat di awal (*setup*) dan akhir (*selesai*) |

---

## 3. Teknik Pengalamatan I/O dan Operasi DMA

### A. Pemetaan Ruang Alamat I/O
- **Memory-Mapped I/O:** Register modul I/O berbagi ruang alamat yang sama dengan RAM utama. CPU dapat menggunakan instruksi memori biasa (`MOV` / `LOAD`) untuk mengakses I/O, namun sedikit mengurangi ruang alamat RAM.
- **Isolated I/O (*Port-Mapped*):** Perangkat I/O memiliki ruang alamat terpisah dari RAM. Memerlukan instruksi khusus (**`IN` / `OUT`**) dan jalur kontrol tambahan, tetapi seluruh ruang alamat RAM tetap utuh.

### B. Teknik Transfer DMA (*Cycle Stealing*)
> **Cycle Stealing:** Saat CPU tidak sedang memakai bus memori, *DMA Controller* **meminjam satu siklus *clock* bus** untuk menyalin satu kata data langsung antara perangkat I/O dan RAM. Dengan cara ini, CPU tetap berjalan dan perlambatan program sangat minimal.

---

## 4. I/O Channel dan I/O Processor (IOP)

Pada sistem berskala besar seperti server *enterprise* dan *mainframe*, digunakan **I/O Channel** yang mampu mengeksekusi serangkaian instruksi I/O sendiri (*channel program*) dari memori utama.

| Komponen | Ciri dan Peran Utama |
| :--- | :--- |
| **Selector Channel** | Menangani **satu perangkat berkecepatan tinggi** pada satu waktu |
| **Multiplexor Channel** | Menangani **banyak perangkat lambat** secara bersamaan |
| **I/O Processor (IOP)** | Memiliki **prosesor dan memori lokal sendiri** untuk mengatur seluruh aktivitas I/O secara independen dari CPU utama |

---

## Ringkasan Inti

- Modul I/O menjembatani perbedaan kecepatan, format data, dan mekanisme kontrol antara CPU dan periferal.
- **Programmed I/O** boros waktu CPU karena *polling*; **Interrupt-Driven I/O** memakai sinyal *interrupt*; **DMA** mentransfer blok data langsung ke RAM.
- **Memory-Mapped I/O** berbagi ruang alamat RAM; **Isolated I/O** memakai instruksi khusus `IN`/`OUT`.
- **Cycle stealing** meminjam siklus bus untuk transfer DMA; **IOP** memiliki prosesor dan memori lokal untuk mengelola I/O mandiri.
