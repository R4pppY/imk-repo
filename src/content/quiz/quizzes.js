// 50 Soal Pilihan Ganda (10 Soal per Bab)
// Media Pembelajaran REPO - Arsitektur dan Organisasi Komputer
// PENTING: Tim wajib memverifikasi kebenaran isi materi dan soal sebelum presentasi.

export const quizzes = [
  {
    chapterId: 1,
    title: "Quiz Bab 1: Sejarah dan Komponen Komputer",
    description: "Uji pemahaman dasar mengenai sejarah perkembangan komputer, arsitektur Von Neumann, dan komponen utama sistem komputer.",
    timeLimitMinutes: 10,
    questions: [
      {
        id: 1,
        question: "Komponen elektronik utama yang menjadi ciri khas komputer generasi pertama (seperti ENIAC) adalah...",
        options: [
          "Transistor",
          "Tabung Vakum (Vacuum Tube)",
          "Integrated Circuit (IC)",
          "Mikroprosesor VLSI"
        ],
        correctAnswer: 1,
        explanation: "Komputer generasi pertama (1940–1956) mengandalkan tabung vakum sebagai sirkuit komputasi utama sehingga berukuran besar dan menghasilkan panas tinggi."
      },
      {
        id: 2,
        question: "Karakteristik utama dari konsep Arsitektur Von Neumann adalah...",
        options: [
          "Instruksi dan data disimpan di memori utama yang sama (stored-program)",
          "Instruksi dan data memiliki bus dan memori yang terpisah secara permanen",
          "Tidak memerlukan unit kontrol untuk mengeksekusi operasi",
          "Komputer hanya bisa menjalankan satu program permanen tanpa bisa diganti"
        ],
        correctAnswer: 0,
        explanation: "Konsep stored-program pada arsitektur Von Neumann memungkinkan instruksi program dan data komputasi disimpan bersama di dalam satu memori utama."
      },
      {
        id: 3,
        question: "Manakah di bawah ini yang tergolong sebagai perangkat masukan (input device)?",
        options: [
          "Monitor LCD",
          "Printer Inkjet",
          "Keyboard dan Pemindai Barcode",
          "Speaker Aktif"
        ],
        correctAnswer: 2,
        explanation: "Keyboard dan pemindai barcode berfungsi memasukkan data dari pengguna atau lingkungan luar ke dalam sistem komputer."
      },
      {
        id: 4,
        question: "Penemuan komponen apakah yang menandai dimulainya komputer generasi kedua dan membuat komputer lebih kecil serta hemat daya?",
        options: [
          "Pita Magnetik",
          "Transistor",
          "Tabung Hampa",
          "Keping Silikon Mikroprosesor"
        ],
        correctAnswer: 1,
        explanation: "Transistor menggantikan tabung vakum pada komputer generasi kedua (1956–1963), membuat komputer jauh lebih ringkas, cepat, dan hemat energi."
      },
      {
        id: 5,
        question: "Sistem bus pada arsitektur komputer umumnya terbagi menjadi tiga kategori jalur, yaitu...",
        options: [
          "Data Bus, Address Bus, dan Control Bus",
          "Input Bus, Output Bus, dan Memory Bus",
          "Power Bus, Ground Bus, dan Logic Bus",
          "Serial Bus, Parallel Bus, dan Optical Bus"
        ],
        correctAnswer: 0,
        explanation: "Tiga jalur bus sistem standar adalah Address Bus (membawa alamat), Data Bus (membawa data), dan Control Bus (membawa sinyal kendali)."
      },
      {
        id: 6,
        question: "Pada komputer generasi ketiga (1964–1971), kemampuan menjalankan beberapa tugas sekaligus (multitasking) mulai berkembang berkat penggunaan...",
        options: [
          "Tabung vakum ganda",
          "Integrated Circuit (IC)",
          "Komputasi kuantum",
          "Pita kertas berlubang"
        ],
        correctAnswer: 1,
        explanation: "Teknologi Integrated Circuit (IC) mengintegrasikan banyak komponen dalam satu chip silikon sehingga melahirkan sistem operasi modern yang mendukung multitasking."
      },
      {
        id: 7,
        question: "Istilah 'Von Neumann Bottleneck' merujuk pada keterbatasan kinerja akibat...",
        options: [
          "Monitor yang terlalu kecil",
          "Kapasitas keyboard yang terbatas",
          "Penggunaan satu jalur bus yang sama secara bergantian untuk instruksi dan data",
          "Ketiadaan sistem operasi pada komputer modern"
        ],
        correctAnswer: 2,
        explanation: "Karena instruksi dan data berbagi jalur bus dan memori yang sama, kecepatan CPU dapat tertahan saat harus mengambil keduanya secara bergantian."
      },
      {
        id: 8,
        question: "Di bawah ini yang termasuk contoh System Software adalah...",
        options: [
          "Pengolah kata dan peramban web",
          "Sistem operasi Linux dan driver perangkat keras",
          "Keyboard dan mouse",
          "Analis sistem dan programmer"
        ],
        correctAnswer: 1,
        explanation: "System software meliputi sistem operasi (Linux, Windows, macOS) dan driver yang mengelola perangkat keras."
      },
      {
        id: 9,
        question: "Dalam komponen sistem komputer modern, pihak yang mengoperasikan, memprogram, dan mengelola sistem disebut...",
        options: [
          "Hardware",
          "Firmware",
          "Middleware",
          "Brainware"
        ],
        correctAnswer: 3,
        explanation: "Brainware adalah elemen manusia yang berinteraksi dengan dan mengelola sistem komputer, mulai dari end-user hingga programmer."
      },
      {
        id: 10,
        question: "Pada siklus Input–Proses–Output ketika pengguna menekan tombol huruf 'A' di keyboard, perangkat yang merender matriks piksel ke layar monitor adalah...",
        options: [
          "GPU (Graphics Processing Unit)",
          "Hard Disk Drive",
          "Power Supply",
          "I/O Scanner"
        ],
        correctAnswer: 0,
        explanation: "Setelah CPU memproses kode ASCII huruf 'A' dan menyimpannya di RAM, GPU merender matriks piksel untuk ditampilkan pada layar monitor."
      }
    ]
  },
  {
    chapterId: 2,
    title: "Quiz Bab 2: Arsitektur dan Cara Kerja CPU",
    description: "Evaluasi pemahaman tentang komponen internal prosesor, register, siklus instruksi mesin, serta perbandingan CISC dan RISC.",
    timeLimitMinutes: 10,
    questions: [
      {
        id: 11,
        question: "Komponen di dalam CPU yang bertugas melakukan perhitungan matematis dan perbandingan logis adalah...",
        options: [
          "Control Unit (CU)",
          "Arithmetic Logic Unit (ALU)",
          "Program Counter (PC)",
          "Memory Address Register (MAR)"
        ],
        correctAnswer: 1,
        explanation: "ALU menjalankan operasi aritmatika (tambah, kurang, kali, bagi) dan operasi logika maupun perbandingan (AND, OR, NOT, XOR)."
      },
      {
        id: 12,
        question: "Register yang berfungsi menyimpan alamat memori dari instruksi berikutnya yang akan dieksekusi adalah...",
        options: [
          "Instruction Register (IR)",
          "Accumulator (AC)",
          "Program Counter (PC)",
          "Memory Data Register (MDR)"
        ],
        correctAnswer: 2,
        explanation: "Program Counter (PC) selalu menunjuk alamat memori instruksi selanjutnya yang akan diambil (fetch) oleh CPU."
      },
      {
        id: 13,
        question: "Urutan tahapan dasar dalam siklus instruksi (Instruction Cycle) CPU adalah...",
        options: [
          "Execute → Fetch → Decode → Store",
          "Decode → Fetch → Store → Execute",
          "Fetch → Decode → Execute → Store (Write-back)",
          "Store → Decode → Fetch → Execute"
        ],
        correctAnswer: 2,
        explanation: "Siklus instruksi standar dimulai dari Fetch (ambil), Decode (terjemahkan), Execute (jalankan), lalu Store/Write-back (simpan hasil)."
      },
      {
        id: 14,
        question: "Apakah peran utama dari Control Unit (CU) di dalam CPU?",
        options: [
          "Menyimpan data file pengguna secara permanen",
          "Menerjemahkan instruksi dan mengarahkan aliran sinyal kontrol ke komponen lain",
          "Menghubungkan komputer langsung ke jaringan internet",
          "Merender piksel grafis pada layar monitor"
        ],
        correctAnswer: 1,
        explanation: "Control Unit menginterpretasikan instruksi di dalam IR dan mengirimkan sinyal kendali ke ALU, register, dan bus memori."
      },
      {
        id: 15,
        question: "Perbedaan mendasar antara arsitektur RISC dan CISC adalah...",
        options: [
          "RISC menggunakan set instruksi sederhana dan berukuran tetap, sedangkan CISC memiliki instruksi beragam dan kompleks",
          "CISC hanya digunakan pada smartphone bertenaga baterai",
          "RISC tidak memiliki register internal sama sekali",
          "CISC tidak memerlukan tahap decode instruksi"
        ],
        correctAnswer: 0,
        explanation: "RISC menekankan instruksi sederhana berukuran tetap untuk eksekusi cepat dan hemat daya, sedangkan CISC menyediakan banyak instruksi kompleks."
      },
      {
        id: 16,
        question: "Register di dalam CPU yang bertugas menyimpan instruksi biner yang sedang didekode saat ini adalah...",
        options: [
          "Program Counter (PC)",
          "Instruction Register (IR)",
          "Accumulator (AC)",
          "Memory Address Register (MAR)"
        ],
        correctAnswer: 1,
        explanation: "Instruction Register (IR) menampung instruksi yang baru saja diambil dari memori agar dapat dipecah dan diterjemahkan oleh Control Unit."
      },
      {
        id: 17,
        question: "Register yang berfungsi menyimpan hasil sementara dari operasi perhitungan ALU disebut...",
        options: [
          "Accumulator (AC)",
          "Instruction Register (IR)",
          "Program Counter (PC)",
          "Status Bus"
        ],
        correctAnswer: 0,
        explanation: "Accumulator (AC) secara khusus menyimpan nilai hasil sementara dari operasi aritmatika atau logika yang baru dilakukan ALU."
      },
      {
        id: 18,
        question: "Pada tahap Decode dalam siklus instruksi, instruksi biner di dalam IR dipecah menjadi dua bagian utama, yaitu...",
        options: [
          "Input dan Output",
          "RAM dan ROM",
          "Opcode dan Operan",
          "Cache dan Register"
        ],
        correctAnswer: 2,
        explanation: "Opcode menentukan jenis operasi yang harus dijalankan, sedangkan operan menunjukkan data atau alamat register/memori yang terlibat."
      },
      {
        id: 19,
        question: "Manakah di bawah ini yang merupakan contoh prosesor berbasis arsitektur RISC?",
        options: [
          "Intel x86-64 klasik",
          "AMD64",
          "Zilog Z80",
          "ARM dan RISC-V"
        ],
        correctAnswer: 3,
        explanation: "ARM dan RISC-V adalah contoh arsitektur RISC yang terkenal efisien dalam konsumsi daya dan banyak dipakai pada perangkat mobile serta laptop modern."
      },
      {
        id: 20,
        question: "Perbedaan fungsi antara MAR (Memory Address Register) dan MDR (Memory Data Register) adalah...",
        options: [
          "MAR menyimpan alamat memori yang diakses, sedangkan MDR menyimpan data yang dibaca atau ditulis",
          "MAR menyimpan file permanen, sedangkan MDR menyimpan sistem operasi",
          "MAR hanya dipakai untuk instruksi grafis, sedangkan MDR untuk audio",
          "Keduanya memiliki fungsi yang sama persis dengan SSD"
        ],
        correctAnswer: 0,
        explanation: "MAR menunjuk alamat memori tujuan pada Address Bus, sedangkan MDR menampung data yang mengalir lewat Data Bus."
      }
    ]
  },
  {
    chapterId: 3,
    title: "Quiz Bab 3: Sistem Memori Komputer",
    description: "Uji pengetahuan seputar hierarki memori, perbedaan SRAM vs DRAM, mekanisme cache, prinsip lokalitas, dan memori virtual.",
    timeLimitMinutes: 10,
    questions: [
      {
        id: 21,
        question: "Urutan hierarki memori dari yang tercepat ke yang terlambat adalah...",
        options: [
          "Hard Disk → RAM → Cache L1 → Register",
          "Register → Cache L1 → RAM → Penyimpanan Sekunder (SSD/HDD)",
          "RAM → Register → SSD → Cache L2",
          "Cache L3 → Register → RAM → SSD"
        ],
        correctAnswer: 1,
        explanation: "Register berada langsung di inti prosesor sehingga paling cepat, diikuti cache (SRAM), RAM (DRAM), lalu SSD/HDD."
      },
      {
        id: 22,
        question: "Mengapa memori jenis DRAM (Dynamic RAM) memerlukan siklus penyegaran (refresh cycle) secara berkala?",
        options: [
          "Karena muatan listrik pada kapasitor sel memori mengalami kebocoran seiring waktu",
          "Karena DRAM menggunakan tabung vakum yang mudah panas",
          "Agar data di dalamnya otomatis terhapus setiap detik",
          "Untuk memindahkan data secara permanen ke ROM"
        ],
        correctAnswer: 0,
        explanation: "Sel DRAM menggunakan 1 transistor dan 1 kapasitor; muatan kapasitor perlahan bocor sehingga wajib di-refresh ribuan kali per detik."
      },
      {
        id: 23,
        question: "Prinsip yang menyatakan bahwa data di sekitar alamat yang baru saja diakses kemungkinan besar akan segera diakses berikutnya disebut...",
        options: [
          "Lokalitas Temporal",
          "Lokalitas Spasial",
          "Prinsip Virtualisasi",
          "Prinsip Amdahl"
        ],
        correctAnswer: 1,
        explanation: "Lokalitas spasial menjelaskan kecenderungan program mengakses lokasi memori yang berdekatan, seperti elemen-elemen array berurutan."
      },
      {
        id: 24,
        question: "Kondisi di mana CPU mencari data di cache memori dan data tersebut berhasil ditemukan dinamakan...",
        options: [
          "Cache Miss",
          "Cache Hit",
          "Page Fault",
          "Buffer Overflow"
        ],
        correctAnswer: 1,
        explanation: "Cache Hit terjadi saat data ditemukan di cache sehingga CPU tidak perlu mengambilnya dari RAM yang lebih lambat."
      },
      {
        id: 25,
        question: "Apakah fungsi utama dari Memori Virtual pada sistem operasi modern?",
        options: [
          "Menggantikan fungsi prosesor saat beban tinggi",
          "Memperluas ruang alamat memori logis dengan memanfaatkan RAM fisik dan penyimpanan sekunder (swap/pagefile)",
          "Menghilangkan kebutuhan akan keping RAM fisik di motherboard",
          "Mempercepat putaran kipas pendingin komputer"
        ],
        correctAnswer: 1,
        explanation: "Memori virtual menggabungkan RAM dan ruang disk untuk memberi ilusi ruang memori luas serta isolasi alamat bagi setiap proses."
      },
      {
        id: 26,
        question: "Jenis memori manakah yang bersifat non-volatil dan biasanya menyimpan firmware BIOS/UEFI?",
        options: [
          "SRAM",
          "DRAM",
          "ROM (Read-Only Memory)",
          "Register CPU"
        ],
        correctAnswer: 2,
        explanation: "ROM bersifat non-volatil sehingga data firmware BIOS/UEFI tetap tersimpan meski daya listrik dimatikan."
      },
      {
        id: 27,
        question: "Mengapa SRAM (Static RAM) lebih sering dipakai untuk cache CPU daripada RAM utama?",
        options: [
          "Karena harganya sangat murah dan kapasitasnya mencapai terabyte",
          "Karena sangat cepat tanpa memerlukan siklus refresh, tetapi biaya per bitnya mahal",
          "Karena data SRAM tidak hilang saat listrik mati",
          "Karena tidak membutuhkan transistor sama sekali"
        ],
        correctAnswer: 1,
        explanation: "SRAM memakai flip-flop 6 transistor per bit yang sangat cepat dan tidak perlu refresh, namun mahal dan memakan area chip."
      },
      {
        id: 28,
        question: "Contoh penerapan Lokalitas Temporal dalam eksekusi program adalah...",
        options: [
          "Membaca variabel penghitung yang sama berulang-ulang di dalam loop",
          "Mematikan komputer untuk membersihkan RAM",
          "Menyimpan gambar ke cloud storage",
          "Mengganti kabel jaringan LAN"
        ],
        correctAnswer: 0,
        explanation: "Lokalitas temporal terjadi saat data yang baru saja diakses kemungkinan besar segera diakses kembali dalam waktu dekat."
      },
      {
        id: 29,
        question: "Dalam sistem memori virtual, blok berukuran tetap yang dipetakan ke Page Frame di RAM fisik disebut...",
        options: [
          "Sector",
          "Nibble",
          "Opcode",
          "Page"
        ],
        correctAnswer: 3,
        explanation: "Sistem memori virtual membagi ruang alamat logis menjadi blok berukuran tetap bernama Page yang dipetakan ke Page Frame di RAM."
      },
      {
        id: 30,
        question: "Unit perangkat keras yang bertugas mempercepat penerjemahan alamat virtual ke alamat fisik adalah...",
        options: [
          "ALU (Arithmetic Logic Unit)",
          "MMU (Memory Management Unit)",
          "GPU (Graphics Processing Unit)",
          "I/O Controller"
        ],
        correctAnswer: 1,
        explanation: "MMU (Memory Management Unit) bersama TLB menerjemahkan alamat virtual menjadi alamat fisik RAM secara cepat."
      }
    ]
  },
  {
    chapterId: 4,
    title: "Quiz Bab 4: Operasi Aritmatika dan Logika",
    description: "Evaluasi pemahaman sistem bilangan biner, heksadesimal, Two's Complement, gerbang logika, dan sirkuit adder.",
    timeLimitMinutes: 10,
    questions: [
      {
        id: 31,
        question: "Berapa nilai desimal dari bilangan biner 8-bit tak bertanda 00101010?",
        options: [
          "38",
          "42",
          "52",
          "84"
        ],
        correctAnswer: 1,
        explanation: "Perhitungan bobot biner: 32 + 8 + 2 = 42."
      },
      {
        id: 32,
        question: "Gerbang logika manakah yang menghasilkan output bernilai 1 jika dan hanya jika kedua inputnya bernilai berbeda?",
        options: [
          "AND",
          "OR",
          "XOR (Exclusive OR)",
          "NAND"
        ],
        correctAnswer: 2,
        explanation: "Gerbang XOR menghasilkan 1 saat input berbeda (0,1 atau 1,0) dan 0 saat kedua input sama (0,0 atau 1,1)."
      },
      {
        id: 33,
        question: "Bagaimanakah representasi heksadesimal dari nilai biner 1100 1011?",
        options: [
          "CB",
          "BC",
          "AB",
          "D9"
        ],
        correctAnswer: 0,
        explanation: "1100 adalah 12 (huruf C) dan 1011 adalah 11 (huruf B), sehingga representasi heksadesimalnya adalah CB."
      },
      {
        id: 34,
        question: "Mengapa sistem Two's Complement menjadi standar representasi bilangan bulat bertanda di komputer?",
        options: [
          "Karena hanya bisa merepresentasikan bilangan genap",
          "Karena operasi pengurangan dapat memakai sirkuit penjumlah yang sama tanpa sirkuit pengurang terpisah",
          "Karena tidak membutuhkan bit tanda sama sekali",
          "Karena hanya membutuhkan 4 bit memori untuk seluruh angka"
        ],
        correctAnswer: 1,
        explanation: "Dalam Two's Complement, A − B setara dengan A + (−B), sehingga satu rangkaian adder cukup untuk penjumlahan dan pengurangan."
      },
      {
        id: 35,
        question: "Perbedaan utama antara Half Adder dan Full Adder dalam sirkuit aritmatika digital adalah...",
        options: [
          "Half Adder hanya bisa menjumlahkan angka desimal",
          "Full Adder memiliki input Carry In untuk menerima sisa bawaan dari posisi bit sebelumnya",
          "Half Adder memiliki 3 output terpisah",
          "Full Adder tidak memerlukan gerbang logika XOR"
        ],
        correctAnswer: 1,
        explanation: "Full Adder memproses 3 input (A, B, dan Carry In) sehingga dapat dirangkai menjadi penjumlah multi-bit."
      },
      {
        id: 36,
        question: "Satu byte (8 bit) dapat merepresentasikan berapa banyak kombinasi nilai unik?",
        options: [
          "128 kombinasi",
          "64 kombinasi",
          "256 kombinasi",
          "512 kombinasi"
        ],
        correctAnswer: 2,
        explanation: "Jumlah kombinasi dari n bit adalah 2 pangkat n. Untuk 8 bit, 2⁸ = 256 kombinasi nilai unik."
      },
      {
        id: 37,
        question: "Satu digit heksadesimal tepat setara dengan berapa bit biner?",
        options: [
          "4 bit (1 nibble)",
          "2 bit",
          "8 bit (1 byte)",
          "16 bit"
        ],
        correctAnswer: 0,
        explanation: "Karena 16 = 2⁴, setiap 1 digit heksadesimal (0–F) mewakili tepat 4 bit biner atau 1 nibble."
      },
      {
        id: 38,
        question: "Pasangan gerbang logika yang dikenal sebagai 'gerbang universal' karena dapat membentuk seluruh gerbang lain adalah...",
        options: [
          "AND dan OR",
          "NAND dan NOR",
          "XOR dan NOT",
          "OR dan XOR"
        ],
        correctAnswer: 1,
        explanation: "NAND dan NOR bersifat functionally complete (universal) sehingga kombinasi keduanya dapat merekonstruksi semua gerbang logika lain."
      },
      {
        id: 39,
        question: "Berapakah representasi Two's Complement 8-bit untuk bilangan -5 (jika +5 = 0000 0101)?",
        options: [
          "1000 0101",
          "1111 1010",
          "1111 0101",
          "1111 1011"
        ],
        correctAnswer: 3,
        explanation: "Inversi bit dari 0000 0101 adalah 1111 1010 (One's Complement), lalu ditambah 1 menghasilkan 1111 1011."
      },
      {
        id: 40,
        question: "Berapa rentang bilangan bulat bertanda (signed) yang dapat disimpan oleh format Two's Complement 8-bit?",
        options: [
          "-128 hingga +127",
          "0 hingga 255",
          "-255 hingga +255",
          "-64 hingga +63"
        ],
        correctAnswer: 0,
        explanation: "Pada Two's Complement 8-bit, bit paling kiri adalah bit tanda sehingga rentangnya adalah −128 hingga +127."
      }
    ]
  },
  {
    chapterId: 5,
    title: "Quiz Bab 5: Pipeline dan Pemrosesan Paralel",
    description: "Uji pemahaman konsep eksekusi pipeline prosesor, 5 tahap RISC, hazard pipeline, dan taksonomi Flynn.",
    timeLimitMinutes: 10,
    questions: [
      {
        id: 41,
        question: "Tujuan utama penerapan teknik pipelining pada mikroprosesor adalah...",
        options: [
          "Mengurangi konsumsi listrik komputer menjadi nol",
          "Meningkatkan throughput eksekusi instruksi per satuan waktu melalui eksekusi tumpang tindih (overlap)",
          "Memperbesar kapasitas penyimpanan hard disk",
          "Menghapus kebutuhan akan memori RAM"
        ],
        correctAnswer: 1,
        explanation: "Pipelining membuat beberapa instruksi berada di tahap berbeda secara bersamaan, meningkatkan throughput mendekati 1 instruksi per siklus clock."
      },
      {
        id: 42,
        question: "Manakah yang BUKAN merupakan tahapan standar pada pipeline 5-tahap RISC klasik?",
        options: [
          "Instruction Fetch (IF)",
          "Instruction Decode (ID)",
          "Instruction Compile (IC)",
          "Write Back (WB)"
        ],
        correctAnswer: 2,
        explanation: "5 tahap klasik RISC adalah IF, ID, EX, MEM, dan WB. Kompilasi merupakan proses perangkat lunak, bukan tahap pipeline CPU."
      },
      {
        id: 43,
        question: "Kondisi ketika sebuah instruksi membutuhkan data hasil dari instruksi sebelumnya yang belum selesai ditulis dinamakan...",
        options: [
          "Structural Hazard",
          "Data Hazard",
          "Branch Hazard",
          "Hardware Interrupt"
        ],
        correctAnswer: 1,
        explanation: "Data Hazard terjadi akibat ketergantungan data (misalnya Read-After-Write / RAW) antarinstruksi yang berdekatan di pipeline."
      },
      {
        id: 44,
        question: "Berdasarkan Taksonomi Flynn, arsitektur di mana satu instruksi seragam diterapkan secara simultan pada banyak data (seperti pada GPU) disebut...",
        options: [
          "SISD (Single Instruction, Single Data)",
          "SIMD (Single Instruction, Multiple Data)",
          "MISD (Multiple Instruction, Single Data)",
          "MIMD (Multiple Instruction, Multiple Data)"
        ],
        correctAnswer: 1,
        explanation: "SIMD mengeksekusi satu operasi seragam pada banyak elemen data secara paralel, sangat efektif untuk grafis GPU dan instruksi vektor."
      },
      {
        id: 45,
        question: "Solusi perangkat keras modern untuk mengatasi Control Hazard (Branch Hazard) akibat percabangan if-else adalah...",
        options: [
          "Mematikan prosesor sementara waktu",
          "Branch Prediction dan Speculative Execution",
          "Mengubah semua program menjadi kode tanpa percabangan",
          "Menghapus register Program Counter"
        ],
        correctAnswer: 1,
        explanation: "Branch Prediction menebak arah cabang sebelum dievaluasi, lalu Speculative Execution menjalankan instruksi jalur prediksi untuk mencegah stall."
      },
      {
        id: 46,
        question: "Tahap pada pipeline 5-tahap RISC yang bertugas mengakses RAM atau cache untuk instruksi load/store adalah...",
        options: [
          "IF (Instruction Fetch)",
          "ID (Instruction Decode)",
          "MEM (Memory Access)",
          "WB (Write Back)"
        ],
        correctAnswer: 2,
        explanation: "Tahap MEM menangani pembacaan maupun penulisan data ke memori utama/cache khusus untuk instruksi load dan store."
      },
      {
        id: 47,
        question: "Konflik perangkat keras ketika dua instruksi dalam pipeline berebut unit fisik yang sama pada siklus clock yang sama disebut...",
        options: [
          "Structural Hazard",
          "Data Hazard",
          "Control Hazard",
          "Clock Hazard"
        ],
        correctAnswer: 0,
        explanation: "Structural Hazard terjadi saat sumber daya perangkat keras tidak mencukupi untuk melayani dua instruksi secara bersamaan."
      },
      {
        id: 48,
        question: "Teknik apa yang digunakan untuk mengirim langsung hasil operasi dari tahap EX ke instruksi berikutnya tanpa menunggu tahap WB untuk mengurangi Data Hazard?",
        options: [
          "Paging",
          "Forwarding / Bypassing",
          "Multitasking",
          "Swapping"
        ],
        correctAnswer: 1,
        explanation: "Forwarding atau bypassing menyalurkan hasil perhitungan lebih awal langsung ke input ALU instruksi berikutnya guna meminimalkan stall."
      },
      {
        id: 49,
        question: "Prosesor Multi-Core modern dan klaster superkomputer termasuk ke dalam kategori Taksonomi Flynn...",
        options: [
          "SISD",
          "SIMD",
          "MISD",
          "MIMD"
        ],
        correctAnswer: 3,
        explanation: "MIMD (Multiple Instruction, Multiple Data) memungkinkan banyak inti prosesor mengeksekusi instruksi dan data berbeda secara simultan."
      },
      {
        id: 50,
        question: "Apakah efek penerapan pipelining terhadap latensi satu instruksi tunggal dibandingkan prosesor non-pipelined?",
        options: [
          "Latensi satu instruksi menjadi nol detik",
          "Latensi satu instruksi secara teori tetap sama (atau sedikit bertambah karena overhead register pipeline), sementara throughput meningkat",
          "Throughput turun menjadi setengahnya",
          "Jumlah tahapan instruksi berkurang menjadi satu"
        ],
        correctAnswer: 1,
        explanation: "Pipelining mempercepat jumlah instruksi selesai per satuan waktu (throughput), bukan memperpendek total waktu satu instruksi tunggal (latensi)."
      }
    ]
  },
  {
    chapterId: 6,
    title: "Quiz Bab 6: Set Instruksi dan Proses Kerja CPU",
    description: "Uji pemahaman mengenai opcode, kategori instruksi, mode pengalamatan, format alamat, dan mekanisme interupsi CPU.",
    timeLimitMinutes: 10,
    questions: [
      {
        id: 51,
        question: "Apa fungsi opcode?",
        options: [
          "Menentukan operasi yang dijalankan",
          "Mengukur kecepatan bus",
          "Menyimpan seluruh program",
          "Menentukan kapasitas RAM"
        ],
        correctAnswer: 0,
        explanation: "Opcode menentukan operasi yang harus dijalankan CPU."
      },
      {
        id: 52,
        question: "Manakah instruksi transfer data?",
        options: [
          "MOV",
          "ADD",
          "IN",
          "JMP"
        ],
        correctAnswer: 0,
        explanation: "MOV memindahkan data antarlokasi."
      },
      {
        id: 53,
        question: "Pada mode immediate, operand diperoleh dari mana?",
        options: [
          "Alamat memori tidak langsung",
          "Stack saja",
          "Field instruksi",
          "Sel memori yang ditunjuk register"
        ],
        correctAnswer: 2,
        explanation: "Immediate menyertakan nilai operand langsung dalam field instruksi."
      },
      {
        id: 54,
        question: "Berapa akses memori ekstra pada mode indirect menurut modul?",
        options: [
          "1",
          "3",
          "0",
          "2"
        ],
        correctAnswer: 3,
        explanation: "Mode indirect memerlukan dua akses memori ekstra menurut modul."
      },
      {
        id: 55,
        question: "Mode yang menggunakan EA = A + (R) adalah?",
        options: [
          "Direct",
          "Register",
          "Displacement/Indexed",
          "Immediate"
        ],
        correctAnswer: 2,
        explanation: "Displacement/Indexed menghitung alamat efektif dari offset dan isi register."
      },
      {
        id: 56,
        question: "Mode register indirect menyimpan apa di register?",
        options: [
          "Hasil akhir saja",
          "Instruksi berikutnya",
          "Alamat memori operand",
          "Selalu opcode"
        ],
        correctAnswer: 2,
        explanation: "Register indirect menyimpan alamat memori operand dalam register."
      },
      {
        id: 57,
        question: "Instruksi ADD A, B, C dalam format tiga alamat berarti?",
        options: [
          "B = A - C",
          "C = A + B",
          "A = B + C",
          "A = A + B"
        ],
        correctAnswer: 2,
        explanation: "Format tiga alamat ADD A, B, C berarti A = B + C."
      },
      {
        id: 58,
        question: "Format satu alamat menggunakan register implisit apa?",
        options: [
          "Accumulator",
          "Memory Address Register",
          "Program Counter",
          "Instruction Register"
        ],
        correctAnswer: 0,
        explanation: "Format satu alamat menggunakan accumulator secara implisit."
      },
      {
        id: 59,
        question: "Saat interupsi, ke mana konteks CPU disimpan?",
        options: [
          "Bus alamat",
          "Stack",
          "Opcode",
          "Cache saja"
        ],
        correctAnswer: 1,
        explanation: "Konteks CPU disimpan ke stack saat interupsi."
      },
      {
        id: 60,
        question: "Setelah ISR selesai, CPU melakukan apa?",
        options: [
          "Mengulang booting",
          "Mengubah semua instruksi",
          "Memulihkan konteks agar program utama berlanjut",
          "Menghapus semua data"
        ],
        correctAnswer: 2,
        explanation: "Setelah ISR, konteks dipulihkan agar program utama dapat berlanjut."
      }
    ]
  },
  {
    chapterId: 7,
    title: "Quiz Bab 7: Input/Output dan Direct Memory Access",
    description: "Evaluasi pemahaman tentang fungsi modul I/O, Programmed/Interrupt-Driven/DMA, pemetaan I/O, dan IOP.",
    timeLimitMinutes: 10,
    questions: [
      {
        id: 61,
        question: "Mengapa periferal memerlukan modul I/O?",
        options: [
          "RAM tidak dapat menyimpan data",
          "Perbedaan kecepatan, format data, dan mekanisme kontrol",
          "CPU tidak memiliki bus",
          "Semua periferal sama cepat"
        ],
        correctAnswer: 1,
        explanation: "Modul I/O menjembatani perbedaan kecepatan, format, dan kontrol periferal."
      },
      {
        id: 62,
        question: "Apa kelemahan programmed I/O?",
        options: [
          "Selalu memerlukan DMA",
          "Tidak dapat memeriksa status",
          "Tidak menggunakan CPU",
          "CPU membuang waktu untuk polling"
        ],
        correctAnswer: 3,
        explanation: "Programmed I/O memakai polling yang membuang waktu CPU."
      },
      {
        id: 63,
        question: "Pada interrupt-driven I/O, perangkat memberi tahu CPU melalui apa?",
        options: [
          "Perubahan alamat RAM",
          "Polling terus-menerus",
          "Sinyal interrupt",
          "Penghapusan register"
        ],
        correctAnswer: 2,
        explanation: "Perangkat memberi tahu CPU dengan sinyal interrupt saat siap."
      },
      {
        id: 64,
        question: "Apa peran DMA?",
        options: [
          "Menyimpan seluruh program",
          "Memindahkan blok data langsung antara I/O dan RAM",
          "Mengganti ALU",
          "Mendekode semua instruksi"
        ],
        correctAnswer: 1,
        explanation: "DMA memindahkan blok data langsung antara I/O dan RAM."
      },
      {
        id: 65,
        question: "Kapan CPU terlibat pada transfer DMA?",
        options: [
          "Saat setup dan selesai",
          "Pada setiap bit data",
          "Hanya saat boot",
          "Tidak pernah"
        ],
        correctAnswer: 0,
        explanation: "CPU menyiapkan transfer DMA dan menangani pemberitahuan saat selesai."
      },
      {
        id: 66,
        question: "Apa yang dimaksud cycle stealing?",
        options: [
          "I/O menghentikan clock permanen",
          "CPU menghapus cache",
          "DMA mengganti instruksi",
          "DMA meminjam siklus bus untuk transfer"
        ],
        correctAnswer: 3,
        explanation: "Cycle stealing berarti DMA meminjam siklus bus untuk transfer."
      },
      {
        id: 67,
        question: "Apa ciri memory-mapped I/O?",
        options: [
          "Register I/O berbagi ruang alamat dengan RAM",
          "Tidak menggunakan alamat",
          "Memiliki ruang alamat terpisah",
          "Selalu memakai instruksi IN/OUT"
        ],
        correctAnswer: 0,
        explanation: "Memory-mapped I/O memakai ruang alamat yang sama dengan RAM."
      },
      {
        id: 68,
        question: "Isolated I/O menggunakan instruksi khusus apa?",
        options: [
          "ADD/SUB",
          "IN/OUT",
          "JMP/CALL",
          "PUSH/POP"
        ],
        correctAnswer: 1,
        explanation: "Isolated I/O menggunakan instruksi IN dan OUT."
      },
      {
        id: 69,
        question: "Selector Channel menangani apa?",
        options: [
          "Semua perangkat tanpa kontrol",
          "Banyak perangkat lambat sekaligus",
          "Hanya register CPU",
          "Satu perangkat berkecepatan tinggi pada satu waktu"
        ],
        correctAnswer: 3,
        explanation: "Selector Channel melayani satu perangkat berkecepatan tinggi pada satu waktu."
      },
      {
        id: 70,
        question: "Apa ciri I/O Processor (IOP)?",
        options: [
          "Sama dengan register PC",
          "Memiliki prosesor dan memori lokal untuk aktivitas I/O",
          "Hanya berupa kabel pasif",
          "Tidak dapat mengatur I/O"
        ],
        correctAnswer: 1,
        explanation: "IOP memiliki prosesor dan memori lokal untuk mengatur I/O."
      }
    ]
  },
  {
    chapterId: 8,
    title: "Quiz Bab 8: Struktur Interkoneksi Komputer",
    description: "Uji pengetahuan tentang Data/Address/Control Bus, bandwidth bus, arbitrase, timing, dan PCIe.",
    timeLimitMinutes: 10,
    questions: [
      {
        id: 71,
        question: "Bus yang membawa data atau instruksi dua arah adalah?",
        options: [
          "Clock saja",
          "Address bus",
          "Control bus",
          "Data bus"
        ],
        correctAnswer: 3,
        explanation: "Data bus membawa data atau instruksi dua arah."
      },
      {
        id: 72,
        question: "Bus yang menentukan lokasi memori atau port I/O adalah?",
        options: [
          "Control bus",
          "Address bus",
          "Cache bus",
          "Data bus"
        ],
        correctAnswer: 1,
        explanation: "Address bus menentukan lokasi memori atau port I/O."
      },
      {
        id: 73,
        question: "Sinyal Memory Read dan Memory Write dibawa oleh?",
        options: [
          "Control bus",
          "Data bus",
          "RAM",
          "Address bus"
        ],
        correctAnswer: 0,
        explanation: "Control bus membawa sinyal perintah seperti Memory Read dan Write."
      },
      {
        id: 74,
        question: "Berapa bandwidth bus 64-bit pada 100 MHz dengan satu transfer per siklus?",
        options: [
          "100 MB/detik",
          "6400 MB/detik",
          "8 MB/detik",
          "800 MB/detik"
        ],
        correctAnswer: 3,
        explanation: "64 bit = 8 byte; 8 × 100 juta = 800 MB/detik."
      },
      {
        id: 75,
        question: "Apa tujuan bus arbitration?",
        options: [
          "Menghapus seluruh data bus",
          "Mengatur agar satu perangkat mengendalikan bus pada satu waktu",
          "Meningkatkan kapasitas RAM",
          "Mengubah data menjadi alamat"
        ],
        correctAnswer: 1,
        explanation: "Arbitrase memastikan hanya satu perangkat mengendalikan bus pada satu waktu."
      },
      {
        id: 76,
        question: "Pada arbitrase centralized, siapa yang mengatur akses?",
        options: [
          "Satu chip arbiter",
          "Hanya RAM",
          "Setiap perangkat tanpa pengaturan",
          "Hanya cache"
        ],
        correctAnswer: 0,
        explanation: "Arbitrase terpusat menggunakan satu chip arbiter."
      },
      {
        id: 77,
        question: "Synchronous timing menggunakan apa?",
        options: [
          "Request–Acknowledge saja",
          "Tidak ada pewaktuan",
          "Pulsa clock bersama",
          "Alamat acak"
        ],
        correctAnswer: 2,
        explanation: "Synchronous timing mengikuti pulsa clock bersama."
      },
      {
        id: 78,
        question: "Asynchronous timing menggunakan mekanisme apa?",
        options: [
          "Polling tanpa sinyal",
          "Clock bersama wajib",
          "Penghapusan bus",
          "Handshaking Request–Acknowledge"
        ],
        correctAnswer: 3,
        explanation: "Asynchronous timing menggunakan handshaking Request–Acknowledge."
      },
      {
        id: 79,
        question: "Apa kelemahan bus tunggal ketika perangkat bertambah?",
        options: [
          "Semua transfer menjadi instan",
          "Kapasitas RAM selalu naik",
          "Tidak membutuhkan arbitrase",
          "Propagation delay dan bottleneck"
        ],
        correctAnswer: 3,
        explanation: "Bus tunggal mengalami propagation delay dan bottleneck ketika perangkat bertambah."
      },
      {
        id: 80,
        question: "Apa karakteristik koneksi PCIe dalam modul?",
        options: [
          "Serial point-to-point",
          "Paralel bersama",
          "Bus tanpa jalur fisik",
          "Hanya koneksi analog"
        ],
        correctAnswer: 0,
        explanation: "PCIe menggunakan koneksi serial point-to-point."
      }
    ]
  },
  {
    chapterId: 9,
    title: "Quiz Bab 9: Arsitektur CISC dan RISC",
    description: "Evaluasi pemahaman filosofi desain CISC dan RISC, ARM, RISC-V, serta micro-ops pada prosesor x86 modern.",
    timeLimitMinutes: 10,
    questions: [
      {
        id: 81,
        question: "Apa latar belakang desain CISC pada era 1970-an?",
        options: [
          "Tidak ada kebutuhan instruksi",
          "RAM gratis dan sangat cepat",
          "RAM mahal dan lambat sehingga instruksi kompleks menghemat memori program",
          "Semua program memakai GPU"
        ],
        correctAnswer: 2,
        explanation: "CISC dikembangkan saat RAM mahal dan lambat sehingga instruksi kompleks menghemat memori program."
      },
      {
        id: 82,
        question: "Apa tujuan utama RISC?",
        options: [
          "Instruksi sederhana dan seragam untuk mendukung pipeline",
          "Menghilangkan register",
          "Memperbanyak instruksi kompleks",
          "Menghilangkan memori"
        ],
        correctAnswer: 0,
        explanation: "RISC menggunakan instruksi sederhana dan seragam untuk mendukung pipeline."
      },
      {
        id: 83,
        question: "Apa kepanjangan CISC?",
        options: [
          "Complex Internal Storage Control",
          "Complex Instruction Set Computer",
          "Computer Integrated System Core",
          "Central Instruction System Control"
        ],
        correctAnswer: 1,
        explanation: "CISC adalah Complex Instruction Set Computer."
      },
      {
        id: 84,
        question: "Apa kepanjangan RISC?",
        options: [
          "Register Integrated Storage Computer",
          "Reduced Internal System Cache",
          "Random Instruction System Control",
          "Reduced Instruction Set Computer"
        ],
        correctAnswer: 3,
        explanation: "RISC adalah Reduced Instruction Set Computer."
      },
      {
        id: 85,
        question: "Arsitektur yang dikenal sebagai contoh RISC pada perangkat bergerak adalah?",
        options: [
          "ENIAC",
          "ARM",
          "x86-64",
          "IAS"
        ],
        correctAnswer: 1,
        explanation: "ARM merupakan contoh arsitektur RISC pada perangkat bergerak."
      },
      {
        id: 86,
        question: "Apa karakteristik RISC-V menurut modul?",
        options: [
          "Arsitektur terbuka dan bebas royalti",
          "Hanya digunakan pada HDD",
          "Arsitektur tertutup berlisensi wajib",
          "Tidak mendukung instruksi"
        ],
        correctAnswer: 0,
        explanation: "RISC-V merupakan arsitektur terbuka dan bebas royalti."
      },
      {
        id: 87,
        question: "Apa alasan x86-64 tetap dominan pada PC dan server menurut modul?",
        options: [
          "Kompatibilitas perangkat lunak lawas",
          "Tidak memiliki instruksi kompleks",
          "Tidak menggunakan memori",
          "Tidak memakai decoder"
        ],
        correctAnswer: 0,
        explanation: "Kompatibilitas perangkat lunak lawas mendukung dominasi x86-64."
      },
      {
        id: 88,
        question: "Bagaimana CPU x86 modern menangani instruksi kompleks secara internal?",
        options: [
          "Menerjemahkannya menjadi micro-ops sederhana",
          "Mengubahnya menjadi sinyal I/O saja",
          "Menjalankan tanpa decoder",
          "Menghapus instruksi"
        ],
        correctAnswer: 0,
        explanation: "CPU x86 modern menerjemahkan instruksi kompleks menjadi micro-ops sederhana."
      },
      {
        id: 89,
        question: "Apa keuntungan efisiensi daya pada arsitektur ARM menurut modul?",
        options: [
          "Tidak memerlukan energi",
          "Hanya cocok untuk mainframe",
          "Tidak membutuhkan CPU",
          "Cocok untuk perangkat bergerak dan IoT"
        ],
        correctAnswer: 3,
        explanation: "Efisiensi daya ARM cocok untuk perangkat bergerak dan IoT."
      },
      {
        id: 90,
        question: "Dalam contoh A = A × B, apa ciri pendekatan CISC?",
        options: [
          "Satu instruksi kompleks dapat mewakili tugas besar",
          "Tidak dapat mengalikan",
          "Tidak menggunakan operand",
          "Selalu membutuhkan lebih banyak instruksi sederhana"
        ],
        correctAnswer: 0,
        explanation: "Satu instruksi CISC kompleks dapat mewakili tugas yang lebih besar."
      }
    ]
  },
  {
    chapterId: 10,
    title: "Quiz Bab 10: Pipeline dan Multiprosesor",
    description: "Uji pemahaman 5 tahap pipeline RISC klasik, throughput, Power Wall, dan Taksonomi Flynn (SIMD, MIMD).",
    timeLimitMinutes: 10,
    questions: [
      {
        id: 91,
        question: "Apa urutan lima tahap pipeline RISC klasik?",
        options: [
          "WB, MEM, EX, ID, IF",
          "IF, EX, WB, ID, MEM",
          "IF, ID, EX, MEM, WB",
          "ID, IF, MEM, EX, WB"
        ],
        correctAnswer: 2,
        explanation: "Lima tahap pipeline klasik adalah IF, ID, EX, MEM, dan WB."
      },
      {
        id: 92,
        question: "Apa fungsi tahap IF?",
        options: [
          "Membaca data RAM untuk LOAD",
          "Menulis hasil ke register",
          "Menghitung di ALU",
          "Mengambil instruksi"
        ],
        correctAnswer: 3,
        explanation: "IF mengambil instruksi dari memori."
      },
      {
        id: 93,
        question: "Apa fungsi tahap ID?",
        options: [
          "Menerjemahkan opcode dan membaca register",
          "Mengambil instruksi dari memori",
          "Menulis hasil akhir",
          "Menghitung alamat di ALU"
        ],
        correctAnswer: 0,
        explanation: "ID menerjemahkan opcode dan membaca register."
      },
      {
        id: 94,
        question: "Apa fungsi tahap EX?",
        options: [
          "Menulis hasil ke register",
          "Mengambil instruksi",
          "Menerjemahkan opcode saja",
          "Melakukan operasi ALU atau menghitung alamat"
        ],
        correctAnswer: 3,
        explanation: "EX melakukan operasi ALU atau menghitung alamat."
      },
      {
        id: 95,
        question: "Tahap yang membaca atau menulis RAM pada LOAD/STORE adalah?",
        options: [
          "MEM",
          "WB",
          "ID",
          "IF"
        ],
        correctAnswer: 0,
        explanation: "MEM mengakses memori pada instruksi LOAD atau STORE."
      },
      {
        id: 96,
        question: "Apa fungsi tahap WB?",
        options: [
          "Mengambil instruksi",
          "Menyimpan hasil ke register",
          "Mengatur clock",
          "Membaca opcode"
        ],
        correctAnswer: 1,
        explanation: "WB menulis hasil ke register."
      },
      {
        id: 97,
        question: "Apa tujuan utama instruction pipelining?",
        options: [
          "Menghilangkan semua hazard",
          "Menjalankan semua tahap tanpa clock",
          "Meningkatkan throughput melalui eksekusi tumpang tindih",
          "Mengurangi jumlah instruksi menjadi nol"
        ],
        correctAnswer: 2,
        explanation: "Pipeline meningkatkan throughput dengan menumpangtindihkan eksekusi instruksi."
      },
      {
        id: 98,
        question: "Apa batas peningkatan frekuensi clock yang disebut dalam modul?",
        options: [
          "Power Wall",
          "Cache Hit",
          "Bus Grant",
          "Stored Program"
        ],
        correctAnswer: 0,
        explanation: "Power Wall membatasi peningkatan frekuensi clock."
      },
      {
        id: 99,
        question: "Dalam taksonomi Flynn, GPU merupakan contoh apa?",
        options: [
          "MIMD",
          "SIMD",
          "MISD",
          "SISD"
        ],
        correctAnswer: 1,
        explanation: "Dalam contoh modul, GPU merupakan contoh SIMD yang mengolah banyak data dengan satu aliran instruksi."
      },
      {
        id: 100,
        question: "Apa ciri MIMD?",
        options: [
          "Banyak aliran instruksi dan banyak aliran data",
          "Banyak instruksi dan satu data",
          "Satu instruksi dan banyak data",
          "Satu instruksi dan satu data"
        ],
        correctAnswer: 0,
        explanation: "MIMD memiliki banyak aliran instruksi dan banyak aliran data."
      }
    ]
  }
];
