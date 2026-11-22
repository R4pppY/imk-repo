<template>
  <AppLayout pageTitle="Simulasi Interaktif" pageSubtitle="Praktikkan konsep arsitektur komputer melalui eksperimen interaktif">
    <div class="space-y-6 sm:space-y-8 animate-fade-in max-w-5xl mx-auto">
      <!-- Header Banner matching Figma frame 39:1250 -->
      <div class="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#102b50] to-[#087cc1] text-white shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span class="inline-block px-3 py-1 rounded-full bg-white/15 text-sky-200 text-xs font-bold uppercase tracking-wider mb-2 backdrop-blur-sm">
            Laboratorium Digital
          </span>
          <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
            Simulasi Sistem Digital
          </h2>
          <p class="text-xs sm:text-sm text-sky-100 max-w-xl leading-relaxed">
            Eksplorasi representasi biner 8-bit dan perilaku gerbang logika dasar. Ubah input sakelar secara bebas dan amati perubahan output secara langsung.
          </p>
        </div>
        <div class="hidden sm:block flex-shrink-0">
          <div class="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-sky-300">
            <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path>
            </svg>
          </div>
        </div>
      </div>

      <!-- Simulation Cards Grid matching Figma frames 39:699, 39:706 -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- 1. Konversi Biner (HTA 1.2.1) -->
        <div class="bg-white rounded-3xl border border-slate-200/90 hover:border-sky-300 hover:shadow-lg transition-all p-6 sm:p-7 flex flex-col justify-between group">
          <div>
            <div class="flex items-center justify-between mb-4">
              <div class="w-12 h-12 rounded-2xl bg-sky-50 text-[#087cc1] flex items-center justify-center text-2xl font-bold group-hover:scale-110 transition-transform">
                ⌘
              </div>
              <span class="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                8-Bit & Hex
              </span>
            </div>

            <h3 class="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#087cc1] transition-colors mb-2">
              Konversi Biner
            </h3>
            <p class="text-xs sm:text-sm text-slate-500 leading-relaxed mb-6">
              Simulasi interaktif sakelar 8-bit. Nyalakan dan matikan bit dari bobot 128 hingga 1 untuk melihat konversi desimal, heksadesimal, dan rincian perhitungannya secara real-time.
            </p>

            <!-- Features Pills -->
            <div class="flex flex-wrap gap-2 mb-6">
              <span class="px-2.5 py-1 rounded-lg bg-slate-50 text-slate-600 text-xs font-medium">8 Toggle Bit</span>
              <span class="px-2.5 py-1 rounded-lg bg-slate-50 text-slate-600 text-xs font-medium">Desimal (0-255)</span>
              <span class="px-2.5 py-1 rounded-lg bg-slate-50 text-slate-600 text-xs font-medium">Heksadesimal</span>
            </div>
          </div>

          <router-link to="/simulasi/biner">
            <Button variant="primary" size="md" fullWidth class="font-bold">
              Mulai Simulasi Biner
              <template #suffix>
                <span class="ml-1 text-base">›</span>
              </template>
            </Button>
          </router-link>
        </div>

        <!-- 2. Gerbang Logika (HTA 1.2.2) -->
        <div class="bg-white rounded-3xl border border-slate-200/90 hover:border-sky-300 hover:shadow-lg transition-all p-6 sm:p-7 flex flex-col justify-between group">
          <div>
            <div class="flex items-center justify-between mb-4">
              <div class="w-12 h-12 rounded-2xl bg-sky-50 text-[#087cc1] flex items-center justify-center text-2xl font-bold group-hover:scale-110 transition-transform">
                ∧
              </div>
              <span class="text-xs font-bold px-3 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                6 Gerbang Logika
              </span>
            </div>

            <h3 class="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#087cc1] transition-colors mb-2">
              Gerbang Logika
            </h3>
            <p class="text-xs sm:text-sm text-slate-500 leading-relaxed mb-6">
              Eksplorasi gerbang digital AND, OR, NOT, NAND, NOR, dan XOR. Ubah input switch A dan B, amati diagram sirkuit, dan perhatikan baris aktif pada tabel kebenaran (*truth table*).
            </p>

            <!-- Features Pills -->
            <div class="flex flex-wrap gap-2 mb-6">
              <span class="px-2.5 py-1 rounded-lg bg-slate-50 text-slate-600 text-xs font-medium">AND, OR, NOT</span>
              <span class="px-2.5 py-1 rounded-lg bg-slate-50 text-slate-600 text-xs font-medium">NAND, NOR, XOR</span>
              <span class="px-2.5 py-1 rounded-lg bg-slate-50 text-slate-600 text-xs font-medium">Tabel Kebenaran Aktif</span>
            </div>
          </div>

          <router-link to="/simulasi/gerbang-logika">
            <Button variant="primary" size="md" fullWidth class="font-bold">
              Mulai Simulasi Gerbang Logika
              <template #suffix>
                <span class="ml-1 text-base">›</span>
              </template>
            </Button>
          </router-link>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import AppLayout from '../components/AppLayout.vue'
import Button from '../components/Button.vue'
</script>
