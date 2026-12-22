<template>
  <AppLayout
    :pageTitle="`Petunjuk ${quiz?.title || 'Quiz'}`"
    pageSubtitle="Baca petunjuk pengerjaan sebelum memulai evaluasi"
    backRoute="/quiz"
  >
    <div v-if="quiz" class="max-w-2xl mx-auto space-y-6 sm:space-y-8 animate-fade-in pb-12 select-none sm:select-auto">
      <!-- Breadcrumb navigation -->
      <div class="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-100">
        <div class="flex items-center gap-1.5 overflow-hidden">
          <router-link to="/dashboard" class="hover:text-[#087cc1] transition-colors">Dashboard</router-link>
          <span>/</span>
          <router-link to="/quiz" class="hover:text-[#087cc1] transition-colors">Daftar Quiz</router-link>
          <span>/</span>
          <span class="text-slate-800 font-semibold truncate">Petunjuk Bab {{ quiz.chapterId }}</span>
        </div>

        <router-link to="/quiz" class="text-xs font-semibold text-[#087cc1] hover:underline flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          <span>Kembali</span>
        </router-link>
      </div>

      <!-- Main Instruction Card matching HTA 1.3.2 -->
      <div class="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-6">
        <div>
          <span class="inline-block px-3 py-1 rounded-full bg-sky-50 text-[#087cc1] text-xs font-bold uppercase tracking-wider mb-2 border border-sky-100">
            BAB {{ String(quiz.chapterId).padStart(2, '0') }} • EVALUASI
          </span>
          <h2 class="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
            {{ quiz.title }}
          </h2>
          <p class="text-xs sm:text-sm text-slate-500 leading-relaxed">
            {{ quiz.description }}
          </p>
        </div>

        <!-- 3 Key Parameter Badges -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <!-- Jumlah Soal -->
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-center">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Jumlah Soal</span>
            <span class="text-2xl font-extrabold text-[#087cc1] font-mono">{{ quiz.questions.length }}</span>
            <span class="text-[11px] text-slate-500 block mt-0.5">Pilihan Ganda</span>
          </div>

          <!-- Batas Waktu -->
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-center">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Batas Waktu</span>
            <span class="text-2xl font-extrabold text-amber-600 font-mono">{{ quiz.timeLimitMinutes }}:00</span>
            <span class="text-[11px] text-slate-500 block mt-0.5">Menit</span>
          </div>

          <!-- Aturan Skor -->
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-center">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Skor Maksimal</span>
            <span class="text-2xl font-extrabold text-emerald-600 font-mono">100</span>
            <span class="text-[11px] text-slate-500 block mt-0.5">{{ Math.round(100 / quiz.questions.length) }} Poin / Soal</span>
          </div>
        </div>

        <!-- Aturan dan Ketentuan Quiz -->
        <div class="p-5 rounded-2xl bg-sky-50/60 border border-sky-100 space-y-3 text-xs sm:text-sm text-sky-950">
          <h3 class="font-bold text-xs uppercase tracking-wider text-sky-900 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-[#087cc1]"></span>
            Aturan & Prosedur Pengerjaan:
          </h3>
          <ul class="space-y-2 list-disc list-inside leading-relaxed text-xs">
            <li>Timer akan otomatis berjalan segera setelah Anda menekan tombol <strong>Mulai Kerjakan Quiz</strong>.</li>
            <li>Anda dapat berpindah antar soal secara bebas menggunakan tombol navigasi nomor soal.</li>
            <li>Jawaban pilihan Anda tersimpan otomatis di setiap pergantian soal.</li>
            <li>Jika batas waktu habis, sistem akan <strong>mengirimkan jawaban secara otomatis</strong>.</li>
            <li>Setelah selesai, Anda akan menerima skor lengkap, rincian jawaban benar/salah, pembahasan, serta perolehan poin dan badge prestasi.</li>
          </ul>
        </div>

        <!-- Action Buttons -->
        <div class="pt-4 flex flex-col sm:flex-row gap-3">
          <router-link to="/quiz" class="sm:flex-1">
            <Button variant="outline" size="lg" fullWidth>
              Kembali ke Daftar
            </Button>
          </router-link>
          <router-link :to="`/quiz/${quiz.chapterId}/kerjakan`" class="sm:flex-1">
            <Button variant="primary" size="lg" fullWidth class="font-bold">
              Mulai Kerjakan Quiz
              <template #suffix>
                <span class="ml-1 text-base">›</span>
              </template>
            </Button>
          </router-link>
        </div>
      </div>
    </div>

    <!-- Quiz not found -->
    <div v-else class="py-12">
      <StatusState
        type="empty"
        title="Quiz Tidak Ditemukan"
        message="Data petunjuk quiz yang Anda pilih tidak tersedia."
        actionText="Kembali ke Daftar Quiz"
        @action="$router.push('/quiz')"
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
import { quizzes } from '../content/quiz/quizzes'

const route = useRoute()
const chapterId = computed(() => parseInt(route.params.id, 10))
const quiz = computed(() => quizzes.find(q => q.chapterId === chapterId.value))
</script>
