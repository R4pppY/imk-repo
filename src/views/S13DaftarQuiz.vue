<template>
  <AppLayout pageTitle="Daftar Quiz Evaluasi" pageSubtitle="Uji pemahamanmu dari setiap bab materi pembelajaran">
    <div class="space-y-6 sm:space-y-8 animate-fade-in max-w-4xl mx-auto">
      <!-- Header Banner matching Figma frame 39:893 -->
      <div class="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#102b50] to-[#087cc1] text-white shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span class="inline-block px-3 py-1 rounded-full bg-white/15 text-sky-200 text-xs font-bold uppercase tracking-wider mb-2 backdrop-blur-sm">
            Evaluasi Pemahaman
          </span>
          <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
            Quiz Arsitektur Komputer
          </h2>
          <p class="text-xs sm:text-sm text-sky-100 max-w-xl leading-relaxed">
            Setiap bab memiliki evaluasi 10 soal pilihan ganda. Quiz bab akan terbuka secara otomatis setelah Anda menandai materi bab terkait sebagai <strong>Selesai</strong>.
          </p>
        </div>
        <div class="hidden sm:block flex-shrink-0">
          <div class="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-sky-300 font-extrabold text-3xl">
            ✓
          </div>
        </div>
      </div>

      <!-- Quiz List Cards matching Figma frame 39:895 - 39:934 (HTA 1.3.1) -->
      <div class="space-y-3.5">
        <div
          v-for="quiz in quizStore.quizzes"
          :key="quiz.chapterId"
          class="rounded-2xl border transition-all duration-200 p-5 sm:p-6 bg-white"
          :class="[
            isUnlocked(quiz.chapterId)
              ? 'border-slate-200/90 hover:border-sky-300 hover:shadow-md cursor-pointer'
              : 'border-slate-200/60 bg-slate-50/60 opacity-85'
          ]"
          @click="handleSelectQuiz(quiz)"
        >
          <div class="flex items-center justify-between gap-4">
            <div class="flex items-center gap-4 min-w-0">
              <!-- Quiz Icon Box -->
              <div
                class="w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-lg flex-shrink-0"
                :class="[
                  isUnlocked(quiz.chapterId)
                    ? 'bg-sky-50 text-[#087cc1] border border-sky-200'
                    : 'bg-slate-200/70 text-slate-400'
                ]"
              >
                <span v-if="isUnlocked(quiz.chapterId)">Q</span>
                <svg v-else class="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
              </div>

              <!-- Quiz Titles -->
              <div class="min-w-0">
                <div class="flex items-center gap-2 mb-0.5">
                  <h3 class="text-sm sm:text-base font-bold text-slate-900 truncate">
                    {{ quiz.title }}
                  </h3>
                </div>
                <p class="text-xs text-slate-500 mb-1 line-clamp-1">
                  {{ quiz.description }}
                </p>
                <div class="flex items-center gap-3 text-[11px] text-slate-400 font-medium">
                  <span>{{ quiz.questions.length }} soal</span>
                  <span>•</span>
                  <span>Estimasi {{ quiz.timeLimitMinutes }} menit</span>
                  <template v-if="getAttempt(quiz.chapterId)">
                    <span>•</span>
                    <span class="font-bold text-emerald-600">
                      Skor Terakhir: {{ getAttempt(quiz.chapterId).score }}/100
                    </span>
                  </template>
                </div>
              </div>
            </div>

            <!-- Status Pill & Action Button -->
            <div class="flex items-center gap-3 flex-shrink-0">
              <!-- Unlocked status -->
              <div v-if="isUnlocked(quiz.chapterId)" class="flex items-center gap-3">
                <span class="hidden sm:inline-block text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Terbuka
                </span>
                <Button size="sm" variant="primary" class="font-bold">
                  {{ getAttempt(quiz.chapterId) ? 'Ulangi' : 'Kerjakan' }}
                  <template #suffix><span class="ml-1 text-sm">›</span></template>
                </Button>
              </div>

              <!-- Locked status -->
              <div v-else class="flex flex-col items-end">
                <span class="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-200/80 text-slate-600 flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                  </svg>
                  Terkunci
                </span>
                <span class="text-[10px] text-slate-400 mt-1 hidden sm:block">
                  Selesaikan materi bab ini terlebih dahulu
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Locked Info Modal -->
    <Modal
      :isOpen="showLockedModal"
      title="Quiz Masih Terkunci"
      subtitle="Syarat pengerjaan evaluasi materi"
      @close="showLockedModal = false"
    >
      <div class="text-xs sm:text-sm text-slate-600 space-y-3">
        <p>Quiz untuk bab ini terkunci karena Anda belum menyelesaikan pembacaan materi.</p>
        <p>Silakan buka halaman <strong>Materi Bab {{ selectedChapterId }}</strong>, baca pembahasannya, lalu tekan tombol <strong>Tandai Selesai</strong> untuk membuka quiz ini.</p>
      </div>
      <template #footer>
        <Button size="sm" variant="outline" @click="showLockedModal = false">Tutup</Button>
        <Button
          size="sm"
          variant="primary"
          @click="$router.push(`/materi/${selectedChapterId}`)"
        >
          Buka Materi Bab Ini
        </Button>
      </template>
    </Modal>
  </AppLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AppLayout from '../components/AppLayout.vue'
import Button from '../components/Button.vue'
import Modal from '../components/Modal.vue'
import { useProgressStore } from '../stores/progressStore'
import { useQuizStore } from '../stores/quizStore'

const router = useRouter()
const progressStore = useProgressStore()
const quizStore = useQuizStore()

const showLockedModal = ref(false)
const selectedChapterId = ref(1)

function isUnlocked(chapterId) {
  return quizStore.isQuizUnlocked(chapterId)
}

function getAttempt(chapterId) {
  return quizStore.getLatestAttempt(chapterId)
}

function handleSelectQuiz(quiz) {
  if (isUnlocked(quiz.chapterId)) {
    router.push(`/quiz/${quiz.chapterId}/petunjuk`)
  } else {
    selectedChapterId.value = quiz.chapterId
    showLockedModal.value = true
  }
}

onMounted(async () => {
  await Promise.all([
    progressStore.fetchProgress(),
    quizStore.fetchQuizData()
  ])
})
</script>
