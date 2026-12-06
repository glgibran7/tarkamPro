# 06 — AUTHENTICATION & AUTHORIZATION

**Project:** TarkamPro  
**Document:** Authentication & Authorization  
**Version:** 1.0  
**Status:** Approved  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan sistem autentikasi dan otorisasi TarkamPro.

Sistem harus memastikan bahwa:

1. Pengguna dapat login dengan aman.
2. Akun Organizer hanya dibuat oleh Super Admin.
3. Setiap pengguna memiliki identitas dan role yang jelas.
4. Organizer hanya dapat mengakses data miliknya.
5. Super Admin dapat mengelola seluruh organizer.
6. Organizer yang kedaluwarsa atau disuspend tidak dapat melakukan operasi pengelolaan.
7. Pengunjung publik hanya dapat mengakses informasi turnamen yang dipublikasikan.
8. Setiap akses dilindungi melalui frontend dan database.

Dokumen ini menjadi acuan untuk implementasi authentication, authorization, protected routes, dan permission system.

## 2. Teknologi Authentication

Gunakan teknologi berikut:

| Komponen                | Teknologi             |
| ----------------------- | --------------------- |
| Authentication Provider | Supabase Auth         |
| User Identity           | Supabase Auth UID     |
| User Profile            | PostgreSQL `profiles` |
| Authorization           | PostgreSQL RLS        |
| Session Management      | Supabase Auth Session |
| Frontend Routing        | React Router          |
| Form Handling           | React Hook Form       |
| Validation              | Zod                   |

Jangan membuat sistem password authentication sendiri.

Password, proses login, token, refresh token, dan session dikelola oleh Supabase Auth.

## 3. Jenis Pengguna

TarkamPro memiliki tiga kategori akses utama.

### 3.1 Super Admin

Super Admin merupakan pengelola utama platform TarkamPro.

Hak akses:

- Melihat seluruh organizer.
- Membuat akun Organizer.
- Mengubah informasi organizer.
- Mengaktifkan atau menonaktifkan organizer.
- Mengatur masa sewa.
- Memperpanjang masa sewa.
- Melihat seluruh turnamen.
- Memantau aktivitas platform.
- Mengelola akun dan akses sesuai kewenangan.
- Melihat audit log.

Super Admin tidak dibatasi oleh kepemilikan organizer ketika melakukan tugas administrasi platform.

### 3.2 Organizer

Organizer merupakan penyelenggara turnamen yang menyewa platform TarkamPro.

Hak akses:

- Login ke dashboard organizer.
- Mengelola profil organizer sesuai izin.
- Membuat banyak turnamen.
- Mengelola tim.
- Mengelola pemain.
- Mengelola roster.
- Mengelola kompetisi.
- Mengelola pertandingan.
- Mengelola DSP.
- Melihat klasemen dan statistik.
- Mengatur publikasi turnamen.

Organizer hanya boleh mengakses data organizer yang menjadi tanggung jawabnya.

### 3.3 Public Visitor

Public Visitor adalah pengunjung halaman turnamen.

Hak akses:

- Melihat informasi turnamen yang dipublikasikan.
- Melihat daftar tim.
- Melihat daftar pemain yang memang ditampilkan secara publik.
- Melihat jadwal pertandingan.
- Melihat hasil pertandingan.
- Melihat klasemen.
- Melihat statistik publik.

Public Visitor tidak memerlukan akun.

Pengunjung tidak boleh mengakses dashboard, data internal organizer, data sensitif pemain, atau fungsi pengelolaan.

## 4. Model Role dan Permission

### 4.1 System Role

Kolom `profiles.system_role` digunakan untuk role tingkat platform.

Nilai awal:

- `user`
- `super_admin`

Role Super Admin hanya dapat diberikan melalui proses administrasi yang dilindungi.

Organizer bukan system role. Organizer mendapatkan akses melalui tabel `organizer_members`.

### 4.2 Organizer Role

Kolom `organizer_members.role` digunakan untuk role dalam organizer.

Nilai awal:

- `organizer`

Struktur ini disiapkan untuk penambahan role berikutnya seperti:

- `organizer_admin`
- `staff`
- `match_operator`
- `viewer`

Namun, role tambahan belum menjadi bagian dari MVP sampai aturan permission-nya ditetapkan.

### 4.3 Permission Matrix

| Fitur                    | Super Admin              | Organizer                       | Public |
| ------------------------ | ------------------------ | ------------------------------- | ------ |
| Login Dashboard          | Ya                       | Ya                              | Tidak  |
| Kelola Organizer         | Ya                       | Tidak                           | Tidak  |
| Kelola Subscription      | Ya                       | Tidak                           | Tidak  |
| Buat Turnamen            | Tidak wajib              | Ya                              | Tidak  |
| Kelola Tim               | Semua sesuai tugas admin | Milik sendiri                   | Tidak  |
| Kelola Pemain            | Semua sesuai tugas admin | Milik sendiri                   | Tidak  |
| Kelola Roster            | Semua sesuai tugas admin | Milik sendiri                   | Tidak  |
| Kelola Pertandingan      | Semua sesuai tugas admin | Milik sendiri                   | Tidak  |
| Konfirmasi DSP           | Sesuai kewenangan        | Sesuai kewenangan               | Tidak  |
| Lihat Turnamen Published | Ya                       | Ya                              | Ya     |
| Lihat Data Private       | Ya                       | Milik sendiri                   | Tidak  |
| Lihat Audit Log          | Ya                       | Terbatas pada organizer sendiri | Tidak  |

Hak akses Super Admin harus digunakan untuk kebutuhan administrasi platform. Akses tersebut tidak berarti semua perubahan data kompetisi boleh dilakukan tanpa prosedur dan audit.

## 5. Alur Pembuatan Akun

### 5.1 Pembuatan Akun Organizer

Tidak tersedia registrasi Organizer secara publik pada MVP.

Alur:

1. Super Admin login.
2. Super Admin membuka menu Organizer.
3. Super Admin memilih Tambah Organizer.
4. Super Admin mengisi informasi organizer.
5. Super Admin mengisi email akun pengelola.
6. Sistem membuat akun melalui proses backend yang aman.
7. Sistem membuat profil pengguna.
8. Sistem membuat data organizer.
9. Sistem membuat hubungan keanggotaan organizer.
10. Sistem mengatur masa sewa.
11. Organizer menerima instruksi aktivasi akun melalui mekanisme undangan atau reset password.
12. Organizer dapat login setelah menyelesaikan aktivasi.

### 5.2 Pembuatan Akun Menggunakan Supabase Auth

Pembuatan pengguna oleh Super Admin harus dilakukan melalui backend terpercaya.

Pilihan implementasi:

- Supabase Edge Function dengan autentikasi dan pemeriksaan role Super Admin.
- Backend administratif terpercaya yang menggunakan Supabase Admin API.

Untuk MVP, gunakan Edge Function jika sesuai dengan kebutuhan deployment.

Service Role Key hanya boleh berada di lingkungan backend yang aman.

Jangan pernah menggunakan fungsi admin pembuatan pengguna dari frontend browser.

### 5.3 Aktivasi Akun

Akun baru dapat memerlukan proses:

- Pengiriman undangan.
- Verifikasi email.
- Pengaturan password pertama kali.
- Login pertama.

Mekanisme pengiriman email harus mengikuti konfigurasi Supabase Auth yang tersedia pada lingkungan proyek.

Jika fasilitas email bawaan tidak mencukupi, evaluasi penyedia SMTP sesuai kebutuhan dan batasan biaya. Jangan menganggap fitur email produksi tersedia tanpa konfigurasi.

## 6. Login System

### 6.1 Login Organizer

Organizer login menggunakan:

- Email.
- Password.

Alur:

1. Pengguna membuka halaman login.
2. Mengisi email dan password.
3. Frontend memvalidasi input.
4. Frontend mengirim permintaan login ke Supabase Auth.
5. Supabase memverifikasi kredensial.
6. Session dibuat.
7. Aplikasi mengambil profil pengguna.
8. Aplikasi memeriksa keanggotaan organizer.
9. Aplikasi memeriksa status organizer dan masa sewa.
10. Pengguna diarahkan ke dashboard jika seluruh pemeriksaan berhasil.

### 6.2 Login Super Admin

Super Admin menggunakan halaman login dashboard.

Setelah autentikasi berhasil:

1. Sistem mengambil profil.
2. Sistem memeriksa `system_role`.
3. Jika `super_admin`, pengguna diarahkan ke Super Admin Dashboard.
4. Jika bukan Super Admin, akses ditolak.

### 6.3 Login Gagal

Login dapat gagal karena:

- Email tidak ditemukan.
- Password salah.
- Akun belum diverifikasi.
- Akun dinonaktifkan.
- Session tidak valid.
- Koneksi bermasalah.

Pesan kesalahan harus informatif tetapi tidak membocorkan informasi sensitif.

Hindari membedakan secara berlebihan apakah email tertentu terdaftar atau tidak pada tampilan publik.

## 7. Session Management

Supabase Auth bertanggung jawab terhadap session.

Ketentuan:

- Gunakan satu Supabase client.
- Gunakan session dari Supabase Auth.
- Jangan menyimpan password dalam localStorage.
- Jangan membuat mekanisme token sendiri.
- Jangan mengandalkan role yang disimpan di state frontend sebagai sumber otorisasi.
- Periksa session saat aplikasi dimuat.
- Tangani refresh token dan perubahan session.
- Bersihkan state pengguna saat logout.
- Jangan menyimpan informasi sensitif secara sembarangan.

### 7.1 Auth State Listener

Gunakan `onAuthStateChange` untuk mengetahui perubahan status autentikasi.

Listener harus:

- Didaftarkan satu kali pada provider atau lapisan autentikasi utama.
- Memperbarui state autentikasi aplikasi.
- Menangani login, logout, dan refresh session.
- Dilepas saat komponen pemilik listener dibongkar.

Hindari membuat listener yang sama pada banyak halaman.

### 7.2 Auth Context

Gunakan Auth Provider untuk menyediakan informasi autentikasi.

Data yang dapat disediakan:

- `user`
- `session`
- `profile`
- `isAuthenticated`
- `isLoading`
- `signIn`
- `signOut`
- `refreshProfile`

Jangan menjadikan Auth Context sebagai tempat menyimpan seluruh data organizer dan turnamen.

Data fitur tetap dikelola oleh hook dan service masing-masing.

## 8. Logout

Alur logout:

1. Pengguna menekan tombol logout.
2. Sistem menjalankan `supabase.auth.signOut()`.
3. Session dihapus sesuai perilaku Supabase Auth.
4. State autentikasi dibersihkan.
5. Pengguna diarahkan ke halaman login.
6. Halaman dashboard tidak boleh tetap dapat digunakan menggunakan state lama.

Jika logout gagal, tampilkan pesan yang sesuai dan jangan mengklaim pengguna telah logout sebelum statusnya dipastikan.

## 9. Forgot Password dan Reset Password

MVP menyediakan fitur lupa password.

Alur:

1. Pengguna membuka halaman Forgot Password.
2. Mengisi email.
3. Sistem mengirim permintaan reset password melalui Supabase Auth.
4. Pengguna menerima tautan reset sesuai konfigurasi email.
5. Pengguna membuka halaman reset password.
6. Pengguna memasukkan password baru.
7. Sistem memperbarui password melalui Supabase Auth.
8. Pengguna dapat login kembali.

Ketentuan password:

- Gunakan aturan validasi yang konsisten.
- Terapkan kebijakan panjang dan kompleksitas yang ditetapkan proyek.
- Jangan menyimpan password di database aplikasi.
- Jangan mencatat password dalam log.

## 10. Protected Routes

Routing aplikasi dibagi berdasarkan kategori akses.

Contoh struktur:

```text
/
├── /login
├── /forgot-password
├── /reset-password
│
├── /super-admin
│   ├── /dashboard
│   ├── /organizers
│   ├── /organizers/create
│   └── /subscriptions
│
├── /organizer
│   ├── /dashboard
│   ├── /tournaments
│   ├── /teams
│   ├── /players
│   ├── /roster
│   ├── /competitions
│   └── /matches
│
└── /public
    └── /tournament
```

Path final dapat disesuaikan dalam dokumen routing.

### 10.1 Auth Guard

Auth Guard memeriksa:

- Apakah pengguna memiliki session.
- Apakah profil sudah tersedia.
- Apakah pengguna memiliki akses ke area dashboard.

Jika belum login, arahkan ke halaman login.

### 10.2 Role Guard

Role Guard memeriksa role pengguna.

Contoh:

- Super Admin hanya masuk area Super Admin.
- Organizer hanya masuk area Organizer.
- Public Visitor hanya masuk halaman publik.

Jangan hanya menyembunyikan menu berdasarkan role.

### 10.3 Subscription Guard

Organizer harus melewati pemeriksaan masa aktif.

Jika masa sewa berakhir:

- Pengguna tetap dapat login.
- Dashboard menampilkan informasi bahwa masa sewa telah berakhir.
- Operasi pengelolaan turnamen diblokir.
- Pengguna dapat melihat informasi status akun sesuai kebijakan.
- Perpanjangan hanya dapat dilakukan Super Admin.

Jika organizer disuspend, operasi pengelolaan juga harus diblokir.

Pemeriksaan utama harus tetap berada pada backend/database.

### 10.4 Loading State

Selama proses pemeriksaan autentikasi:

- Tampilkan loading screen.
- Jangan menampilkan halaman dashboard sebelum pemeriksaan selesai.
- Hindari redirect sebelum status session diketahui.

## 11. Authorization di Database

Frontend hanya membantu navigasi dan pengalaman pengguna.

Database tetap menjadi lapisan otorisasi utama.

Setiap query harus mengikuti RLS.

### 11.1 Organizer Authorization

Pengguna hanya dapat mengakses data organizer jika:

1. Pengguna telah login.
2. Pengguna terdaftar sebagai anggota organizer.
3. Keanggotaan masih aktif.
4. Organizer tidak disuspend.
5. Masa sewa masih berlaku untuk operasi pengelolaan.

### 11.2 Super Admin Authorization

Super Admin harus diverifikasi melalui data role yang terpercaya.

Jangan menerima nilai `system_role` dari request frontend sebagai bukti otorisasi.

Perubahan role Super Admin harus dibatasi pada proses administratif khusus.

### 11.3 Public Authorization

Public Visitor hanya dapat membaca data yang dipublikasikan.

Data publik sebaiknya disediakan melalui query atau view yang secara eksplisit memilih kolom aman.

Jangan memberikan akses SELECT ke seluruh tabel hanya karena sebuah turnamen berstatus published.

## 12. Pengecekan Status Akun

Pemeriksaan akses organizer harus mempertimbangkan:

| Kondisi                                     | Hasil                           |
| ------------------------------------------- | ------------------------------- |
| Organizer aktif dan subscription berlaku    | Akses pengelolaan diizinkan     |
| Organizer aktif tetapi subscription expired | Pengelolaan ditolak             |
| Organizer disuspend                         | Pengelolaan ditolak             |
| Keanggotaan nonaktif                        | Akses organizer ditolak         |
| User tidak terdaftar sebagai anggota        | Akses ditolak                   |
| User Super Admin valid                      | Akses administratif sesuai role |

Status kedaluwarsa harus dihitung menggunakan waktu database, bukan hanya jam perangkat pengguna.

## 13. Keamanan Authentication

Ketentuan wajib:

1. Gunakan Supabase Auth.
2. Jangan menyimpan password sendiri.
3. Jangan menyimpan token sensitif dalam kode.
4. Jangan menempatkan Service Role Key di frontend.
5. Gunakan environment variables.
6. Aktifkan RLS.
7. Verifikasi role pada backend/database.
8. Lindungi endpoint administratif.
9. Batasi proses pembuatan akun.
10. Catat aktivitas sensitif dalam audit log.
11. Terapkan konfigurasi redirect URL yang benar.
12. Gunakan HTTPS pada deployment produksi.
13. Tangani session yang kedaluwarsa.
14. Hindari membocorkan informasi internal dalam pesan error.

### 13.1 Environment Variables

Contoh variabel frontend:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Catatan:

- Variabel dengan prefix `VITE_` dapat diakses oleh browser.
- Supabase anon/publishable key bukan pengganti RLS.
- Jangan pernah menaruh Service Role Key dengan prefix `VITE_`.

Secret backend hanya disimpan pada environment Edge Function atau backend terpercaya.

## 14. Struktur Folder Authentication

Struktur awal:

```text
src/
├── app/
│   ├── providers/
│   │   └── AuthProvider.jsx
│   │
│   └── router/
│       ├── AppRouter.jsx
│       ├── AuthGuard.jsx
│       ├── RoleGuard.jsx
│       └── SubscriptionGuard.jsx
│
├── features/
│   └── auth/
│       ├── components/
│       │   ├── LoginForm.jsx
│       │   └── ForgotPasswordForm.jsx
│       │
│       ├── hooks/
│       │   └── useAuth.js
│       │
│       ├── pages/
│       │   ├── LoginPage.jsx
│       │   ├── ForgotPasswordPage.jsx
│       │   └── ResetPasswordPage.jsx
│       │
│       ├── services/
│       │   └── authService.js
│       │
│       └── schemas/
│           └── authSchema.js
│
└── lib/
    └── supabase.js
```

Buat file hanya ketika diperlukan. Jangan membuat seluruh file sekaligus jika belum ada implementasi yang membutuhkannya.

## 15. Service Authentication

`authService.js` bertanggung jawab terhadap operasi Supabase Auth.

Fungsi yang direncanakan:

```javascript
signInWithEmail(email, password);

signOut();

getCurrentSession();

getCurrentUser();

sendPasswordReset(email);

updatePassword(newPassword);
```

Operasi pembuatan akun Organizer oleh Super Admin tidak ditempatkan sebagai fungsi admin langsung di frontend.

Operasi tersebut harus melewati backend terpercaya.

## 16. Alur Authentication Utama

### 16.1 Login Organizer

```text
Open Login
    |
    v
Input Email & Password
    |
    v
Validate Form
    |
    v
Supabase Auth Login
    |
    v
Get User Profile
    |
    v
Check Organizer Membership
    |
    v
Check Organizer Status
    |
    v
Check Subscription
    |
    v
Open Organizer Dashboard
```

### 16.2 Login Super Admin

```text
Open Login
    |
    v
Input Credentials
    |
    v
Supabase Auth Login
    |
    v
Get Profile
    |
    v
Check system_role
    |
    +---- Super Admin ----> Super Admin Dashboard
    |
    +---- Other Role -----> Access Denied
```

### 16.3 Expired Subscription

```text
Organizer Login
    |
    v
Supabase Auth Success
    |
    v
Check Subscription
    |
    v
Expired
    |
    v
Show Expired Account Page
    |
    v
Block Management Operations
```

## 17. Audit Aktivitas Authentication

Aktivitas berikut perlu dicatat sesuai kebutuhan:

- Pembuatan akun Organizer.
- Aktivasi akun.
- Penonaktifan akun.
- Perubahan role.
- Perubahan keanggotaan.
- Perpanjangan subscription.
- Suspend organizer.
- Tindakan administratif sensitif.

Login dan logout dapat dipantau melalui mekanisme log yang tersedia. Jangan menyimpan password, token, atau secret dalam audit log.

## 18. Testing Authentication dan Authorization

Pengujian wajib:

| Skenario                                   | Hasil                        |
| ------------------------------------------ | ---------------------------- |
| Login dengan kredensial valid              | Berhasil                     |
| Login dengan password salah                | Ditolak                      |
| Login tanpa email                          | Validasi gagal               |
| Organizer mengakses route Super Admin      | Ditolak                      |
| Super Admin mengakses dashboard admin      | Diizinkan                    |
| Organizer mengakses data organizer sendiri | Diizinkan                    |
| Organizer mengakses data organizer lain    | Ditolak                      |
| User tanpa session membuka dashboard       | Dialihkan ke login           |
| Session kedaluwarsa                        | Akses terlindungi dihentikan |
| Subscription expired                       | Pengelolaan ditolak          |
| Organizer suspended                        | Pengelolaan ditolak          |
| Public membuka turnamen published          | Diizinkan                    |
| Public membuka turnamen private            | Ditolak                      |
| User biasa mencoba membuat akun Organizer  | Ditolak                      |
| Frontend mengubah role sendiri             | Ditolak                      |

Pengujian harus mencakup frontend, backend, dan RLS.

## 19. Definition of Done

Sistem authentication dinyatakan selesai apabila:

- [ ] Supabase Auth terhubung.
- [ ] Login berjalan.
- [ ] Logout berjalan.
- [ ] Session dikelola dengan benar.
- [ ] Profile pengguna tersedia.
- [ ] Pembuatan akun Organizer hanya melalui Super Admin.
- [ ] Role dapat diverifikasi dengan aman.
- [ ] Protected routes berfungsi.
- [ ] Subscription guard berfungsi.
- [ ] RLS membatasi akses data.
- [ ] Public access hanya membaca data publik.
- [ ] Forgot password berjalan sesuai konfigurasi.
- [ ] Secret tidak terekspos di frontend.
- [ ] Pengujian authorization berhasil.

## 20. Aturan Final

Authentication dan authorization bukan hanya proses login.

Sistem harus memastikan bahwa setiap pengguna hanya dapat melakukan tindakan sesuai identitas, role, keanggotaan, status organizer, dan masa sewanya.

**Prinsip final: Berhasil login tidak otomatis berarti memiliki izin mengakses seluruh data atau fitur TarkamPro.**
