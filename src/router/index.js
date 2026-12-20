import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const routes = [
  {
    path: '/',
    name: 'Landing',
    component: () => import('../views/LandingPage.vue'),
    meta: { title: 'REPO - Media Belajar Arsitektur & Organisasi Komputer', guestOnly: false }
  },
  {
    path: '/splash',
    name: 'Splash',
    component: () => import('../views/S01Splash.vue'),
    meta: { title: 'REPO', guestOnly: false }
  },
  {
    path: '/onboarding',
    name: 'Onboarding',
    component: () => import('../views/S02Onboarding.vue'),
    meta: { title: 'Selamat Datang di REPO', guestOnly: true }
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/S03Login.vue'),
    meta: { title: 'Masuk ke Akun REPO', guestOnly: true }
  },
  {
    path: '/daftar',
    name: 'Daftar',
    component: () => import('../views/S04Daftar.vue'),
    meta: { title: 'Daftar Akun Baru', guestOnly: true }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/S08Dashboard.vue'),
    meta: { title: 'Dashboard Pembelajaran', requiresAuth: true }
  },
  {
    path: '/materi',
    name: 'DaftarBab',
    component: () => import('../views/S09DaftarBab.vue'),
    meta: { title: 'Daftar Materi', requiresAuth: true }
  },
  {
    path: '/materi/:id',
    name: 'BacaMateri',
    component: () => import('../views/S10BacaMateri.vue'),
    meta: { title: 'Baca Materi', requiresAuth: true }
  },
  {
    path: '/simulasi',
    name: 'DaftarSimulasi',
    component: () => import('../views/S11DaftarSimulasi.vue'),
    meta: { title: 'Daftar Simulasi', requiresAuth: true }
  },
  {
    path: '/simulasi/:type',
    name: 'JalankanSimulasi',
    component: () => import('../views/S12JalankanSimulasi.vue'),
    meta: { title: 'Jalankan Simulasi', requiresAuth: true }
  },
  {
    path: '/quiz',
    name: 'DaftarQuiz',
    component: () => import('../views/S13DaftarQuiz.vue'),
    meta: { title: 'Daftar Quiz Evaluasi', requiresAuth: true }
  },
  {
    path: '/quiz/:id/petunjuk',
    name: 'PetunjukQuiz',
    component: () => import('../views/S14PetunjukQuiz.vue'),
    meta: { title: 'Petunjuk Quiz', requiresAuth: true }
  },
  {
    path: '/quiz/:id/kerjakan',
    name: 'KerjakanQuiz',
    component: () => import('../views/S15KerjakanQuiz.vue'),
    meta: { title: 'Kerjakan Quiz', requiresAuth: true }
  },
  {
    path: '/quiz/:id/hasil',
    name: 'HasilQuiz',
    component: () => import('../views/S16HasilQuiz.vue'),
    meta: { title: 'Hasil Quiz', requiresAuth: true }
  },
  {
    path: '/profil',
    name: 'Profil',
    component: () => import('../views/S17Profil.vue'),
    meta: { title: 'Profil Pengguna', requiresAuth: true }
  },
  {
    path: '/status/:type?',
    name: 'StatusKhusus',
    component: () => import('../views/S18StatusKhusus.vue'),
    meta: { title: 'Status Sistem', requiresAuth: true }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/dashboard'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  }
})

// Route Guards
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  // Wait for initial auth check if loading
  if (authStore.loading) {
    await authStore.initialize()
  }

  // Update document title
  if (to.meta.title) {
    document.title = `${to.meta.title} - REPO`
  }

  const isAuth = authStore.isAuthenticated

  if (to.meta.requiresAuth && !isAuth) {
    next({ path: '/login', query: { redirect: to.fullPath } })
  } else if (to.meta.guestOnly && isAuth) {
    next('/dashboard')
  } else {
    next()
  }
})

export default router
