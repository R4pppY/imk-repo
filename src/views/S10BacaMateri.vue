<template>
  <AppLayout
    :pageTitle="`Bab ${String(chapter?.id || '').padStart(2, '0')}: ${chapter?.title || 'Baca Materi'}`"
    pageSubtitle="Detail dan pembahasan materi pembelajaran"
    backRoute="/materi"
  >
    <div v-if="chapter" class="max-w-4xl mx-auto space-y-6 animate-fade-in pb-12">
      <!-- Slim Sticky Reading Progress Bar -->
      <div class="sticky top-16 z-20 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 pointer-events-none">
        <div class="h-1 w-full bg-slate-200/70 rounded-full overflow-hidden">
          <div
            class="h-full bg-[#087cc1] transition-all duration-150 ease-out"
            :style="{ width: `${readProgress}%` }"
          ></div>
        </div>
      </div>

      <!-- Top Navigation & Breadcrumbs (HTA 1.1.x.4 & 1.1.6) -->
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pb-2 border-b border-slate-100">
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

      <!-- Chapter Header Card -->
      <div class="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm relative overflow-hidden">
        <div class="relative z-10">
          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="px-2.5 py-1 rounded-md bg-sky-50 text-[#087cc1] text-xs font-bold uppercase tracking-wider border border-sky-100">
              BAB {{ String(chapter.id).padStart(2, '0') }}
            </span>
            <span class="px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-semibold flex items-center gap-1">
              <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              ± {{ chapter.estimatedMinutes }} menit baca
            </span>
            <span
              v-if="isCompleted"
              class="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold flex items-center gap-1 border border-emerald-200/70"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
              </svg>
              Selesai Dibaca
            </span>
          </div>

          <h1 class="text-2xl sm:text-3xl font-extrabold text-[#102b50] tracking-tight mb-2">
            {{ chapter.title }}
          </h1>
          <p class="text-sm text-slate-500 leading-relaxed max-w-2xl mb-6">
            {{ chapter.description }}
          </p>

          <!-- Pokok Pembahasan Chips -->
          <div>
            <p class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">
              Pokok Pembahasan Bab Ini:
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div
                v-for="(topic, idx) in chapter.topics"
                :key="idx"
                class="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700 font-medium"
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

      <!-- Quick Table of Contents (Daftar Isi) -->
      <div
        v-if="tocItems.length > 0"
        class="p-5 sm:p-6 rounded-2xl bg-sky-50/50 border border-sky-100"
      >
        <p class="text-[11px] font-bold text-[#087cc1] uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h10"></path>
          </svg>
          Daftar Isi Bab {{ chapter.id }}
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          <a
            v-for="item in tocItems"
            :key="item.id"
            :href="`#${item.id}`"
            class="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-white hover:text-[#087cc1] transition-colors min-h-[38px]"
            @click.prevent="scrollToSection(item.id)"
          >
            <span class="w-1.5 h-1.5 rounded-full bg-[#087cc1] flex-shrink-0"></span>
            <span class="truncate">{{ item.text }}</span>
          </a>
        </div>
      </div>

      <!-- Main Article / Styled Markdown Content Container -->
      <article class="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
        <div v-if="markdownHtml" class="markdown-content" v-html="markdownHtml"></div>
        <div v-else class="py-12 flex justify-center items-center">
          <div class="animate-pulse text-sm text-slate-400">Memuat teks materi pembelajaran...</div>
        </div>
      </article>

      <!-- Related Simulation Shortcut for Chapter 4 -->
      <div
        v-if="chapter.id === 4"
        class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#102b50] to-[#087cc1] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm"
      >
        <div>
          <p class="text-[11px] font-bold uppercase tracking-wider text-sky-200 mb-0.5">Praktik Langsung</p>
          <h3 class="text-sm sm:text-base font-bold">Uji Konversi Biner &amp; Gerbang Logika</h3>
          <p class="text-xs text-sky-100/90 mt-0.5">Coba toggle 8-bit dan tabel kebenaran secara real-time di menu Simulasi.</p>
        </div>
        <div class="flex flex-wrap gap-2 w-full sm:w-auto">
          <router-link to="/simulasi/biner" class="flex-1 sm:flex-initial">
            <Button variant="secondary" size="sm" fullWidth class="bg-white text-[#102b50] hover:bg-sky-50 font-bold">
              Biner 8-Bit
            </Button>
          </router-link>
          <router-link to="/simulasi/gerbang-logika" class="flex-1 sm:flex-initial">
            <Button variant="secondary" size="sm" fullWidth class="bg-sky-100 text-[#102b50] hover:bg-white font-bold">
              Gerbang Logika
            </Button>
          </router-link>
        </div>
      </div>

      <!-- Bottom Action Bar matching Figma frame 39:683 & HTA 1.1.x.2, 1.1.x.3, 1.1.5.3 -->
      <div class="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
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
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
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
import m6 from '../content/materi/bab-6.md?raw'
import m7 from '../content/materi/bab-7.md?raw'
import m8 from '../content/materi/bab-8.md?raw'
import m9 from '../content/materi/bab-9.md?raw'
import m10 from '../content/materi/bab-10.md?raw'

const markdownFiles = {
  1: m1,
  2: m2,
  3: m3,
  4: m4,
  5: m5,
  6: m6,
  7: m7,
  8: m8,
  9: m9,
  10: m10
}

const route = useRoute()
const router = useRouter()
const progressStore = useProgressStore()

const markdownHtml = ref('')
const tocItems = ref([])
const readProgress = ref(0)

const chapterId = computed(() => parseInt(route.params.id, 10))
const chapter = computed(() => chapters.find(c => c.id === chapterId.value))

const isCompleted = computed(() => {
  return progressStore.getChapterStatus(chapterId.value) === 'completed'
})

const hasNextChapter = computed(() => {
  return chapterId.value < chapters.length
})

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

function formatMarkdownHtml(rawText) {
  // Remove leading H1 because chapter title is already shown in the header card
  const cleaned = rawText.replace(/^#\s+.+\r?\n+/, '')
  const parsed = marked.parse(cleaned, { gfm: true, breaks: false })

  const container = document.createElement('div')
  container.innerHTML = parsed

  // Collect H2 headings for table of contents and attach IDs
  const headings = []
  container.querySelectorAll('h2').forEach((el, idx) => {
    const label = el.textContent.trim()
    const id = slugify(label) || `bagian-${idx + 1}`
    el.id = id
    headings.push({ id, text: label })
  })
  tocItems.value = headings

  // Wrap tables in scrollable container for mobile responsiveness
  container.querySelectorAll('table').forEach((table) => {
    const wrapper = document.createElement('div')
    wrapper.className = 'table-wrapper'
    table.parentNode.insertBefore(wrapper, table)
    wrapper.appendChild(table)
  })

  return container.innerHTML
}

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function updateReadProgress() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  if (docHeight <= 0) {
    readProgress.value = 100
    return
  }
  readProgress.value = Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100)))
}

function loadContent() {
  if (!chapter.value) return
  const rawText = markdownFiles[chapterId.value] || ''
  markdownHtml.value = formatMarkdownHtml(rawText)
  readProgress.value = 0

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
  updateReadProgress()
  window.addEventListener('scroll', updateReadProgress, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateReadProgress)
})
</script>
