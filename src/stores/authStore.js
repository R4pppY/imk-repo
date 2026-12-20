import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase } from '../lib/supabase'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const profile = ref(null)
  const loading = ref(true)
  const sessionExpiredMessage = ref('')
  let initialized = false
  let initPromise = null

  const isAuthenticated = computed(() => !!user.value)
  const displayName = computed(() => {
    return profile.value?.name || user.value?.user_metadata?.name || user.value?.email?.split('@')[0] || 'Pengguna'
  })
  const userPoints = computed(() => profile.value?.points || 0)

  // Initialize auth state (idempotent so duplicate calls don't stack listeners)
  async function initialize() {
    if (initialized) return
    if (initPromise) return initPromise

    initPromise = (async () => {
      loading.value = true
      try {
        const { data: { session }, error } = await supabase.auth.getSession()
        if (error) throw error

        if (session?.user) {
          user.value = session.user
          await fetchProfile(session.user.id)
        } else {
          user.value = null
          profile.value = null
        }
      } catch (err) {
        console.error('Error initializing auth:', err)
        user.value = null
        profile.value = null
      } finally {
        loading.value = false
        initialized = true
      }

      // Subscribe to auth state changes once
      supabase.auth.onAuthStateChange(async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          const previousUserId = user.value?.id
          if (previousUserId && previousUserId !== session.user.id) {
            profile.value = null
          }
          user.value = session.user
          sessionExpiredMessage.value = ''
          await fetchProfile(session.user.id)
        } else if (event === 'SIGNED_OUT') {
          user.value = null
          profile.value = null
        } else if (event === 'TOKEN_REFRESHED' && session?.user) {
          user.value = session.user
        } else if (event === 'USER_DELETED') {
          user.value = null
          profile.value = null
        }
      })
    })()

    return initPromise
  }

  // Fetch user profile from public.profiles
  async function fetchProfile(userId = user.value?.id) {
    if (!userId) return null
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle()

      if (error) throw error

      if (data) {
        profile.value = data
      } else if (user.value) {
        // Fallback create profile if missing
        const fallback = {
          id: userId,
          name: user.value.user_metadata?.name || user.value.email?.split('@')[0] || 'Mahasiswa',
          email: user.value.email,
          role: 'Mahasiswa',
          points: 0
        }
        const { data: created } = await supabase.from('profiles').insert(fallback).select().maybeSingle()
        profile.value = created || fallback
      }
      return profile.value
    } catch (err) {
      console.warn('Gagal memuat profil Supabase:', err.message)
      return null
    }
  }

  // Sign up with Name, Email, Password
  async function signUp(name, email, password) {
    loading.value = true
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name }
        }
      })
      if (error) throw error

      if (data?.user) {
        user.value = data.user
        // Insert profile immediately
        const newProfile = {
          id: data.user.id,
          name,
          email,
          role: 'Mahasiswa',
          points: 0
        }
        await supabase.from('profiles').upsert(newProfile)
        profile.value = newProfile
      }
      return { success: true, user: data.user }
    } catch (err) {
      console.error('Error signUp:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  // Sign in with Email, Password
  async function signIn(email, password) {
    loading.value = true
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })
      if (error) throw error

      if (data?.user) {
        if (user.value?.id !== data.user.id) {
          profile.value = null
        }
        user.value = data.user
        await fetchProfile(data.user.id)
      }
      return { success: true, user: data.user }
    } catch (err) {
      console.error('Error signIn:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  // Sign out
  async function signOut() {
    loading.value = true
    try {
      await supabase.auth.signOut()
    } catch (err) {
      console.error('Error signOut:', err)
    } finally {
      user.value = null
      profile.value = null
      loading.value = false
    }
  }

  // Handle session expiration manually if triggered
  function triggerSessionExpired() {
    user.value = null
    profile.value = null
    sessionExpiredMessage.value = 'Sesi kamu telah berakhir. Progres tetap tersimpan'
  }

  // Add points
  async function addPoints(amount) {
    if (!user.value) return
    const newTotal = (profile.value?.points || 0) + amount
    if (profile.value) {
      profile.value.points = newTotal
    }
    try {
      await supabase.from('profiles').update({ points: newTotal }).eq('id', user.value.id)
    } catch (err) {
      console.warn('Gagal memperbarui poin:', err)
    }
  }

  return {
    user,
    profile,
    loading,
    sessionExpiredMessage,
    isAuthenticated,
    displayName,
    userPoints,
    initialize,
    fetchProfile,
    signUp,
    signIn,
    signOut,
    triggerSessionExpired,
    addPoints
  }
})
