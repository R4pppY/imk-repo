import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase } from '../lib/supabase'
import { useAuthStore } from './authStore'
import { chapters } from '../content/chapters'

export const useProgressStore = defineStore('progress', () => {
  // map chapterId -> { status: 'not_started'|'in_progress'|'completed', last_read_at, completed_at }
  const progressMap = ref({})
  const loading = ref(false)
  const lastReadChapterId = ref(1)

  const authStore = useAuthStore()

  // Initialize default statuses
  function initDefaults() {
    const map = {}
    chapters.forEach(c => {
      map[c.id] = {
        chapter_id: c.id,
        status: 'not_started',
        last_read_at: null,
        completed_at: null
      }
    })
    return map
  }

  // Load from LocalStorage as fallback / offline
  function loadLocal() {
    try {
      const stored = localStorage.getItem('repo_chapter_progress')
      const storedLast = localStorage.getItem('repo_last_read_chapter')
      if (stored) {
        progressMap.value = { ...initDefaults(), ...JSON.parse(stored) }
      } else {
        progressMap.value = initDefaults()
      }
      if (storedLast) {
        lastReadChapterId.value = parseInt(storedLast, 10) || 1
      }
    } catch {
      progressMap.value = initDefaults()
    }
  }

  // Save to LocalStorage
  function saveLocal() {
    try {
      localStorage.setItem('repo_chapter_progress', JSON.stringify(progressMap.value))
      localStorage.setItem('repo_last_read_chapter', lastReadChapterId.value.toString())
    } catch (e) {
      console.warn('LocalStorage save failed:', e)
    }
  }

  // Fetch progress from Supabase
  async function fetchProgress() {
    loadLocal()
    if (!authStore.user) return

    loading.value = true
    try {
      const { data, error } = await supabase
        .from('chapter_progress')
        .select('*')
        .eq('user_id', authStore.user.id)

      if (error) throw error

      if (data && data.length > 0) {
        const merged = { ...progressMap.value }
        let latestReadTime = 0
        let latestChapter = 1

        data.forEach(item => {
          merged[item.chapter_id] = {
            chapter_id: item.chapter_id,
            status: item.status,
            last_read_at: item.last_read_at,
            completed_at: item.completed_at
          }
          if (item.last_read_at) {
            const time = new Date(item.last_read_at).getTime()
            if (time > latestReadTime) {
              latestReadTime = time
              latestChapter = item.chapter_id
            }
          }
        })
        progressMap.value = merged
        lastReadChapterId.value = latestChapter
        saveLocal()
      }
    } catch (err) {
      console.warn('Menggunakan cache progres offline:', err.message)
    } finally {
      loading.value = false
    }
  }

  // Mark chapter as in_progress when opened
  async function markAsReading(chapterId) {
    chapterId = parseInt(chapterId, 10)
    lastReadChapterId.value = chapterId
    const current = progressMap.value[chapterId] || { status: 'not_started' }

    // If already completed, keep completed
    const newStatus = current.status === 'completed' ? 'completed' : 'in_progress'
    const now = new Date().toISOString()

    progressMap.value[chapterId] = {
      ...current,
      chapter_id: chapterId,
      status: newStatus,
      last_read_at: now
    }
    saveLocal()

    if (authStore.user) {
      try {
        await supabase.from('chapter_progress').upsert({
          user_id: authStore.user.id,
          chapter_id: chapterId,
          status: newStatus,
          last_read_at: now
        }, { onConflict: 'user_id,chapter_id' })
      } catch (err) {
        console.warn('Gagal sinkron status membaca ke cloud:', err)
      }
    }
  }

  // Mark chapter as completed
  async function markAsCompleted(chapterId) {
    chapterId = parseInt(chapterId, 10)
    const now = new Date().toISOString()
    const current = progressMap.value[chapterId] || {}

    progressMap.value[chapterId] = {
      ...current,
      chapter_id: chapterId,
      status: 'completed',
      last_read_at: now,
      completed_at: now
    }
    saveLocal()

    if (authStore.user) {
      try {
        await supabase.from('chapter_progress').upsert({
          user_id: authStore.user.id,
          chapter_id: chapterId,
          status: 'completed',
          last_read_at: now,
          completed_at: now
        }, { onConflict: 'user_id,chapter_id' })

        // Check and award badge for first chapter completed
        const completedTotal = completedCount.value
        if (completedTotal === 1) {
          await authStore.addPoints(50)
        } else if (completedTotal === 5) {
          await authStore.addPoints(100)
        }
      } catch (err) {
        console.warn('Gagal sinkron status selesai ke cloud:', err)
      }
    }
  }

  // Getters
  const completedCount = computed(() => {
    return Object.values(progressMap.value).filter(c => c.status === 'completed').length
  })

  const inProgressCount = computed(() => {
    return Object.values(progressMap.value).filter(c => c.status === 'in_progress').length
  })

  const overallProgressPercentage = computed(() => {
    const total = chapters.length || 5
    return Math.round((completedCount.value / total) * 100)
  })

  const lastReadChapter = computed(() => {
    return chapters.find(c => c.id === lastReadChapterId.value) || chapters[0]
  })

  function getChapterStatus(chapterId) {
    return progressMap.value[chapterId]?.status || 'not_started'
  }

  return {
    progressMap,
    loading,
    lastReadChapterId,
    completedCount,
    inProgressCount,
    overallProgressPercentage,
    lastReadChapter,
    fetchProgress,
    markAsReading,
    markAsCompleted,
    getChapterStatus
  }
})
