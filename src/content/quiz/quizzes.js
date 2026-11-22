// 25 Soal Pilihan Ganda (5 Soal per Bab)
// Media Pembelajaran REPO - Arsitektur dan Organisasi Komputer
// PENTING: Tim wajib memverifikasi kebenaran isi materi dan soal sebelum presentasi.

export const quizzes = [
  {
    chapterId: 1,
    title: "Quiz Bab 1: Sejarah dan Komponen Komputer",
    description: "Uji pemahaman dasar mengenai sejarah perkembangan komputer dan komponen utama arsitektur Von Neumann.",
    timeLimitMinutes: 5,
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
        explanation: "Komputer generasi pertama (1940-1956) mengandalkan tabung vakum sebagai sirkuit komputasi utama dan tabung sinar katoda untuk memori."
      },
      {
        id: 2,
        question: "Karakteristik utama dari konsep Arsitektur Von Neumann adalah...",
        options: [
          "Instruksi dan data disimpan di memori fisik yang sama (Stored-program)",
          "Instruksi dan data memiliki bus dan memori yang terpisah secara permanen",
          "Tidak memerlukan unit kontrol untuk mengeksekusi operasi",
          "Komputer hanya bisa menjalankan satu program permanen tanpa bisa diganti"
        ],
        correctAnswer: 0,
        explanation: "Konsep stored-program pada arsitektur Von Neumann memungkinkan program (instruksi) dan data komputasi disimpan bersama di dalam satu memori utama."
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
        question: "Penemuan komponen apakah yang menandai dimulainya komputer generasi kedua dan membuat komputer jauh lebih kecil serta hemat daya?",
        options: [
          "Pita Magnetik",
          "Transistor",
          "Tabung Hampa",
          "Keping Silikon Mikroprosesor"
        ],
        correctAnswer: 1,
        explanation: "Transistor ditemukan di Bell Labs pada akhir 1940-an dan mulai menggantikan tabung vakum pada generasi kedua komputer (1956-1963)."
      },
      {
        id: 5,
        question: "Sistem bus pada arsitektur komputer biasanya terbagi menjadi tiga kategori jalur, yaitu...",
        options: [
          "Data Bus, Address Bus, dan Control Bus",
          "Input Bus, Output Bus, dan Memory Bus",
          "Power Bus, Ground Bus, dan Logic Bus",
          "Serial Bus, Parallel Bus, dan Optical Bus"
        ],
        correctAnswer: 0,
        explanation: "Tiga kelompok jalur bus sistem standar adalah Address Bus (alamat), Data Bus (data), dan Control Bus (sinyal kendali operasional)."
      }
    ]
  },
  {
    chapterId: 2,
    title: "Quiz Bab 2: Arsitektur dan Cara Kerja CPU",
    description: "Evaluasi pemahaman tentang komponen internal prosesor dan tahapan siklus instruksi mesin.",
    timeLimitMinutes: 5,
    questions: [
      {
        id: 6,
        question: "Komponen di dalam CPU yang bertugas melakukan perhitungan matematis dan perbandingan logis adalah...",
        options: [
          "Control Unit (CU)",
          "Arithmetic Logic Unit (ALU)",
          "Program Counter (PC)",
          "Memory Address Register (MAR)"
        ],
        correctAnswer: 1,
        explanation: "ALU (Arithmetic Logic Unit) adalah sirkuit digital terintegrasi yang menjalankan operasi aritmatika (penjumlahan/pengurangan) dan operasi logika (AND/OR/XOR)."
      },
      {
        id: 7,
        question: "Register yang berfungsi menyimpan alamat memori dari instruksi berikutnya yang akan dieksekusi adalah...",
        options: [
          "Instruction Register (IR)",
          "Accumulator (AC)",
          "Program Counter (PC)",
          "Memory Data Register (MDR)"
        ],
        correctAnswer: 2,
        explanation: "Program Counter (PC) selalu menunjuk pada alamat memori berikutnya yang akan diambil (fetch) oleh prosesor."
      },
      {
        id: 8,
        question: "Urutan tahapan dasar dalam siklus instruksi (Instruction Cycle) CPU adalah...",
        options: [
          "Execute -> Fetch -> Decode -> Store",
          "Decode -> Fetch -> Store -> Execute",
          "Fetch -> Decode -> Execute -> Store (Write-back)",
          "Store -> Decode -> Fetch -> Execute"
        ],
        correctAnswer: 2,
        explanation: "Siklus instruksi standar diawali dari Fetch (mengambil instruksi dari RAM), Decode (menerjemahkan instruksi), Execute (menjalankan perintah), dan Store/Write-back (menyimpan hasil)."
      },
      {
        id: 9,
        question: "Apakah peran utama dari Control Unit (CU) di dalam CPU?",
        options: [
          "Menyimpan data file pengguna secara permanen",
          "Menerjemahkan instruksi dan mengarahkan aliran sinyal kontrol ke komponen lain",
          "Menghubungkan komputer langsung ke jaringan internet",
          "Merender piksel grafis pada layar monitor"
        ],
        correctAnswer: 1,
        explanation: "Control Unit menginterpretasikan instruksi mesin di Instruction Register dan memicu sinyal kendali yang sesuai ke ALU, register, dan bus memori."
      },
      {
        id: 10,
        question: "Perbedaan mendasar antara arsitektur RISC dan CISC adalah...",
        options: [
          "RISC menggunakan set instruksi sederhana dan berukuran seragam, sedangkan CISC memiliki instruksi beragam dan kompleks",
          "CISC hanya digunakan pada smartphone bertenaga baterai",
          "RISC tidak memiliki register internal sama sekali",
          "CISC tidak memerlukan tahap decode instruksi"
        ],
        correctAnswer: 0,
        explanation: "RISC (Reduced Instruction Set Computer) fokus pada instruksi yang disederhanakan agar selesai dalam satu siklus, sedangkan CISC (Complex) menyediakan instruksi kompleks yang dapat mencakup banyak operasi sekaligus."
      }
    ]
  },
  {
    chapterId: 3,
    title: "Quiz Bab 3: Sistem Memori Komputer",
    description: "Uji pengetahuan seputar hierarki memori, perbedaan SRAM vs DRAM, dan konsep memori virtual.",
    timeLimitMinutes: 5,
    questions: [
      {
        id: 11,
        question: "Urutan hierarki memori dari yang tercepat ke yang terlambat adalah...",
        options: [
          "Hard Disk -> RAM -> Cache L1 -> Register",
          "Register -> Cache L1 -> RAM -> Penyimpanan Sekunder (SSD/HDD)",
          "RAM -> Register -> SSD -> Cache L2",
          "Cache L3 -> Register -> RAM -> SSD"
        ],
        correctAnswer: 1,
        explanation: "Register adalah yang paling cepat (on-die core), diikuti Cache CPU (SRAM), RAM utama (DRAM), dan terakhir SSD/HDD."
      },
      {
        id: 12,
        question: "Mengapa memori jenis DRAM (Dynamic RAM) memerlukan siklus penyegaran (refresh cycle) secara berkala?",
        options: [
          "Karena muatan listrik pada kapasitor sel memori mengalami kebocoran seiring waktu",
          "Karena DRAM menggunakan tabung vakum yang mudah panas",
          "Agar data di dalamnya otomatis terhapus setiap detik",
          "Untuk memindahkan data secara permanen ke ROM"
        ],
        correctAnswer: 0,
        explanation: "Sel DRAM terdiri dari 1 transistor dan 1 kapasitor. Muatan kapasitor secara perlahan bocor sehingga harus diisi ulang (refresh) ribuan kali per detik agar data tidak hilang."
      },
      {
        id: 13,
        question: "Prinsip yang menyatakan bahwa data di sekitar alamat yang baru saja diakses kemungkinan besar akan segera diakses berikutnya disebut...",
        options: [
          "Lokalitas Temporal",
          "Lokalitas Spasial",
          "Prinsip Virtualisasi",
          "Prinsip Amdahl"
        ],
        correctAnswer: 1,
        explanation: "Lokalitas Spasial (Spatial Locality) mengacu pada kecenderungan program mengakses data yang lokasinya berdekatan dalam ruang alamat memori."
      },
      {
        id: 14,
        question: "Kondisi di mana CPU mencari data di cache memori dan data tersebut berhasil ditemukan dinamakan...",
        options: [
          "Cache Miss",
          "Cache Hit",
          "Page Fault",
          "Buffer Overflow"
        ],
        correctAnswer: 1,
        explanation: "Cache Hit adalah peristiwa berhasil ditemukannya blok data yang diminta CPU di dalam cache, sehingga CPU tidak perlu mengakses RAM yang lebih lambat."
      },
      {
        id: 15,
        question: "Apakah fungsi utama dari Memori Virtual pada sistem operasi modern?",
        options: [
          "Menggantikan fungsi prosesor saat beban tinggi",
          "Memperluas ruang alamat memori fisik dengan memanfaatkan penyimpanan sekunder (disk swap/paging)",
          "Menghilangkan kebutuhan akan keping RAM fisik di motherboard",
          "Mempercepat putaran kipas pendingin komputer"
        ],
        correctAnswer: 1,
        explanation: "Memori virtual memetakan ruang memori logis ke RAM fisik dan ruang paging di disk, memberikan kapasitas memori yang seolah-olah jauh lebih besar bagi aplikasi."
      }
    ]
  },
  {
    chapterId: 4,
    title: "Quiz Bab 4: Operasi Aritmatika dan Logika",
    description: "Evaluasi pemahaman sistem bilangan biner, heksadesimal, gerbang logika, dan komplemen dua.",
    timeLimitMinutes: 5,
    questions: [
      {
        id: 16,
        question: "Berapa nilai desimal dari bilangan biner 8-bit tak bertanda `00101010`?",
        options: [
          "38",
          "42",
          "52",
          "84"
        ],
        correctAnswer: 1,
        explanation: "Perhitungan biner: 32 + 8 + 2 = 42."
      },
      {
        id: 17,
        question: "Gerbang logika manakah yang menghasilkan output bernilai 1 jika dan hanya jika kedua inputnya bernilai berbeda?",
        options: [
          "AND",
          "OR",
          "XOR (Exclusive OR)",
          "NAND"
        ],
        correctAnswer: 2,
        explanation: "Gerbang XOR menghasilkan 1 jika salah satu input 1 dan input lainnya 0. Jika kedua input bernilai sama (0,0 atau 1,1), outputnya 0."
      },
      {
        id: 18,
        question: "Bagaimanakah representasi heksadesimal dari nilai biner `1100 1011`?",
        options: [
          "CB",
          "BC",
          "AB",
          "D9"
        ],
        correctAnswer: 0,
        explanation: "1100 dalam biner adalah 12 (huruf C) dan 1011 adalah 11 (huruf B), sehingga menjadi CB."
      },
      {
        id: 19,
        question: "Mengapa sistem Two's Complement (Komplemen Dua) menjadi standar representasi bilangan bulat bertanda di komputer?",
        options: [
          "Karena hanya bisa merepresentasikan bilangan genap",
          "Karena operasi pengurangan dapat dilakukan menggunakan sirkuit penjumlahan yang sama tanpa sirkuit pengurang terpisah",
          "Karena tidak membutuhkan bit tanda sama sekali",
          "Karena hanya membutuhkan 4 bit memori untuk seluruh angka"
        ],
        correctAnswer: 1,
        explanation: "Dalam Two's Complement, perhitungan A - B setara dengan A + (-B), sehingga sirkuit adder yang sama dapat digunakan untuk penjumlahan dan pengurangan."
      },
      {
        id: 20,
        question: "Perbedaan utama antara Half Adder dan Full Adder dalam sirkuit aritmatika digital adalah...",
        options: [
          "Half Adder hanya bisa menjumlahkan angka desimal",
          "Full Adder memiliki input Carry In (Cin) untuk menerima sisa bawaan dari posisi bit sebelumnya",
          "Half Adder memiliki 3 output terpisah",
          "Full Adder tidak memerlukan gerbang logika XOR"
        ],
        correctAnswer: 1,
        explanation: "Full Adder dapat memproses 3 input: dua bit yang dijumlahkan (A dan B) serta Carry In dari kolom bit lebih rendah sebelumnya."
      }
    ]
  },
  {
    chapterId: 5,
    title: "Quiz Bab 5: Pipeline dan Pemrosesan Paralel",
    description: "Uji pemahaman konsep eksekusi pipeline prosesor, hazard, dan taksonomi komputer paralel.",
    timeLimitMinutes: 5,
    questions: [
      {
        id: 21,
        question: "Tujuan utama penerapan teknik pipelining pada mikroprosesor adalah...",
        options: [
          "Mengurangi konsumsi listrik komputer menjadi nol",
          "Meningkatkan throughput eksekusi instruksi per satuan waktu melalui eksekusi tumpang tindih (overlapping)",
          "Memperbesar kapasitas penyimpanan hard disk",
          "Menghapus kebutuhan akan memori RAM"
        ],
        correctAnswer: 1,
        explanation: "Pipelining memungkinkan beberapa instruksi berada dalam berbagai tahap pemrosesan secara bersamaan, sehingga mendekati 1 instruksi selesai per siklus clock."
      },
      {
        id: 22,
        question: "Manakah yang BUKAN merupakan tahapan standar pada pipeline 5-tahap RISC klasik?",
        options: [
          "Instruction Fetch (IF)",
          "Instruction Decode (ID)",
          "Instruction Compile (IC)",
          "Write Back (WB)"
        ],
        correctAnswer: 2,
        explanation: "Tahapan standar 5-tahap RISC adalah IF (Fetch), ID (Decode), EX (Execute), MEM (Memory), dan WB (Write Back). Kompilasi adalah proses software, bukan tahap pipeline CPU."
      },
      {
        id: 23,
        question: "Kondisi ketika sebuah instruksi membutuhkan data yang sedang diproses oleh instruksi sebelumnya dan belum selesai ditulis dinamakan...",
        options: [
          "Structural Hazard",
          "Data Hazard",
          "Branch Hazard",
          "Hardware Interrupt"
        ],
        correctAnswer: 1,
        explanation: "Data Hazard terjadi ketika ada ketergantungan data antara instruksi yang berdekatan di dalam pipa eksekusi."
      },
      {
        id: 24,
        question: "Berdasarkan Taksonomi Flynn, arsitektur komputasi di mana satu instruksi seragam diterapkan secara simultan pada sekumpulan banyak data (seperti pada prosesor grafis / GPU) disebut...",
        options: [
          "SISD (Single Instruction, Single Data)",
          "SIMD (Single Instruction, Multiple Data)",
          "MISD (Multiple Instruction, Single Data)",
          "MIMD (Multiple Instruction, Multiple Data)"
        ],
        correctAnswer: 1,
        explanation: "SIMD (Single Instruction, Multiple Data) menjalankan satu operasi yang sama (misalnya perkalian vektor) pada banyak elemen data sekaligus."
      },
      {
        id: 25,
        question: "Solusi perangkat keras modern untuk mengatasi Control Hazard (Branch Hazard) akibat instruksi percabangan bersyarat (if-else) adalah...",
        options: [
          "Mematikan prosesor sementara waktu",
          "Branch Prediction (prediksi percabangan) dan Speculative Execution",
          "Mengubah semua program menjadi kode tanpa percabangan",
          "Menghapus register Program Counter"
        ],
        correctAnswer: 1,
        explanation: "Branch Prediction memprediksi arah cabang sebelum dievaluasi, dan Speculative Execution mengeksekusi instruksi di jalur prediksi tersebut untuk mencegah stall pipeline."
      }
    ]
  }
];
