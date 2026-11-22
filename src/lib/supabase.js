import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://guabruucisjqomiqtvbv.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd1YWJydXVjaXNqcW9taXF0dmJ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUzMzUwOTUsImV4cCI6MjExMDkxMTA5NX0.mTEuV6rDUEV8mHu7wERg4ap0LsOQPCsfSfYQ6kTKL64'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
})
