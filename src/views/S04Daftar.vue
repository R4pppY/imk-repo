<template>
  <div class="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 select-none sm:select-auto">
    <div class="w-full max-w-4xl bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200/80 overflow-hidden flex flex-col md:flex-row">
      <!-- Left Hero Banner (Desktop) matching Figma frame 39:1524 -->
      <div class="hidden md:flex flex-col justify-between w-5/12 bg-gradient-to-br from-[#102b50] to-[#087cc1] p-8 lg:p-10 text-white relative overflow-hidden">
        <div class="relative z-10">
          <!-- Logos: REPO + ITI -->
          <div class="flex items-center justify-between gap-3 mb-6">
            <div class="w-12 h-12 rounded-2xl bg-white p-1.5 flex items-center justify-center shadow-lg flex-shrink-0">
              <img
                src="/logo-repo-icon.png"
                alt="Logo REPO"
                class="w-full h-full object-contain"
              />
            </div>
            <div class="p-1.5 rounded-xl bg-white/95 shadow-sm flex-shrink-0">
              <img
                src="/logo-iti.png"
                alt="Logo ITI"
                class="w-9 h-9 object-contain"
              />
            </div>
          </div>
          <h2 class="text-2xl lg:text-3xl font-extrabold leading-tight mb-3">
            Belajar lebih terarah
          </h2>
          <p class="text-sky-100 text-xs lg:text-sm leading-relaxed">
            Daftarkan akun untuk menyimpan progres belajar, mencoba simulasi, dan meraih sertifikasi badge.
          </p>
        </div>

        <!-- Features list -->
        <div class="relative z-10 bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 mt-8">
          <p class="font-bold text-xs uppercase tracking-wider text-sky-200 mb-3">
            REPO Learning Platform
          </p>
          <div class="space-y-2.5 text-xs text-white">
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-4 rounded-full bg-sky-400 text-[#102b50] flex items-center justify-center font-bold text-[10px]">✓</span>
              <span>Materi terstruktur & teruji</span>
            </div>
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-4 rounded-full bg-sky-400 text-[#102b50] flex items-center justify-center font-bold text-[10px]">✓</span>
              <span>Simulasi praktis & interaktif</span>
            </div>
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-4 rounded-full bg-sky-400 text-[#102b50] flex items-center justify-center font-bold text-[10px]">✓</span>
              <span>Sinkronisasi otomatis ke cloud</span>
            </div>
          </div>
        </div>

        <div class="absolute -right-16 -bottom-16 w-64 h-64 bg-white/5 rounded-full pointer-events-none"></div>
      </div>

      <!-- Right Form Section -->
      <div class="flex-1 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
        <!-- Mobile Logo Header -->
        <div class="md:hidden flex flex-col items-center text-center mb-6">
          <div class="flex items-center justify-center gap-3 mb-2">
            <div class="w-12 h-12 rounded-2xl bg-white p-1.5 flex items-center justify-center shadow-md border border-slate-100">
              <img
                src="/logo-repo-icon.png"
                alt="Logo REPO"
                class="w-full h-full object-contain"
              />
            </div>
            <span class="w-px h-8 bg-slate-200"></span>
            <img
              src="/logo-iti.png"
              alt="Logo Institut Teknologi Indonesia"
              class="w-11 h-11 object-contain flex-shrink-0"
            />
          </div>
          <h1 class="text-2xl font-extrabold text-slate-900 tracking-tight">Buat akun REPO</h1>
          <p class="text-xs text-slate-500">Mulai perjalanan belajar kamu</p>
        </div>

        <!-- Desktop Header -->
        <div class="hidden md:block mb-6">
          <h1 class="text-2xl font-extrabold text-slate-900 tracking-tight mb-1">
            Buat akun REPO
          </h1>
          <p class="text-sm text-slate-500">
            Mulai perjalanan belajar Arsitektur dan Organisasi Komputer.
          </p>
        </div>

        <!-- Error Message -->
        <div
          v-if="errorMessage"
          class="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-3"
        >
          <svg class="w-5 h-5 flex-shrink-0 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span>{{ errorMessage }}</span>
        </div>

        <!-- Registration Form -->
        <form class="space-y-3.5" @submit.prevent="handleRegister">
          <!-- Name Input -->
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1" for="name">
              Nama lengkap
            </label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              required
              placeholder="Contoh: Yulian Adi Saputra"
              class="w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#087cc1] transition-all min-h-[44px]"
              :class="errors.name ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200 bg-white'"
              @input="validateField('name')"
            />
            <p v-if="errors.name" class="text-[11px] text-rose-600 mt-1 font-medium">
              {{ errors.name }}
            </p>
          </div>

          <!-- NRP Input -->
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1" for="reg-nrp">
              NRP
            </label>
            <input
              id="reg-nrp"
              v-model="form.nrp"
              type="text"
              required
              autocomplete="username"
              placeholder="Contoh: 5025211001"
              class="w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#087cc1] transition-all min-h-[44px]"
              :class="errors.nrp ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200 bg-white'"
              @input="validateField('nrp')"
            />
            <p v-if="errors.nrp" class="text-[11px] text-rose-600 mt-1 font-medium">
              {{ errors.nrp }}
            </p>
          </div>

          <!-- Email Input -->
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1" for="reg-email">
              Email
            </label>
            <input
              id="reg-email"
              v-model="form.email"
              type="email"
              required
              autocomplete="email"
              placeholder="nama@email.com"
              class="w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#087cc1] transition-all min-h-[44px]"
              :class="errors.email ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200 bg-white'"
              @input="validateField('email')"
            />
            <p v-if="errors.email" class="text-[11px] text-rose-600 mt-1 font-medium">
              {{ errors.email }}
            </p>
          </div>

          <!-- Password Input -->
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1" for="reg-password">
              Password
            </label>
            <input
              id="reg-password"
              v-model="form.password"
              type="password"
              required
              autocomplete="new-password"
              placeholder="Minimal 8 karakter"
              class="w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#087cc1] transition-all min-h-[44px]"
              :class="errors.password ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200 bg-white'"
              @input="validateField('password')"
            />
            <p v-if="errors.password" class="text-[11px] text-rose-600 mt-1 font-medium">
              {{ errors.password }}
            </p>
          </div>

          <!-- Confirm Password Input -->
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1" for="reg-confirm">
              Konfirmasi password
            </label>
            <input
              id="reg-confirm"
              v-model="form.confirmPassword"
              type="password"
              required
              autocomplete="new-password"
              placeholder="Ulangi password"
              class="w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#087cc1] transition-all min-h-[44px]"
              :class="errors.confirmPassword ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200 bg-white'"
              @input="validateField('confirmPassword')"
            />
            <p v-if="errors.confirmPassword" class="text-[11px] text-rose-600 mt-1 font-medium">
              {{ errors.confirmPassword }}
            </p>
          </div>

          <!-- Submit Button (HTA 2.2) -->
          <div class="pt-3">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              :loading="loading"
            >
              Daftar Sekarang
            </Button>
          </div>
        </form>

        <!-- Back to Login (HTA 2.3) -->
        <div class="mt-6 text-center text-xs text-slate-500">
          Sudah punya akun?
          <router-link to="/login" class="text-[#087cc1] font-bold hover:underline ml-1">
            Masuk
          </router-link>
        </div>

        <div class="mt-4 text-center">
          <router-link to="/" class="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-[#087cc1] transition-colors">
            <span>←</span>
            <span>Kembali ke Beranda</span>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import Button from '../components/Button.vue'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  name: '',
  nrp: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const errors = reactive({
  name: '',
  nrp: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const loading = ref(false)
const errorMessage = ref('')

function validateField(field) {
  if (field === 'name') {
    if (!form.name.trim()) {
      errors.name = 'Nama lengkap wajib diisi'
    } else {
      errors.name = ''
    }
  }

  if (field === 'nrp') {
    const nrpValue = form.nrp.trim()
    const nrpRegex = /^[a-zA-Z0-9]{5,20}$/
    if (!nrpValue) {
      errors.nrp = 'NRP wajib diisi'
    } else if (!nrpRegex.test(nrpValue)) {
      errors.nrp = 'NRP harus 5-20 karakter huruf/angka tanpa spasi'
    } else {
      errors.nrp = ''
    }
  }

  if (field === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!form.email) {
      errors.email = 'Email wajib diisi'
    } else if (!emailRegex.test(form.email)) {
      errors.email = 'Format email tidak valid (contoh: nama@email.com)'
    } else {
      errors.email = ''
    }
  }

  if (field === 'password') {
    if (!form.password) {
      errors.password = 'Password wajib diisi'
    } else if (form.password.length < 8) {
      errors.password = 'Password minimal 8 karakter'
    } else {
      errors.password = ''
    }
  }

  if (field === 'confirmPassword') {
    if (!form.confirmPassword) {
      errors.confirmPassword = 'Konfirmasi password wajib diisi'
    } else if (form.confirmPassword !== form.password) {
      errors.confirmPassword = 'Konfirmasi password tidak cocok'
    } else {
      errors.confirmPassword = ''
    }
  }
}

async function handleRegister() {
  validateField('name')
  validateField('nrp')
  validateField('email')
  validateField('password')
  validateField('confirmPassword')

  if (errors.name || errors.nrp || errors.email || errors.password || errors.confirmPassword) return

  loading.value = true
  errorMessage.value = ''

  try {
    await authStore.signUp(form.name.trim(), form.nrp.trim(), form.email.trim(), form.password)
    router.replace({ path: '/login', query: { registered: '1' } })
  } catch (err) {
    console.error('Registration error:', err)
    if (err.message.includes('already registered')) {
      errorMessage.value = 'Email sudah terdaftar. Silakan gunakan email lain atau masuk ke akun Anda.'
    } else {
      errorMessage.value = err.message || 'Gagal mendaftar. Silakan coba beberapa saat lagi.'
    }
  } finally {
    loading.value = false
  }
}
</script>
