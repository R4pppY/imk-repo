<template>
  <AppLayout
    :pageTitle="`Hasil Quiz Bab ${chapterId}`"
    pageSubtitle="Ringkasan evaluasi, skor, dan pembahasan jawaban"
    backRoute="/quiz"
  >
    <div v-if="attempt" class="max-w-3xl mx-auto space-y-6 sm:space-y-8 animate-fade-in pb-16 select-none sm:select-auto">
      <!-- Breadcrumb navigation -->
      <div class="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-100">
        <div class="flex items-center gap-1.5 overflow-hidden">
          <router-link to="/dashboard" class="hover:text-[#087cc1] transition-colors">Dashboard</router-link>
          <span>/</span>
          <router-link to="/quiz" class="hover:text-[#087cc1] transition-colors">Daftar Quiz</router-link>
          <span>/</span>
          <span class="text-slate-800 font-semibold truncate">Hasil Bab {{ chapterId }}</span>
        </div>

        <router-link to="/quiz" class="text-xs font-semibold text-[#087cc1] hover:underline flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          <span>Kembali ke Quiz</span>
        </router-link>
      </div>

      <!-- Hero Result Card matching Figma frames 39:831 & 39:1469 -->
      <div class="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm text-center flex flex-col items-center relative overflow-hidden">
        <div class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-2 border border-emerald-200">
          ✓ Quiz Selesai
        </div>
        <p class="text-xs text-slate-400 font-medium">Skor Kamu</p>

        <!-- Big Score Number matching Figma -->
        <div class="my-3 flex items-baseline justify-center gap-1 font-mono">
          <span
            class="text-6xl sm:text-7xl font-extrabold tracking-tight"
            :class="[
              attempt.score >= 80 ? 'text-[#087cc1]' : attempt.score >= 60 ? 'text-amber-500' : 'text-rose-500'
            ]"
          >
            {{ attempt.score }}
          </span>
          <span class="text-xl sm:text-2xl font-bold text-slate-300">/100</span>
        </div>

        <!-- Correct Count Pill -->
        <div class="inline-block px-4 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold mb-3">
          {{ attempt.correct_answers }} dari {{ attempt.total_questions }} soal benar
        </div>

        <p class="text-xs sm:text-sm text-slate-500 max-w-sm leading-relaxed">
          {{ feedbackMessage }}
        </p>
      </div>

      <!-- Badge Earned Notification Pill matching Figma frame 39:838 -->
      <div
        v-if="earnedBadge"
        class="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 shadow-sm flex items-center gap-4 animate-scale-up"
      >
        <div class="w-12 h-12 rounded-2xl bg-amber-400 text-white flex items-center justify-center text-2xl font-bold shadow-md shadow-amber-500/20 flex-shrink-0">
          ★
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2">
            <span class="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
              Badge Baru Diperoleh!
            </span>
            <span class="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
              +{{ earnedBadge.points }} Poin
            </span>
          </div>
          <h4 class="text-sm font-bold text-slate-900 truncate">
            {{ earnedBadge.title }}
          </h4>
          <p class="text-xs text-slate-600 line-clamp-1">
            {{ earnedBadge.description }}
          </p>
        </div>
      </div>

      <!-- Detailed Question Review & Explanations (HTA 1.3.5) -->
      <div class="space-y-4">
        <h3 class="text-base font-bold text-slate-900 flex items-center justify-between">
          <span>Pembahasan Jawaban Soal</span>
          <span class="text-xs font-normal text-slate-500">Tinjauan per nomor</span>
        </h3>

        <div class="space-y-4">
          <div
            v-for="(ans, idx) in attempt.answers"
            :key="idx"
            class="p-5 sm:p-6 rounded-2xl bg-white border transition-all"
            :class="[
              ans.isCorrect
                ? 'border-emerald-200/90 bg-emerald-50/10'
                : 'border-rose-200/90 bg-rose-50/10'
            ]"
          >
            <!-- Question Header & Status -->
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="text-xs font-bold text-slate-400 font-mono">
                Soal {{ idx + 1 }}
              </span>
              <!-- Feedback Tag (Benar hijau + centang, Salah merah + silang) -->
              <span
                class="text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1"
                :class="[
                  ans.isCorrect
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800'
                ]"
              >
                <span>{{ ans.isCorrect ? '✓ Benar' : '✕ Salah' }}</span>
              </span>
            </div>

            <p class="text-sm font-bold text-slate-900 mb-3 leading-relaxed">
              {{ ans.question }}
            </p>

            <!-- Options Review -->
            <div class="space-y-1.5 mb-4 text-xs">
              <div
                v-for="(opt, optIdx) in ans.options"
                :key="optIdx"
                class="p-2.5 rounded-xl border flex items-center gap-2.5"
                :class="[
                  optIdx === ans.correctAnswer
                    ? 'bg-emerald-50 border-emerald-300 font-bold text-emerald-900'
                    : optIdx === ans.selectedAnswer && !ans.isCorrect
                      ? 'bg-rose-50 border-rose-300 text-rose-900 line-through'
                      : 'border-slate-100 bg-slate-50/60 text-slate-500'
                ]"
              >
                <span class="w-5 h-5 rounded-md flex items-center justify-center font-bold text-[10px]"
                  :class="optIdx === ans.correctAnswer ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'"
                >
                  {{ String.fromCharCode(65 + optIdx) }}
                </span>
                <span class="flex-1">{{ opt }}</span>
                <span v-if="optIdx === ans.correctAnswer" class="text-[11px] text-emerald-700 font-bold">
                  (Kunci Jawaban)
                </span>
                <span v-else-if="optIdx === ans.selectedAnswer" class="text-[11px] text-rose-600 font-bold">
                  (Jawaban Anda)
                </span>
              </div>
            </div>

            <!-- Explanation Box matching Figma -->
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 leading-relaxed">
              <strong class="text-slate-900 block mb-0.5">Pembahasan:</strong>
              {{ ans.explanation }}
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons (HTA 1.3.6) -->
      <div class="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-3">
        <router-link :to="`/quiz/${chapterId}/kerjakan`" class="w-full sm:flex-1">
          <Button variant="outline" size="md" fullWidth class="font-bold">
            <template #prefix>
              <svg class="w-4 h-4 mr-1 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
            </template>
            Ulangi Quiz
          </Button>
        </router-link>

        <router-link to="/quiz" class="w-full sm:flex-1">
          <Button variant="primary" size="md" fullWidth class="font-bold">
            Daftar Quiz
            <template #suffix><span class="ml-1 text-sm">›</span></template>
          </Button>
        </router-link>

        <router-link to="/dashboard" class="w-full sm:w-auto">
          <Button variant="ghost" size="md" class="text-slate-600 font-semibold">
            Ke Dashboard
          </Button>
        </router-link>
      </div>
    </div>

    <!-- No Attempt Found -->
    <div v-else class="py-12">
      <StatusState
        type="empty"
        title="Belum Ada Hasil Quiz"
        message="Anda belum menyelesaikan quiz untuk bab ini."
        actionText="Mulai Kerjakan Quiz"
        @action="$router.push(`/quiz/${chapterId}/petunjuk`)"
      />
    </div>
  </AppLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '../components/AppLayout.vue'
import Button from '../components/Button.vue'
import StatusState from '../components/StatusState.vue'
import { useQuizStore } from '../stores/quizStore'

const route = useRoute()
const quizStore = useQuizStore()

const chapterId = computed(() => parseInt(route.params.id, 10))

const attempt = computed(() => {
  return quizStore.getLatestAttempt(chapterId.value)
})

const feedbackMessage = computed(() => {
  const score = attempt.value?.score || 0
  if (score === 100) return 'Luar biasa! Anda menguasai seluruh materi bab ini dengan sempurna.'
  if (score >= 80) return 'Kerja bagus! Pemahaman Anda tentang materi ini sudah sangat baik.'
  if (score >= 60) return 'Bagus, Anda sudah memahami sebagian besar konsep. Silakan tinjau kembali materi sebelum lanjut.'
  return 'Jangan berkecil hati. Pelajari kembali materi bab ini dan ulangi quiz untuk meningkatkan skormu.'
})

const earnedBadge = computed(() => {
  return quizStore.badges.slice(-1)[0] || null
})
</script>

<style scoped>
@keyframes scaleUp {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
.animate-scale-up {
  animation: scaleUp 0.3s ease-out forwards;
}
</style>
