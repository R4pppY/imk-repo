<template>
  <div class="min-h-screen bg-slate-50 flex flex-col justify-between p-6 sm:p-10 max-w-md mx-auto select-none">
    <!-- Top Bar with Skip Button -->
    <div class="flex justify-between items-center pt-2">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-xl bg-[#087cc1] flex items-center justify-center text-white font-extrabold text-sm shadow-sm">
          R
        </div>
        <span class="font-bold text-lg text-slate-900">REPO</span>
        <span class="w-px h-5 bg-slate-200 mx-0.5"></span>
        <img
          src="/logo-iti.png"
          alt="Logo Institut Teknologi Indonesia"
          title="Institut Teknologi Indonesia"
          class="w-7 h-7 object-contain flex-shrink-0"
        />
      </div>
      <button
        class="text-xs font-semibold text-slate-400 hover:text-slate-600 px-3 py-1.5 rounded-lg transition-colors"
        @click="finishOnboarding"
      >
        Lewati
      </button>
    </div>

    <!-- Slide Content -->
    <div class="my-auto py-8">
      <Transition mode="out-in" name="slide-fade">
        <div :key="currentStep" class="flex flex-col items-center text-center">
          <!-- Illustration Container -->
          <div class="w-48 h-48 sm:w-56 sm:h-56 rounded-3xl bg-sky-50 border border-sky-100 flex items-center justify-center mb-8 shadow-inner relative overflow-hidden">
            <!-- Slide 1 Illustration: Materi -->
            <div v-if="currentStep === 0" class="flex flex-col items-center text-[#087cc1]">
              <svg class="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
              </svg>
              <div class="mt-2 text-xs font-bold px-3 py-1 bg-white rounded-full shadow-sm text-sky-800">5 Bab Materi</div>
            </div>

            <!-- Slide 2 Illustration: Simulasi -->
            <div v-else-if="currentStep === 1" class="flex flex-col items-center text-[#087cc1]">
              <svg class="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path>
              </svg>
              <div class="mt-2 text-xs font-bold px-3 py-1 bg-white rounded-full shadow-sm text-sky-800">Simulasi Interaktif</div>
            </div>

            <!-- Slide 3 Illustration: Quiz & Badge -->
            <div v-else class="flex flex-col items-center text-[#087cc1]">
              <svg class="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
              </svg>
              <div class="mt-2 text-xs font-bold px-3 py-1 bg-white rounded-full shadow-sm text-sky-800">Evaluasi & Badge</div>
            </div>
          </div>

          <!-- Titles -->
          <h2 class="text-2xl font-extrabold text-slate-900 mb-3 tracking-tight">
            {{ steps[currentStep].title }}
          </h2>
          <p class="text-sm text-slate-500 max-w-xs leading-relaxed">
            {{ steps[currentStep].description }}
          </p>
        </div>
      </Transition>
    </div>

    <!-- Bottom Navigation & Indicators -->
    <div class="space-y-6 pb-4">
      <!-- Dots Indicator -->
      <div class="flex items-center justify-center gap-2">
        <span
          v-for="(_, index) in steps"
          :key="index"
          class="h-2 rounded-full transition-all duration-300"
          :class="[
            index === currentStep ? 'w-8 bg-[#087cc1]' : 'w-2 bg-slate-200'
          ]"
        ></span>
      </div>

      <!-- Action Button -->
      <div class="flex gap-3">
        <Button
          v-if="currentStep > 0"
          variant="outline"
          class="flex-1"
          @click="currentStep--"
        >
          Kembali
        </Button>
        <Button
          variant="primary"
          class="flex-1"
          @click="handleNext"
        >
          {{ currentStep === steps.length - 1 ? 'Mulai Sekarang' : 'Lanjutkan' }}
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Button from '../components/Button.vue'

const router = useRouter()
const currentStep = ref(0)

const steps = [
  {
    title: 'Materi Terstruktur',
    description: 'Pelajari konsep fundamental arsitektur dan organisasi komputer dari dasar hingga tingkat lanjut.'
  },
  {
    title: 'Simulasi Interaktif',
    description: 'Eksperimen langsung konversi biner 8-bit dan tabel kebenaran gerbang logika digital secara real-time.'
  },
  {
    title: 'Evaluasi & Poin',
    description: 'Uji pemahamanmu setelah membaca materi dengan quiz per bab untuk mengumpulkan poin dan badge prestasi.'
  }
]

function handleNext() {
  if (currentStep.value < steps.length - 1) {
    currentStep.value++
  } else {
    finishOnboarding()
  }
}

function finishOnboarding() {
  localStorage.setItem('repo_has_seen_onboarding', 'true')
  router.push('/login')
}
</script>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.25s ease-out;
}
.slide-fade-enter-from {
  opacity: 0;
  transform: translateX(16px);
}
.slide-fade-leave-to {
  opacity: 0;
  transform: translateX(-16px);
}
</style>
