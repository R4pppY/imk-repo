<template>
  <AppLayout
    :pageTitle="`Mengerjakan Quiz Bab ${quiz?.chapterId || ''}`"
    pageSubtitle="Pilih jawaban yang paling tepat"
  >
    <div v-if="quiz" class="max-w-3xl mx-auto space-y-6 animate-fade-in pb-16 select-none sm:select-auto">
      <!-- Quiz Header Card matching Figma frame 39:775 & 39:1385 -->
      <div class="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex items-center justify-between gap-4">
        <div>
          <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
            Soal {{ currentQuestionIndex + 1 }} dari {{ totalQuestions }}
          </span>
          <h2 class="text-base sm:text-lg font-bold text-slate-900 truncate">
            {{ quiz.title }}
          </h2>
        </div>

        <!-- Timer Countdown Badge (Cleaned in onUnmounted) -->
        <div
          class="flex items-center gap-2 px-3.5 py-2 rounded-2xl border font-mono font-bold text-sm shadow-sm flex-shrink-0"
          :class="[
            timeLeft <= 60
              ? 'bg-rose-50 border-rose-300 text-rose-600 animate-pulse'
              : 'bg-slate-50 border-slate-200 text-slate-800'
          ]"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span>{{ formattedTime }}</span>
        </div>
      </div>

      <!-- Linear Question Progress Bar matching Figma -->
      <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
        <div
          class="bg-[#087cc1] h-full rounded-full transition-all duration-300 ease-out"
          :style="{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }"
        ></div>
      </div>

      <!-- Question Card matching Figma frame 39:780 & 39:1392 -->
      <div class="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-6">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-md bg-sky-50 text-[#087cc1] font-mono font-bold text-xs uppercase mb-3">
            Pertanyaan {{ String(currentQuestionIndex + 1).padStart(2, '0') }}
          </span>
          <p class="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
            {{ currentQuestion.question }}
          </p>
        </div>

        <!-- Options A, B, C, D matching Figma frame 39:783 - 39:798 (HTA 1.3.3) -->
        <div class="space-y-3">
          <button
            v-for="(option, optIdx) in currentQuestion.options"
            :key="optIdx"
            type="button"
            class="w-full text-left p-4 rounded-2xl border-2 transition-all duration-150 flex items-center gap-4 min-h-[52px] group"
            :class="[
              userAnswers[currentQuestionIndex] === optIdx
                ? 'border-[#087cc1] bg-sky-50/70 shadow-sm'
                : 'border-slate-200/90 bg-white hover:bg-slate-50 hover:border-slate-300'
            ]"
            @click="selectAnswer(optIdx)"
          >
            <!-- Option Letter Badge (A, B, C, D) -->
            <div
              class="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs flex-shrink-0 transition-colors"
              :class="[
                userAnswers[currentQuestionIndex] === optIdx
                  ? 'bg-[#087cc1] text-white'
                  : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
              ]"
            >
              {{ String.fromCharCode(65 + optIdx) }}
            </div>

            <!-- Option Text -->
            <span
              class="text-xs sm:text-sm leading-relaxed"
              :class="[
                userAnswers[currentQuestionIndex] === optIdx
                  ? 'font-bold text-slate-900'
                  : 'text-slate-700'
              ]"
            >
              {{ option }}
            </span>
          </button>
        </div>
      </div>

      <!-- Question Number Navigator matching Figma frame 39:799 - 39:819 (HTA 1.3.3) -->
      <div class="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-3">
        <div class="flex justify-between items-center text-xs text-slate-400 font-medium">
          <span>Navigasi Nomor Soal:</span>
          <span class="text-slate-500 font-semibold">{{ answeredCount }} dari {{ totalQuestions }} dijawab</span>
        </div>

        <div class="grid grid-cols-5 sm:grid-cols-10 gap-2">
          <button
            v-for="(_, idx) in totalQuestions"
            :key="idx"
            type="button"
            class="w-full h-11 rounded-xl font-mono font-bold text-xs flex items-center justify-center transition-all min-h-[44px] min-w-[44px]"
            :class="[
              currentQuestionIndex === idx
                ? 'ring-2 ring-offset-2 ring-[#087cc1] bg-[#087cc1] text-white shadow-sm'
                : userAnswers[idx] !== undefined
                  ? 'bg-sky-100 text-sky-800 font-semibold'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            ]"
            @click="currentQuestionIndex = idx"
          >
            {{ idx + 1 }}
          </button>
        </div>
      </div>

      <!-- Bottom Step Navigation & Submit Buttons matching Figma frame 39:820 & HTA 1.3.4 -->
      <div class="flex items-center justify-between gap-3 pt-2">
        <Button
          variant="outline"
          size="md"
          :disabled="currentQuestionIndex === 0"
          @click="currentQuestionIndex--"
        >
          ‹ Sebelumnya
        </Button>

        <div class="flex items-center gap-3">
          <Button
            v-if="currentQuestionIndex < totalQuestions - 1"
            variant="outline"
            size="md"
            class="text-[#087cc1] border-sky-300 hover:bg-sky-50 font-bold"
            @click="currentQuestionIndex++"
          >
            Berikutnya ›
          </Button>

          <!-- Submit Button (HTA 1.3.4) -->
          <Button
            variant="primary"
            size="md"
            class="font-bold shadow-md shadow-sky-600/20"
            @click="showConfirmModal = true"
          >
            Kirim Jawaban ✓
          </Button>
        </div>
      </div>
    </div>

    <!-- Confirmation Modal before submission (HTA 1.3.4) -->
    <Modal
      :isOpen="showConfirmModal"
      title="Konfirmasi Pengiriman Quiz"
      subtitle="Pastikan seluruh jawaban Anda sudah terisi"
      @close="showConfirmModal = false"
    >
      <div class="space-y-3 text-xs sm:text-sm text-slate-600">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
          <span>Jumlah soal terjawab:</span>
          <span class="font-extrabold text-sm" :class="answeredCount === totalQuestions ? 'text-emerald-600' : 'text-amber-600'">
            {{ answeredCount }} / {{ totalQuestions }}
          </span>
        </div>
        <p v-if="answeredCount < totalQuestions" class="text-xs text-amber-600 font-medium">
          ⚠️ Masih ada {{ totalQuestions - answeredCount }} soal yang belum Anda jawab. Anda yakin ingin mengirim sekarang?
        </p>
        <p v-else class="text-xs text-slate-500">
          Seluruh {{ totalQuestions }} soal telah Anda jawab. Nilai dan pembahasan akan langsung ditampilkan setelah Anda menekan tombol setujui.
        </p>
      </div>
      <template #footer>
        <Button size="sm" variant="outline" @click="showConfirmModal = false">
          Periksa Lagi
        </Button>
        <Button size="sm" variant="primary" :loading="submitting" @click="handleSubmit">
          Ya, Kirim Sekarang
        </Button>
      </template>
    </Modal>
  </AppLayout>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppLayout from '../components/AppLayout.vue'
import Button from '../components/Button.vue'
import Modal from '../components/Modal.vue'
import { useQuizStore } from '../stores/quizStore'
import { quizzes } from '../content/quiz/quizzes'

const route = useRoute()
const router = useRouter()
const quizStore = useQuizStore()

const chapterId = computed(() => parseInt(route.params.id, 10))
const quiz = computed(() => quizzes.find(q => q.chapterId === chapterId.value))

const totalQuestions = computed(() => quiz.value?.questions.length || 5)
const currentQuestionIndex = ref(0)
const currentQuestion = computed(() => quiz.value?.questions[currentQuestionIndex.value] || {})

// user answers map: questionIndex -> selectedOptionIndex
const userAnswers = ref({})
const showConfirmModal = ref(false)
const submitting = ref(false)

// Timer: 10 minutes = 600 seconds
const timeLeft = ref(600)
let timerInterval = null

const formattedTime = computed(() => {
  const mins = Math.floor(timeLeft.value / 60)
  const secs = timeLeft.value % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
})

const answeredCount = computed(() => {
  return Object.keys(userAnswers.value).length
})

function selectAnswer(optIdx) {
  userAnswers.value[currentQuestionIndex.value] = optIdx
}

// Submit Quiz and calculate score (HTA 1.3.4)
async function handleSubmit() {
  if (submitting.value) return
  submitting.value = true

  if (timerInterval) clearInterval(timerInterval)

  try {
    let correctCount = 0
    const questions = quiz.value.questions

    const answersDetail = questions.map((q, idx) => {
      const selected = userAnswers.value[idx]
      const isCorrect = selected === q.correctAnswer
      if (isCorrect) correctCount++
      return {
        questionId: q.id,
        question: q.question,
        options: q.options,
        selectedAnswer: selected !== undefined ? selected : null,
        correctAnswer: q.correctAnswer,
        isCorrect,
        explanation: q.explanation
      }
    })

    const score = Math.round((correctCount / questions.length) * 100)

    await quizStore.submitAttempt({
      chapterId: chapterId.value,
      score,
      totalQuestions: questions.length,
      correctAnswers: correctCount,
      answers: answersDetail
    })

    showConfirmModal.value = false
    router.replace(`/quiz/${chapterId.value}/hasil`)
  } catch (err) {
    console.error('Error submitting quiz:', err)
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  if (!quiz.value) {
    router.replace('/quiz')
    return
  }

  // Set time limit based on quiz
  timeLeft.value = (quiz.value.timeLimitMinutes || 5) * 60

  // Start timer interval
  timerInterval = setInterval(() => {
    if (timeLeft.value > 0) {
      timeLeft.value--
    } else {
      // Time is up -> Auto submit!
      clearInterval(timerInterval)
      handleSubmit()
    }
  }, 1000)
})

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval)
})
</script>
