# 09 — ROUTING AND PUBLIC PAGES

**Project:** TarkamPro  
**Document:** Routing and Public Pages  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan sistem routing dan akses halaman TarkamPro.

Cakupan:

- Routing dashboard Super Admin.
- Routing dashboard Organizer.
- Protected routes.
- Authentication redirects.
- Subscription-based access.
- Public tournament pages.
- Tournament subdomain.
- Subdomain resolution.
- Public data access.
- SEO dasar.
- Error handling untuk URL yang tidak valid.

Tujuannya adalah memastikan seluruh halaman memiliki struktur URL yang konsisten, aman, dan mudah dikembangkan.

## 2. Konsep Routing

TarkamPro menggunakan satu aplikasi React + Vite yang menangani beberapa jenis halaman.

Terdapat tiga kelompok akses:

| Area              | Pengguna    | Fungsi                       |
| ----------------- | ----------- | ---------------------------- |
| Super Admin       | Super Admin | Mengelola platform           |
| Organizer         | Organizer   | Mengelola tournament         |
| Public Tournament | Pengunjung  | Melihat informasi tournament |

Setiap kelompok memiliki layout, navigasi, dan aturan akses yang berbeda.

## 3. Domain Strategy

### 3.1 Domain Utama

Domain utama TarkamPro digunakan untuk aplikasi dashboard dan halaman utama produk.

Contoh:

```text
https://tarkampro.com
```

Struktur:

```text
tarkampro.com/
├── login
├── forgot-password
├── admin
└── organizer
```

Nama domain di atas merupakan contoh. Domain produksi ditentukan saat deployment.

### 3.2 Tournament Subdomain

Setiap tournament dapat memiliki subdomain publik.

Contoh:

```text
https://liga-desa.tarkampro.com
https://piala-kemerdekaan.tarkampro.com
https://turnamen-antar-desa.tarkampro.com
```

Subdomain digunakan sebagai identitas website publik tournament.

Semua subdomain mengarah ke frontend TarkamPro yang sama.

Sistem menentukan tournament berdasarkan hostname yang diakses.

### 3.3 Arsitektur Subdomain

```text
                    INTERNET
                        |
                        v
                 TARKAMPRO DOMAIN
                        |
             +----------+----------+
             |                     |
             v                     v
       MAIN DOMAIN             SUBDOMAINS
     tarkampro.com          *.tarkampro.com
             |                     |
             v                     v
      Admin / Organizer       Public Tournament
             |                     |
             +----------+----------+
                        |
                        v
                 React + Vite App
                        |
                        v
                   Supabase
```

Subdomain tidak memerlukan custom domain Supabase.

Frontend dan konfigurasi domain dikelola melalui hosting TarkamPro.

## 4. Routing Technology

Gunakan:

- React Router.
- React Router DOM.
- React route layouts.
- Route guards.
- Centralized route constants.

Jangan menyimpan seluruh konfigurasi routing di dalam satu file besar.

## 5. Main Domain Route Structure

### 5.1 Public Application Routes

| URL                | Halaman         | Akses  |
| ------------------ | --------------- | ------ |
| `/`                | Landing Page    | Public |
| `/login`           | Login           | Public |
| `/forgot-password` | Forgot Password | Public |
| `/reset-password`  | Reset Password  | Public |

Jika landing page pemasaran belum menjadi bagian MVP, route `/` dapat menampilkan halaman informasi produk sederhana atau diarahkan ke halaman login.

### 5.2 Super Admin Routes

Prefix:

```text
/admin
```

| URL                          | Halaman                 | Akses       |
| ---------------------------- | ----------------------- | ----------- |
| `/admin/dashboard`           | Dashboard               | Super Admin |
| `/admin/organizers`          | Organizer List          | Super Admin |
| `/admin/organizers/new`      | Create Organizer        | Super Admin |
| `/admin/organizers/:id`      | Organizer Detail        | Super Admin |
| `/admin/organizers/:id/edit` | Edit Organizer          | Super Admin |
| `/admin/subscriptions`       | Subscription Management | Super Admin |
| `/admin/activity-logs`       | Activity Logs           | Super Admin |
| `/admin/settings`            | Admin Settings          | Super Admin |

### 5.3 Organizer Routes

Prefix:

```text
/organizer
```

| URL                                      | Halaman                  | Akses     |
| ---------------------------------------- | ------------------------ | --------- |
| `/organizer/dashboard`                   | Dashboard                | Organizer |
| `/organizer/tournaments`                 | Tournament List          | Organizer |
| `/organizer/tournaments/new`             | Create Tournament        | Organizer |
| `/organizer/tournaments/:id`             | Tournament Detail        | Organizer |
| `/organizer/tournaments/:id/edit`        | Edit Tournament          | Organizer |
| `/organizer/tournaments/:id/teams`       | Team Management          | Organizer |
| `/organizer/tournaments/:id/players`     | Player Management        | Organizer |
| `/organizer/tournaments/:id/rosters`     | Roster Management        | Organizer |
| `/organizer/tournaments/:id/competition` | Competition Management   | Organizer |
| `/organizer/tournaments/:id/matches`     | Match Center             | Organizer |
| `/organizer/tournaments/:id/standings`   | Standings Management     | Organizer |
| `/organizer/tournaments/:id/statistics`  | Statistics               | Organizer |
| `/organizer/settings`                    | Organizer Settings       | Organizer |
| `/organizer/subscription`                | Subscription Information | Organizer |

Organizer hanya dapat mengakses tournament yang dimiliki organizer tempat pengguna tersebut menjadi anggota.

### 5.4 Route Not Found

Route yang tidak tersedia harus menampilkan halaman 404.

Jangan menampilkan halaman kosong atau error JavaScript mentah.

## 6. Public Tournament Route Structure

Public tournament menggunakan root path pada subdomain.

Contoh:

```text
https://liga-desa.tarkampro.com/
```

Struktur halaman:

| URL                    | Halaman                |
| ---------------------- | ---------------------- |
| `/`                    | Tournament Homepage    |
| `/teams`               | Teams                  |
| `/teams/:teamSlug`     | Team Detail            |
| `/players`             | Players                |
| `/players/:playerSlug` | Player Detail          |
| `/schedule`            | Match Schedule         |
| `/matches/:matchId`    | Match Detail           |
| `/results`             | Match Results          |
| `/standings`           | Standings              |
| `/statistics`          | Tournament Statistics  |
| `/about`               | Tournament Information |

Halaman yang ditampilkan bergantung pada modul yang diaktifkan dan informasi yang telah dipublikasikan.

Jangan menampilkan halaman kosong jika suatu modul belum tersedia.

Tampilkan pesan bahwa informasi belum tersedia.

## 7. Hostname Resolution

### 7.1 Tujuan

Aplikasi harus dapat membedakan:

- Main domain.
- Tournament subdomain.
- Local development host.
- Hostname yang tidak dikenal.

Contoh:

```text
tarkampro.com
liga-desa.tarkampro.com
piala-kemerdekaan.tarkampro.com
localhost
```

### 7.2 Host Resolver

Buat utilitas terpusat untuk memproses hostname.

Lokasi:

```text
src/
└── lib/
    └── domain/
        ├── hostname-resolver.js
        └── domain-constants.js
```

Tanggung jawab `hostname-resolver.js`:

- Membaca hostname.
- Mengenali domain utama.
- Mengenali subdomain tournament.
- Mengabaikan hostname yang tidak didukung.
- Mengembalikan tipe domain.

Contoh hasil:

```javascript
{
  type: "main",
  subdomain: null
}
```

atau:

```javascript
{
  type: "tournament",
  subdomain: "liga-desa"
}
```

Jangan menyebarkan logika parsing hostname ke setiap halaman.

### 7.3 Hostname Validation

Hostname tidak boleh langsung dianggap sebagai identitas tournament yang valid.

Setelah subdomain ditemukan:

1. Normalisasi hostname.
2. Validasi format subdomain.
3. Cari record subdomain pada database.
4. Pastikan tournament ditemukan.
5. Pastikan tournament berstatus published.
6. Ambil hanya data publik yang diizinkan.

Jangan langsung menggunakan nilai subdomain sebagai `tournament_id`.

## 8. Tournament Subdomain Database

Tambahkan konfigurasi subdomain pada desain database.

Rekomendasi tabel:

```text
tournament_domains
├── id
├── organizer_id
├── tournament_id
├── subdomain
├── hostname
├── is_primary
├── status
├── created_at
└── updated_at
```

Ketentuan:

- Setiap subdomain harus unik secara global.
- Satu tournament dapat memiliki satu subdomain utama pada MVP.
- Subdomain harus memiliki format yang valid.
- Subdomain yang sudah digunakan tidak dapat dipakai organizer lain.
- Status domain harus dapat dinonaktifkan.
- Perubahan subdomain harus dicatat dalam audit log.
- Relasi domain dan tournament harus divalidasi di database.

Contoh:

| Tournament        | Subdomain           | Hostname                          |
| ----------------- | ------------------- | --------------------------------- |
| Liga Desa         | `liga-desa`         | `liga-desa.tarkampro.com`         |
| Piala Kemerdekaan | `piala-kemerdekaan` | `piala-kemerdekaan.tarkampro.com` |

Tambahkan tabel ini melalui migration. Jangan mengubah struktur database langsung tanpa migration.

## 9. Subdomain Naming Rules

Format subdomain:

- Menggunakan huruf kecil.
- Menggunakan angka jika diperlukan.
- Menggunakan tanda hubung sebagai pemisah.
- Tidak boleh menggunakan spasi.
- Tidak boleh menggunakan karakter khusus yang tidak diizinkan.
- Tidak boleh diawali atau diakhiri tanda hubung.

Contoh valid:

```text
liga-desa
piala-kemerdekaan
turnamen-2026
antar-desa-01
```

Contoh tidak valid:

```text
Liga Desa
-liga-desa
liga-desa-
liga_desa
```

### 9.1 Reserved Subdomains

Subdomain sistem harus dilindungi.

Contoh:

```text
www
admin
api
app
dashboard
auth
mail
support
static
assets
```

Daftar final dapat berkembang sesuai kebutuhan infrastruktur.

Organizer tidak boleh menggunakan reserved subdomain.

## 10. Domain Resolution Flow

Alur saat pengunjung membuka tournament:

```text
Visitor Opens URL
        |
        v
Read Hostname
        |
        v
Resolve Domain Type
        |
        +-------------------+
        |                   |
        v                   v
    Main Domain        Tournament Subdomain
        |                   |
        v                   v
  Main App Router      Extract Subdomain
                            |
                            v
                     Validate Format
                            |
                            v
                     Resolve Domain Record
                            |
                            v
                     Find Tournament
                            |
                            v
                     Check Published Status
                            |
                            v
                     Load Public Data
                            |
                            v
                     Render Public Website
```

Jika subdomain tidak ditemukan, tampilkan halaman tournament tidak ditemukan.

Jika tournament belum dipublikasikan, tampilkan halaman tidak tersedia.

Jangan mengembalikan data privat pada halaman error.

## 11. React Router Architecture

Gunakan route configuration yang terpisah dari komponen halaman.

Struktur:

```text
src/
└── app/
    └── router/
        ├── index.jsx
        ├── route-config.js
        ├── route-guards/
        │   ├── auth-guard.jsx
        │   ├── role-guard.jsx
        │   ├── subscription-guard.jsx
        │   └── public-domain-guard.jsx
        └── layouts/
            ├── main-layout.jsx
            ├── admin-layout.jsx
            ├── organizer-layout.jsx
            └── public-tournament-layout.jsx
```

### 11.1 Main Layout

Digunakan untuk:

- Landing Page.
- Login.
- Forgot Password.
- Reset Password.

### 11.2 Admin Layout

Digunakan untuk:

- Super Admin Dashboard.
- Organizer Management.
- Subscription Management.
- Activity Logs.

### 11.3 Organizer Layout

Digunakan untuk:

- Organizer Dashboard.
- Tournament Management.
- Team Management.
- Player Management.
- Match Center.
- Competition Management.

### 11.4 Public Tournament Layout

Digunakan untuk:

- Tournament Homepage.
- Teams.
- Players.
- Schedule.
- Results.
- Standings.
- Statistics.

Layout publik harus terpisah dari layout dashboard.

## 12. Route Guards

Route guards bertanggung jawab mengatur navigasi berdasarkan autentikasi dan hak akses.

Route guard frontend hanya merupakan lapisan pengalaman pengguna. RLS dan validasi backend tetap menjadi perlindungan utama.

### 12.1 Auth Guard

Fungsi:

- Memeriksa session.
- Mengarahkan pengguna yang belum login ke `/login`.
- Menampilkan loading ketika status autentikasi belum diketahui.

### 12.2 Role Guard

Fungsi:

- Memastikan pengguna memiliki role yang sesuai.
- Mencegah organizer masuk ke dashboard Super Admin.
- Mencegah Super Admin diarahkan ke halaman organizer tanpa konteks yang sesuai.

### 12.3 Subscription Guard

Fungsi:

- Memeriksa status organizer.
- Memeriksa masa berlaku subscription.
- Membatasi fitur operasional jika subscription berakhir.
- Mengizinkan akses terbatas ke halaman informasi subscription.

Jangan mengandalkan guard frontend untuk memblokir operasi database.

### 12.4 Public Domain Guard

Fungsi:

- Memastikan halaman publik dibuka melalui domain yang sesuai.
- Menemukan tournament berdasarkan domain.
- Memastikan tournament tersedia dan published.
- Menyediakan konteks tournament untuk halaman publik.

## 13. Authentication Redirect Rules

Aturan redirect:

| Kondisi                             | Redirect                                   |
| ----------------------------------- | ------------------------------------------ |
| Belum login membuka dashboard       | `/login`                                   |
| Login berhasil sebagai Super Admin  | `/admin/dashboard`                         |
| Login berhasil sebagai Organizer    | `/organizer/dashboard`                     |
| Organizer expired                   | Halaman pembatasan akses atau subscription |
| Organizer suspended                 | Halaman akses ditangguhkan                 |
| Super Admin membuka route organizer | Ditangani sesuai kebijakan role            |
| Organizer membuka route admin       | Akses ditolak                              |
| Pengguna login membuka `/login`     | Dashboard sesuai role                      |

Jangan mengasumsikan role dari data yang dikirim browser.

Gunakan hasil verifikasi autentikasi dan authorization.

## 14. Multiple Organizer Membership

Jika pada masa mendatang satu pengguna dapat menjadi anggota lebih dari satu organizer, aplikasi harus memiliki mekanisme pemilihan organizer aktif.

Contoh:

```text
Login
  |
  v
Load Organizer Memberships
  |
  +-------------------------+
  |                         |
  v                         v
One Organizer          Multiple Organizers
  |                         |
  v                         v
Open Dashboard        Organizer Selector
                            |
                            v
                     Set Active Organizer
                            |
                            v
                     Open Dashboard
```

Untuk MVP, keputusan tentang satu pengguna yang memiliki banyak membership harus mengikuti desain tabel `organizer_members` dan kebijakan bisnis yang disepakati.

Jangan menambahkan pembatasan satu organizer per pengguna hanya pada frontend jika database mengizinkan lebih dari satu membership.

## 15. Public Data Loading

Halaman publik hanya boleh mengambil data yang diperlukan.

Contoh:

```text
Public Tournament Homepage
├── Tournament Information
├── Tournament Branding
├── Recent Matches
├── Upcoming Matches
└── Standings Summary
```

Hindari mengambil seluruh data tournament sekaligus.

Gunakan:

- Public views.
- Query dengan kolom yang dibatasi.
- Pagination.
- Filter berdasarkan tournament.
- Query yang memeriksa status publikasi.

Jangan menggunakan query administratif untuk halaman publik.

## 16. SEO Guidelines

Setiap tournament publik harus memiliki metadata sendiri.

Metadata minimum:

- Page title.
- Meta description.
- Canonical URL.
- Open Graph title.
- Open Graph description.
- Open Graph image.
- Favicon jika tersedia.

Contoh:

```text
Title:
Liga Desa 2026 | TarkamPro

Description:
Informasi jadwal, hasil pertandingan, klasemen,
tim, dan statistik Liga Desa 2026.

Canonical:
https://liga-desa.tarkampro.com/
```

Catatan teknis:

React + Vite secara default menggunakan client-side rendering. Metadata yang dibuat hanya setelah JavaScript berjalan tidak selalu dapat dibaca optimal oleh seluruh crawler.

Untuk SEO yang lebih baik, evaluasi prerendering atau server-side rendering pada halaman publik ketika diperlukan.

Jangan menganggap metadata client-side saja menjamin SEO optimal.

## 17. URL Slug Strategy

Gunakan slug untuk halaman yang membutuhkan URL mudah dibaca.

Contoh:

```text
/teams/garuda-muda
/players/budi-santoso
```

Slug harus unik dalam konteks tournament.

Untuk identifikasi internal, tetap gunakan UUID.

Rekomendasi:

- Simpan slug sebagai kolom database.
- Buat unique constraint berdasarkan konteks tournament.
- Validasi slug saat dibuat atau diubah.
- Jangan menjadikan slug sebagai bukti kepemilikan.
- Jika slug berubah, tentukan kebijakan redirect atau URL lama.

Match dapat menggunakan UUID atau slug sesuai kebutuhan. Untuk MVP, UUID lebih sederhana dan konsisten.

## 18. Domain dan Hosting Configuration

Agar wildcard subdomain berjalan:

1. Siapkan domain utama.
2. Atur DNS wildcard `*.tarkampro.com`.
3. Arahkan wildcard subdomain ke hosting frontend.
4. Konfigurasikan wildcard domain pada provider hosting.
5. Pastikan SSL/TLS mencakup subdomain yang digunakan.
6. Konfigurasikan SPA fallback agar URL React Router dapat dibuka langsung.
7. Uji akses dari beberapa subdomain.
8. Pastikan domain utama tetap mengarah ke dashboard.

Konfigurasi detail mengikuti provider hosting yang dipilih.

Wildcard DNS saja tidak otomatis menjamin hosting menerima semua subdomain. Konfigurasi domain dan sertifikat TLS tetap harus diselesaikan.

## 19. Local Development

Local development harus mendukung pengujian subdomain.

Contoh:

```text
http://localhost:5173
```

Untuk pengujian subdomain lokal, gunakan hostname development yang dapat diarahkan ke localhost, misalnya melalui konfigurasi hosts file atau tooling lokal.

Contoh konseptual:

```text
127.0.0.1 liga-desa.localhost
```

Perhatikan bahwa dukungan domain lokal dapat berbeda antar-browser dan sistem operasi.

Jangan menganggap konfigurasi produksi otomatis bekerja pada localhost.

Buat konfigurasi domain development terpisah dari konfigurasi production.

## 20. Error Pages

Halaman error yang harus tersedia:

| Kondisi                    | Halaman                |
| -------------------------- | ---------------------- |
| Route tidak ditemukan      | 404                    |
| Subdomain tidak dikenal    | Tournament Not Found   |
| Tournament belum published | Tournament Unavailable |
| Tournament diarsipkan      | Tournament Archived    |
| Akses tidak diizinkan      | 403                    |
| Session berakhir           | Session Expired        |
| Server bermasalah          | 500                    |
| Koneksi bermasalah         | Connection Error       |

Halaman error harus memiliki pesan yang jelas dan tidak membocorkan informasi internal.

## 21. Security Rules for Public Routes

- Public route tidak membutuhkan login.
- Public route hanya dapat membaca informasi yang dipublikasikan.
- Public route tidak boleh menggunakan Service Role Key.
- Public route tidak boleh mengambil seluruh kolom tabel sensitif.
- Tournament harus diverifikasi melalui domain record.
- Tournament harus memiliki status publik yang valid.
- Public visitor tidak boleh mengakses endpoint administratif.
- Perubahan URL atau UUID tidak boleh membuka data privat.
- Subdomain harus divalidasi sebelum digunakan untuk query.
- Semua query tetap tunduk pada aturan RLS dan privilege database.

## 22. File Organization

Struktur terkait:

```text
src/
├── app/
│   └── router/
│       ├── index.jsx
│       ├── route-config.js
│       ├── route-guards/
│       └── layouts/
│
├── lib/
│   └── domain/
│       ├── hostname-resolver.js
│       └── domain-constants.js
│
├── features/
│   └── public-tournament/
│       ├── pages/
│       ├── components/
│       ├── hooks/
│       └── services/
│
└── constants/
    └── routes.js
```

Jangan membuat semua routing, domain resolution, authorization, dan halaman dalam satu file.

Ikuti standar ukuran file pada `04-CODING-STANDARDS.md`.

## 23. Routing and Public Pages Testing

### Main Domain

- [ ] Landing page dapat diakses.
- [ ] Login dapat diakses.
- [ ] Dashboard tidak dapat diakses tanpa login.
- [ ] Route Super Admin dilindungi.
- [ ] Route Organizer dilindungi.
- [ ] Role redirect bekerja.
- [ ] Subscription guard bekerja.

### Tournament Subdomain

- [ ] Subdomain valid menemukan tournament yang benar.
- [ ] Subdomain tidak dikenal menampilkan 404.
- [ ] Tournament draft tidak tampil secara publik.
- [ ] Tournament published dapat diakses.
- [ ] Tournament archived mengikuti kebijakan publikasi.
- [ ] Subdomain tidak dapat mengakses tournament lain dengan mengganti parameter.
- [ ] Public page hanya menampilkan kolom yang diizinkan.

### Responsive and Navigation

- [ ] Navigasi dashboard bekerja.
- [ ] Navigasi publik bekerja.
- [ ] URL dapat dibuka langsung.
- [ ] Refresh halaman tidak menghasilkan 404 dari hosting.
- [ ] Mobile navigation berfungsi.
- [ ] Link internal tidak mengarah ke domain yang salah.

### Deployment

- [ ] Wildcard DNS berfungsi.
- [ ] Hosting menerima wildcard subdomain.
- [ ] SSL/TLS valid.
- [ ] Domain utama bekerja.
- [ ] Subdomain bekerja.
- [ ] Local development tetap berjalan.

## 24. Aturan untuk AI Coding Agent

AI agent yang mengembangkan routing TarkamPro wajib:

1. Membaca `00-PROJECT-MASTER.md`.
2. Membaca dokumen ini.
3. Membaca `03-ARCHITECTURE.md`.
4. Membaca `06-AUTHENTICATION-AUTHORIZATION.md` dan `07-MULTI-TENANCY-SECURITY.md` jika berkaitan dengan akses.
5. Memeriksa route configuration yang sudah ada.
6. Memeriksa hostname resolver sebelum membuat logika baru.
7. Tidak membuat parsing hostname berulang di banyak komponen.
8. Tidak menganggap subdomain sebagai bukti kepemilikan.
9. Tidak membuka data publik tanpa memeriksa status tournament.
10. Tidak menggunakan Service Role Key pada frontend.
11. Memecah konfigurasi route, guard, dan layout sesuai tanggung jawab.
12. Menguji akses menggunakan domain utama dan subdomain.
13. Memperbarui dokumentasi database jika menambah struktur domain.
14. Memperbarui changelog setelah implementasi.

Untuk perubahan satu route, cukup periksa dokumen terkait, route config, guard, layout, dan dependency langsung. Tidak perlu membaca ulang seluruh repository.

## 25. Definition of Done

Implementasi routing dinyatakan selesai apabila:

- Routing Super Admin tersedia.
- Routing Organizer tersedia.
- Protected routes berfungsi.
- Authentication redirect berfungsi.
- Subscription guard berfungsi.
- Public tournament routes tersedia.
- Subdomain resolution berfungsi.
- Tournament domain dapat dipetakan ke database.
- Public data hanya menampilkan informasi yang diizinkan.
- Error pages tersedia.
- Wildcard domain dan SSL telah diuji.
- Dokumentasi dan changelog diperbarui.

---

**Dokumen terkait:**

- `00-PROJECT-MASTER.md`
- `01-PROJECT-OVERVIEW.md`
- `02-TECH-STACK.md`
- `03-ARCHITECTURE.md`
- `05-DATABASE-DESIGN.md`
- `06-AUTHENTICATION-AUTHORIZATION.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `08-UI-UX-GUIDELINES.md`
- `17-PUBLIC-TOURNAMENT-MODULE.md`
- `22-DEPLOYMENT-GUIDE.md`
- `23-CHANGELOG.md`

**Catatan:** Implementasi domain dan subdomain harus mengikuti strategi satu frontend dengan wildcard subdomain. Setiap subdomain hanya berfungsi sebagai identitas publik tournament dan bukan sebagai mekanisme otorisasi.
