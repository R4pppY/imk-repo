<template>
  <div class="min-h-screen bg-slate-50 text-slate-800 antialiased overflow-x-hidden">
    <!-- Sticky Top Navbar -->
    <header class="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <!-- Brand Logos -->
        <a href="#beranda" class="flex items-center gap-2.5 flex-shrink-0">
          <img
            src="/logo-repo-icon.png"
            alt="Logo REPO"
            class="w-9 h-9 rounded-xl object-contain flex-shrink-0"
          />
          <span class="font-extrabold text-xl tracking-tight text-[#102b50]">REPO</span>
          <span class="w-px h-5 bg-slate-200 mx-0.5"></span>
          <img
            src="/logo-iti.png"
            alt="Logo"
            class="w-8 h-8 object-contain flex-shrink-0"
          />
        </a>

        <!-- Desktop Navigation Links -->
        <nav class="hidden md:flex items-center gap-1 lg:gap-2 text-sm font-medium text-slate-600">
          <a
            href="#tentang"
            class="px-3 py-2 rounded-xl hover:text-[#087cc1] hover:bg-sky-50/70 transition-colors"
          >
            Tentang
          </a>
          <a
            href="#fitur"
            class="px-3 py-2 rounded-xl hover:text-[#087cc1] hover:bg-sky-50/70 transition-colors"
          >
            Fitur
          </a>
          <a
            href="#simulasi-preview"
            class="px-3 py-2 rounded-xl hover:text-[#087cc1] hover:bg-sky-50/70 transition-colors"
          >
            Simulasi
          </a>
          <a
            href="#kurikulum"
            class="px-3 py-2 rounded-xl hover:text-[#087cc1] hover:bg-sky-50/70 transition-colors"
          >
            Materi
          </a>
        </nav>

        <!-- Auth Actions -->
        <div class="flex items-center gap-2">
          <template v-if="authStore.isAuthenticated">
            <router-link to="/dashboard">
              <Button variant="primary" size="sm" class="font-bold px-4">
                Buka Dashboard
                <template #suffix>
                  <span class="ml-1 text-sm">›</span>
                </template>
              </Button>
            </router-link>
          </template>
          <template v-else>
            <router-link to="/login" class="hidden sm:block">
              <Button variant="outline" size="sm" class="font-semibold px-4">
                Masuk
              </Button>
            </router-link>
            <router-link to="/daftar">
              <Button variant="primary" size="sm" class="font-bold px-4">
                Daftar
              </Button>
            </router-link>
          </template>

          <!-- Mobile Menu Button -->
          <button
            type="button"
            class="md:hidden w-11 h-11 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
            :aria-label="mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <svg v-if="!mobileMenuOpen" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Dropdown Menu -->
      <transition name="menu-fade">
        <div
          v-if="mobileMenuOpen"
          class="md:hidden border-t border-slate-100 bg-white px-4 py-3 space-y-1 shadow-lg shadow-slate-900/5"
        >
          <a
            v-for="item in navLinks"
            :key="item.href"
            :href="item.href"
            class="flex items-center min-h-[44px] px-3 rounded-xl text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-[#087cc1] transition-colors"
            @click="mobileMenuOpen = false"
          >
            {{ item.label }}
          </a>
          <div v-if="!authStore.isAuthenticated" class="pt-2 border-t border-slate-100 flex gap-2">
            <router-link to="/login" class="flex-1" @click="mobileMenuOpen = false">
              <Button variant="outline" size="sm" fullWidth class="font-semibold">
                Masuk
              </Button>
            </router-link>
            <router-link to="/daftar" class="flex-1" @click="mobileMenuOpen = false">
              <Button variant="primary" size="sm" fullWidth class="font-bold">
                Daftar
              </Button>
            </router-link>
          </div>
        </div>
      </transition>
    </header>

    <main>
      <!-- Hero Section -->
      <section
        id="beranda"
        class="relative bg-gradient-to-br from-[#102b50] via-[#0c3c6b] to-[#087cc1] text-white overflow-hidden"
      >
        <!-- Decorative glow circles -->
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-sky-300/15 rounded-full pointer-events-none"></div>
        <div class="absolute -bottom-32 -left-24 w-80 h-80 bg-white/5 rounded-full pointer-events-none"></div>

        <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <!-- Left Content -->
            <div class="lg:col-span-7 space-y-6">
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-sky-100 text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                <span class="w-2 h-2 rounded-full bg-sky-300"></span>
                Media Belajar Interaktif
              </div>

              <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-white">
                Belajar Arsitektur &amp; Organisasi Komputer Lebih Mudah dan Interaktif
              </h1>

              <p class="text-sm sm:text-base lg:text-lg text-sky-100/90 leading-relaxed max-w-2xl">
                <strong>REPO</strong> adalah aplikasi pembelajaran berbasis web untuk membantu mahasiswa memahami konsep inti komputer melalui materi terstruktur, simulasi digital secara real-time, serta evaluasi quiz per bab.
              </p>

              <!-- Primary CTAs -->
              <div class="flex flex-col sm:flex-row gap-3 pt-2">
                <router-link :to="authStore.isAuthenticated ? '/dashboard' : '/daftar'">
                  <Button
                    variant="secondary"
                    size="lg"
                    class="w-full sm:w-auto bg-white text-[#102b50] hover:bg-sky-50 font-extrabold shadow-lg shadow-black/15"
                  >
                    {{ authStore.isAuthenticated ? 'Lanjutkan Belajar' : 'Mulai Belajar Sekarang' }}
                    <template #suffix>
                      <svg class="w-4 h-4 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                      </svg>
                    </template>
                  </Button>
                </router-link>

                <a href="#fitur">
                  <button
                    type="button"
                    class="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm sm:text-base font-semibold transition-colors backdrop-blur-sm"
                  >
                    Jelajahi Fitur
                  </button>
                </a>
              </div>

              <!-- Secondary login shortcut for guests -->
              <p v-if="!authStore.isAuthenticated" class="text-xs sm:text-sm text-sky-100/80">
                Sudah punya akun?
                <router-link to="/login" class="font-bold text-white underline underline-offset-4 hover:text-sky-200 ml-1">
                  Masuk dengan Email atau NRP
                </router-link>
              </p>

              <!-- Highlight Stats -->
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/15">
                <div
                  v-for="stat in heroStats"
                  :key="stat.label"
                  class="rounded-2xl bg-white/10 border border-white/15 px-3.5 py-3 backdrop-blur-sm"
                >
                  <p class="text-xl sm:text-2xl font-extrabold text-white font-mono leading-none">
                    {{ stat.value }}
                  </p>
                  <p class="text-[11px] sm:text-xs text-sky-100/90 mt-1 font-medium">
                    {{ stat.label }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Right Interactive Preview Card -->
            <div class="lg:col-span-5">
              <div class="bg-white text-slate-800 rounded-3xl shadow-2xl shadow-slate-950/25 border border-white/60 overflow-hidden">
                <!-- Card Top Header -->
                <div class="px-5 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                  <div class="flex items-center gap-2.5">
                    <img
                      src="/logo-repo-icon.png"
                      alt="Logo REPO"
                      class="w-7 h-7 object-contain"
                    />
                    <div>
                      <p class="text-xs font-extrabold text-[#102b50] leading-tight">Coba Pratinjau Simulasi</p>
                      <p class="text-[11px] text-slate-400">Klik sakelar di bawah untuk mencoba</p>
                    </div>
                  </div>
                  <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                    Real-Time
                  </span>
                </div>

                <!-- Mini Interactive Preview Switcher -->
                <div class="p-5 space-y-5">
                  <div class="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200/80">
                    <button
                      type="button"
                      class="min-h-[40px] rounded-lg text-xs font-bold transition-colors"
                      :class="previewTab === 'biner' ? 'bg-white text-[#087cc1] shadow-sm' : 'text-slate-600 hover:text-slate-900'"
                      @click="previewTab = 'biner'"
                    >
                      Konversi Biner
                    </button>
                    <button
                      type="button"
                      class="min-h-[40px] rounded-lg text-xs font-bold transition-colors"
                      :class="previewTab === 'logika' ? 'bg-white text-[#087cc1] shadow-sm' : 'text-slate-600 hover:text-slate-900'"
                      @click="previewTab = 'logika'"
                    >
                      Gerbang Logika
                    </button>
                  </div>

                  <!-- Mini Binary Converter (4-bit demo) -->
                  <div v-if="previewTab === 'biner'" class="space-y-4">
                    <div class="grid grid-cols-4 gap-2.5">
                      <div v-for="(bit, idx) in demoBits" :key="idx" class="flex flex-col items-center">
                        <span class="text-[11px] font-mono font-bold text-slate-400 mb-1">
                          {{ demoWeights[idx] }}
                        </span>
                        <button
                          type="button"
                          class="w-full min-h-[56px] rounded-2xl border-2 font-mono font-extrabold text-xl flex flex-col items-center justify-center transition-all active:scale-95"
                          :class="bit === 1
                            ? 'bg-[#087cc1] text-white border-sky-400 shadow-md shadow-sky-500/25'
                            : 'bg-slate-50 text-slate-400 border-slate-200 hover:border-slate-300'"
                          @click="toggleDemoBit(idx)"
                        >
                          <span>{{ bit }}</span>
                          <span class="text-[9px] font-sans font-bold opacity-80">{{ bit === 1 ? 'ON' : 'OFF' }}</span>
                        </button>
                      </div>
                    </div>

                    <div class="grid grid-cols-3 gap-2 text-center">
                      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                        <p class="text-[10px] font-bold text-slate-400 uppercase">Biner</p>
                        <p class="text-base font-mono font-extrabold text-[#087cc1]">{{ demoBinaryString }}</p>
                      </div>
                      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                        <p class="text-[10px] font-bold text-slate-400 uppercase">Desimal</p>
                        <p class="text-base font-mono font-extrabold text-slate-900">{{ demoDecimal }}</p>
                      </div>
                      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                        <p class="text-[10px] font-bold text-slate-400 uppercase">Hex</p>
                        <p class="text-base font-mono font-extrabold text-emerald-600">0x{{ demoHex }}</p>
                      </div>
                    </div>

                    <p class="text-[11px] text-slate-500 bg-sky-50/70 border border-sky-100 rounded-xl px-3.5 py-2.5">
                      Pratinjau 4-bit. Di dalam aplikasi tersedia <strong>simulasi 8-bit lengkap</strong> beserta input desimal &amp; langkah perhitungan.
                    </p>
                  </div>

                  <!-- Mini Logic Gate Demo -->
                  <div v-else class="space-y-4">
                    <div class="grid grid-cols-3 gap-1.5">
                      <button
                        v-for="gate in ['AND', 'OR', 'XOR']"
                        :key="gate"
                        type="button"
                        class="min-h-[40px] rounded-xl text-xs font-bold border transition-colors"
                        :class="demoGate === gate
                          ? 'bg-[#087cc1] text-white border-[#087cc1]'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'"
                        @click="demoGate = gate"
                      >
                        {{ gate }}
                      </button>
                    </div>

                    <div class="grid grid-cols-3 gap-2.5 items-center">
                      <button
                        type="button"
                        class="p-3 rounded-2xl border-2 font-mono font-extrabold text-sm transition-colors min-h-[64px]"
                        :class="demoA === 1
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-700'
                          : 'bg-slate-50 border-slate-200 text-slate-500'"
                        @click="demoA = demoA === 1 ? 0 : 1"
                      >
                        <span class="block text-[10px] font-sans uppercase text-slate-400">Input A</span>
                        <span class="text-xl">{{ demoA }}</span>
                      </button>

                      <button
                        type="button"
                        class="p-3 rounded-2xl border-2 font-mono font-extrabold text-sm transition-colors min-h-[64px]"
                        :class="demoB === 1
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-700'
                          : 'bg-slate-50 border-slate-200 text-slate-500'"
                        @click="demoB = demoB === 1 ? 0 : 1"
                      >
                        <span class="block text-[10px] font-sans uppercase text-slate-400">Input B</span>
                        <span class="text-xl">{{ demoB }}</span>
                      </button>

                      <div
                        class="p-3 rounded-2xl border-2 font-mono font-extrabold text-center min-h-[64px] flex flex-col justify-center"
                        :class="demoOutput === 1
                          ? 'bg-[#087cc1] border-sky-400 text-white'
                          : 'bg-slate-100 border-slate-200 text-slate-500'"
                      >
                        <span class="block text-[10px] font-sans uppercase opacity-80">Output Q</span>
                        <span class="text-xl">{{ demoOutput }}</span>
                      </div>
                    </div>

                    <p class="text-[11px] text-slate-500 bg-sky-50/70 border border-sky-100 rounded-xl px-3.5 py-2.5">
                      Pratinjau cepat. Di dalam aplikasi tersedia <strong>6 gerbang (AND, OR, NOT, NAND, NOR, XOR)</strong> dan tabel kebenaran interaktif.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- About Section -->
      <section id="tentang" class="py-16 sm:py-20 bg-white border-b border-slate-200/70">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl mx-auto text-center mb-12">
            <span class="inline-block px-3 py-1 rounded-full bg-sky-50 text-[#087cc1] text-xs font-bold uppercase tracking-wider mb-3 border border-sky-100">
              Tentang REPO
            </span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              Apa Itu Aplikasi Web REPO?
            </h2>
            <p class="text-sm sm:text-base text-slate-500 leading-relaxed">
              REPO dirancang sebagai media pembelajaran mandiri mata kuliah <strong>Arsitektur dan Organisasi Komputer</strong>. Konsep yang biasanya abstrak—seperti representasi bilangan biner, gerbang logika, hierarki memori, hingga pipeline CPU—disajikan secara terstruktur, visual, dan dapat langsung dicoba.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              v-for="(pillar, idx) in pillars"
              :key="pillar.title"
              class="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-3"
            >
              <div class="w-11 h-11 rounded-2xl bg-[#087cc1] text-white font-mono font-extrabold text-sm flex items-center justify-center shadow-sm">
                0{{ idx + 1 }}
              </div>
              <h3 class="text-lg font-bold text-slate-900">{{ pillar.title }}</h3>
              <p class="text-sm text-slate-500 leading-relaxed">{{ pillar.description }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section id="fitur" class="py-16 sm:py-20 bg-slate-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="max-w-2xl mb-12">
            <span class="inline-block px-3 py-1 rounded-full bg-sky-50 text-[#087cc1] text-xs font-bold uppercase tracking-wider mb-3 border border-sky-100">
              Fitur Utama
            </span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              Semua Kebutuhan Belajar dalam Satu Platform
            </h2>
            <p class="text-sm sm:text-base text-slate-500 leading-relaxed">
              Mulai dari membaca ringkasan materi, mencoba simulasi digital, hingga menguji pemahaman melalui evaluasi quiz interaktif.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              v-for="feature in features"
              :key="feature.title"
              class="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm hover:border-sky-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div class="w-12 h-12 rounded-2xl bg-sky-50 text-[#087cc1] flex items-center justify-center mb-4 border border-sky-100">
                  <!-- Book -->
                  <svg v-if="feature.icon === 'book'" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                  </svg>
                  <!-- Binary / Code -->
                  <svg v-else-if="feature.icon === 'binary'" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  <!-- Chip / Logic -->
                  <svg v-else-if="feature.icon === 'chip'" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path>
                  </svg>
                  <!-- Quiz -->
                  <svg v-else-if="feature.icon === 'quiz'" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <!-- User / NRP -->
                  <svg v-else-if="feature.icon === 'user'" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"></path>
                  </svg>
                  <!-- Offline / PWA -->
                  <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                  </svg>
                </div>

                <h3 class="text-lg font-bold text-slate-900 mb-2">{{ feature.title }}</h3>
                <p class="text-sm text-slate-500 leading-relaxed mb-4">{{ feature.description }}</p>
              </div>

              <div class="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
                <span
                  v-for="tag in feature.tags"
                  :key="tag"
                  class="px-2.5 py-1 rounded-lg bg-slate-50 text-slate-600 text-[11px] font-semibold"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Simulation Spotlight Section -->
      <section id="simulasi-preview" class="py-16 sm:py-20 bg-white border-y border-slate-200/70">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div class="max-w-2xl">
            <span class="inline-block px-3 py-1 rounded-full bg-sky-50 text-[#087cc1] text-xs font-bold uppercase tracking-wider mb-3 border border-sky-100">
              Laboratorium Digital
            </span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              Contoh Simulasi &amp; Evaluasi di Dalam REPO
            </h2>
            <p class="text-sm sm:text-base text-slate-500 leading-relaxed">
              Setiap konsep dilengkapi alat praktik visual agar lebih cepat dipahami sebelum menghadapi quiz evaluasi.
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Binary Converter Highlight -->
            <div class="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div class="space-y-3">
                <span class="inline-block px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                  Simulasi 01 • 8-Bit
                </span>
                <h3 class="text-xl font-extrabold text-slate-900">Konversi Biner Real-Time</h3>
                <p class="text-sm text-slate-600 leading-relaxed">
                  Nyalakan atau matikan 8 sakelar bit dari bobot 128 hingga 1, atau ketik langsung angka desimal 0–255. Hasil biner, desimal, heksadesimal, dan rumus langkah perhitungannya langsung diperbarui.
                </p>
              </div>
              <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5 font-mono text-xs">
                <div class="grid grid-cols-8 gap-1.5 text-center">
                  <div
                    v-for="(val, i) in [1, 0, 1, 0, 1, 0, 1, 0]"
                    :key="i"
                    class="py-2 rounded-lg font-extrabold"
                    :class="val === 1 ? 'bg-[#087cc1] text-white' : 'bg-slate-100 text-slate-400'"
                  >
                    {{ val }}
                  </div>
                </div>
                <div class="flex items-center justify-between text-[11px] text-slate-600 pt-1">
                  <span>Desimal: <strong class="text-slate-900">170</strong></span>
                  <span>Hex: <strong class="text-emerald-600">0xAA</strong></span>
                </div>
              </div>
            </div>

            <!-- Logic Gates Highlight -->
            <div class="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div class="space-y-3">
                <span class="inline-block px-2.5 py-1 rounded-full bg-sky-50 text-[#087cc1] border border-sky-200 text-xs font-bold">
                  Simulasi 02 • 6 Gerbang
                </span>
                <h3 class="text-xl font-extrabold text-slate-900">Gerbang Logika &amp; Tabel Kebenaran</h3>
                <p class="text-sm text-slate-600 leading-relaxed">
                  Eksplorasi gerbang AND, OR, NOT, NAND, NOR, dan XOR dengan toggle input A dan B. Setiap perubahan input langsung memperbarui output Q dan menyorot baris aktif pada tabel kebenaran.
                </p>
              </div>
              <div class="bg-white rounded-2xl border border-slate-200 p-4 overflow-x-auto">
                <table class="w-full text-left text-xs font-mono">
                  <thead>
                    <tr class="text-slate-500 border-b border-slate-100">
                      <th class="pb-2">A</th>
                      <th class="pb-2">B</th>
                      <th class="pb-2 text-[#087cc1]">Q (AND)</th>
                      <th class="pb-2 text-right font-sans">Status</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-50">
                    <tr><td class="py-1.5">0</td><td>0</td><td>0</td><td class="text-right text-slate-400 font-sans">-</td></tr>
                    <tr><td class="py-1.5">0</td><td>1</td><td>0</td><td class="text-right text-slate-400 font-sans">-</td></tr>
                    <tr><td class="py-1.5">1</td><td>0</td><td>0</td><td class="text-right text-slate-400 font-sans">-</td></tr>
                    <tr class="bg-amber-50 font-bold text-amber-950">
                      <td class="py-1.5 pl-1 rounded-l-lg">1</td>
                      <td>1</td>
                      <td class="text-emerald-600">1</td>
                      <td class="text-right pr-1 rounded-r-lg font-sans text-[10px]">Aktif ◀</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Curriculum / 5 Chapters Section -->
      <section id="kurikulum" class="py-16 sm:py-20 bg-slate-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="max-w-2xl mb-12">
            <span class="inline-block px-3 py-1 rounded-full bg-sky-50 text-[#087cc1] text-xs font-bold uppercase tracking-wider mb-3 border border-sky-100">
              Struktur Materi
            </span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              {{ chapters.length }} Bab Materi Inti yang Bebas Diakses
            </h2>
            <p class="text-sm sm:text-base text-slate-500 leading-relaxed">
              Setiap bab dilengkapi estimasi waktu baca, penanda progres otomatis, serta quiz evaluasi yang terbuka setelah materi ditandai selesai.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div
              v-for="chapter in chapters"
              :key="chapter.id"
              class="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div class="flex items-center justify-between mb-3">
                  <span class="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-sky-50 text-[#087cc1] font-mono font-bold text-xs border border-sky-100">
                    BAB {{ String(chapter.id).padStart(2, '0') }}
                  </span>
                  <span class="text-xs font-medium text-slate-400">
                    ± {{ chapter.estimatedMinutes }} menit
                  </span>
                </div>
                <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-2">
                  {{ chapter.title }}
                </h3>
                <p class="text-xs sm:text-sm text-slate-500 leading-relaxed mb-4">
                  {{ chapter.description }}
                </p>
              </div>
              <ul class="space-y-1.5 pt-3 border-t border-slate-100">
                <li
                  v-for="(topic, idx) in chapter.topics.slice(0, 3)"
                  :key="idx"
                  class="flex items-start gap-2 text-xs text-slate-600"
                >
                  <span class="text-[#087cc1] font-bold mt-0.5">✓</span>
                  <span>{{ topic }}</span>
                </li>
              </ul>
            </div>

            <!-- Final Quiz & Badge Summary Card -->
            <div class="rounded-2xl bg-gradient-to-br from-[#102b50] to-[#087cc1] text-white p-6 flex flex-col justify-between shadow-md">
              <div class="space-y-3">
                <span class="inline-block px-2.5 py-1 rounded-lg bg-white/15 text-sky-200 font-mono font-bold text-xs">
                  EVALUASI
                </span>
                <h3 class="text-lg font-extrabold">100 Soal Quiz &amp; Badge Prestasi</h3>
                <p class="text-xs sm:text-sm text-sky-100/90 leading-relaxed">
                  Tersedia 10 soal pilihan ganda pada tiap bab dengan timer, pembahasan lengkap, skor langsung, poin, serta koleksi badge.
                </p>
              </div>
              <div class="pt-5">
                <router-link :to="authStore.isAuthenticated ? '/quiz' : '/daftar'">
                  <Button
                    variant="secondary"
                    size="sm"
                    fullWidth
                    class="bg-white text-[#102b50] hover:bg-sky-50 font-bold"
                  >
                    {{ authStore.isAuthenticated ? 'Buka Daftar Quiz' : 'Daftar untuk Mulai Quiz' }}
                  </Button>
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- How It Works Section -->
      <section id="alur" class="py-16 sm:py-20 bg-white border-t border-slate-200/70">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="max-w-2xl mx-auto text-center mb-12">
            <span class="inline-block px-3 py-1 rounded-full bg-sky-50 text-[#087cc1] text-xs font-bold uppercase tracking-wider mb-3 border border-sky-100">
              Alur Belajar
            </span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              Cara Mulai Menggunakan REPO
            </h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div
              v-for="(step, idx) in learningSteps"
              :key="step.title"
              class="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5"
            >
              <span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-sky-100 text-[#087cc1] font-mono font-extrabold text-sm">
                {{ idx + 1 }}
              </span>
              <h3 class="text-base font-bold text-slate-900">{{ step.title }}</h3>
              <p class="text-xs sm:text-sm text-slate-500 leading-relaxed">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Bottom Call To Action -->
      <section class="py-14 sm:py-16 bg-slate-50">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="rounded-3xl bg-gradient-to-r from-[#102b50] via-[#087cc1] to-[#066298] p-8 sm:p-12 text-center text-white shadow-xl shadow-sky-900/15 space-y-5">
            <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Siap Memahami Cara Kerja Komputer dari Dalam?
            </h2>
            <p class="text-sm sm:text-base text-sky-100 max-w-xl mx-auto leading-relaxed">
              Buat akun menggunakan nama, NRP, dan email untuk menyimpan progres belajar, hasil quiz, poin, dan badge secara otomatis.
            </p>
            <div class="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <router-link :to="authStore.isAuthenticated ? '/dashboard' : '/daftar'" class="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  size="lg"
                  fullWidth
                  class="bg-white text-[#102b50] hover:bg-sky-50 font-extrabold sm:px-8"
                >
                  {{ authStore.isAuthenticated ? 'Buka Dashboard' : 'Daftar Akun Baru' }}
                </Button>
              </router-link>
              <router-link v-if="!authStore.isAuthenticated" to="/login" class="w-full sm:w-auto">
                <button
                  type="button"
                  class="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-8 py-3 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm sm:text-base font-semibold transition-colors"
                >
                  Masuk Sekarang
                </button>
              </router-link>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="bg-white border-t border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div class="flex items-center gap-3">
          <img
            src="/logo-repo-icon.png"
            alt="Logo REPO"
            class="w-8 h-8 rounded-lg object-contain"
          />
          <div>
            <p class="font-extrabold text-base text-[#102b50] leading-tight">REPO</p>
            <p class="text-xs text-slate-400">Arsitektur dan Organisasi Komputer</p>
          </div>
          <span class="w-px h-7 bg-slate-200 mx-1"></span>
          <img
            src="/logo-iti.png"
            alt="Logo"
            class="w-8 h-8 object-contain"
          />
        </div>

        <div class="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-500">
          <a href="#tentang" class="hover:text-[#087cc1] transition-colors">Tentang</a>
          <a href="#fitur" class="hover:text-[#087cc1] transition-colors">Fitur</a>
          <a href="#kurikulum" class="hover:text-[#087cc1] transition-colors">Materi</a>
          <router-link to="/login" class="hover:text-[#087cc1] transition-colors">Masuk</router-link>
          <router-link to="/daftar" class="hover:text-[#087cc1] transition-colors">Daftar</router-link>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Button from '../components/Button.vue'
import { useAuthStore } from '../stores/authStore'
import { chapters } from '../content/chapters'

const authStore = useAuthStore()
const mobileMenuOpen = ref(false)

const navLinks = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Simulasi', href: '#simulasi-preview' },
  { label: 'Materi', href: '#kurikulum' }
]

const heroStats = [
  { value: String(chapters.length).padStart(2, '0'), label: 'Bab Materi' },
  { value: '02', label: 'Simulasi Aktif' },
  { value: String(chapters.length * 10), label: 'Soal Quiz' },
  { value: 'PWA', label: 'Siap Offline' }
]

const pillars = [
  {
    title: 'Materi Ringkas & Terarah',
    description: `Pembahasan disusun dalam ${chapters.length} bab terstruktur lengkap dengan pokok bahasan, contoh kasus, dan penanda status selesai.`
  },
  {
    title: 'Simulasi Interaktif',
    description: 'Belajar tidak hanya membaca teks—langsung praktikkan konversi bilangan biner 8-bit dan 6 jenis gerbang logika.'
  },
  {
    title: 'Evaluasi & Progres Akun',
    description: 'Setiap selesai mempelajari bab, uji pemahamanmu lewat quiz berbatas waktu lengkap dengan pembahasan, poin, dan badge.'
  }
]

const features = [
  {
    icon: 'book',
    title: `${chapters.length} Bab Materi Terstruktur`,
    description: 'Mulai dari sejarah komputer, arsitektur CPU, memori, ALU, set instruksi, I/O & DMA, bus sistem, CISC/RISC, hingga pipeline & multiprosesor.',
    tags: ['Format Markdown', 'Progres Otomatis', 'Tandai Selesai']
  },
  {
    icon: 'binary',
    title: 'Simulasi Konversi Biner',
    description: 'Toggle 8 sakelar bit atau masukkan angka desimal 0–255 untuk melihat konversi biner, desimal, heksadesimal, dan rumusnya.',
    tags: ['8-Bit Toggle', 'Heksadesimal', 'Real-Time']
  },
  {
    icon: 'chip',
    title: 'Simulasi Gerbang Logika',
    description: 'Uji gerbang AND, OR, NOT, NAND, NOR, dan XOR dengan input switch A/B serta tabel kebenaran yang menyorot baris aktif.',
    tags: ['6 Gerbang Logika', 'Truth Table', 'Reset Cepat']
  },
  {
    icon: 'quiz',
    title: 'Quiz & Evaluasi per Bab',
    description: 'Timer hitung mundur, navigasi nomor soal, konfirmasi kirim, auto-submit saat waktu habis, serta pembahasan tiap soal.',
    tags: [`${chapters.length * 10} Soal`, 'Pembahasan', 'Poin & Badge']
  },
  {
    icon: 'user',
    title: 'Login Email atau NRP',
    description: 'Mahasiswa dapat mendaftar dengan NRP lalu masuk menggunakan email atau NRP. Data tersinkron per akun melalui Supabase.',
    tags: ['Email / NRP', 'Multi-Akun Aman', 'Profil']
  },
  {
    icon: 'pwa',
    title: 'Dukungan Offline (PWA)',
    description: 'Aplikasi dapat dipasang di perangkat HP maupun laptop. Materi yang sudah dibuka tetap bisa dibaca saat koneksi terputus.',
    tags: ['Installable', 'Cache Materi', 'Responsif']
  }
]

const learningSteps = [
  {
    title: 'Daftar atau Masuk',
    description: 'Buat akun baru dengan nama, NRP, dan email, atau masuk kembali menggunakan email/NRP.'
  },
  {
    title: 'Pelajari Materi',
    description: 'Pilih bab mana saja secara bebas, baca pembahasannya, lalu tekan Tandai Selesai.'
  },
  {
    title: 'Coba Simulasi',
    description: 'Eksperimen dengan sakelar biner 8-bit dan gerbang logika untuk memperkuat intuisi konsep.'
  },
  {
    title: 'Kerjakan Quiz',
    description: 'Selesaikan quiz bab yang terbuka untuk mengevaluasi pemahaman dan mengumpulkan badge.'
  }
]

// Interactive Hero Preview State
const previewTab = ref('biner')
const demoWeights = [8, 4, 2, 1]
const demoBits = ref([1, 0, 1, 0])

function toggleDemoBit(idx) {
  demoBits.value[idx] = demoBits.value[idx] === 1 ? 0 : 1
}

const demoDecimal = computed(() => {
  return demoBits.value.reduce((acc, bit, idx) => acc + bit * demoWeights[idx], 0)
})

const demoBinaryString = computed(() => demoBits.value.join(''))
const demoHex = computed(() => demoDecimal.value.toString(16).toUpperCase())

const demoGate = ref('AND')
const demoA = ref(1)
const demoB = ref(1)

const demoOutput = computed(() => {
  if (demoGate.value === 'AND') return demoA.value === 1 && demoB.value === 1 ? 1 : 0
  if (demoGate.value === 'OR') return demoA.value === 1 || demoB.value === 1 ? 1 : 0
  return demoA.value !== demoB.value ? 1 : 0
})
</script>

<style scoped>
.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
