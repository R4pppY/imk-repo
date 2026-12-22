export const chapters = [
  {
    id: 1,
    title: "Sejarah dan Komponen Komputer",
    description: "Perkembangan komputer dari generasi pertama hingga era modern serta struktur dasar arsitektur Von Neumann.",
    estimatedMinutes: 6,
    file: "bab-1.md",
    topics: [
      "Perkembangan generasi komputer (1 s/d 5)",
      "Konsep arsitektur Von Neumann & Stored-program",
      "Komponen Hardware, Software, dan Brainware",
      "Siklus Input-Proses-Output & Sistem Bus"
    ]
  },
  {
    id: 2,
    title: "Arsitektur dan Cara Kerja CPU",
    description: "Memahami komponen internal prosesor (ALU, CU, Register) dan tahapan siklus instruksi mesin.",
    estimatedMinutes: 7,
    file: "bab-2.md",
    topics: [
      "Fungsi dan peran Central Processing Unit",
      "Komponen internal: ALU, Control Unit, dan Register",
      "Siklus instruksi: Fetch, Decode, Execute, Write-back",
      "Perbedaan arsitektur CISC dan RISC"
    ]
  },
  {
    id: 3,
    title: "Sistem Memori Komputer",
    description: "Hierarki memori komputasi, karakteristik SRAM vs DRAM, prinsip kerja cache, dan memori virtual.",
    estimatedMinutes: 6,
    file: "bab-3.md",
    topics: [
      "Struktur dan piramida Hierarki Memori",
      "Perbedaan mendasar RAM (SRAM/DRAM) dan ROM",
      "Prinsip Lokalitas (Temporal & Spasial) serta Cache Hit/Miss",
      "Konsep memori virtual, paging, dan MMU"
    ]
  },
  {
    id: 4,
    title: "Operasi Aritmatika dan Logika",
    description: "Sistem bilangan digital, representasi biner & Two's Complement, gerbang logika dasar, serta sirkuit adder.",
    estimatedMinutes: 8,
    file: "bab-4.md",
    topics: [
      "Representasi Biner, Desimal, dan Heksadesimal",
      "Representasi bilangan bertanda Two's Complement",
      "Gerbang logika: AND, OR, NOT, NAND, NOR, XOR",
      "Sirkuit penambah: Half Adder dan Full Adder"
    ]
  },
  {
    id: 5,
    title: "Pipeline dan Pemrosesan Paralel",
    description: "Konsep pipelining instruksi, penanganan hazard, dan taksonomi Flynn dalam sistem komputasi paralel.",
    estimatedMinutes: 7,
    file: "bab-5.md",
    topics: [
      "Konsep dan analogi pipelining instruksi prosesor",
      "Tahapan klasik 5-tahap RISC (IF, ID, EX, MEM, WB)",
      "Penanganan Structural, Data, dan Control Hazards",
      "Taksonomi Flynn: SISD, SIMD, MISD, dan MIMD"
    ]
  },
  {
    id: 6,
    title: "Set Instruksi dan Proses Kerja CPU",
    description: "Elemen instruksi mesin, kategori instruksi, jenis operand, mode pengalamatan, format alamat, dan siklus interupsi CPU.",
    estimatedMinutes: 8,
    file: "bab-6.md",
    topics: [
      "Elemen dasar instruksi mesin (Opcode, Source, Result, Next)",
      "Kategori instruksi & jenis operand",
      "Mode pengalamatan (Immediate, Direct, Indirect, Register, Indexed)",
      "Format alamat (0–3 address) & siklus penanganan interupsi"
    ]
  },
  {
    id: 7,
    title: "Input/Output dan Direct Memory Access",
    description: "Peran modul I/O, perbandingan Programmed/Interrupt-Driven/DMA, teknik pemetaan I/O, serta I/O Channel dan IOP.",
    estimatedMinutes: 7,
    file: "bab-7.md",
    topics: [
      "Lima fungsi utama modul I/O",
      "Programmed I/O, Interrupt-Driven I/O, dan DMA",
      "Memory-Mapped I/O vs Isolated I/O (IN/OUT)",
      "Cycle Stealing, Selector/Multiplexor Channel, dan IOP"
    ]
  },
  {
    id: 8,
    title: "Struktur Interkoneksi Komputer",
    description: "Struktur bus sistem (Data, Address, Control), perhitungan bandwidth bus, arbitrase, pewaktuan, serta PCI vs PCIe.",
    estimatedMinutes: 7,
    file: "bab-8.md",
    topics: [
      "Struktur Data Bus, Address Bus, dan Control Bus",
      "Perhitungan bandwidth maksimum bus",
      "Bus Arbitration (Centralized vs Distributed) & Timing",
      "Perbandingan topologi PCI paralel dan PCIe serial"
    ]
  },
  {
    id: 9,
    title: "Arsitektur CISC dan RISC",
    description: "Latar belakang filosofi desain, perbandingan teknis mendalam, contoh eksekusi assembly, dan konvergensi modern CISC vs RISC.",
    estimatedMinutes: 7,
    file: "bab-9.md",
    topics: [
      "Latar belakang historis desain CISC vs RISC",
      "Karakteristik instruksi, register, dan Control Unit",
      "Perbandingan kode assembly (A = A × B)",
      "Penerapan ARM, RISC-V, dan micro-ops pada x86 modern"
    ]
  },
  {
    id: 10,
    title: "Pipeline dan Multiprosesor",
    description: "Lima tahap instruction pipelining, rumus speedup ideal, penanganan 3 hazard, Power Wall, dan arsitektur multiprosesor (Flynn).",
    estimatedMinutes: 8,
    file: "bab-10.md",
    topics: [
      "Lima tahap pipeline RISC klasik (IF, ID, EX, MEM, WB)",
      "Rumus total siklus clock dan speedup pipeline ideal",
      "Tiga jenis hazard (Structural, Data, Control) & solusinya",
      "Single/multi-core (SMP), Power Wall, dan Taksonomi Flynn"
    ]
  }
];
