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
  let isRegistering = false

  const isAuthenticated = computed(() => !!user.value)
  const displayName = computed(() => {
    return profile.value?.name || user.value?.user_metadata?.name || user.value?.email?.split('@')[0] || 'Pengguna'
  })
  const userPoints = computed(() => profile.value?.points || 0)
  const userNrp = computed(() => profile.value?.nrp || user.value?.user_metadata?.nrp || '')

  function normalizeNrp(value) {
    return (value || '').trim().toUpperCase()
  }

  function isMissingRpcError(err, fnName) {
    if (!err) return false
    return err.code === 'PGRST202' || (typeof err.message === 'string' && err.message.includes(fnName))
  }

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
          if (isRegistering) return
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
          nrp: normalizeNrp(user.value.user_metadata?.nrp) || null,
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

  // Sign up with Name, NRP, Email, Password (does NOT keep the user signed in)
  async function signUp(name, nrp, email, password) {
    loading.value = true
    isRegistering = true
    const normalizedNrp = normalizeNrp(nrp)
    const normalizedEmail = (email || '').trim().toLowerCase()
    try {
      // Check NRP availability first so we fail early before creating auth user
      const { data: nrpTaken, error: nrpCheckError } = await supabase.rpc('is_nrp_taken', {
        p_nrp: normalizedNrp
      })

      if (nrpCheckError && isMissingRpcError(nrpCheckError, 'is_nrp_taken')) {
        throw new Error('Migrasi database NRP belum dijalankan di Supabase. Silakan jalankan file supabase/migrations/20261220_add_nrp_to_profiles.sql di SQL Editor.')
      }

      if (nrpTaken) {
        throw new Error('NRP sudah terdaftar. Silakan gunakan NRP lain atau masuk ke akun Anda.')
      }

      const { data, error } = await supabase.auth.signUp({
        email: normalizedEmail,
        password,
        options: {
          data: { name, nrp: normalizedNrp }
        }
      })
      if (error) {
        if (error.message?.includes('Database error saving new user')) {
          throw new Error('NRP atau data akun gagal disimpan. Pastikan NRP belum terdaftar dan migrasi database sudah dijalankan.')
        }
        throw error
      }

      if (data?.user && data?.session) {
        // Insert/sync profile while temporary signup session is active (for RLS auth.uid() = id)
        const newProfile = {
          id: data.user.id,
          name,
          nrp: normalizedNrp,
          email: normalizedEmail,
          role: 'Mahasiswa',
          points: 0
        }
        const { error: profileError } = await supabase.from('profiles').upsert(newProfile)
        if (profileError) {
          if (profileError.code === '23505') {
            await supabase.auth.signOut().catch(() => {})
            throw new Error('NRP sudah terdaftar. Silakan gunakan NRP lain atau masuk ke akun Anda.')
          }
          console.warn('Gagal menyimpan profil tambahan:', profileError.message)
        }
      }

      // Sign out immediately so user must log in manually via /login
      try {
        await supabase.auth.signOut()
      } catch (signOutErr) {
        console.warn('Gagal menutup sesi sementara setelah daftar:', signOutErr)
      }
      user.value = null
      profile.value = null

      return { success: true, user: data.user }
    } catch (err) {
      user.value = null
      profile.value = null
      console.error('Error signUp:', err)
      throw err
    } finally {
      isRegistering = false
      loading.value = false
    }
  }

  // Sign in with Email or NRP + Password
  async function signIn(identifier, password) {
    loading.value = true
    const trimmed = (identifier || '').trim()
    try {
      let email = trimmed.toLowerCase()

      if (!trimmed.includes('@')) {
        const normalizedNrp = normalizeNrp(trimmed)
        const { data: resolvedEmail, error: rpcError } = await supabase.rpc('get_email_by_nrp', {
          p_nrp: normalizedNrp
        })

        if (rpcError) {
          if (isMissingRpcError(rpcError, 'get_email_by_nrp')) {
            throw new Error('Fitur login NRP membutuhkan migrasi database di Supabase. Silakan jalankan file supabase/migrations/20261220_add_nrp_to_profiles.sql di SQL Editor.')
          }
          throw rpcError
        }

        if (!resolvedEmail) {
          throw new Error('Invalid login credentials')
        }

        email = resolvedEmail
      }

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

  // Update NRP for existing account that doesn't have one yet
  async function updateNrp(nrp) {
    if (!user.value) throw new Error('Sesi tidak ditemukan. Silakan masuk kembali.')
    const normalizedNrp = normalizeNrp(nrp)

    const { data: nrpTaken, error: nrpCheckError } = await supabase.rpc('is_nrp_taken', {
      p_nrp: normalizedNrp
    })

    if (nrpCheckError && isMissingRpcError(nrpCheckError, 'is_nrp_taken')) {
      throw new Error('Migrasi database NRP belum dijalankan di Supabase.')
    }
    if (nrpTaken && normalizeNrp(profile.value?.nrp) !== normalizedNrp) {
      throw new Error('NRP sudah digunakan oleh akun lain.')
    }

    const { error: updateError } = await supabase
      .from('profiles')
      .update({ nrp: normalizedNrp, updated_at: new Date().toISOString() })
      .eq('id', user.value.id)

    if (updateError) {
      if (updateError.code === '23505') {
        throw new Error('NRP sudah digunakan oleh akun lain.')
      }
      throw updateError
    }

    await supabase.auth.updateUser({ data: { nrp: normalizedNrp } })
    if (profile.value) {
      profile.value = { ...profile.value, nrp: normalizedNrp }
    }
    return normalizedNrp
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
    userNrp,
    initialize,
    fetchProfile,
    signUp,
    signIn,
    updateNrp,
    signOut,
    triggerSessionExpired,
    addPoints
  }
})
