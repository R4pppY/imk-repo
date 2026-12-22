<template>
  <div class="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 select-none sm:select-auto">
    <div class="w-full max-w-4xl bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200/80 overflow-hidden flex flex-col md:flex-row">
      <!-- Left Hero Banner (Desktop) matching Figma frame 39:1499 -->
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
            Pahami konsep komputer melalui materi terstruktur, simulasi interaktif, dan evaluasi quiz.
          </p>
        </div>

        <!-- Feature Card Pill matching Figma -->
        <div class="relative z-10 bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 mt-8">
          <p class="font-bold text-xs uppercase tracking-wider text-sky-200 mb-3">
            REPO Learning Platform
          </p>
          <div class="space-y-2.5 text-xs text-white">
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-4 rounded-full bg-sky-400 text-[#102b50] flex items-center justify-center font-bold text-[10px]">✓</span>
              <span>10 Bab materi terstruktur</span>
            </div>
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-4 rounded-full bg-sky-400 text-[#102b50] flex items-center justify-center font-bold text-[10px]">✓</span>
              <span>Simulasi biner & gerbang logika</span>
            </div>
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-4 rounded-full bg-sky-400 text-[#102b50] flex items-center justify-center font-bold text-[10px]">✓</span>
              <span>Evaluasi quiz & perolehan badge</span>
            </div>
          </div>
        </div>

        <!-- Decorative background shapes -->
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
          <h1 class="text-2xl font-extrabold text-slate-900 tracking-tight">Masuk ke REPO</h1>
          <p class="text-xs text-slate-500">Arsitektur dan Organisasi Komputer</p>
        </div>

        <!-- Desktop Header -->
        <div class="hidden md:block mb-6">
          <h1 class="text-2xl font-extrabold text-slate-900 tracking-tight mb-1">
            Selamat datang kembali
          </h1>
          <p class="text-sm text-slate-500">
            Masuk untuk melanjutkan pembelajaran kamu.
          </p>
        </div>

        <!-- Registration Success Alert -->
        <div
          v-if="successMessage"
          class="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-3 animate-fade-in"
        >
          <svg class="w-5 h-5 flex-shrink-0 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span>{{ successMessage }}</span>
        </div>

        <!-- Session Expired Alert -->
        <div
          v-if="sessionMessage"
          class="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-3 animate-fade-in"
        >
          <svg class="w-5 h-5 flex-shrink-0 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
          </svg>
          <span>{{ sessionMessage }}</span>
        </div>

        <!-- General Error Alert -->
        <div
          v-if="errorMessage"
          class="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-3"
        >
          <svg class="w-5 h-5 flex-shrink-0 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span>{{ errorMessage }}</span>
        </div>

        <!-- Form -->
        <form class="space-y-4" @submit.prevent="handleLogin">
          <!-- Email or NRP Input -->
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1.5" for="identifier">
              Email atau NRP
            </label>
            <input
              id="identifier"
              v-model="form.identifier"
              type="text"
              required
              autocomplete="username"
              placeholder="nama@email.com atau NRP"
              class="w-full px-4 py-3 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#087cc1] transition-all min-h-[44px]"
              :class="errors.identifier ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200 bg-white'"
              @input="validateField('identifier')"
            />
            <p v-if="errors.identifier" class="text-[11px] text-rose-600 mt-1 font-medium">
              {{ errors.identifier }}
            </p>
          </div>

          <!-- Password Input -->
          <div>
            <div class="flex justify-between items-center mb-1.5">
              <label class="block text-xs font-semibold text-slate-700" for="password">
                Password
              </label>
              <!-- Lupa Password modal trigger -->
              <button
                type="button"
                class="text-xs text-[#087cc1] hover:underline font-medium"
                @click="showForgotModal = true"
              >
                Lupa Password?
              </button>
            </div>
            <div class="relative">
              <input
                id="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                required
                autocomplete="current-password"
                placeholder="Minimal 8 karakter"
                class="w-full px-4 py-3 pr-11 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#087cc1] transition-all min-h-[44px]"
                :class="errors.password ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200 bg-white'"
                @input="validateField('password')"
              />
              <button
                type="button"
                class="absolute right-3 top-3 text-slate-400 hover:text-slate-600 p-0.5"
                @click="showPassword = !showPassword"
              >
                <svg v-if="showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"></path>
                </svg>
                <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
              </button>
            </div>
            <p v-if="errors.password" class="text-[11px] text-rose-600 mt-1 font-medium">
              {{ errors.password }}
            </p>
          </div>

          <!-- Submit Button -->
          <div class="pt-2">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              :loading="loading"
            >
              Masuk
            </Button>
          </div>
        </form>

        <!-- Register Link matching Figma -->
        <div class="mt-6 text-center text-xs text-slate-500">
          Belum punya akun?
          <router-link to="/daftar" class="text-[#087cc1] font-bold hover:underline ml-1">
            Daftar sekarang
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

    <!-- Lupa Password Info Modal (Stretch feature notification) -->
    <Modal
      :isOpen="showForgotModal"
      title="Informasi Pemulihan Password"
      @close="showForgotModal = false"
    >
      <div class="text-sm text-slate-600 space-y-2">
        <p>Fitur reset password melalui OTP/Email merupakan fitur stretch yang belum diaktifkan pada versi demo ini.</p>
        <p class="text-xs text-slate-500">Silakan gunakan email terdaftar atau daftarkan akun baru di menu Daftar untuk keperluan evaluasi.</p>
      </div>
      <template #footer>
        <Button size="sm" variant="primary" @click="showForgotModal = false">Tutup</Button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import Button from '../components/Button.vue'
import Modal from '../components/Modal.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const form = reactive({
  identifier: '',
  password: ''
})

const errors = reactive({
  identifier: '',
  password: ''
})

const showPassword = ref(false)
const loading = ref(false)
const errorMessage = ref('')
const sessionMessage = ref('')
const successMessage = ref('')
const showForgotModal = ref(false)

onMounted(() => {
  if (authStore.sessionExpiredMessage) {
    sessionMessage.value = authStore.sessionExpiredMessage
  }
  if (route.query.registered === '1') {
    successMessage.value = 'Akun berhasil dibuat! Silakan masuk menggunakan email atau NRP kamu.'
  }
})

function validateField(field) {
  if (field === 'identifier') {
    const value = form.identifier.trim()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const nrpRegex = /^[a-zA-Z0-9]{5,20}$/

    if (!value) {
      errors.identifier = 'Email atau NRP wajib diisi'
    } else if (value.includes('@') && !emailRegex.test(value)) {
      errors.identifier = 'Format email tidak valid (contoh: nama@email.com)'
    } else if (!value.includes('@') && !nrpRegex.test(value)) {
      errors.identifier = 'NRP harus 5-20 karakter huruf/angka tanpa spasi'
    } else {
      errors.identifier = ''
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
}

async function handleLogin() {
  validateField('identifier')
  validateField('password')

  if (errors.identifier || errors.password) return

  loading.value = true
  errorMessage.value = ''
  sessionMessage.value = ''
  successMessage.value = ''

  try {
    await authStore.signIn(form.identifier, form.password)
    const redirect = route.query.redirect || '/dashboard'
    router.replace(redirect)
  } catch (err) {
    console.error('Login error:', err)
    if (err.message.includes('Invalid login credentials')) {
      errorMessage.value = 'Email/NRP atau password salah. Silakan periksa kembali.'
    } else if (err.message.includes('Email not confirmed')) {
      errorMessage.value = 'Email belum dikonfirmasi. Silakan hubungi admin atau daftarkan akun baru.'
    } else {
      errorMessage.value = err.message || 'Gagal masuk. Periksa koneksi internet Anda.'
    }
  } finally {
    loading.value = false
  }
}
</script>
