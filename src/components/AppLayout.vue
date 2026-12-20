<template>
  <div class="min-h-screen bg-slate-50 flex flex-col md:flex-row antialiased text-slate-800">
    <!-- Desktop Sidebar -->
    <Sidebar />

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col min-w-0 pb-16 md:pb-0">
      <!-- Offline Notice Banner if network down -->
      <div
        v-if="!isOnline"
        class="bg-amber-500 text-white text-xs font-medium py-1.5 px-4 text-center flex items-center justify-center gap-2 select-none shadow-sm"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
        </svg>
        <span>Mode Offline: Anda sedang bekerja tanpa koneksi internet. Materi yang telah dibuka tetap dapat diakses.</span>
      </div>

      <!-- Top Navbar -->
      <Navbar :title="pageTitle" :subtitle="pageSubtitle" :backRoute="backRoute" />

      <!-- Page View -->
      <main class="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        <slot></slot>
      </main>

      <!-- Institutional Footer -->
      <footer class="px-4 sm:px-8 py-4 border-t border-slate-200/60 bg-white/60">
        <div class="max-w-7xl mx-auto flex items-center justify-center sm:justify-between gap-2 text-[11px] text-slate-400">
          <div class="flex items-center gap-2">
            <img
              src="/logo-iti.png"
              alt="Logo Institut Teknologi Indonesia"
              class="w-5 h-5 object-contain flex-shrink-0"
            />
            <span class="font-semibold text-slate-500">Institut Teknologi Indonesia</span>
            <span class="hidden sm:inline">•</span>
            <span class="hidden sm:inline">Dikembangkan oleh Mahasiswa ITI</span>
          </div>
          <span class="hidden sm:inline text-slate-400">REPO — Arsitektur &amp; Organisasi Komputer</span>
        </div>
      </footer>
    </div>

    <!-- Mobile Bottom Navigation -->
    <BottomNav />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Sidebar from './Sidebar.vue'
import Navbar from './Navbar.vue'
import BottomNav from './BottomNav.vue'

defineProps({
  pageTitle: {
    type: String,
    default: ''
  },
  pageSubtitle: {
    type: String,
    default: ''
  },
  backRoute: {
    type: [String, Object],
    default: null
  }
})

const isOnline = ref(navigator.onLine)

function handleOnline() {
  isOnline.value = true
}

function handleOffline() {
  isOnline.value = false
}

onMounted(() => {
  window.addEventListener('online', handleOnline)
  window.addEventListener('offline', handleOffline)
})

onUnmounted(() => {
  window.removeEventListener('online', handleOnline)
  window.removeEventListener('offline', handleOffline)
})
</script>
