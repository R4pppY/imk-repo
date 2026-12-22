# Bab 8: Struktur Interkoneksi Komputer

> **Target Pembelajaran:** Mahasiswa mampu menjelaskan struktur bus sistem, menghitung bandwidth bus, memahami arbitrase bus, serta membedakan arsitektur PCI paralel dan PCIe serial.

## 1. Struktur Bus Sistem (*Data, Address, Control*)

**Bus** adalah jalur komunikasi bersama yang memindahkan sinyal biner antara CPU, memori utama, dan modul I/O. Tiga kelompok jalur utamanya adalah:

| Kelompok Jalur | Arah Aliran | Fungsi Utama & Contoh Sinyal |
| :--- | :--- | :--- |
| **Data Bus** | Dua arah (*Bidirectional*) | Memindahkan data atau instruksi antar CPU, memori, dan I/O (lebar umum `32-bit`, `64-bit`) |
| **Address Bus** | Satu arah (*Unidirectional*) | Menentukan lokasi sumber atau tujuan memori/port I/O yang dikendalikan CPU |
| **Control Bus** | Kontrol dua arah / per sinyal | Membawa sinyal perintah (`Memory Read`, `Memory Write`, `I/O Read`, `I/O Write`) dan pewaktuan (`Clock`, `Reset`, `Interrupt Request`, `Bus Grant`) |

---

## 2. Menghitung Bandwidth Bus, Arbitrase, dan Pewaktuan

### A. Rumus Bandwidth Maksimum Bus

```text
Bandwidth = Lebar Data Bus (dalam Byte) × Frekuensi Transfer (Hz)
```

> **Contoh Perhitungan:** Sebuah bus selebar **64-bit** (`8 Byte`) berjalan pada kecepatan **100 MHz** (`100 × 10⁶` siklus/detik) dengan satu transfer per siklus:
>
> `Bandwidth = 8 Byte × 100.000.000 Hz = 800 MB/detik`

### B. Bus Arbitration (Arbitrase Bus)
Karena bus digunakan bersama oleh banyak komponen (CPU, DMA, modul I/O), diperlukan **Bus Arbitration** agar **hanya satu perangkat yang mengendalikan bus pada satu waktu**:

- **Centralized Arbitration:** Akses bus diatur oleh **satu chip *arbiter*** terpusat.
- **Distributed Arbitration:** Tidak ada arbiter pusat; setiap modul memiliki logika akses bersama untuk bernegosiasi.

### C. Pewaktuan Transfer (*Bus Timing*)
- **Synchronous Timing:** Koordinasi transfer mengikuti **pulsa *clock* bersama**—sederhana dan cepat.
- **Asynchronous Timing:** Menggunakan mekanisme jabat tangan (*handshaking*) sinyal **`Request–Acknowledge`**—fleksibel untuk perangkat dengan kecepatan beragam.

---

## 3. Dari Bus Tunggal ke PCI dan PCI Express (PCIe)

Arsitektur **bus tunggal** mengalami *propagation delay* dan *bottleneck* ketika jumlah perangkat bertambah banyak. Karena itu, komputer modern beralih ke **hierarki bus jamak (*multiple-bus hierarchy*)** serta mengembangkan standar **PCI** dan penerusnya **PCI Express (PCIe)**:

| Aspek | PCI Klasik (Paralel) | PCI Express / PCIe (Serial) |
| :--- | :--- | :--- |
| **Topologi Jalur** | Bus bersama (*shared parallel bus*); semua perangkat berebut bandwidth | **Serial *point-to-point*** melalui *switch*; tiap perangkat punya jalur dedikasi |
| **Pengiriman Data** | Banyak bit dikirim paralel sekaligus (rawan *clock skew* di frekuensi tinggi) | Berbasis *lane* serial berkecepatan tinggi (`x1`, `x4`, `x8`, `x16`) |
| **Contoh Perangkat** | Kartu ekspansi lama (*sound card*, LAN 100 Mbps) | Kartu grafis modern (`PCIe x16`) dan SSD NVMe (`PCIe x4`) |

> **Mengapa GPU memakai `x16` sedangkan SSD NVMe memakai `x4`?** GPU memproses lalu lintas data grafis dan komputasi paralel yang sangat masif sehingga membutuhkan 16 *lane* sekaligus, sementara SSD NVMe umumnya cukup dengan 4 *lane* untuk menjaga keseimbangan biaya dan kecepatan.

---

## Ringkasan Inti

- **Data Bus** bersifat dua arah (*bidirectional*), **Address Bus** satu arah (*unidirectional*), dan **Control Bus** membawa sinyal kendali seperti `Memory Read`/`Write`.
- **Bandwidth** dihitung dengan `Lebar Data Bus (Byte) × Frekuensi (Hz)`.
- **Bus Arbitration** memastikan hanya satu perangkat menguasai bus; **Synchronous** memakai *clock* bersama, **Asynchronous** memakai *handshaking* `Request–Acknowledge`.
- **PCIe** menggantikan bus paralel PCI klasik dengan koneksi **serial *point-to-point***.
