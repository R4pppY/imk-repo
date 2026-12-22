<template>
  <AppLayout pageTitle="Profil Pengguna" pageSubtitle="Informasi akun, pencapaian, dan progres belajar">
    <div class="max-w-2xl mx-auto space-y-6 sm:space-y-8 animate-fade-in pb-16 select-none sm:select-auto">
      <!-- Profile Card matching Figma frame 39:942 -->
      <div class="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm text-center flex flex-col items-center">
        <!-- Avatar Circle with User Initials -->
        <div class="w-20 h-20 rounded-full bg-gradient-to-tr from-sky-500 to-[#087cc1] text-white font-extrabold text-2xl flex items-center justify-center shadow-lg shadow-sky-500/20 mb-3 border-4 border-white">
          {{ userInitials }}
        </div>

        <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          {{ authStore.displayName }}
        </h2>
        <p class="text-xs sm:text-sm text-slate-400 font-medium mb-2">
          {{ authStore.user?.email || 'nama@email.com' }}
        </p>

        <!-- Role Badge matching Figma -->
        <span class="inline-block px-3 py-1 rounded-full bg-sky-50 text-[#087cc1] text-xs font-bold border border-sky-100">
          {{ authStore.profile?.role || 'Mahasiswa' }}
        </span>

        <!-- 3 Stat Cards matching Figma frames 39:949 - 39:955 -->
        <div class="grid grid-cols-3 gap-3 w-full mt-6 pt-6 border-t border-slate-100">
          <!-- Quiz Selesai -->
          <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-center">
            <span class="text-xl sm:text-2xl font-mono font-extrabold text-[#087cc1] block">
              {{ String(quizStore.completedQuizzesCount).padStart(2, '0') }}
            </span>
            <span class="text-[11px] font-semibold text-slate-500 block mt-0.5">Quiz selesai</span>
          </div>

          <!-- Total Poin -->
          <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-center">
            <span class="text-xl sm:text-2xl font-mono font-extrabold text-amber-500 block">
              {{ authStore.userPoints }}
            </span>
            <span class="text-[11px] font-semibold text-slate-500 block mt-0.5">Poin</span>
          </div>

          <!-- Badge -->
          <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-center">
            <span class="text-xl sm:text-2xl font-mono font-extrabold text-emerald-600 block">
              {{ String(quizStore.badges.length).padStart(2, '0') }}
            </span>
            <span class="text-[11px] font-semibold text-slate-500 block mt-0.5">Badge</span>
          </div>
        </div>
      </div>

      <!-- Badges Collection -->
      <div v-if="quizStore.badges.length > 0" class="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-4">
        <h3 class="text-sm font-bold text-slate-900 uppercase tracking-wider">
          Koleksi Badge Prestasi
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div
            v-for="badge in quizStore.badges"
            :key="badge.badge_key"
            class="p-3.5 rounded-2xl bg-amber-50/50 border border-amber-200/70 flex items-center gap-3"
          >
            <div class="w-10 h-10 rounded-xl bg-amber-400 text-white flex items-center justify-center font-bold text-lg shadow-sm flex-shrink-0">
              ★
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <h4 class="text-xs font-bold text-slate-900 truncate">{{ badge.title }}</h4>
                <span class="text-[10px] font-bold text-amber-700 bg-amber-100 px-1.5 py-0.2 rounded">+{{ badge.points }}p</span>
              </div>
              <p class="text-[11px] text-slate-500 truncate">{{ badge.description }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Account Data matching Figma frame 39:959 (HTA 1.4) -->
      <div class="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-4">
        <h3 class="text-sm font-bold text-slate-900 uppercase tracking-wider">
          Data Akun
        </h3>
        <div class="divide-y divide-slate-100 text-xs sm:text-sm">
          <div class="py-3 flex justify-between items-center">
            <span class="text-slate-500 font-medium">Nama Lengkap</span>
            <span class="font-bold text-slate-900">{{ authStore.displayName }}</span>
          </div>
          <div class="py-3 space-y-2">
            <div class="flex justify-between items-center">
              <span class="text-slate-500 font-medium">NRP</span>
              <span v-if="authStore.userNrp && !editingNrp" class="font-bold text-slate-900 font-mono">
                {{ authStore.userNrp }}
              </span>
              <button
                v-else-if="!editingNrp"
                type="button"
                class="text-xs font-bold text-[#087cc1] hover:underline min-h-[32px] px-2"
                @click="startEditNrp"
              >
                + Tambahkan NRP
              </button>
            </div>
            <form v-if="editingNrp" class="flex flex-col sm:flex-row gap-2 pt-1" @submit.prevent="handleSaveNrp">
              <input
                v-model="nrpInput"
                type="text"
                placeholder="Contoh: 5025211001"
                class="flex-1 px-3 py-2 rounded-xl border text-xs sm:text-sm font-mono text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#087cc1] min-h-[44px]"
                :class="nrpError ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200 bg-white'"
              />
              <div class="flex gap-2">
                <Button type="submit" size="sm" variant="primary" :loading="savingNrp">Simpan</Button>
                <Button type="button" size="sm" variant="outline" @click="cancelEditNrp">Batal</Button>
              </div>
            </form>
            <p v-if="nrpError" class="text-[11px] text-rose-600 font-medium">{{ nrpError }}</p>
            <p v-if="nrpSuccess" class="text-[11px] text-emerald-600 font-medium">{{ nrpSuccess }}</p>
          </div>
          <div class="py-3 flex justify-between items-center">
            <span class="text-slate-500 font-medium">Email</span>
            <span class="font-bold text-slate-900 truncate max-w-[200px]">{{ authStore.user?.email || '-' }}</span>
          </div>
          <div class="py-3 flex justify-between items-center">
            <span class="text-slate-500 font-medium">Status</span>
            <span class="font-bold text-slate-900">{{ authStore.profile?.role || 'Mahasiswa' }}</span>
          </div>
          <div class="py-3 flex justify-between items-center">
            <span class="text-slate-500 font-medium">Progres Materi</span>
            <span class="font-bold text-emerald-600">{{ progressStore.overallProgressPercentage }}% Selesai</span>
          </div>
        </div>
      </div>

      <!-- Logout Action Button matching Figma frame 39:971 & HTA 1.5 -->
      <div class="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <button
          type="button"
          class="w-full flex items-center justify-between p-3 rounded-xl text-rose-600 hover:bg-rose-50 font-bold text-sm transition-colors min-h-[44px]"
          @click="showLogoutModal = true"
        >
          <div class="flex items-center gap-3">
            <svg class="w-5 h-5 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
            </svg>
            <span>Keluar dari Sistem (Logout)</span>
          </div>
          <span class="text-slate-400">›</span>
        </button>
      </div>
    </div>

    <!-- Confirmation Modal for Logout (HTA 1.5 with Dialog Konfirmasi) -->
    <Modal
      :isOpen="showLogoutModal"
      title="Konfirmasi Keluar Akun"
      subtitle="Sesi aktif akan diakhiri"
      @close="showLogoutModal = false"
    >
      <div class="space-y-2 text-xs sm:text-sm text-slate-600">
        <p>Apakah Anda yakin ingin keluar dari akun REPO?</p>
        <p class="text-xs text-slate-400">Seluruh progres membaca dan nilai quiz Anda telah tersimpan secara aman di database.</p>
      </div>
      <template #footer>
        <Button size="sm" variant="outline" @click="showLogoutModal = false">
          Batal
        </Button>
        <Button size="sm" variant="danger" :loading="loggingOut" @click="handleLogout">
          Ya, Keluar
        </Button>
      </template>
    </Modal>
  </AppLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AppLayout from '../components/AppLayout.vue'
import Button from '../components/Button.vue'
import Modal from '../components/Modal.vue'
import { useAuthStore } from '../stores/authStore'
import { useProgressStore } from '../stores/progressStore'
import { useQuizStore } from '../stores/quizStore'

const router = useRouter()
const authStore = useAuthStore()
const progressStore = useProgressStore()
const quizStore = useQuizStore()

const showLogoutModal = ref(false)
const loggingOut = ref(false)
const editingNrp = ref(false)
const nrpInput = ref('')
const savingNrp = ref(false)
const nrpError = ref('')
const nrpSuccess = ref('')

function startEditNrp() {
  nrpInput.value = authStore.userNrp || ''
  nrpError.value = ''
  nrpSuccess.value = ''
  editingNrp.value = true
}

function cancelEditNrp() {
  editingNrp.value = false
  nrpError.value = ''
}

async function handleSaveNrp() {
  const value = nrpInput.value.trim()
  if (!/^[a-zA-Z0-9]{5,20}$/.test(value)) {
    nrpError.value = 'NRP harus 5-20 karakter huruf/angka tanpa spasi'
    return
  }

  savingNrp.value = true
  nrpError.value = ''
  nrpSuccess.value = ''
  try {
    await authStore.updateNrp(value)
    editingNrp.value = false
    nrpSuccess.value = 'NRP berhasil disimpan. Sekarang Anda dapat login menggunakan NRP ini.'
  } catch (err) {
    nrpError.value = err.message || 'Gagal menyimpan NRP.'
  } finally {
    savingNrp.value = false
  }
}

const userInitials = computed(() => {
  const name = authStore.displayName || 'YA'
  const parts = name.trim().split(' ')
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase()
  }
  return name.slice(0, 2).toUpperCase()
})

async function handleLogout() {
  loggingOut.value = true
  try {
    await authStore.signOut()
    showLogoutModal.value = false
    router.replace('/login')
  } catch (err) {
    console.error('Logout error:', err)
  } finally {
    loggingOut.value = false
  }
}

onMounted(async () => {
  await Promise.all([
    authStore.fetchProfile(),
    progressStore.fetchProgress(),
    quizStore.fetchQuizData()
  ])
})
</script>
