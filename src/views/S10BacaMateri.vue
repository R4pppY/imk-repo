<template>
  <AppLayout
    :pageTitle="`Bab 0${chapter?.id || ''}: ${chapter?.title || 'Baca Materi'}`"
    pageSubtitle="Detail dan pembahasan materi pembelajaran"
    backRoute="/materi"
  >
    <div v-if="chapter" class="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-fade-in pb-12">
      <!-- Top Navigation & Breadcrumbs (HTA 1.1.x.4 & 1.1.6) -->
      <div class="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-100">
        <div class="flex items-center gap-1.5 overflow-hidden">
          <router-link to="/dashboard" class="hover:text-[#087cc1] transition-colors truncate">
            Dashboard
          </router-link>
          <span>/</span>
          <router-link to="/materi" class="hover:text-[#087cc1] transition-colors truncate">
            Daftar Materi
          </router-link>
          <span>/</span>
          <span class="text-slate-800 font-semibold truncate">Bab {{ chapter.id }}</span>
        </div>

        <router-link to="/materi" class="text-xs font-semibold text-[#087cc1] hover:underline flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          <span>Kembali ke Daftar</span>
        </router-link>
      </div>

      <!-- Chapter Header Card matching Figma -->
      <div class="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm relative overflow-hidden">
        <div class="relative z-10">
          <div class="flex items-center gap-2 mb-2">
            <span class="px-2.5 py-1 rounded-md bg-sky-50 text-[#087cc1] text-xs font-bold uppercase tracking-wider">
              BAB 0{{ chapter.id }}
            </span>
            <span
              v-if="isCompleted"
              class="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold flex items-center gap-1"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
              </svg>
              Selesai Dibaca
            </span>
          </div>

          <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {{ chapter.title }}
          </h1>
          <p class="text-sm text-slate-500 leading-relaxed max-w-2xl mb-6">
            {{ chapter.description }}
          </p>

          <!-- Pokok Pembahasan Chips matching Figma frame 39:673 -->
          <div>
            <p class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
              Pokok Pembahasan Bab Ini:
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div
                v-for="(topic, idx) in chapter.topics"
                :key="idx"
                class="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 text-xs text-slate-700 font-medium"
              >
                <div class="w-5 h-5 rounded-md bg-sky-100 text-[#087cc1] flex items-center justify-center font-bold text-[11px] flex-shrink-0">
                  ✓
                </div>
                <span>{{ topic }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Article / Markdown Content Container -->
      <article class="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm prose prose-slate max-w-none prose-headings:font-bold prose-h1:text-2xl prose-h2:text-xl prose-h2:mt-6 prose-h2:mb-3 prose-p:leading-relaxed prose-li:my-0.5">
        <div v-if="markdownHtml" v-html="markdownHtml"></div>
        <div v-else class="py-12 flex justify-center items-center">
          <div class="animate-pulse text-sm text-slate-400">Memuat teks materi pembelajaran...</div>
        </div>
      </article>

      <!-- Bottom Action Bar matching Figma frame 39:683 & HTA 1.1.x.2, 1.1.x.3, 1.1.5.3 -->
      <div class="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <!-- Mark as Completed Button (HTA 1.1.x.2) -->
        <Button
          :variant="isCompleted ? 'success' : 'primary'"
          size="lg"
          class="sm:flex-1"
          @click="handleMarkComplete"
        >
          <template #prefix>
            <svg class="w-5 h-5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path>
            </svg>
          </template>
          {{ isCompleted ? 'Materi Ini Sudah Selesai' : 'Tandai Selesai Baca' }}
        </Button>

        <!-- Next Action Button (HTA 1.1.x.3 or HTA 1.1.5.3) -->
        <!-- If Chapter 1-4: Lanjut ke Materi Berikutnya -->
        <Button
          v-if="hasNextChapter"
          variant="outline"
          size="lg"
          class="sm:flex-1 font-bold text-[#087cc1] border-sky-300 hover:bg-sky-50"
          @click="goToNextChapter"
        >
          Lanjut ke Materi Berikutnya
          <template #suffix>
            <span class="ml-1 text-base">›</span>
          </template>
        </Button>

        <!-- If Chapter 5 (Bab Terakhir): Lanjut ke Quiz Bab (HTA 1.1.5.3) -->
        <Button
          v-else
          variant="secondary"
          size="lg"
          class="sm:flex-1 font-bold shadow-sm"
          @click="goToQuiz"
        >
          Lanjut ke Quiz Bab
          <template #suffix>
            <svg class="w-4 h-4 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </template>
        </Button>
      </div>
    </div>

    <!-- Chapter Not Found -->
    <div v-else class="py-12">
      <StatusState
        type="empty"
        title="Bab Tidak Ditemukan"
        message="Materi yang Anda cari tidak tersedia."
        actionText="Kembali ke Daftar Materi"
        @action="$router.push('/materi')"
      />
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { marked } from 'marked'
import AppLayout from '../components/AppLayout.vue'
import Button from '../components/Button.vue'
import StatusState from '../components/StatusState.vue'
import { useProgressStore } from '../stores/progressStore'
import { chapters } from '../content/chapters'

// Import all markdown files statically so Vite / Service Worker bundles & caches them for offline
import m1 from '../content/materi/bab-1.md?raw'
import m2 from '../content/materi/bab-2.md?raw'
import m3 from '../content/materi/bab-3.md?raw'
import m4 from '../content/materi/bab-4.md?raw'
import m5 from '../content/materi/bab-5.md?raw'

const markdownFiles = {
  1: m1,
  2: m2,
  3: m3,
  4: m4,
  5: m5
}

const route = useRoute()
const router = useRouter()
const progressStore = useProgressStore()

const markdownHtml = ref('')

const chapterId = computed(() => parseInt(route.params.id, 10))
const chapter = computed(() => chapters.find(c => c.id === chapterId.value))

const isCompleted = computed(() => {
  return progressStore.getChapterStatus(chapterId.value) === 'completed'
})

const hasNextChapter = computed(() => {
  return chapterId.value < chapters.length
})

function loadContent() {
  if (!chapter.value) return
  const rawText = markdownFiles[chapterId.value] || ''
  markdownHtml.value = marked.parse(rawText)

  // Auto record in progress
  progressStore.markAsReading(chapterId.value)
}

async function handleMarkComplete() {
  await progressStore.markAsCompleted(chapterId.value)
}

function goToNextChapter() {
  if (hasNextChapter.value) {
    router.push(`/materi/${chapterId.value + 1}`)
  }
}

function goToQuiz() {
  router.push(`/quiz/${chapterId.value}/petunjuk`)
}

watch(() => route.params.id, () => {
  loadContent()
  window.scrollTo({ top: 0, behavior: 'smooth' })
})

onMounted(() => {
  loadContent()
})
</script>
