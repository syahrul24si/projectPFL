# 🔧 BengkelKu — Application Flow

Dokumen ini menjelaskan alur lengkap aplikasi BengkelKu dari sisi pengguna, sistem, dan data.

---

## 1. Alur Akses Aplikasi (Entry Point)

```
Browser buka URL
        │
        ▼
   Route "/" 
        │
        ▼
  Landing Page  ──────────────────────────────────────────┐
        │                                                  │
   Klik "Daftar"        Klik "Masuk"                       │
        │                    │                             │
        ▼                    ▼                             │
   /register             /login                           │
        │                    │                             │
        └────────────────────┘                            │
                 │                                         │
         Login Supabase Auth                               │
                 │                                         │
    ┌────────────┴────────────┐                            │
    │                         │                            │
role = admin            role = member                      │
    │                         │                            │
    ▼                         ▼                            │
/dashboard              /member                            │
(Admin Area)           (Member Area)                       │
                                                           │
◄──────────────────────────────────────────────────────────┘
```

---

## 2. Alur Autentikasi

```
┌─────────────────────────────────────────────────────────┐
│                    REGISTER (/register)                  │
│                                                          │
│  Isi: First name, Last name, Email, Password             │
│              │                                           │
│              ▼                                           │
│   supabase.auth.signUp()                                 │
│              │                                           │
│              ▼                                           │
│   Trigger: handle_new_user()                             │
│   → Auto INSERT ke tabel profiles                        │
│     (role='member', tier='Bronze', points=0)             │
│              │                                           │
│              ▼                                           │
│   Redirect ke /login                                     │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                     LOGIN (/login)                       │
│                                                          │
│  Isi: Email + Password                                   │
│              │                                           │
│              ▼                                           │
│   supabase.auth.signInWithPassword()                     │
│              │                                           │
│              ▼                                           │
│   Fetch profiles WHERE id = user.id                      │
│              │                                           │
│    ┌─────────┴─────────┐                                 │
│    │                   │                                 │
│  admin              member                               │
│    │                   │                                 │
│    ▼                   ▼                                 │
│ /dashboard          /member                              │
└─────────────────────────────────────────────────────────┘

AuthContext (global state)
  ├── session    → dari supabase.auth.getSession()
  ├── profile    → dari tabel profiles
  ├── isAdmin    → profile.role === 'admin'
  └── loadingProfile → boolean

ProtectedRoute
  ├── requireAdmin=true  → hanya admin, redirect member ke /member
  └── requireAdmin=false → semua login, redirect admin ke /dashboard
```

---

## 3. Alur Admin

```
ADMIN DASHBOARD (/dashboard)
        │
        ├── Stat cards: Pendapatan, Total Customer, Service Selesai
        ├── Chart: Tren transaksi 7 hari
        └── Tabel: 3 order terbaru

SIDEBAR NAVIGASI ADMIN
        │
        ├── /dashboard          → Dashboard & Statistik
        ├── /mechanics          → Kelola Data Mekanik
        │      └── /mechanics/:id  → Detail Mekanik
        ├── /spareparts         → Kelola Stok Sparepart
        │      └── /spareparts/:id → Detail Sparepart
        ├── /customers          → Data Pelanggan (Member)
        ├── /orders             → Pesanan Sparepart
        ├── /service-orders     → Pesanan Layanan Jasa
        └── /feedbacks          → Kelola Ulasan Pelanggan
```

### 3a. Alur Kelola Mekanik

```
/mechanics
    │
    ├── Lihat daftar mekanik (fetch dari tabel mechanics)
    ├── Tambah mekanik → Modal form → INSERT ke mechanics
    ├── Edit mekanik   → Modal form → UPDATE ke mechanics
    ├── Hapus mekanik  → DELETE dari mechanics
    └── Klik Detail    → /mechanics/:id → Tampil profil lengkap
```

### 3b. Alur Kelola Sparepart

```
/spareparts
    │
    ├── Lihat daftar sparepart (fetch dari tabel spareparts)
    ├── Filter: Semua / Ready / Low Stock / Habis
    ├── Tambah sparepart → Modal form → INSERT ke spareparts
    ├── Edit sparepart   → Modal form → UPDATE ke spareparts
    └── Hapus sparepart  → DELETE dari spareparts
```

### 3c. Alur Pesanan Sparepart (Admin)

```
/orders
    │
    ├── Fetch dari tabel transactions
    ├── Filter status: Semua / Menunggu / Diproses / Selesai / Dibatalkan
    ├── Search by customer name
    └── Ubah status → Modal → UPDATE transactions.status
               │
               ▼ (jika diubah ke 'completed')
         Trigger: handle_transaction_completed()
               │
               ▼
         points_earned = FLOOR(final_price / 10000)
         UPDATE profiles SET points += earned, tier = get_tier_from_points()
```

### 3d. Alur Pesanan Layanan Jasa (Admin)

```
/service-orders
    │
    ├── Fetch dari tabel service_orders
    ├── Filter status: Semua / Menunggu / Diproses / Selesai / Dibatalkan
    ├── Search by customer name
    └── Ubah status → Modal → UPDATE service_orders.status
```

### 3e. Alur Kelola Feedback (Admin)

```
/feedbacks
    │
    ├── Fetch semua feedback dari tabel feedbacks
    ├── Filter by rating (1–5 bintang)
    ├── Toggle publish/hide → UPDATE feedbacks.is_published
    └── Hapus feedback → DELETE dari feedbacks
```

---

## 4. Alur Member

```
MEMBER DASHBOARD (/member)
        │
        ├── Sambutan + badge tier
        ├── Stat cards: Poin, Tier & Diskon, Shortcut Pesanan
        ├── Progress bar menuju tier berikutnya
        └── Tabel 3 transaksi terbaru

SIDEBAR NAVIGASI MEMBER
        │
        ├── /member             → Dashboard Member
        ├── /member/services    → Pesan Layanan Jasa
        ├── /member/checkout    → Pesan Sparepart
        ├── /member/orders      → Riwayat Semua Pesanan
        └── /member/feedback    → Kirim & Lihat Feedback
```

### 4a. Alur Pesan Layanan Jasa (Member)

```
/member/services
    │
    ├── Tampil 6 card layanan:
    │   Ganti Oli, Servis Mesin, Tune Up,
    │   Spooring, Ganti Aki, Servis Rem
    │
    ├── Harga ditampilkan SETELAH diskon tier member
    │
    └── Klik "Pesan Sekarang"
             │
             ▼
        Form Booking
             │
             ├── Input: Nomor Plat Kendaraan (wajib)
             └── Input: Catatan Tambahan (opsional)
                      │
                      ▼
               Ringkasan biaya:
               Harga → Diskon tier → Total Bayar → Estimasi Poin
                      │
                      ▼
             Klik "Pesan Layanan Sekarang"
                      │
                      ▼
              INSERT ke tabel service_orders
              status = 'pending'
                      │
                      ▼
             Admin melihat di /service-orders
             Admin ubah status → 'completed'
```

### 4b. Alur Pesan Sparepart (Member)

```
/member/checkout
    │
    ├── Fetch spareparts WHERE stock > 0
    ├── Pilih sparepart + jumlah
    │
    └── Klik "Buat Pesanan"
             │
             ▼
        Kalkulasi:
        total_price = harga × qty
        discountPct = TIER_DISCOUNT[tier]
        final_price = total_price × (1 - discountPct/100)
        points_earned (estimasi) = FLOOR(final_price / 10000)
             │
             ▼
        INSERT ke tabel transactions (status='pending')
        UPDATE spareparts.stock -= qty
             │
             ▼
        Admin melihat di /orders
        Admin ubah status → 'completed'
             │
             ▼ (trigger otomatis)
        profiles.points += points_earned
        profiles.tier = get_tier_from_points(points)
```

### 4c. Alur Riwayat Pesanan (Member)

```
/member/orders
    │
    └── Fetch transactions WHERE member_id = profile.id
        Tampil: No, Nama Customer, Total, Diskon, Final,
                Poin, Tanggal, Status
```

### 4d. Alur Feedback (Member)

```
/member/feedback
    │
    ├── Form kirim feedback:
    │   ├── Pilih layanan (dropdown)
    │   ├── Rating bintang 1–5 (klik interaktif)
    │   └── Pesan / ulasan (textarea)
    │           │
    │           ▼
    │   INSERT ke tabel feedbacks
    │   is_published = true
    │
    └── Riwayat feedback saya
        Fetch feedbacks WHERE member_id = profile.id
```

---

## 5. Sistem Poin & Tier

```
Setiap transaksi sparepart selesai (status → 'completed'):
        │
        ▼
  Trigger: handle_transaction_completed()
        │
        ├── points_earned = FLOOR(final_price / 10000)
        ├── UPDATE transactions.points_earned
        └── UPDATE profiles:
                points += points_earned
                tier    = get_tier_from_points(points_baru)

Fungsi get_tier_from_points(p):
  p > 3000  → Platinum  (diskon 20%)
  p > 1500  → Gold      (diskon 15%)
  p > 500   → Silver    (diskon 10%)
  else      → Bronze    (diskon 5%)

Diskon otomatis diterapkan saat member membuat pesanan
(sparepart maupun layanan jasa).
```

---

## 6. Alur Feedback di Landing Page

```
Landing Page (/):
    │
    └── FeedbackSection
             │
             ▼
        Fetch feedbacks WHERE is_published = true
        Tampil sebagai card ulasan pelanggan
             │
        Jika tabel kosong → tampil 6 placeholder hardcoded
```

---

## 7. Struktur Database

```
auth.users (Supabase Auth)
    │
    ├── profiles          (id FK → auth.users)
    │     role, tier, points, full_name
    │
    ├── mechanics         (data mekanik bengkel)
    │
    ├── spareparts        (stok & harga sparepart)
    │
    ├── transactions      (pesanan sparepart member)
    │     member_id FK → profiles
    │
    ├── service_orders    (pesanan layanan jasa member)
    │     member_id FK → profiles
    │
    ├── feedbacks         (ulasan pelanggan)
    │     member_id FK → profiles
    │
    └── services          (katalog layanan, seed data)
```

---

## 8. Ringkasan Route & Akses

| Path | Akses | Keterangan |
|------|-------|------------|
| `/` | Publik | Landing page bengkel |
| `/login` | Publik | Halaman login |
| `/register` | Publik | Halaman register |
| `/forgot` | Publik | Lupa password |
| `/dashboard` | Admin | Dashboard utama |
| `/mechanics` | Admin | Kelola mekanik |
| `/spareparts` | Admin | Kelola sparepart |
| `/customers` | Admin | Data pelanggan |
| `/orders` | Admin | Pesanan sparepart |
| `/service-orders` | Admin | Pesanan layanan jasa |
| `/feedbacks` | Admin | Kelola ulasan |
| `/member` | Member | Dashboard member |
| `/member/services` | Member | Pesan layanan jasa |
| `/member/checkout` | Member | Pesan sparepart |
| `/member/orders` | Member | Riwayat pesanan |
| `/member/feedback` | Member | Kirim ulasan |

---

*Dibuat untuk proyek tugas kuliah Framework Mobile/Web — Semester 4*
