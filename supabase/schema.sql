-- REPO Database Schema (Supabase PostgreSQL + RLS)
-- Project: REPO (Arsitektur dan Organisasi Komputer)
-- Target: guabruucisjqomiqtvbv (R4pppY's Project)

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  nrp TEXT,
  email TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'Mahasiswa',
  points INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Ensure NRP column exists on existing deployments
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS nrp TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_profiles_nrp_unique
  ON public.profiles (upper(btrim(nrp)))
  WHERE nrp IS NOT NULL;

-- RLS for profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can read own profile' AND tablename = 'profiles') THEN
    CREATE POLICY "Users can read own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can insert own profile' AND tablename = 'profiles') THEN
    CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can update own profile' AND tablename = 'profiles') THEN
    CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
  END IF;
END $$;

-- 2. Chapter Progress Table
CREATE TABLE IF NOT EXISTS public.chapter_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  chapter_id INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'completed')),
  last_read_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  completed_at TIMESTAMPTZ,
  UNIQUE(user_id, chapter_id)
);

-- RLS for chapter_progress
ALTER TABLE public.chapter_progress ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can read own chapter progress' AND tablename = 'chapter_progress') THEN
    CREATE POLICY "Users can read own chapter progress" ON public.chapter_progress FOR SELECT USING (auth.uid() = user_id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can insert own chapter progress' AND tablename = 'chapter_progress') THEN
    CREATE POLICY "Users can insert own chapter progress" ON public.chapter_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can update own chapter progress' AND tablename = 'chapter_progress') THEN
    CREATE POLICY "Users can update own chapter progress" ON public.chapter_progress FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
  END IF;
END $$;

-- 3. Quiz Attempts Table
CREATE TABLE IF NOT EXISTS public.quiz_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  chapter_id INTEGER NOT NULL,
  score INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  correct_answers INTEGER NOT NULL,
  answers JSONB,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- RLS for quiz_attempts
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can read own quiz attempts' AND tablename = 'quiz_attempts') THEN
    CREATE POLICY "Users can read own quiz attempts" ON public.quiz_attempts FOR SELECT USING (auth.uid() = user_id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can insert own quiz attempts' AND tablename = 'quiz_attempts') THEN
    CREATE POLICY "Users can insert own quiz attempts" ON public.quiz_attempts FOR INSERT WITH CHECK (auth.uid() = user_id);
  END IF;
END $$;

-- 4. Badges Table
CREATE TABLE IF NOT EXISTS public.badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  badge_key TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  points INTEGER NOT NULL DEFAULT 50,
  earned_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, badge_key)
);

-- RLS for badges
ALTER TABLE public.badges ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can read own badges' AND tablename = 'badges') THEN
    CREATE POLICY "Users can read own badges" ON public.badges FOR SELECT USING (auth.uid() = user_id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can insert own badges' AND tablename = 'badges') THEN
    CREATE POLICY "Users can insert own badges" ON public.badges FOR INSERT WITH CHECK (auth.uid() = user_id);
  END IF;
END $$;

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_profiles_nrp ON public.profiles(nrp);
CREATE INDEX IF NOT EXISTS idx_chapter_progress_user ON public.chapter_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user ON public.quiz_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_badges_user ON public.badges(user_id);

-- 5. Auto Profile Trigger on Signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, name, email, nrp)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.email,
    NULLIF(upper(btrim(NEW.raw_user_meta_data->>'nrp')), '')
  )
  ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    email = EXCLUDED.email,
    nrp = COALESCE(EXCLUDED.nrp, public.profiles.nrp);
  RETURN NEW;
END;
$$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'on_auth_user_created') THEN
    CREATE TRIGGER on_auth_user_created
      AFTER INSERT ON auth.users
      FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
  END IF;
END $$;

-- 6. RPC Functions for NRP Registration Check & Email-or-NRP Login
CREATE OR REPLACE FUNCTION public.is_nrp_taken(p_nrp TEXT)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT CASE
    WHEN p_nrp IS NULL OR btrim(p_nrp) = '' THEN false
    ELSE EXISTS (
      SELECT 1
      FROM public.profiles
      WHERE nrp IS NOT NULL
        AND upper(btrim(nrp)) = upper(btrim(p_nrp))
    )
  END;
$$;

REVOKE ALL ON FUNCTION public.is_nrp_taken(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_nrp_taken(TEXT) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.get_email_by_nrp(p_nrp TEXT)
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT CASE
    WHEN p_nrp IS NULL OR btrim(p_nrp) = '' THEN NULL
    ELSE (
      SELECT email
      FROM public.profiles
      WHERE nrp IS NOT NULL
        AND upper(btrim(nrp)) = upper(btrim(p_nrp))
      LIMIT 1
    )
  END;
$$;

REVOKE ALL ON FUNCTION public.get_email_by_nrp(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_email_by_nrp(TEXT) TO anon, authenticated;
