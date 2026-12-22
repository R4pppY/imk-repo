<template>
  <AppLayout pageTitle="Materi Pembelajaran" pageSubtitle="Pilih materi untuk mulai belajar konsep arsitektur komputer">
    <div class="space-y-6 animate-fade-in">
      <!-- Search and Filter Bar matching Figma -->
      <div class="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div class="relative flex-1 max-w-md">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari materi atau topik..."
            class="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#087cc1] shadow-sm transition-all min-h-[44px]"
          />
          <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <button
            v-if="searchQuery"
            class="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
            @click="searchQuery = ''"
          >
            ✕
          </button>
        </div>

        <!-- Filter Pill Chips -->
        <div class="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 select-none">
          <button
            v-for="filter in filters"
            :key="filter.value"
            class="px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors min-h-[36px]"
            :class="[
              activeFilter === filter.value
                ? 'bg-[#087cc1] text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            ]"
            @click="activeFilter = filter.value"
          >
            {{ filter.label }}
          </button>
        </div>
      </div>

      <!-- Chapter Cards Grid -->
      <div v-if="filteredChapters.length > 0" class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        <div
          v-for="chapter in filteredChapters"
          :key="chapter.id"
          class="bg-white rounded-2xl border border-slate-200/90 hover:border-sky-300 hover:shadow-md transition-all p-5 sm:p-6 flex flex-col justify-between group"
        >
          <div>
            <!-- Top Card Header: Chapter Number & Status Badge -->
            <div class="flex items-center justify-between mb-3">
              <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-sky-50 text-[#087cc1] font-bold text-xs border border-sky-100">
                {{ String(chapter.id).padStart(2, '0') }}
              </span>

              <!-- Status Badge -->
              <span
                class="text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5"
                :class="[
                  progressStore.getChapterStatus(chapter.id) === 'completed'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
                    : progressStore.getChapterStatus(chapter.id) === 'in_progress'
                      ? 'bg-sky-50 text-sky-700 border border-sky-200/60'
                      : 'bg-slate-100 text-slate-500 border border-slate-200/60'
                ]"
              >
                <span
                  class="w-1.5 h-1.5 rounded-full"
                  :class="[
                    progressStore.getChapterStatus(chapter.id) === 'completed'
                      ? 'bg-emerald-500'
                      : progressStore.getChapterStatus(chapter.id) === 'in_progress'
                        ? 'bg-[#087cc1]'
                        : 'bg-slate-400'
                  ]"
                ></span>
                {{ formatStatus(progressStore.getChapterStatus(chapter.id)) }}
              </span>
            </div>

            <!-- Chapter Title & Description -->
            <h3 class="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#087cc1] transition-colors mb-1.5">
              {{ chapter.title }}
            </h3>
            <p class="text-xs sm:text-sm text-slate-500 leading-relaxed mb-4 line-clamp-2">
              {{ chapter.description }}
            </p>

            <!-- Topics Preview Pills -->
            <div class="space-y-1.5 mb-6">
              <div
                v-for="(topic, idx) in chapter.topics.slice(0, 2)"
                :key="idx"
                class="flex items-center gap-2 text-xs text-slate-600"
              >
                <svg class="w-3.5 h-3.5 text-sky-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path>
                </svg>
                <span class="truncate">{{ topic }}</span>
              </div>
            </div>
          </div>

          <!-- Bottom Card Footer & Action Button -->
          <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span class="text-xs font-medium text-slate-400 flex items-center gap-1.5">
              <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              {{ chapter.estimatedMinutes }} menit baca
            </span>

            <router-link :to="`/materi/${chapter.id}`">
              <Button
                size="sm"
                :variant="progressStore.getChapterStatus(chapter.id) === 'completed' ? 'secondary' : 'primary'"
                class="font-bold"
              >
                {{ progressStore.getChapterStatus(chapter.id) === 'completed' ? 'Baca Ulang' : 'Baca Materi' }}
                <template #suffix>
                  <span class="ml-1 text-sm">›</span>
                </template>
              </Button>
            </router-link>
          </div>
        </div>
      </div>

      <!-- Empty Filter Result -->
      <div v-else class="py-12">
        <StatusState
          type="empty"
          title="Materi Tidak Ditemukan"
          message="Tidak ada materi yang sesuai dengan kata kunci pencarian Anda."
          actionText="Reset Pencarian"
          @action="searchQuery = ''; activeFilter = 'all'"
        />
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '../components/AppLayout.vue'
import Button from '../components/Button.vue'
import StatusState from '../components/StatusState.vue'
import { useProgressStore } from '../stores/progressStore'
import { chapters } from '../content/chapters'

const route = useRoute()
const progressStore = useProgressStore()

const searchQuery = ref(route.query.q || '')
const activeFilter = ref('all')

const filters = [
  { label: 'Semua Bab', value: 'all' },
  { label: 'Selesai', value: 'completed' },
  { label: 'Sedang Dibaca', value: 'in_progress' },
  { label: 'Belum Dibuka', value: 'not_started' }
]

const filteredChapters = computed(() => {
  return chapters.filter(c => {
    // Filter by search query
    const matchQuery =
      c.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      c.topics.some(t => t.toLowerCase().includes(searchQuery.value.toLowerCase()))

    if (!matchQuery) return false

    // Filter by status tab
    if (activeFilter.value === 'all') return true
    const status = progressStore.getChapterStatus(c.id)
    return status === activeFilter.value
  })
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

onMounted(() => {
  progressStore.fetchProgress()
})
</script>
