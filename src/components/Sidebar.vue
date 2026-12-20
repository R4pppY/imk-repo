<template>
  <aside class="hidden md:flex flex-col w-64 bg-white border-r border-slate-200/90 h-screen sticky top-0 z-30 select-none">
    <!-- Brand Header -->
    <div class="h-16 flex items-center px-6 border-b border-slate-100 gap-3">
      <div class="w-9 h-9 rounded-xl bg-[#087cc1] flex items-center justify-center text-white font-extrabold text-lg shadow-sm shadow-sky-600/30">
        R
      </div>
      <div>
        <span class="font-extrabold text-xl tracking-tight text-slate-900">REPO</span>
        <span class="block text-[10px] font-semibold tracking-wider text-slate-400 uppercase -mt-1">Learning Platform</span>
      </div>
    </div>

    <!-- Navigation Menu -->
    <div class="flex-1 py-6 px-4 space-y-6 overflow-y-auto">
      <div>
        <p class="px-3 text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-2">
          Menu Utama
        </p>
        <nav class="space-y-1">
          <router-link
            v-for="item in navItems"
            :key="item.name"
            :to="item.to"
            class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 group"
            :class="[
              isActive(item.to)
                ? 'bg-sky-50 text-[#087cc1] font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            ]"
          >
            <!-- Custom SVG Icons matching Figma -->
            <!-- Dashboard Icon -->
            <svg v-if="item.icon === 'dashboard'" class="w-5 h-5 transition-colors" :class="isActive(item.to) ? 'text-[#087cc1]' : 'text-slate-400 group-hover:text-slate-600'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
            </svg>
            <!-- Materi Icon -->
            <svg v-else-if="item.icon === 'materi'" class="w-5 h-5 transition-colors" :class="isActive(item.to) ? 'text-[#087cc1]' : 'text-slate-400 group-hover:text-slate-600'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
            </svg>
            <!-- Simulasi Icon -->
            <svg v-else-if="item.icon === 'simulasi'" class="w-5 h-5 transition-colors" :class="isActive(item.to) ? 'text-[#087cc1]' : 'text-slate-400 group-hover:text-slate-600'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path>
            </svg>
            <!-- Quiz Icon -->
            <svg v-else-if="item.icon === 'quiz'" class="w-5 h-5 transition-colors" :class="isActive(item.to) ? 'text-[#087cc1]' : 'text-slate-400 group-hover:text-slate-600'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <!-- Profil Icon -->
            <svg v-else-if="item.icon === 'profil'" class="w-5 h-5 transition-colors" :class="isActive(item.to) ? 'text-[#087cc1]' : 'text-slate-400 group-hover:text-slate-600'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>

            <span>{{ item.label }}</span>
          </router-link>
        </nav>
      </div>
    </div>

    <!-- Bottom Institutional Badge & User Card -->
    <div class="p-4 border-t border-slate-100 space-y-2.5">
      <div class="flex items-center gap-2.5 px-2.5 py-2 rounded-xl bg-slate-50 border border-slate-100">
        <img
          src="/logo-iti.png"
          alt="Logo Institut Teknologi Indonesia"
          class="w-7 h-7 object-contain flex-shrink-0"
        />
        <div class="min-w-0 leading-tight">
          <p class="text-[11px] font-bold text-slate-700 truncate">Institut Teknologi Indonesia</p>
          <p class="text-[10px] text-slate-400 truncate">Karya Mahasiswa ITI</p>
        </div>
      </div>

      <router-link
        to="/profil"
        class="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group cursor-pointer"
      >
        <div class="w-10 h-10 rounded-xl bg-sky-100 text-[#087cc1] font-bold flex items-center justify-center text-sm border border-sky-200">
          {{ userInitials }}
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold text-slate-900 truncate group-hover:text-[#087cc1] transition-colors">
            {{ authStore.displayName }}
          </p>
          <p class="text-xs text-slate-400 truncate">
            {{ authStore.profile?.role || 'Mahasiswa' }}
          </p>
        </div>
      </router-link>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const route = useRoute()
const authStore = useAuthStore()

const navItems = [
  { name: 'Dashboard', to: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { name: 'Materi', to: '/materi', label: 'Materi', icon: 'materi' },
  { name: 'Simulasi', to: '/simulasi', label: 'Simulasi', icon: 'simulasi' },
  { name: 'Quiz', to: '/quiz', label: 'Quiz', icon: 'quiz' },
  { name: 'Profil', to: '/profil', label: 'Profil', icon: 'profil' }
]

function isActive(path) {
  if (path === '/dashboard') return route.path === '/dashboard'
  return route.path.startsWith(path)
}

const userInitials = computed(() => {
  const name = authStore.displayName || 'YA'
  const parts = name.trim().split(' ')
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase()
  }
  return name.slice(0, 2).toUpperCase()
})
</script>
