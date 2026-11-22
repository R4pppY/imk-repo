<template>
  <div class="flex flex-col items-center justify-center text-center p-8 sm:p-12 max-w-md mx-auto">
    <!-- Icon Container -->
    <div :class="['w-20 h-20 rounded-2xl flex items-center justify-center mb-5 shadow-sm', bgClass]">
      <!-- Offline Icon -->
      <svg v-if="type === 'offline'" class="w-10 h-10 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829m-4.243 4.243a4.978 4.978 0 01-1.414-2.83m-1.414 5.657L3 3m5.657 5.657a9 9 0 00-2.829 2.829m9.9-2.829a9 9 0 012.829 2.829"></path>
      </svg>
      <!-- Empty Content Icon -->
      <svg v-else-if="type === 'empty'" class="w-10 h-10 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
      </svg>
      <!-- Error Icon -->
      <svg v-else class="w-10 h-10 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
      </svg>
    </div>

    <!-- Title & Message -->
    <h3 class="text-lg sm:text-xl font-bold text-slate-900 mb-2">
      {{ computedTitle }}
    </h3>
    <p class="text-sm text-slate-500 leading-relaxed mb-6 max-w-xs">
      {{ computedMessage }}
    </p>

    <!-- Action Button -->
    <div v-if="actionText" class="w-full sm:w-auto">
      <Button
        :variant="actionVariant"
        size="md"
        @click="$emit('action')"
      >
        {{ actionText }}
      </Button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Button from './Button.vue'

const props = defineProps({
  type: {
    type: String,
    default: 'empty', // offline, empty, error
    validator: (val) => ['offline', 'empty', 'error'].includes(val)
  },
  title: {
    type: String,
    default: ''
  },
  message: {
    type: String,
    default: ''
  },
  actionText: {
    type: String,
    default: ''
  },
  actionVariant: {
    type: String,
    default: 'primary'
  }
})

defineEmits(['action'])

const bgClass = computed(() => {
  switch (props.type) {
    case 'offline':
      return 'bg-amber-50 border border-amber-100'
    case 'error':
      return 'bg-rose-50 border border-rose-100'
    case 'empty':
    default:
      return 'bg-sky-50 border border-sky-100'
  }
})

const computedTitle = computed(() => {
  if (props.title) return props.title
  switch (props.type) {
    case 'offline':
      return 'Koneksi Terputus'
    case 'error':
      return 'Terjadi Kesalahan'
    case 'empty':
    default:
      return 'Materi akan segera tersedia'
  }
})

const computedMessage = computed(() => {
  if (props.message) return props.message
  switch (props.type) {
    case 'offline':
      return 'Anda sedang berada dalam mode offline. Materi yang pernah dibuka tetap dapat dibaca secara offline.'
    case 'error':
      return 'Gagal memuat data dari server. Silakan coba beberapa saat lagi.'
    case 'empty':
    default:
      return 'Konten pembelajaran untuk bab ini sedang dalam tahap persiapan dan verifikasi materi.'
  }
})
</script>
