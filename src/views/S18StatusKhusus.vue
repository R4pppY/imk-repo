<template>
  <AppLayout pageTitle="Status Sistem" pageSubtitle="Informasi ketersediaan dan status sistem REPO" backRoute="/dashboard">
    <div class="max-w-xl mx-auto py-8 animate-fade-in select-none sm:select-auto">
      <!-- Selector for testing all 3 statuses during demo -->
      <div class="p-1 rounded-xl bg-slate-100 flex items-center justify-between mb-8 text-xs font-semibold">
        <button
          v-for="s in statusOptions"
          :key="s.value"
          type="button"
          class="flex-1 py-2 px-2.5 rounded-lg transition-all min-h-[36px]"
          :class="[
            currentType === s.value
              ? 'bg-white text-[#087cc1] shadow-sm font-bold'
              : 'text-slate-600 hover:text-slate-900'
          ]"
          @click="currentType = s.value"
        >
          {{ s.label }}
        </button>
      </div>

      <!-- Card Container with StatusState Component -->
      <div class="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10">
        <StatusState
          :type="currentType"
          :title="customTitle"
          :message="customMessage"
          actionText="Kembali ke Dashboard"
          @action="$router.push('/dashboard')"
        />
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '../components/AppLayout.vue'
import StatusState from '../components/StatusState.vue'

const route = useRoute()

const currentType = ref(route.params.type || 'offline')

const statusOptions = [
  { label: 'Mode Offline', value: 'offline' },
  { label: 'Konten Kosong', value: 'empty' },
  { label: 'Error Umum', value: 'error' }
]

const customTitle = computed(() => {
  switch (currentType.value) {
    case 'offline':
      return 'Koneksi Terputus (Mode Offline)'
    case 'error':
      return 'Gagal Memuat Data'
    case 'empty':
    default:
      return 'Materi akan segera tersedia'
  }
})

const customMessage = computed(() => {
  switch (currentType.value) {
    case 'offline':
      return 'Aplikasi REPO sedang berjalan secara offline. Anda tetap dapat membaca materi yang tersimpan dalam cache PWA, namun pengiriman kuis membutuhkan koneksi internet.'
    case 'error':
      return 'Terjadi kendala saat menghubungkan ke server Supabase. Silakan periksa koneksi atau coba beberapa saat lagi.'
    case 'empty':
    default:
      return 'Materi untuk modul tambahan ini sedang dalam tahap persiapan dan akan segera diperbarui.'
  }
})
</script>
