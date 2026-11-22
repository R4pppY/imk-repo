import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase } from '../lib/supabase'
import { useAuthStore } from './authStore'
import { useProgressStore } from './progressStore'
import { quizzes } from '../content/quiz/quizzes'

export const useQuizStore = defineStore('quiz', () => {
  const attempts = ref([])
  const badges = ref([])
  const loading = ref(false)

  const authStore = useAuthStore()
  const progressStore = useProgressStore()

  // Local storage fallback
  function loadLocal() {
    try {
      const storedAttempts = localStorage.getItem('repo_quiz_attempts')
      const storedBadges = localStorage.getItem('repo_badges')
      if (storedAttempts) attempts.value = JSON.parse(storedAttempts)
      if (storedBadges) badges.value = JSON.parse(storedBadges)
    } catch (e) {
      console.warn('LocalStorage read quiz error:', e)
    }
  }

  function saveLocal() {
    try {
      localStorage.setItem('repo_quiz_attempts', JSON.stringify(attempts.value))
      localStorage.setItem('repo_badges', JSON.stringify(badges.value))
    } catch (e) {
      console.warn('LocalStorage save quiz error:', e)
    }
  }

  // Fetch from Supabase
  async function fetchQuizData() {
    loadLocal()
    if (!authStore.user) return

    loading.value = true
    try {
      const [attemptsRes, badgesRes] = await Promise.all([
        supabase.from('quiz_attempts').select('*').eq('user_id', authStore.user.id).order('completed_at', { ascending: false }),
        supabase.from('badges').select('*').eq('user_id', authStore.user.id)
      ])

      if (attemptsRes.data) {
        attempts.value = attemptsRes.data
      }
      if (badgesRes.data) {
        badges.value = badgesRes.data
      }
      saveLocal()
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
    const now = new Date().toISOString()
    const attempt = {
      id: crypto.randomUUID ? crypto.randomUUID() : 'att_' + Date.now(),
      user_id: authStore.user?.id || 'local_user',
      chapter_id: parseInt(chapterId, 10),
      score,
      total_questions: totalQuestions,
      correct_answers: correctAnswers,
      answers,
      completed_at: now
    }

    // Add or replace latest
    attempts.value = [attempt, ...attempts.value.filter(a => parseInt(a.chapter_id, 10) !== parseInt(chapterId, 10))]
    saveLocal()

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

    // Badge 3: Juara Arsitektur (semua 5 quiz diselesaikan)
    const completedQuizCount = new Set(attempts.value.map(a => a.chapter_id)).size
    if (completedQuizCount >= 5 && !badges.value.some(b => b.badge_key === 'juara_repo')) {
      newBadges.push({
        badge_key: 'juara_repo',
        title: 'Juara Arsitektur',
        description: 'Menuntaskan seluruh 5 bab quiz evaluasi materi.',
        points: 150
      })
    }

    // Save to cloud if logged in
    if (authStore.user) {
      try {
        await supabase.from('quiz_attempts').insert({
          user_id: authStore.user.id,
          chapter_id: parseInt(chapterId, 10),
          score,
          total_questions: totalQuestions,
          correct_answers: correctAnswers,
          answers,
          completed_at: now
        })

        for (const b of newBadges) {
          await supabase.from('badges').insert({
            user_id: authStore.user.id,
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

    // Add new badges to state
    if (newBadges.length > 0) {
      badges.value = [...badges.value, ...newBadges]
      saveLocal()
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
    loadLocal,
    fetchQuizData,
    isQuizUnlocked,
    getLatestAttempt,
    submitAttempt
  }
})
