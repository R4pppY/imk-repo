<template>
  <div
    class="min-h-screen bg-gradient-to-b from-[#102b50] via-[#0b2240] to-[#08182b] flex flex-col items-center justify-center p-6 text-white cursor-pointer select-none"
    @click="goToNext"
  >
    <div class="flex flex-col items-center text-center max-w-sm animate-fade-in">
      <!-- Group Logo Icon -->
      <div class="w-24 h-24 rounded-3xl bg-white flex items-center justify-center p-2 shadow-2xl shadow-sky-500/30 mb-6 transform hover:scale-105 transition-transform duration-300">
        <img
          src="/logo-repo-icon.png"
          alt="Logo REPO"
          class="w-full h-full object-contain"
        />
      </div>

      <!-- App Name -->
      <h1 class="text-4xl font-extrabold tracking-tight mb-2 text-white">
        REPO
      </h1>

      <!-- Course Subtitle -->
      <p class="text-base font-medium text-sky-200/90 mb-1">
        Arsitektur & Organisasi Komputer
      </p>

      <p class="text-xs text-slate-400 tracking-wide uppercase font-semibold mb-8">
        Media Belajar Interaktif
      </p>

      <!-- Pulse indicator -->
      <div class="flex items-center gap-1.5 py-2 px-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-xs text-sky-300">
        <span class="w-2 h-2 rounded-full bg-sky-400 animate-ping"></span>
        <span>Memuat pembelajaran...</span>
      </div>
    </div>

    <!-- Institutional Logo -->
    <div class="fixed bottom-8 left-0 right-0 flex items-center justify-center px-4">
      <div class="p-2 rounded-2xl bg-white/95 shadow-lg shadow-black/20">
        <img
          src="/logo-iti.png"
          alt="Logo ITI"
          class="w-9 h-9 object-contain"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

let timer = null

function goToNext() {
  if (timer) clearTimeout(timer)
  const hasSeenOnboarding = localStorage.getItem('repo_has_seen_onboarding')
  if (authStore.isAuthenticated) {
    router.replace('/dashboard')
  } else if (hasSeenOnboarding) {
    router.replace('/login')
  } else {
    router.replace('/onboarding')
  }
}

onMounted(() => {
  timer = setTimeout(() => {
    goToNext()
  }, 1600)
})

onUnmounted(() => {
  if (timer) clearTimeout(timer)
})
</script>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.96); }
  to { opacity: 1; transform: scale(1); }
}
.animate-fade-in {
  animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
</style>
