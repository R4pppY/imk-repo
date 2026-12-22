<template>
  <AppLayout pageTitle="Dashboard" pageSubtitle="Ringkasan dan pantau progres pembelajaranmu">
    <div class="space-y-6 sm:space-y-8 animate-fade-in">
      <!-- Greeting Header -->
      <div>
        <p class="text-xs sm:text-sm font-medium text-slate-500 mb-0.5">
          Selamat datang kembali,
        </p>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <span>{{ authStore.displayName }}</span>
          <span class="inline-block animate-wave">👋</span>
        </h2>
        <p class="text-xs sm:text-sm text-slate-500 mt-1">
          Lanjutkan pembelajaran dan tingkatkan pemahaman arsitektur komputermu hari ini.
        </p>
      </div>

      <!-- Hero Card: "LANJUTKAN BELAJAR" matching Figma frame 39:533 & 39:1009 -->
      <div class="rounded-3xl bg-gradient-to-r from-[#102b50] via-[#087cc1] to-[#055787] p-6 sm:p-8 text-white shadow-lg shadow-sky-900/15 relative overflow-hidden">
        <div class="relative z-10 max-w-xl">
          <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-sky-200 text-[11px] font-bold tracking-wider uppercase mb-3 backdrop-blur-sm">
            <span class="w-1.5 h-1.5 rounded-full bg-sky-300"></span>
            Lanjutkan Belajar
          </div>
          <h3 class="text-xl sm:text-2xl font-bold mb-1.5 text-white">
            Bab {{ currentChapter.id }}: {{ currentChapter.title }}
          </h3>
          <p class="text-xs sm:text-sm text-sky-100/90 mb-5 leading-relaxed">
            {{ progressStore.completedCount }} dari {{ totalChapters }} materi telah diselesaikan
          </p>

          <!-- Progress bar inside hero card -->
          <div class="space-y-2 mb-6 max-w-md">
            <div class="flex justify-between items-center text-xs font-medium text-sky-200">
              <span>Progres Keseluruhan</span>
              <span class="font-bold text-white">{{ progressStore.overallProgressPercentage }}%</span>
            </div>
            <div class="w-full bg-black/20 rounded-full h-2.5 overflow-hidden backdrop-blur-sm">
              <div
                class="bg-gradient-to-r from-sky-400 to-sky-200 h-full rounded-full transition-all duration-700 ease-out"
                :style="{ width: `${progressStore.overallProgressPercentage}%` }"
              ></div>
            </div>
          </div>

          <!-- Lanjutkan Button (HTA 1.1) -->
          <router-link :to="`/materi/${currentChapter.id}`">
            <Button
              variant="secondary"
              size="md"
              class="bg-white text-[#102b50] hover:bg-sky-50 font-bold shadow-md shadow-black/10"
            >
              Lanjutkan Sekarang
              <template #suffix>
                <svg class="w-4 h-4 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </template>
            </Button>
          </router-link>
        </div>

        <!-- Decorative elements -->
        <div class="absolute -right-12 -bottom-12 w-64 h-64 bg-white/5 rounded-full pointer-events-none"></div>
        <div class="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block opacity-20 pointer-events-none">
          <svg class="w-48 h-48 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path>
          </svg>
        </div>
      </div>

      <!-- Ringkasan Belajar (3 Stat Cards matching Figma frames 39:543 - 39:551) -->
      <div>
        <h3 class="text-base font-bold text-slate-900 mb-4">
          Ringkasan Belajar
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <!-- Card 1: Materi -->
          <router-link to="/materi" class="group">
            <Card hover padding="normal" class="h-full flex flex-col justify-between">
              <div class="flex items-start justify-between">
                <div>
                  <p class="text-3xl font-extrabold text-[#087cc1] tracking-tight group-hover:scale-105 transition-transform origin-left">
                    {{ String(progressStore.completedCount).padStart(2, '0') }}
                  </p>
                  <p class="text-xs text-slate-400 font-medium mt-0.5">dari {{ String(totalChapters).padStart(2, '0') }} materi selesai</p>
                </div>
                <div class="w-10 h-10 rounded-xl bg-sky-50 text-[#087cc1] flex items-center justify-center">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                  </svg>
                </div>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700">
                <span>Materi Pembelajaran</span>
                <span class="text-[#087cc1] group-hover:translate-x-1 transition-transform">Lihat ›</span>
              </div>
            </Card>
          </router-link>

          <!-- Card 2: Simulasi -->
          <router-link to="/simulasi" class="group">
            <Card hover padding="normal" class="h-full flex flex-col justify-between">
              <div class="flex items-start justify-between">
                <div>
                  <p class="text-3xl font-extrabold text-[#087cc1] tracking-tight group-hover:scale-105 transition-transform origin-left">
                    02
                  </p>
                  <p class="text-xs text-slate-400 font-medium mt-0.5">simulasi interaktif siap</p>
                </div>
                <div class="w-10 h-10 rounded-xl bg-sky-50 text-[#087cc1] flex items-center justify-center">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path>
                  </svg>
                </div>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700">
                <span>Simulasi Interaktif</span>
                <span class="text-[#087cc1] group-hover:translate-x-1 transition-transform">Buka ›</span>
              </div>
            </Card>
          </router-link>

          <!-- Card 3: Quiz -->
          <router-link to="/quiz" class="group">
            <Card hover padding="normal" class="h-full flex flex-col justify-between">
              <div class="flex items-start justify-between">
                <div>
                  <p class="text-3xl font-extrabold text-[#087cc1] tracking-tight group-hover:scale-105 transition-transform origin-left">
                    {{ String(quizStore.completedQuizzesCount).padStart(2, '0') }}
                  </p>
                  <p class="text-xs text-slate-400 font-medium mt-0.5">quiz telah dievaluasi</p>
                </div>
                <div class="w-10 h-10 rounded-xl bg-sky-50 text-[#087cc1] flex items-center justify-center">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700">
                <span>Evaluasi Quiz</span>
                <span class="text-[#087cc1] group-hover:translate-x-1 transition-transform">Cek ›</span>
              </div>
            </Card>
          </router-link>
        </div>
      </div>

      <!-- Daftar Bab Preview matching Figma frames 39:556 - 39:574 -->
      <div>
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-base font-bold text-slate-900">
            Daftar Bab Materi
          </h3>
          <router-link to="/materi" class="text-xs font-bold text-[#087cc1] hover:underline">
            Lihat Semua
          </router-link>
        </div>

        <div class="space-y-3">
          <router-link
            v-for="chapter in chapters"
            :key="chapter.id"
            :to="`/materi/${chapter.id}`"
            class="block group"
          >
            <div class="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-sky-300 hover:shadow-md transition-all flex items-center justify-between gap-4">
              <div class="flex items-center gap-3.5 min-w-0">
                <!-- Chapter Badge -->
                <div
                  class="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 transition-colors"
                  :class="[
                    progressStore.getChapterStatus(chapter.id) === 'completed'
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                      : progressStore.getChapterStatus(chapter.id) === 'in_progress'
                        ? 'bg-sky-50 text-[#087cc1] border border-sky-200'
                        : 'bg-slate-50 text-slate-400 border border-slate-200'
                  ]"
                >
                  <svg v-if="progressStore.getChapterStatus(chapter.id) === 'completed'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span v-else>{{ String(chapter.id).padStart(2, '0') }}</span>
                </div>

                <div class="min-w-0">
                  <h4 class="text-sm font-bold text-slate-900 group-hover:text-[#087cc1] transition-colors truncate">
                    {{ chapter.title }}
                  </h4>
                  <p class="text-xs text-slate-400 truncate">
                    {{ chapter.description }}
                  </p>
                </div>
              </div>

              <!-- Right Status & Arrow -->
              <div class="flex items-center gap-3 flex-shrink-0">
                <span
                  class="hidden sm:inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full"
                  :class="[
                    progressStore.getChapterStatus(chapter.id) === 'completed'
                      ? 'bg-emerald-50 text-emerald-700'
                      : progressStore.getChapterStatus(chapter.id) === 'in_progress'
                        ? 'bg-sky-50 text-sky-700'
                        : 'bg-slate-100 text-slate-500'
                  ]"
                >
                  {{ formatStatus(progressStore.getChapterStatus(chapter.id)) }}
                </span>
                <span class="text-lg text-slate-400 group-hover:text-[#087cc1] group-hover:translate-x-1 transition-all">
                  ›
                </span>
              </div>
            </div>
          </router-link>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import AppLayout from '../components/AppLayout.vue'
import Card from '../components/Card.vue'
import Button from '../components/Button.vue'
import { useAuthStore } from '../stores/authStore'
import { useProgressStore } from '../stores/progressStore'
import { useQuizStore } from '../stores/quizStore'
import { chapters } from '../content/chapters'

const authStore = useAuthStore()
const progressStore = useProgressStore()
const quizStore = useQuizStore()

const totalChapters = chapters.length

const currentChapter = computed(() => {
  return progressStore.lastReadChapter
})

function formatStatus(status) {
  switch (status) {
    case 'completed':
      return 'Selesai'
    case 'in_progress':
      return 'Sedang Dibaca'
    case 'not_started':
    default:
      return 'Belum Dibuka'
  }
}

onMounted(async () => {
  await Promise.all([
    progressStore.fetchProgress(),
    quizStore.fetchQuizData()
  ])
})
</script>

<style scoped>
@keyframes wave {
  0%, 100% { transform: rotate(0deg); }
  20%, 60% { transform: rotate(14deg); }
  40%, 80% { transform: rotate(-14deg); }
}
.animate-wave {
  display: inline-block;
  animation: wave 1.8s infinite;
  transform-origin: 70% 70%;
}
</style>
