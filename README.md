# 🔧 BengkelKu — Garage Management System

Aplikasi manajemen bengkel berbasis web yang dibangun dengan **React JS**, **Tailwind CSS**, dan **Supabase** sebagai backend. Mendukung dua role pengguna — **Admin** dan **Member** — dengan fitur CRUD lengkap, autentikasi, sistem poin & tiering otomatis.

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
│   ├── assets/                    # Gambar error & Tailwind CSS
│   ├── components/
│   │   ├── AuthInput.jsx          # Input field auth dengan icon
│   │   ├── DashboardButton.jsx    # Tombol varian (outline, solid)
│   │   ├── DashboardCard.jsx      # Card container putih
│   │   ├── ErrorPage.jsx          # Template halaman error
│   │   ├── IconButton.jsx         # Tombol dengan icon
│   │   ├── Loading.jsx            # Spinner loading fullscreen
│   │   ├── MechanicStatusBadge.jsx
│   │   ├── MiniCard.jsx
│   │   ├── PageHeader.jsx
│   │   ├── Pagination.jsx
│   │   ├── PasswordInput.jsx      # Input password dengan show/hide
│   │   ├── ProtectedRoute.jsx     # Guard route berdasarkan role
│   │   ├── SearchFilter.jsx
│   │   ├── SelectDropdown.jsx
│   │   ├── SocialLoginButton.jsx
│   │   ├── StatCard.jsx
│   │   └── StatusBadge.jsx
│   ├── context/
│   │   └── AuthContext.jsx        # Session, profile, role global state
│   ├── layouts/
│   │   ├── AuthLayout.jsx         # Split 2 kolom — branding + form
│   │   ├── Header.jsx             # Header admin (sapaan, notif, profil)
│   │   ├── MainLayout.jsx         # Layout admin
│   │   ├── MemberHeader.jsx       # Header member (tier, poin, notif)
│   │   ├── MemberLayout.jsx       # Layout member
│   │   └── Sidebar.jsx            # Sidebar navigasi admin
│   ├── lib/
│   │   └── supabase.js            # Supabase client
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── Forgot.jsx         # Lupa password (dengan success state)
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── main/                  # Halaman admin
│   │   │   ├── Customers.jsx      # CRUD pelanggan (dari tabel profiles)
│   │   │   ├── Dashboard.jsx      # Stat cards + chart + tabel order terbaru
│   │   │   ├── Error400.jsx
│   │   │   ├── Error401.jsx
│   │   │   ├── Error403.jsx
│   │   │   ├── MechanicDetail.jsx # Detail mekanik (fetch Supabase)
│   │   │   ├── Mechanics.jsx      # CRUD mekanik + stat cards
│   │   │   ├── NotFound.jsx
│   │   │   ├── Orders.jsx         # Daftar transaksi + ubah status
│   │   │   ├── SparepartDetail.jsx
│   │   │   └── Spareparts.jsx     # CRUD sparepart + filter stok
│   │   └── member/
│   │       ├── MemberCheckout.jsx # Buat pesanan + kalkulasi diskon
│   │       ├── MemberDashboard.jsx# Poin, tier, progress bar
│   │       └── MemberOrders.jsx   # Riwayat transaksi member
│   ├── App.jsx                    # Routing utama
│   ├── main.jsx                   # Entry point React
│   └── index.css
├── supabase_schema.sql            # DDL lengkap semua tabel
├── README.md
├── package.json
└── vite.config.js
```

---

## 🗄️ Skema Database

> RLS dinonaktifkan untuk kemudahan development. Aktifkan kembali untuk production.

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
| `customer_name` | text | Nama pelanggan / guest |
| `total_price` | numeric | Total sebelum diskon |
| `discount_applied` | numeric | Persentase diskon (%) |
| `final_price` | numeric | Total setelah diskon |
| `points_earned` | integer | Poin dari transaksi ini |
| `status` | text | `pending` / `processing` / `completed` / `cancelled` |
| `created_at` | timestamptz | |

---

## 🔐 Autentikasi & Role

| Aksi | Metode Supabase |
|------|----------------|
| Register | `supabase.auth.signUp()` + trigger auto-create `profiles` |
| Login | `supabase.auth.signInWithPassword()` |
| Logout | `supabase.auth.signOut()` |
| Cek session | `supabase.a uth.getSession()` |

**Redirect setelah login:**
- `role = admin` → `/` (admin dashboard)
- `role = member` → `/member` (member dashboard)

---

## 📍 Daftar Route

### Admin (`/`)
| Path | Halaman |
|------|---------|
| `/` | Dashboard |
| `/customers` | Manajemen Pelanggan |
| `/orders` | Manajemen Transaksi |
| `/mechanics` | Daftar Mekanik |
| `/mechanics/:id` | Detail Mekanik |
| `/spareparts` | Manajemen Sparepart |
| `/spareparts/:id` | Detail Sparepart |

### Member (`/member`)
| Path | Halaman |
|------|---------|
| `/member` | Dashboard Member |
| `/member/orders` | Riwayat Pesanan |
| `/member/checkout` | Buat Pesanan Baru |

### Auth
| Path | Halaman |
|------|---------|
| `/login` | Login |
| `/register` | Register |
| `/forgot` | Lupa Password |

---

## 🎯 Sistem Poin & Tier

| Tier | Diskon | Syarat Poin |
|------|--------|-------------|
| Bronze | 5% | 0 – 500 |
| Silver | 10% | 501 – 1.500 |
| Gold | 15% | 1.501 – 3.000 |
| Platinum | 20% | > 3.000 |

- **1 poin** = setiap kelipatan **Rp 10.000** dari `final_price`
- Poin & tier diperbarui otomatis via **database trigger** saat status transaksi → `completed`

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

Lalu disable RLS (untuk development):
```sql
ALTER TABLE public.profiles     DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.spareparts   DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.mechanics    DISABLE ROW LEVEL SECURITY;
```

### 4. Set User Admin
Setelah register, buka **Table Editor → profiles** → ubah `role` menjadi `admin`.

### 5. Jalankan Dev Server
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
| Primary Light | `blue-100` |
| Background | `slate-100` |
| Surface | `white` |
| Accent | `yellow-400` |
| Text Utama | `slate-900` |
| Text Muted | `slate-500` |
| Success | `green-600` |
| Warning | `yellow-600` |
| Danger | `red-600` |

---

## 👥 Kontributor

Dibuat sebagai project pembelajaran **Framework Mobile/Web** — Semester 4.
