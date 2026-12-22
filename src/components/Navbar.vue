<template>
  <header class="bg-white border-b border-slate-200/80 sticky top-0 z-30 select-none">
    <div class="px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
      <!-- Mobile: REPO Logo or Back Button -->
      <div class="flex items-center gap-3">
        <button
          v-if="backRoute"
          class="flex items-center justify-center w-10 h-10 -ml-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          @click="handleBack"
          title="Kembali"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>

        <!-- Brand Icon for Mobile when no back button -->
        <router-link v-else to="/dashboard" class="md:hidden flex items-center gap-2">
          <img
            src="/logo-repo-icon.png"
            alt="Logo REPO"
            class="w-8 h-8 rounded-lg object-contain flex-shrink-0"
          />
          <span class="font-bold text-lg text-slate-900 tracking-tight">REPO</span>
          <span class="w-px h-5 bg-slate-200 mx-0.5"></span>
          <img
            src="/logo-iti.png"
            alt="Logo Institut Teknologi Indonesia"
            title="Institut Teknologi Indonesia"
            class="w-7 h-7 object-contain flex-shrink-0"
          />
        </router-link>

        <!-- Desktop: Current Page Title / Breadcrumb -->
        <div class="hidden md:block">
          <h1 class="text-lg font-bold text-slate-900 leading-tight">
            {{ title || defaultTitle }}
          </h1>
          <p v-if="subtitle" class="text-xs text-slate-400">
            {{ subtitle }}
          </p>
        </div>
      </div>

      <!-- Mobile: Center Page Title if Back Button present -->
      <div v-if="backRoute" class="md:hidden flex-1 text-center truncate px-2">
        <h2 class="text-sm font-bold text-slate-900 truncate">{{ title || defaultTitle }}</h2>
      </div>

      <!-- Right Actions -->
      <div class="flex items-center gap-2 sm:gap-4">
        <!-- Search Bar (Desktop) matching Figma -->
        <div class="hidden lg:flex items-center relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari materi atau topik..."
            class="w-64 pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#087cc1] focus:bg-white transition-all"
            @keyup.enter="handleSearch"
          />
          <svg class="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>

        <!-- Help / Info Button matching Figma (?) -->
        <button
          class="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          title="Petunjuk & Bantuan"
          @click="showHelpModal = true"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </button>

        <!-- User Avatar / Profile Quick Link -->
        <router-link
          to="/profil"
          class="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 transition-colors"
          title="Profil Pengguna"
        >
          <div class="w-9 h-9 rounded-xl bg-sky-100 text-[#087cc1] font-bold flex items-center justify-center text-xs border border-sky-200">
            {{ userInitials }}
          </div>
        </router-link>
      </div>
    </div>

    <!-- Help Modal -->
    <Modal
      :isOpen="showHelpModal"
      title="Bantuan & Petunjuk Penggunaan"
      subtitle="Panduan platform pembelajaran REPO"
      @close="showHelpModal = false"
    >
      <div class="space-y-4 text-xs sm:text-sm text-slate-600">
        <div class="p-3 bg-sky-50 rounded-xl border border-sky-100 text-sky-900 flex items-center gap-3">
          <img
            src="/logo-iti.png"
            alt="Logo Institut Teknologi Indonesia"
            class="w-10 h-10 object-contain flex-shrink-0"
          />
          <div>
            <p class="font-semibold text-xs mb-0.5">Arsitektur & Organisasi Komputer</p>
            <p class="text-[11px] leading-relaxed text-sky-800/90">Platform ini dirancang khusus untuk membantu mahasiswa memahami konsep komputer secara terarah melalui materi, simulasi, dan quiz evaluasi.</p>
          </div>
        </div>
        <ul class="space-y-2 list-disc list-inside">
          <li><strong>Materi:</strong> Terdapat 10 bab materi yang dapat dibuka bebas. Tandai selesai untuk mencatat progres belajar.</li>
          <li><strong>Simulasi:</strong> Lakukan eksplorasi interaktif pada Konversi Biner 8-bit dan Gerbang Logika digital.</li>
          <li><strong>Quiz:</strong> Quiz tiap bab akan terbuka setelah bab materi tersebut selesai dipelajari.</li>
          <li><strong>Offline PWA:</strong> Materi yang telah dibuka akan disimpan dalam cache lokal sehingga tetap bisa dibaca tanpa koneksi internet.</li>
        </ul>
      </div>
      <template #footer>
        <Button size="sm" variant="primary" @click="showHelpModal = false">Mengerti</Button>
      </template>
    </Modal>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import Modal from './Modal.vue'
import Button from './Button.vue'

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  subtitle: {
    type: String,
    default: ''
  },
  backRoute: {
    type: [String, Object],
    default: null
  }
})

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const searchQuery = ref('')
const showHelpModal = ref(false)

const defaultTitle = computed(() => {
  if (route.meta?.title) return route.meta.title
  return 'Dashboard'
})

const userInitials = computed(() => {
  const name = authStore.displayName || 'YA'
  const parts = name.trim().split(' ')
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase()
  }
  return name.slice(0, 2).toUpperCase()
})

function handleBack() {
  if (props.backRoute) {
    router.push(props.backRoute)
  } else {
    router.back()
  }
}

function handleSearch() {
  if (!searchQuery.value.trim()) return
  router.push({
    path: '/materi',
    query: { q: searchQuery.value.trim() }
  })
}
</script>
