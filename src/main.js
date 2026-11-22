import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './style.css'
import { registerSW } from 'virtual:pwa-register'

// Register PWA service worker with periodic refresh check
registerSW({
  immediate: true,
  onNeedRefresh() {
    console.log('Versi baru REPO tersedia. Memperbarui cache PWA...')
  },
  onOfflineReady() {
    console.log('Aplikasi REPO siap digunakan secara offline!')
  }
})

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

app.mount('#app')
