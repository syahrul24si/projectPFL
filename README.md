# 🔧 BengkelKu — Bengkel Kendaraan Terpercaya

Website bengkel kendaraan yang dibangun dengan **React JS**, **Tailwind CSS**, dan **Supabase**. Menyediakan landing page promosi bengkel, dashboard admin untuk mengelola operasional, serta area member dengan sistem loyalitas poin & tier.

---

## 🚀 Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Frontend Framework | React 19 (JSX) |
| Build Tool | Vite 7 |
| Styling | Tailwind CSS v4 |
| Routing | React Router DOM v7 |
| Backend / Auth | Supabase (PostgreSQL + Auth) |
| Icons | Lucide React |

---

## 📁 Struktur Folder

```
fmi-app/
├── public/
├── src/
│   ├── assets/                      # Gambar error & Tailwind CSS
│   ├── components/                  # Komponen UI reusable
│   │   ├── AuthInput.jsx
│   │   ├── DashboardButton.jsx
│   │   ├── DashboardCard.jsx
│   │   ├── ErrorPage.jsx
│   │   ├── IconButton.jsx
│   │   ├── Loading.jsx
│   │   ├── MechanicStatusBadge.jsx
│   │   ├── MiniCard.jsx
│   │   ├── PageHeader.jsx
│   │   ├── Pagination.jsx
│   │   ├── PasswordInput.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── SearchFilter.jsx
│   │   ├── SelectDropdown.jsx
│   │   ├── SocialLoginButton.jsx
│   │   ├── StatCard.jsx
│   │   └── StatusBadge.jsx
│   ├── context/
│   │   └── AuthContext.jsx          # Session, profile, role global state
│   ├── layouts/
│   │   ├── AuthLayout.jsx           # Split 2 kolom — branding + form
│   │   ├── Header.jsx               # Header admin (sapaan, notif, profil dropdown)
│   │   ├── MainLayout.jsx           # Layout admin
│   │   ├── MemberHeader.jsx         # Header member (tier, poin, notif)
│   │   ├── MemberLayout.jsx         # Layout member
│   │   └── Sidebar.jsx              # Sidebar navigasi admin
│   ├── lib/
│   │   └── supabase.js              # Supabase client
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── Forgot.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── landing/                 # Landing page publik
│   │   │   ├── LandingPage.jsx
│   │   │   └── components/
│   │   │       ├── Navbar.jsx
│   │   │       ├── HeroSection.jsx
│   │   │       ├── AboutSection.jsx
│   │   │       ├── StatisticSection.jsx
│   │   │       ├── ServicesSection.jsx
│   │   │       ├── FeaturesSection.jsx
│   │   │       ├── BenefitsSection.jsx
│   │   │       ├── WorkflowSection.jsx
│   │   │       ├── FeedbackSection.jsx
│   │   │       ├── TestimonialSection.jsx
│   │   │       ├── CTASection.jsx
│   │   │       └── Footer.jsx
│   │   ├── main/                    # Halaman admin
│   │   │   ├── Customers.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Error400.jsx
│   │   │   ├── Error401.jsx
│   │   │   ├── Error403.jsx
│   │   │   ├── Feedbacks.jsx        # Kelola ulasan pelanggan
│   │   │   ├── MechanicDetail.jsx
│   │   │   ├── Mechanics.jsx
│   │   │   ├── NotFound.jsx
│   │   │   ├── Orders.jsx
│   │   │   ├── SparepartDetail.jsx
│   │   │   └── Spareparts.jsx
│   │   └── member/                  # Halaman member
│   │       ├── MemberCheckout.jsx
│   │       ├── MemberDashboard.jsx
│   │       ├── MemberFeedback.jsx   # Kirim & lihat feedback
│   │       └── MemberOrders.jsx
│   ├── App.jsx                      # Routing utama
│   ├── main.jsx                     # Entry point React
│   └── index.css
├── supabase_schema.sql              # DDL lengkap semua tabel
├── README.md
├── package.json
└── vite.config.js
```

---

## 🗄️ Skema Database

> RLS dinonaktifkan untuk kemudahan development.

### `profiles`
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `id` | uuid | PK, referensi `auth.users` |
| `full_name` | text | Nama lengkap |
| `role` | text | `admin` / `member` / `mekanik` |
| `tier` | text | `Bronze` / `Silver` / `Gold` / `Platinum` |
| `points` | integer | Total poin (default 0) |
| `created_at` | timestamptz | |

### `mechanics`
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `id` | uuid | PK |
| `name` | text | Nama mekanik |
| `phone` | text | Nomor telepon |
| `specialist` | text | Bidang spesialis |
| `experience` | text | Lama pengalaman |
| `status` | text | `Aktif` / `Cuti` / `Nonaktif` |
| `created_at` | timestamptz | |

### `spareparts`
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `id` | uuid | PK |
| `name` | text | Nama sparepart |
| `stock` | integer | Jumlah stok |
| `price` | numeric | Harga satuan |
| `created_at` | timestamptz | |

### `transactions`
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `id` | uuid | PK |
| `member_id` | uuid | FK ke `profiles.id` (nullable) |
| `customer_name` | text | Nama pelanggan |
| `total_price` | numeric | Total sebelum diskon |
| `discount_applied` | numeric | Persentase diskon (%) |
| `final_price` | numeric | Total setelah diskon |
| `points_earned` | integer | Poin dari transaksi ini |
| `status` | text | `pending` / `processing` / `completed` / `cancelled` |
| `created_at` | timestamptz | |

### `services`
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `id` | uuid | PK |
| `name` | text | Nama layanan servis |
| `description` | text | Deskripsi layanan |
| `price` | numeric | Harga mulai dari |
| `duration` | text | Estimasi waktu pengerjaan |
| `category` | text | Kategori layanan |
| `is_active` | boolean | Status aktif (default true) |
| `created_at` | timestamptz | |

### `feedbacks`
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `id` | uuid | PK |
| `member_id` | uuid | FK ke `profiles.id` (nullable) |
| `customer_name` | text | Nama pelanggan |
| `service_name` | text | Layanan yang diservis |
| `rating` | integer | Nilai 1–5 |
| `message` | text | Isi ulasan |
| `is_published` | boolean | Status tampil publik (default true) |
| `created_at` | timestamptz | |

---

## 🔐 Autentikasi & Role

| Aksi | Metode |
|------|--------|
| Register | `supabase.auth.signUp()` + trigger auto-create `profiles` |
| Login | `supabase.auth.signInWithPassword()` |
| Logout | `supabase.auth.signOut()` |

**Redirect setelah login:**
- `role = admin` → `/dashboard`
- `role = member` → `/member`

---

## 📍 Daftar Route

### Publik
| Path | Halaman |
|------|---------|
| `/` | Landing Page |
| `/login` | Login |
| `/register` | Register |
| `/forgot` | Lupa Password |

### Admin (`/dashboard`, butuh login + role admin)
| Path | Halaman |
|------|---------|
| `/dashboard` | Dashboard |
| `/customers` | Manajemen Pelanggan |
| `/orders` | Manajemen Transaksi |
| `/mechanics` | Daftar Mekanik |
| `/mechanics/:id` | Detail Mekanik |
| `/spareparts` | Manajemen Sparepart |
| `/spareparts/:id` | Detail Sparepart |
| `/feedbacks` | Kelola Feedback |

### Member (`/member`, butuh login)
| Path | Halaman |
|------|---------|
| `/member` | Dashboard Member |
| `/member/orders` | Riwayat Pesanan |
| `/member/checkout` | Buat Pesanan |
| `/member/feedback` | Kirim & Lihat Feedback |

---

## 🏠 Landing Page — Section

| Section | Konten |
|---------|--------|
| **Hero** | Headline bengkel, layanan aktif hari ini, mekanik bertugas |
| **About** | Profil bengkel, jam operasional, alamat, telepon |
| **Statistics** | Pencapaian: pelanggan puas, kendaraan diservis, rating |
| **Services** | 6 layanan servis dengan harga & durasi |
| **Features** | Keunggulan bengkel: mekanik, sparepart, harga, garansi, loyalty |
| **Benefits** | Manfaat servis di BengkelKu + tabel tier diskon |
| **Workflow** | Alur servis kendaraan + alur program member |
| **Feedback** | Ulasan real dari tabel `feedbacks` Supabase |
| **Testimonial** | Cerita pelanggan puas |
| **CTA** | Ajakan daftar member + info kontak bengkel |
| **Footer** | Alamat, jam buka, layanan, link member |

---

## 🎯 Sistem Poin & Tier Member

| Tier | Diskon | Syarat Poin |
|------|--------|-------------|
| Bronze | 5% | 0 – 500 |
| Silver | 10% | 501 – 1.500 |
| Gold | 15% | 1.501 – 3.000 |
| Platinum | 20% | > 3.000 |

- **1 poin** = setiap kelipatan **Rp 10.000** dari `final_price`
- Poin & tier diperbarui otomatis via **database trigger** saat status transaksi → `completed`

---

## 🛠️ Layanan Servis Tersedia

| Layanan | Harga Mulai | Durasi |
|---------|-------------|--------|
| Ganti Oli | Rp 85.000 | 30 menit |
| Servis Mesin | Rp 350.000 | 2–3 jam |
| Tune Up | Rp 175.000 | 1–2 jam |
| Spooring | Rp 120.000 | 45 menit |
| Ganti Aki | Rp 450.000 | 20 menit |
| Servis Rem | Rp 150.000 | 1 jam |

---

## ⚙️ Setup & Instalasi

### 1. Clone & Install
```bash
git clone <repo-url>
cd fmi-app
npm install
```

### 2. Konfigurasi Supabase
Edit `src/lib/supabase.js`:
```js
const supabaseUrl = "https://YOUR_PROJECT.supabase.co";
const supabaseKey = "YOUR_ANON_PUBLIC_KEY";
```

### 3. Jalankan SQL Schema
Buka **Supabase Dashboard → SQL Editor**, copy isi `supabase_schema.sql` dan jalankan.

Lalu disable RLS:
```sql
ALTER TABLE public.profiles     DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.spareparts   DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.mechanics    DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.services     DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedbacks    DISABLE ROW LEVEL SECURITY;
```

### 4. Set User Admin
Setelah register, buka **Table Editor → profiles** → ubah `role` menjadi `admin`.

### 5. Dev Server
```bash
npm run dev
```
Akses di `http://localhost:5173`

---

## 📜 Scripts

```bash
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview build
npm run lint     # ESLint
```

---

## 🎨 Color Palette — Clean Workshop

| Peran | Class Tailwind |
|-------|----------------|
| Primary | `blue-600` |
| Accent | `yellow-400` |
| Background | `slate-100` |
| Surface | `white` |
| Text Utama | `slate-900` |
| Text Muted | `slate-500` |
| Success | `green-600` |
| Warning | `yellow-600` |
| Danger | `red-600` |

---

## 👥 Kontributor

Dibuat sebagai project pembelajaran **Framework Mobile/Web** — Semester 4.
