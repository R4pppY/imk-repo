import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { supabase } from '../lib/supabase'
import { useAuthStore } from './authStore'
import { chapters } from '../content/chapters'

const LEGACY_PROGRESS_KEY = 'repo_chapter_progress'
const LEGACY_LAST_READ_KEY = 'repo_last_read_chapter'

function getProgressKey(userId) {
  return `${LEGACY_PROGRESS_KEY}_${userId}`
}

function getLastReadKey(userId) {
  return `${LEGACY_LAST_READ_KEY}_${userId}`
}

function clearLegacyLocal() {
  try {
    localStorage.removeItem(LEGACY_PROGRESS_KEY)
    localStorage.removeItem(LEGACY_LAST_READ_KEY)
  } catch (e) {
    console.warn('Gagal menghapus cache progres lama:', e)
  }
}

export const useProgressStore = defineStore('progress', () => {
  // map chapterId -> { status: 'not_started'|'in_progress'|'completed', last_read_at, completed_at }
  const progressMap = ref({})
  const loading = ref(false)
  const lastReadChapterId = ref(1)
  const loadedUserId = ref(null)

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

  // Reset in-memory state (used when signing out or switching accounts)
  function resetState() {
    progressMap.value = initDefaults()
    lastReadChapterId.value = 1
    loadedUserId.value = null
  }

  // Clear state immediately whenever active user changes
  watch(
    () => authStore.user?.id || null,
    (newUserId, oldUserId) => {
      if (newUserId !== oldUserId) {
        resetState()
      }
    },
    { flush: 'sync' }
  )

  // Load from LocalStorage scoped to active user as fallback / offline
  function loadLocal(userId = authStore.user?.id) {
    clearLegacyLocal()
    if (!userId) {
      resetState()
      return
    }
    try {
      const stored = localStorage.getItem(getProgressKey(userId))
      const storedLast = localStorage.getItem(getLastReadKey(userId))
      if (stored) {
        progressMap.value = { ...initDefaults(), ...JSON.parse(stored) }
      } else {
        progressMap.value = initDefaults()
      }
      lastReadChapterId.value = storedLast ? (parseInt(storedLast, 10) || 1) : 1
    } catch {
      progressMap.value = initDefaults()
      lastReadChapterId.value = 1
    }
    loadedUserId.value = userId
  }

  // Save to LocalStorage scoped to active user
  function saveLocal(userId = authStore.user?.id) {
    if (!userId) return
    try {
      localStorage.setItem(getProgressKey(userId), JSON.stringify(progressMap.value))
      localStorage.setItem(getLastReadKey(userId), lastReadChapterId.value.toString())
    } catch (e) {
      console.warn('LocalStorage save failed:', e)
    }
  }

  // Fetch progress from Supabase
  async function fetchProgress() {
    const userId = authStore.user?.id
    if (!userId) {
      clearLegacyLocal()
      resetState()
      return
    }

    loadLocal(userId)

    loading.value = true
    try {
      const { data, error } = await supabase
        .from('chapter_progress')
        .select('*')
        .eq('user_id', userId)

      if (error) throw error
      if (authStore.user?.id !== userId) return

      const fresh = initDefaults()
      let latestReadTime = 0
      let latestChapter = 1

      if (data && data.length > 0) {
        data.forEach(item => {
          fresh[item.chapter_id] = {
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
      }

      progressMap.value = fresh
      lastReadChapterId.value = latestChapter
      loadedUserId.value = userId
      saveLocal(userId)
    } catch (err) {
      console.warn('Menggunakan cache progres offline:', err.message)
    } finally {
      loading.value = false
    }
  }

  // Mark chapter as in_progress when opened
  async function markAsReading(chapterId) {
    const userId = authStore.user?.id
    if (userId && loadedUserId.value !== userId) {
      loadLocal(userId)
    }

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
    saveLocal(userId)

    if (userId) {
      try {
        await supabase.from('chapter_progress').upsert({
          user_id: userId,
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
    const userId = authStore.user?.id
    if (userId && loadedUserId.value !== userId) {
      loadLocal(userId)
    }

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
    saveLocal(userId)

    if (userId) {
      try {
        await supabase.from('chapter_progress').upsert({
          user_id: userId,
          chapter_id: chapterId,
          status: 'completed',
          last_read_at: now,
          completed_at: now
        }, { onConflict: 'user_id,chapter_id' })

        // Check and award badge for first chapter completed
        const completedTotal = completedCount.value
        if (completedTotal === 1) {
          await authStore.addPoints(50)
        } else if (completedTotal === chapters.length) {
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
    resetState,
    fetchProgress,
    markAsReading,
    markAsCompleted,
    getChapterStatus
  }
})
