import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { supabase } from '../lib/supabase'
import { useAuthStore } from './authStore'
import { useProgressStore } from './progressStore'
import { quizzes } from '../content/quiz/quizzes'

const LEGACY_ATTEMPTS_KEY = 'repo_quiz_attempts'
const LEGACY_BADGES_KEY = 'repo_badges'

function getAttemptsKey(userId) {
  return `${LEGACY_ATTEMPTS_KEY}_${userId}`
}

function getBadgesKey(userId) {
  return `${LEGACY_BADGES_KEY}_${userId}`
}

function clearLegacyLocal() {
  try {
    localStorage.removeItem(LEGACY_ATTEMPTS_KEY)
    localStorage.removeItem(LEGACY_BADGES_KEY)
  } catch (e) {
    console.warn('Gagal menghapus cache quiz lama:', e)
  }
}

export const useQuizStore = defineStore('quiz', () => {
  const attempts = ref([])
  const badges = ref([])
  const loading = ref(false)
  const loadedUserId = ref(null)

  const authStore = useAuthStore()
  const progressStore = useProgressStore()

  // Reset in-memory state (used when signing out or switching accounts)
  function resetState() {
    attempts.value = []
    badges.value = []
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

  // Local storage fallback scoped to active user
  function loadLocal(userId = authStore.user?.id) {
    clearLegacyLocal()
    if (!userId) {
      resetState()
      return
    }
    try {
      const storedAttempts = localStorage.getItem(getAttemptsKey(userId))
      const storedBadges = localStorage.getItem(getBadgesKey(userId))
      const parsedAttempts = storedAttempts ? JSON.parse(storedAttempts) : []
      const parsedBadges = storedBadges ? JSON.parse(storedBadges) : []
      attempts.value = Array.isArray(parsedAttempts) ? parsedAttempts : []
      badges.value = Array.isArray(parsedBadges) ? parsedBadges : []
    } catch (e) {
      console.warn('LocalStorage read quiz error:', e)
      attempts.value = []
      badges.value = []
    }
    loadedUserId.value = userId
  }

  function saveLocal(userId = authStore.user?.id) {
    if (!userId) return
    try {
      localStorage.setItem(getAttemptsKey(userId), JSON.stringify(attempts.value))
      localStorage.setItem(getBadgesKey(userId), JSON.stringify(badges.value))
    } catch (e) {
      console.warn('LocalStorage save quiz error:', e)
    }
  }

  // Fetch from Supabase
  async function fetchQuizData() {
    const userId = authStore.user?.id
    if (!userId) {
      clearLegacyLocal()
      resetState()
      return
    }

    loadLocal(userId)

    loading.value = true
    try {
      const [attemptsRes, badgesRes] = await Promise.all([
        supabase.from('quiz_attempts').select('*').eq('user_id', userId).order('completed_at', { ascending: false }),
        supabase.from('badges').select('*').eq('user_id', userId)
      ])

      if (attemptsRes.error) throw attemptsRes.error
      if (badgesRes.error) throw badgesRes.error
      if (authStore.user?.id !== userId) return

      attempts.value = attemptsRes.data || []
      badges.value = badgesRes.data || []
      loadedUserId.value = userId
      saveLocal(userId)
    } catch (err) {
      console.warn('Menggunakan data quiz offline:', err.message)
    } finally {
      loading.value = false
    }
  }

  // Rule: Quiz sebuah bab terbuka setelah bab itu berstatus Selesai (completed)
  function isQuizUnlocked(chapterId) {
    const status = progressStore.getChapterStatus(chapterId)
    return status === 'completed'
  }

  // Get the latest attempt for a chapter
  function getLatestAttempt(chapterId) {
    const chapterInt = parseInt(chapterId, 10)
    return attempts.value.find(a => parseInt(a.chapter_id, 10) === chapterInt) || null
  }

  // Submit a quiz attempt
  async function submitAttempt({ chapterId, score, totalQuestions, correctAnswers, answers }) {
    const userId = authStore.user?.id
    if (userId && loadedUserId.value !== userId) {
      loadLocal(userId)
    }

    const now = new Date().toISOString()
    const attempt = {
      id: crypto.randomUUID ? crypto.randomUUID() : 'att_' + Date.now(),
      user_id: userId || 'local_user',
      chapter_id: parseInt(chapterId, 10),
      score,
      total_questions: totalQuestions,
      correct_answers: correctAnswers,
      answers,
      completed_at: now
    }

    // Add or replace latest
    attempts.value = [attempt, ...attempts.value.filter(a => parseInt(a.chapter_id, 10) !== parseInt(chapterId, 10))]
    saveLocal(userId)

    // Award badges logic
    const newBadges = []

    // Badge 1: Pemula (pertama kali selesai quiz)
    if (!badges.value.some(b => b.badge_key === 'pemula')) {
      newBadges.push({
        badge_key: 'pemula',
        title: 'Pemula',
        description: 'Menyelesaikan quiz pertamamu dengan baik.',
        points: 50
      })
    }

    // Badge 2: Sempurna (skor 100)
    if (score === 100 && !badges.value.some(b => b.badge_key === 'sempurna')) {
      newBadges.push({
        badge_key: 'sempurna',
        title: 'Master Logika',
        description: 'Mencapai skor sempurna 100 pada evaluasi.',
        points: 100
      })
    }

    // Badge 3: Juara Arsitektur (semua quiz bab diselesaikan)
    const completedQuizCount = new Set(attempts.value.map(a => a.chapter_id)).size
    if (completedQuizCount >= quizzes.length && !badges.value.some(b => b.badge_key === 'juara_repo')) {
      newBadges.push({
        badge_key: 'juara_repo',
        title: 'Juara Arsitektur',
        description: `Menuntaskan seluruh ${quizzes.length} bab quiz evaluasi materi.`,
        points: 150
      })
    }

    // Save to cloud if logged in
    if (userId) {
      try {
        await supabase.from('quiz_attempts').insert({
          user_id: userId,
          chapter_id: parseInt(chapterId, 10),
          score,
          total_questions: totalQuestions,
          correct_answers: correctAnswers,
          answers,
          completed_at: now
        })

        for (const b of newBadges) {
          await supabase.from('badges').insert({
            user_id: userId,
            badge_key: b.badge_key,
            title: b.title,
            description: b.description,
            points: b.points
          })
          await authStore.addPoints(b.points)
        }
      } catch (err) {
        console.warn('Gagal sinkron attempt ke cloud:', err)
      }
    }

    // Add new badges to state only if same user is still active
    if (newBadges.length > 0 && authStore.user?.id === userId) {
      badges.value = [...badges.value, ...newBadges]
      saveLocal(userId)
    }

    return {
      attempt,
      newBadges
    }
  }

  const completedQuizzesCount = computed(() => {
    return new Set(attempts.value.map(a => a.chapter_id)).size
  })

  return {
    quizzes,
    attempts,
    badges,
    loading,
    completedQuizzesCount,
    resetState,
    loadLocal,
    fetchQuizData,
    isQuizUnlocked,
    getLatestAttempt,
    submitAttempt
  }
})
