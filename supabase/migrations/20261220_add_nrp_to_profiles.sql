-- Migration: Add NRP column and secure RPC helpers for Email-or-NRP login
-- Target project: guabruucisjqomiqtvbv (R4pppY's Project)
-- Jalankan file ini di Supabase Dashboard -> SQL Editor

-- 1. Tambah kolom NRP pada tabel profiles (nullable agar akun lama tetap aman)
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS nrp TEXT;

-- 2. Unique index (case-insensitive & trimmed) hanya untuk baris yang memiliki NRP
CREATE UNIQUE INDEX IF NOT EXISTS idx_profiles_nrp_unique
  ON public.profiles (upper(btrim(nrp)))
  WHERE nrp IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_profiles_nrp
  ON public.profiles (nrp);

-- 3. Perbarui trigger handle_new_user agar ikut menyimpan NRP dari user metadata saat register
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

-- 4. RPC untuk mengecek ketersediaan NRP saat registrasi (tanpa membocorkan email/data akun)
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

-- 5. RPC untuk resolusi NRP -> email saat login (hanya mengembalikan 1 email, bukan baris profil penuh)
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

-- 6. Refresh schema cache PostgREST agar RPC langsung terbaca
NOTIFY pgrst, 'reload schema';
