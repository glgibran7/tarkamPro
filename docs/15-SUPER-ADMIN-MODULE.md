# 15 — SUPER ADMIN MODULE

**Project:** TarkamPro  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan spesifikasi Super Admin Module TarkamPro.

Super Admin Module merupakan pusat pengelolaan platform SaaS yang digunakan oleh pemilik atau administrator utama TarkamPro.

Super Admin memiliki tanggung jawab:

- Mengelola akun Organizer.
- Membuat akun Organizer.
- Mengatur masa sewa platform.
- Mengaktifkan dan menangguhkan akun Organizer.
- Memperpanjang masa sewa.
- Melihat daftar Organizer.
- Memantau turnamen yang dikelola Organizer.
- Melihat status langganan atau sewa.
- Melihat aktivitas platform.
- Mengelola pengaturan administratif.
- Memantau penggunaan layanan.

Modul ini tidak bertanggung jawab mengelola pertandingan sehari-hari milik Organizer.

## 2. Prinsip Pengelolaan Platform

TarkamPro menggunakan model penyewaan manual pada MVP.

Artinya:

1. Organizer tidak dapat mendaftar secara bebas.
2. Super Admin membuat akun Organizer.
3. Super Admin menentukan masa berlaku layanan.
4. Super Admin mengaktifkan akun setelah proses administratif selesai.
5. Organizer menggunakan akun untuk mengelola turnamen.
6. Super Admin dapat memperpanjang atau menangguhkan akses.
7. Semua tindakan administratif harus tercatat.

MVP tidak menggunakan payment gateway otomatis.

Pembayaran dan verifikasi penyewaan dilakukan di luar sistem, kemudian dicatat oleh Super Admin.

## 3. Hak Akses Super Admin

Super Admin memiliki role sistem:

`super_admin`

Role ini disimpan pada `profiles.system_role`.

Ketentuan:

- Role Super Admin tidak boleh dapat diubah sendiri oleh pengguna.
- Organizer tidak boleh mengubah role menjadi Super Admin.
- Pembuatan Super Admin tambahan harus melalui prosedur bootstrap atau administratif yang aman.
- Perubahan role harus diaudit.
- Tidak boleh ada pendaftaran Super Admin publik.

Akses Super Admin tidak boleh hanya didasarkan pada nilai role yang dikirim frontend.

Backend dan RLS harus memverifikasi kewenangan.

## 4. Dashboard Super Admin

Dashboard menjadi halaman utama setelah Super Admin login.

### 4.1 Ringkasan Statistik

Dashboard menampilkan:

| Statistik           | Keterangan                                                                |
| ------------------- | ------------------------------------------------------------------------- |
| Total Organizer     | Jumlah Organizer terdaftar                                                |
| Active Organizer    | Organizer aktif                                                           |
| Suspended Organizer | Organizer ditangguhkan                                                    |
| Expired Organizer   | Organizer yang masa sewanya berakhir                                      |
| Total Tournament    | Jumlah turnamen                                                           |
| Active Tournament   | Turnamen yang sedang berjalan                                             |
| Total Revenue       | Pemasukan yang dicatat secara manual jika modul pencatatan sudah tersedia |
| Expiring Soon       | Organizer yang masa sewanya segera berakhir                               |

Statistik keuangan tidak boleh menampilkan angka yang tidak memiliki sumber transaksi yang tercatat.

Jika fitur pencatatan pembayaran belum tersedia, bagian pendapatan dapat ditunda.

### 4.2 Dashboard Sections

Bagian dashboard:

1. Overview.
2. Organizer Statistics.
3. Subscription Overview.
4. Recent Activities.
5. Expiring Organizer.
6. Tournament Overview.

### 4.3 Recent Activities

Menampilkan aktivitas administratif terbaru, misalnya:

- Organizer dibuat.
- Masa sewa diperpanjang.
- Organizer diaktifkan.
- Organizer ditangguhkan.
- Organizer dihapus atau diarsipkan sesuai kebijakan.

Aktivitas harus berasal dari audit log.

## 5. Organizer Management

### 5.1 Daftar Organizer

Super Admin dapat melihat seluruh Organizer.

Kolom tabel:

| Kolom        | Keterangan         |
| ------------ | ------------------ |
| Organizer    | Nama Organizer     |
| Email        | Email akun         |
| Status       | Status akun        |
| Subscription | Status masa sewa   |
| Start Date   | Tanggal mulai      |
| Expiry Date  | Tanggal berakhir   |
| Tournaments  | Jumlah turnamen    |
| Actions      | Aksi administratif |

Fitur:

- Pencarian.
- Filter status.
- Filter masa sewa.
- Pengurutan.
- Pagination.
- Halaman detail Organizer.

### 5.2 Pembuatan Organizer

Super Admin dapat membuat akun Organizer.

Data yang dibutuhkan:

- Nama Organizer.
- Nama pemilik atau penanggung jawab.
- Email.
- Nomor kontak jika diperlukan.
- Nama organisasi atau komunitas jika tersedia.
- Masa berlaku sewa.
- Catatan administratif.

Proses pembuatan:

1. Super Admin membuka halaman tambah Organizer.
2. Mengisi data Organizer.
3. Memasukkan email.
4. Menentukan masa berlaku sewa.
5. Sistem memvalidasi data.
6. Backend membuat akun melalui Supabase Auth.
7. Sistem membuat atau menghubungkan profil pengguna.
8. Sistem membuat data Organizer.
9. Sistem membuat keanggotaan Organizer.
10. Sistem membuat data masa sewa.
11. Sistem mencatat audit log.
12. Organizer menerima instruksi aktivasi atau pengaturan password.

Pembuatan akun harus menggunakan backend tepercaya atau Supabase Edge Function.

**Service Role Key tidak boleh digunakan di frontend.**

### 5.3 Pengaturan Password

MVP dapat menggunakan alur undangan atau password reset melalui Supabase Auth.

Ketentuan:

- Jangan menyimpan password dalam tabel aplikasi.
- Jangan mengirim password dalam audit log.
- Jangan menampilkan password pengguna kepada Super Admin.
- Gunakan mekanisme aman untuk aktivasi akun.
- Jangan mengirim kredensial melalui URL yang tidak aman.

### 5.4 Detail Organizer

Halaman detail menampilkan:

- Informasi Organizer.
- Informasi akun.
- Status akun.
- Masa sewa.
- Riwayat perpanjangan.
- Daftar turnamen.
- Aktivitas administratif.
- Catatan internal.

Data kontak dan informasi pribadi hanya dapat diakses oleh pengguna yang berwenang.

### 5.5 Update Organizer

Super Admin dapat mengubah informasi administratif seperti:

- Nama Organizer.
- Nama penanggung jawab.
- Kontak.
- Informasi organisasi.
- Catatan internal.

Perubahan harus tercatat pada audit log.

Perubahan email autentikasi harus melalui prosedur Supabase Auth yang sesuai, bukan sekadar mengubah kolom profil.

## 6. Subscription Management

### 6.1 Model Sewa

TarkamPro menggunakan sistem masa sewa manual.

Setiap Organizer memiliki data subscription yang menentukan masa akses layanan.

Tabel utama:

`organizer_subscriptions`

Data konseptual:

| Field        | Keterangan          |
| ------------ | ------------------- |
| id           | UUID                |
| organizer_id | Organizer           |
| starts_at    | Waktu mulai         |
| expires_at   | Waktu berakhir      |
| status       | Status masa sewa    |
| created_by   | Super Admin pembuat |
| created_at   | Waktu dibuat        |
| updated_at   | Waktu diperbarui    |

### 6.2 Status Subscription

Status:

| Status    | Keterangan             |
| --------- | ---------------------- |
| pending   | Belum diaktifkan       |
| active    | Masa sewa aktif        |
| expired   | Masa sewa berakhir     |
| suspended | Masa sewa ditangguhkan |
| cancelled | Dibatalkan             |

Status harus ditentukan berdasarkan kondisi dan tindakan administratif.

Masa sewa yang melewati `expires_at` tidak boleh tetap memberikan akses pengelolaan meskipun status database belum diperbarui.

Validasi akses harus memeriksa waktu kedaluwarsa secara langsung.

### 6.3 Aktivasi Subscription

Proses:

1. Super Admin membuka detail Organizer.
2. Memilih aktivasi atau pembuatan masa sewa.
3. Menentukan tanggal mulai.
4. Menentukan tanggal berakhir.
5. Sistem memvalidasi rentang waktu.
6. Backend menyimpan subscription.
7. Status Organizer diperbarui jika memenuhi ketentuan.
8. Audit log dibuat.

### 6.4 Perpanjangan Masa Sewa

Super Admin dapat memperpanjang masa sewa.

Contoh:

- Masa sewa berakhir: 31 Desember.
- Perpanjangan: 30 hari.
- Masa sewa baru mengikuti aturan perhitungan yang ditentukan.

Ketentuan:

- Jangan menghapus riwayat subscription sebelumnya.
- Simpan catatan perpanjangan.
- Simpan tanggal sebelum dan sesudah perubahan.
- Catat alasan atau referensi pembayaran jika tersedia.
- Hindari membuat dua subscription aktif yang bertentangan.

Untuk MVP, masa sewa sebaiknya memiliki satu status akses efektif yang jelas bagi setiap Organizer.

### 6.5 Penangguhan Subscription

Super Admin dapat menangguhkan layanan.

Ketika ditangguhkan:

- Organizer tidak dapat melakukan perubahan data operasional.
- Organizer tidak dapat membuat turnamen baru.
- Organizer tidak dapat mengubah tim atau pemain.
- Organizer tidak dapat mengelola pertandingan.
- Akses untuk melihat informasi akun dan status masa sewa dapat tetap diizinkan.

Kebijakan halaman publik turnamen saat Organizer ditangguhkan harus ditentukan secara terpisah.

Rekomendasi awal: data publik yang sudah dipublikasikan dapat tetap dibaca, kecuali ada alasan administratif atau keamanan untuk menonaktifkannya.

### 6.6 Masa Sewa Berakhir

Ketika masa sewa berakhir:

- Akses pengelolaan Organizer diblokir.
- Data Organizer tidak dihapus.
- Data turnamen tidak dihapus.
- Data pertandingan tidak dihapus.
- Data publik mengikuti kebijakan publikasi.
- Organizer dapat memperpanjang masa sewa melalui Super Admin.

Tidak boleh menggunakan cascade delete untuk menghapus seluruh data Organizer karena subscription berakhir.

## 7. Organizer Account Status

Status akun Organizer harus dibedakan dari status subscription.

Status akun:

- active.
- suspended.
- archived.

Status subscription:

- pending.
- active.
- expired.
- suspended.
- cancelled.

Contoh:

Organizer dapat memiliki akun `active`, tetapi subscription `expired`.

Akses operasional tetap harus ditolak karena masa sewanya berakhir.

Sebaliknya, Organizer dengan subscription `active` tetapi akun `suspended` tetap tidak boleh mengelola turnamen.

Akses efektif harus memeriksa kedua kondisi tersebut.

## 8. Tournament Monitoring

Super Admin dapat memantau seluruh turnamen pada platform.

Data yang ditampilkan:

- Nama turnamen.
- Organizer.
- Status turnamen.
- Format kompetisi.
- Jumlah tim.
- Jumlah pertandingan.
- Tanggal pelaksanaan.
- Status publikasi.

Fitur:

- Pencarian turnamen.
- Filter Organizer.
- Filter status.
- Filter tanggal.
- Detail turnamen dalam mode pengawasan.

Super Admin tidak boleh secara otomatis mengambil alih kepemilikan data Organizer.

Tindakan administratif terhadap turnamen harus memiliki kewenangan eksplisit dan audit.

## 9. Platform Activity Monitoring

Super Admin dapat melihat aktivitas penting platform.

Contoh:

- Organizer dibuat.
- Login administratif.
- Subscription diperpanjang.
- Subscription ditangguhkan.
- Turnamen dibuat.
- Turnamen dipublikasikan.
- Perubahan status penting.

Gunakan `audit_logs` sebagai sumber utama.

Jangan membuat sistem logging duplikat tanpa kebutuhan yang jelas.

## 10. Manual Payment Record

MVP tidak menggunakan payment gateway otomatis.

Namun Super Admin dapat membutuhkan catatan pembayaran manual.

Fitur pencatatan pembayaran dapat menjadi bagian pengembangan MVP lanjutan jika dibutuhkan.

Data konseptual:

| Field            | Keterangan                   |
| ---------------- | ---------------------------- |
| id               | UUID                         |
| organizer_id     | Organizer                    |
| subscription_id  | Masa sewa terkait            |
| amount           | Nominal pembayaran           |
| payment_date     | Tanggal pembayaran           |
| payment_method   | Metode pembayaran            |
| reference_number | Referensi transaksi jika ada |
| notes            | Catatan                      |
| recorded_by      | Super Admin                  |

Ketentuan:

- Catatan pembayaran tidak otomatis membuktikan pembayaran berhasil tanpa verifikasi.
- Data pembayaran hanya dapat diakses pihak berwenang.
- Jangan menyimpan informasi kartu atau kredensial pembayaran.
- Pencatatan pembayaran harus memiliki audit.

Jika fitur ini belum diperlukan untuk MVP, simpan sebagai pengembangan berikutnya dan jangan membangun payment gateway.

## 11. Super Admin Navigation

Menu utama:

```text
Super Admin
├── Dashboard
├── Organizers
│   ├── All Organizers
│   ├── Add Organizer
│   └── Organizer Detail
├── Subscriptions
│   ├── Active
│   ├── Expiring Soon
│   ├── Expired
│   └── Suspended
├── Tournaments
├── Activity Logs
└── Settings
```

Navigasi harus konsisten dengan UI/UX TarkamPro.

## 12. Database Mapping

Tabel utama:

| Tabel                   | Fungsi                        |
| ----------------------- | ----------------------------- |
| profiles                | Profil akun                   |
| organizers              | Data Organizer                |
| organizer_members       | Relasi pengguna dan Organizer |
| organizer_subscriptions | Masa sewa                     |
| tournaments             | Data turnamen                 |
| audit_logs              | Aktivitas administratif       |

Jika pembayaran manual diterapkan, tabel pembayaran dibuat melalui migration tersendiri.

Ketentuan:

- Setiap Organizer memiliki identitas unik.
- Hubungan pengguna dan Organizer harus valid.
- Subscription memiliki relasi yang benar.
- Perubahan subscription harus memiliki histori.
- RLS harus membatasi akses.
- Data Super Admin harus terlindungi.

Detail database mengikuti `05-DATABASE-DESIGN.md`.

## 13. Backend dan Security

Operasi Super Admin merupakan operasi dengan tingkat kewenangan tinggi.

Ketentuan:

1. Verifikasi role di backend.
2. Verifikasi identitas pengguna.
3. Jangan percaya role yang dikirim frontend.
4. Service Role Key hanya berada di backend.
5. Setiap tindakan administratif harus dicatat.
6. Jangan mengizinkan Organizer mengakses data Organizer lain.
7. Jangan menyediakan endpoint pembuatan Super Admin publik.
8. Terapkan pembatasan akses terhadap data sensitif.
9. Gunakan validasi input.
10. Gunakan transaksi untuk operasi yang melibatkan beberapa tabel.

Supabase Service Role dapat melewati RLS. Karena itu, setiap Edge Function yang menggunakannya wajib memvalidasi aktor, role, dan objek yang diakses secara eksplisit.

## 14. Subscription Access Guard

Sistem harus memiliki pemeriksaan akses terpusat.

Akses Organizer diberikan apabila:

- Akun Organizer aktif.
- Subscription aktif.
- Waktu saat ini belum melewati masa berakhir.
- Pengguna memiliki keanggotaan Organizer yang valid.

Pemeriksaan harus dilakukan:

- Pada route guard frontend untuk pengalaman pengguna.
- Pada service/backend untuk otorisasi.
- Pada RLS atau database function untuk operasi database.

Frontend guard bukan mekanisme keamanan utama.

## 15. Struktur Folder Frontend

```text
src/
└── features/
    └── super-admin/
        ├── components/
        │   ├── admin-stat-card.jsx
        │   ├── organizer-table.jsx
        │   ├── organizer-form.jsx
        │   ├── subscription-badge.jsx
        │   ├── subscription-form.jsx
        │   └── activity-table.jsx
        ├── hooks/
        │   ├── use-admin-dashboard.js
        │   ├── use-organizers.js
        │   └── use-subscriptions.js
        ├── schemas/
        │   ├── organizer.schema.js
        │   └── subscription.schema.js
        ├── services/
        │   ├── admin-dashboard.service.js
        │   ├── organizer-admin.service.js
        │   └── subscription-admin.service.js
        └── pages/
            ├── admin-dashboard-page.jsx
            ├── organizers-page.jsx
            ├── organizer-detail-page.jsx
            ├── subscriptions-page.jsx
            ├── tournaments-monitor-page.jsx
            └── activity-logs-page.jsx
```

Operasi pembuatan akun dan administrasi sensitif dijalankan melalui backend/Edge Function.

## 16. UI/UX Guidelines

Dashboard Super Admin menggunakan gaya visual yang sama dengan TarkamPro.

### Dashboard

Menampilkan:

- Statistik Organizer.
- Statistik subscription.
- Organizer yang mendekati kedaluwarsa.
- Aktivitas terbaru.
- Ringkasan turnamen.

### Organizer Management

Gunakan tabel dengan:

- Pencarian.
- Filter.
- Pagination.
- Status badge.
- Action menu.

### Subscription Management

Tampilkan:

- Tanggal mulai.
- Tanggal berakhir.
- Sisa masa sewa.
- Status.
- Riwayat perpanjangan.

Gunakan konfirmasi sebelum:

- Menangguhkan Organizer.
- Mengaktifkan kembali Organizer.
- Mengakhiri masa sewa.
- Melakukan perubahan masa sewa.

Seluruh UI mengikuti `08-UI-UX-GUIDELINES.md`.

## 17. Testing dan Acceptance Criteria

### Organizer

- [ ] Super Admin dapat membuat Organizer.
- [ ] Akun Organizer dibuat melalui backend tepercaya.
- [ ] Organizer tidak dapat membuat akun Super Admin.
- [ ] Organizer hanya dapat mengakses datanya sendiri.
- [ ] Super Admin dapat melihat daftar Organizer.
- [ ] Super Admin dapat memperbarui informasi Organizer.

### Subscription

- [ ] Masa sewa dapat dibuat.
- [ ] Masa sewa dapat diperpanjang.
- [ ] Masa sewa dapat ditangguhkan.
- [ ] Masa sewa yang kedaluwarsa memblokir akses operasional.
- [ ] Riwayat masa sewa tetap tersimpan.
- [ ] Status akun dan subscription tidak tertukar.

### Monitoring

- [ ] Dashboard menampilkan statistik yang bersumber dari data nyata.
- [ ] Super Admin dapat memantau turnamen.
- [ ] Aktivitas administratif tercatat.
- [ ] Data Organizer tidak tercampur.

### Security

- [ ] Route Super Admin terlindungi.
- [ ] Backend memverifikasi role.
- [ ] Service Role Key tidak terekspos.
- [ ] RLS berjalan.
- [ ] Tindakan administratif memiliki audit log.
- [ ] Akses tidak sah ditolak.

## 18. Panduan untuk AI Coding Agent

Sebelum mengerjakan modul:

1. Baca `00-PROJECT-MASTER.md`.
2. Baca dokumen ini.
3. Baca `05-DATABASE-DESIGN.md`.
4. Baca `06-AUTHENTICATION-AUTHORIZATION.md`.
5. Baca `07-MULTI-TENANCY-SECURITY.md`.
6. Baca `18-SUBSCRIPTION-MANAGEMENT.md`.
7. Periksa file auth, database migration, dan service yang berkaitan langsung.

Aturan wajib:

- Jangan membuat pendaftaran Organizer publik.
- Jangan menempatkan Service Role Key di frontend.
- Jangan memberikan akses hanya berdasarkan frontend.
- Jangan menghapus data Organizer karena subscription berakhir.
- Jangan mencampur status akun dan status subscription.
- Jangan membuat operasi administratif tanpa audit.
- Jangan membuat satu file terlalu panjang.
- Jangan membuat fitur payment gateway pada MVP tanpa keputusan baru.

Jika ada keputusan bisnis yang belum ditetapkan, gunakan TBD dan jangan mengarang kebijakan.

Setiap perubahan harus memiliki pengujian dan pembaruan dokumentasi yang relevan.

## 19. Definition of Done

Super Admin Module dinyatakan selesai apabila:

- Dashboard dapat menampilkan data platform.
- Organizer dapat dibuat dan dikelola.
- Masa sewa dapat dibuat dan diperpanjang.
- Organizer dapat diaktifkan dan ditangguhkan.
- Subscription expiry berjalan.
- Monitoring turnamen tersedia.
- Activity logs berjalan.
- Keamanan backend dan RLS telah diuji.
- Data historis tetap terjaga.
- Dokumentasi dan changelog diperbarui.

---

**Dokumen terkait:**

- `00-PROJECT-MASTER.md`
- `05-DATABASE-DESIGN.md`
- `06-AUTHENTICATION-AUTHORIZATION.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `08-UI-UX-GUIDELINES.md`
- `16-ORGANIZER-MODULE.md`
- `18-SUBSCRIPTION-MANAGEMENT.md`
