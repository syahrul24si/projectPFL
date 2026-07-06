-- ============================================================
-- BENGKELKU MANAGEMENT SYSTEM - SUPABASE SCHEMA
-- Jalankan seluruh file ini di Supabase SQL Editor
-- ============================================================


-- ============================================================
-- 1. TABEL: profiles
-- Menyimpan data tambahan user (Admin, Member, Mekanik)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id         uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name  text,
  role       text NOT NULL DEFAULT 'member'
               CHECK (role IN ('admin', 'member', 'mekanik')),
  tier       text NOT NULL DEFAULT 'Bronze'
               CHECK (tier IN ('Bronze', 'Silver', 'Gold', 'Platinum')),
  points     integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;


-- ============================================================
-- 2. TABEL: spareparts
-- ============================================================
CREATE TABLE IF NOT EXISTS public.spareparts (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name       text NOT NULL,
  stock      integer NOT NULL DEFAULT 0,
  price      numeric NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.spareparts ENABLE ROW LEVEL SECURITY;


-- ============================================================
-- 3. TABEL: transactions
-- ============================================================
CREATE TABLE IF NOT EXISTS public.transactions (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id        uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  customer_name    text,
  total_price      numeric NOT NULL,
  discount_applied numeric NOT NULL DEFAULT 0,
  final_price      numeric NOT NULL,
  points_earned    integer NOT NULL DEFAULT 0,
  status           text NOT NULL DEFAULT 'pending'
                     CHECK (status IN ('pending', 'processing', 'completed', 'cancelled')),
  created_at       timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;


-- ============================================================
-- 4. TRIGGER: Auto-create profile saat user sign up
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role, tier, points)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    'member',
    'Bronze',
    0
  )
  ON CONFLICT (id) DO NOTHING;  -- Jangan overwrite profil yang sudah ada
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- ============================================================
-- 5. FUNGSI: Update tier otomatis berdasarkan poin
-- ============================================================
CREATE OR REPLACE FUNCTION public.get_tier_from_points(p integer)
RETURNS text
LANGUAGE plpgsql
AS $$
BEGIN
  IF p > 3000 THEN
    RETURN 'Platinum';
  ELSIF p > 1500 THEN
    RETURN 'Gold';
  ELSIF p > 500 THEN
    RETURN 'Silver';
  ELSE
    RETURN 'Bronze';
  END IF;
END;
$$;


-- ============================================================
-- 6. FUNGSI: Tambah poin & update tier saat transaksi completed
-- Dipanggil lewat trigger pada tabel transactions
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_transaction_completed()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  earned_points integer;
  new_points    integer;
  new_tier      text;
BEGIN
  -- Hanya proses jika status berubah MENJADI 'completed'
  IF (NEW.status = 'completed' AND OLD.status <> 'completed') THEN

    -- Hitung poin: 1 poin per Rp 10.000 dari final_price
    earned_points := FLOOR(NEW.final_price / 10000);

    -- Update points_earned di baris transaksi
    NEW.points_earned := earned_points;

    -- Tambahkan poin ke member jika member_id tidak NULL
    IF NEW.member_id IS NOT NULL THEN
      UPDATE public.profiles
      SET
        points = points + earned_points,
        tier   = public.get_tier_from_points(points + earned_points)
      WHERE id = NEW.member_id;
    END IF;

  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_transaction_completed ON public.transactions;
CREATE TRIGGER on_transaction_completed
  BEFORE UPDATE ON public.transactions
  FOR EACH ROW EXECUTE FUNCTION public.handle_transaction_completed();


-- ============================================================
-- 7. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================

-- ----- PROFILES -----
DROP POLICY IF EXISTS "Admin can read all profiles"      ON public.profiles;
DROP POLICY IF EXISTS "User can read own profile"        ON public.profiles;
DROP POLICY IF EXISTS "Admin can insert profiles"        ON public.profiles;
DROP POLICY IF EXISTS "Admin can update all profiles"    ON public.profiles;
DROP POLICY IF EXISTS "User can update own full_name"    ON public.profiles;
DROP POLICY IF EXISTS "Admin can delete profiles"        ON public.profiles;
DROP POLICY IF EXISTS "Service role insert profiles"     ON public.profiles;

-- Admin bisa baca semua profil
CREATE POLICY "Admin can read all profiles"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
  );

-- User bisa baca profil sendiri
CREATE POLICY "User can read own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (id = auth.uid());

-- Admin bisa insert profil (misal tambah mekanik manual)
CREATE POLICY "Admin can insert profiles"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
  );

-- Admin bisa update semua profil
CREATE POLICY "Admin can update all profiles"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
  );

-- User bisa update full_name milik sendiri
CREATE POLICY "User can update own full_name"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

-- Admin bisa delete profil
CREATE POLICY "Admin can delete profiles"
  ON public.profiles FOR DELETE
  TO authenticated
  USING (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
  );

-- Service role (trigger) bisa insert profil baru (untuk handle_new_user)
CREATE POLICY "Service role insert profiles"
  ON public.profiles FOR INSERT
  WITH CHECK (true);


-- ----- SPAREPARTS -----
DROP POLICY IF EXISTS "Authenticated users can read spareparts" ON public.spareparts;
DROP POLICY IF EXISTS "Admin can insert spareparts"             ON public.spareparts;
DROP POLICY IF EXISTS "Admin can update spareparts"             ON public.spareparts;
DROP POLICY IF EXISTS "Admin can delete spareparts"             ON public.spareparts;

-- Semua user terautentikasi bisa baca sparepart
CREATE POLICY "Authenticated users can read spareparts"
  ON public.spareparts FOR SELECT
  TO authenticated
  USING (true);

-- Hanya admin yang bisa insert/update/delete sparepart
CREATE POLICY "Admin can insert spareparts"
  ON public.spareparts FOR INSERT
  TO authenticated
  WITH CHECK (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
  );

CREATE POLICY "Admin can update spareparts"
  ON public.spareparts FOR UPDATE
  TO authenticated
  USING (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
  );

CREATE POLICY "Admin can delete spareparts"
  ON public.spareparts FOR DELETE
  TO authenticated
  USING (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
  );


-- ----- TRANSACTIONS -----
DROP POLICY IF EXISTS "Admin can read all transactions"    ON public.transactions;
DROP POLICY IF EXISTS "Member can read own transactions"   ON public.transactions;
DROP POLICY IF EXISTS "Admin can insert transactions"      ON public.transactions;
DROP POLICY IF EXISTS "Member can insert own transactions" ON public.transactions;
DROP POLICY IF EXISTS "Admin can update transactions"      ON public.transactions;
DROP POLICY IF EXISTS "Admin can delete transactions"      ON public.transactions;

-- Admin bisa baca semua transaksi
CREATE POLICY "Admin can read all transactions"
  ON public.transactions FOR SELECT
  TO authenticated
  USING (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
  );

-- Member hanya bisa baca transaksi milik sendiri
CREATE POLICY "Member can read own transactions"
  ON public.transactions FOR SELECT
  TO authenticated
  USING (member_id = auth.uid());

-- Admin bisa insert transaksi untuk siapa saja
CREATE POLICY "Admin can insert transactions"
  ON public.transactions FOR INSERT
  TO authenticated
  WITH CHECK (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
  );

-- Member bisa insert transaksi untuk dirinya sendiri
CREATE POLICY "Member can insert own transactions"
  ON public.transactions FOR INSERT
  TO authenticated
  WITH CHECK (member_id = auth.uid());

-- Hanya admin yang bisa update/delete transaksi
CREATE POLICY "Admin can update transactions"
  ON public.transactions FOR UPDATE
  TO authenticated
  USING (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
  );

CREATE POLICY "Admin can delete transactions"
  ON public.transactions FOR DELETE
  TO authenticated
  USING (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
  );


-- ============================================================
-- SELESAI — Pastikan tidak ada error merah, lalu lanjut ke
-- integrasi React JS.
-- ============================================================


-- ============================================================
-- TABEL: mechanics
-- Menyimpan data mekanik bengkel
-- ============================================================
CREATE TABLE IF NOT EXISTS public.mechanics (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name         text NOT NULL,
  phone        text,
  specialist   text,
  experience   text,
  status       text NOT NULL DEFAULT 'Aktif'
                 CHECK (status IN ('Aktif', 'Cuti', 'Nonaktif')),
  created_at   timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.mechanics ENABLE ROW LEVEL SECURITY;

-- Semua user terautentikasi bisa baca data mekanik
DROP POLICY IF EXISTS "Authenticated can read mechanics" ON public.mechanics;
CREATE POLICY "Authenticated can read mechanics"
  ON public.mechanics FOR SELECT
  TO authenticated
  USING (true);

-- Hanya admin yang bisa insert / update / delete
DROP POLICY IF EXISTS "Admin can insert mechanics" ON public.mechanics;
CREATE POLICY "Admin can insert mechanics"
  ON public.mechanics FOR INSERT
  TO authenticated
  WITH CHECK (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
  );

DROP POLICY IF EXISTS "Admin can update mechanics" ON public.mechanics;
CREATE POLICY "Admin can update mechanics"
  ON public.mechanics FOR UPDATE
  TO authenticated
  USING (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
  );

DROP POLICY IF EXISTS "Admin can delete mechanics" ON public.mechanics;
CREATE POLICY "Admin can delete mechanics"
  ON public.mechanics FOR DELETE
  TO authenticated
  USING (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
  );


-- ============================================================
-- TABEL: services
-- Layanan servis yang ditawarkan bengkel
-- ============================================================
CREATE TABLE IF NOT EXISTS public.services (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  description text,
  price       numeric NOT NULL DEFAULT 0,
  duration    text,
  category    text DEFAULT 'Umum',
  is_active   boolean DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.services DISABLE ROW LEVEL SECURITY;

-- Seed data layanan awal
INSERT INTO public.services (name, description, price, duration, category) VALUES
  ('Ganti Oli',    'Penggantian oli mesin dengan pelumas berkualitas tinggi. Termasuk filter oli.',                     85000,  '30 menit',  'Perawatan Rutin'),
  ('Servis Mesin', 'Pengecekan dan perbaikan menyeluruh pada komponen mesin kendaraan.',                               350000, '2-3 jam',   'Servis Besar'),
  ('Tune Up',      'Perawatan menyeluruh meliputi busi, filter udara, karburator, dan penyetelan mesin.',              175000, '1-2 jam',   'Perawatan Rutin'),
  ('Spooring',     'Penyetelan sudut roda agar kendaraan berjalan lurus dan ban tidak cepat aus.',                     120000, '45 menit',  'Ban & Roda'),
  ('Ganti Aki',    'Penggantian baterai kendaraan dengan aki berkualitas bergaransi resmi.',                           450000, '20 menit',  'Kelistrikan'),
  ('Servis Rem',   'Pengecekan dan penggantian kampas rem, minyak rem, serta penyetelan sistem pengereman.',           150000, '1 jam',     'Keselamatan')
ON CONFLICT DO NOTHING;


-- ============================================================
-- TABEL: feedbacks
-- Ulasan dan penilaian dari pelanggan
-- ============================================================
CREATE TABLE IF NOT EXISTS public.feedbacks (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id    uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  customer_name text NOT NULL,
  service_name  text,
  rating        integer NOT NULL CHECK (rating BETWEEN 1 AND 5),
  message       text NOT NULL,
  is_published  boolean DEFAULT true,
  created_at    timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.feedbacks DISABLE ROW LEVEL SECURITY;


-- ============================================================
-- TABEL: service_orders
-- Pemesanan layanan jasa oleh member
-- ============================================================
CREATE TABLE IF NOT EXISTS public.service_orders (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id       uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  customer_name   text NOT NULL,
  service_name    text NOT NULL,
  service_price   numeric NOT NULL DEFAULT 0,
  vehicle_plate   text NOT NULL,
  notes           text,
  discount_applied numeric NOT NULL DEFAULT 0,
  final_price     numeric NOT NULL,
  points_earned   integer NOT NULL DEFAULT 0,
  status          text NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending', 'processing', 'completed', 'cancelled')),
  created_at      timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.service_orders DISABLE ROW LEVEL SECURITY;
