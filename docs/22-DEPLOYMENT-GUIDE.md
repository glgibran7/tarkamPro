# 22 — DEPLOYMENT GUIDE

**Project:** TarkamPro  
**Document:** Deployment Guide  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan

Dokumen ini menetapkan prosedur deployment TarkamPro dari development hingga production.

Tujuannya:

1. Memastikan aplikasi dapat dijalankan pada lingkungan production.
2. Menjaga keamanan konfigurasi dan credential.
3. Mengatur domain utama dan subdomain turnamen.
4. Mengatur koneksi frontend dengan Supabase.
5. Menjalankan database migration secara terkontrol.
6. Menyiapkan prosedur backup dan pemulihan.
7. Mengurangi risiko kegagalan ketika aplikasi diperbarui.
8. Menyediakan panduan operasional setelah peluncuran.

Dokumen ini mengikuti keputusan pada:

- `02-TECH-STACK.md`
- `03-ARCHITECTURE.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `09-ROUTING-AND-PUBLIC-PAGES.md`
- `20-IMPLEMENTATION-ROADMAP.md`
- `21-TESTING-AND-QUALITY.md`

---

## 2. Arsitektur Deployment

TarkamPro menggunakan arsitektur frontend dan backend terpisah.

```text
                    INTERNET
                       |
                       v
              TARKAMPRO DOMAIN
                       |
             +---------+---------+
             |                   |
             v                   v
       MAIN WEBSITE        PUBLIC SUBDOMAINS
       tarkampro.com       *.tarkampro.com
             |                   |
             +---------+---------+
                       |
                       v
                FRONTEND HOSTING
                 React + Vite
                       |
                       v
                 SUPABASE CLOUD
             +---------+---------+
             |         |         |
             v         v         v
         PostgreSQL   Auth     Storage
             |
             v
          Realtime
             |
             v
        Edge Functions
```

### Komponen

| Komponen          | Fungsi                            |
| ----------------- | --------------------------------- |
| Domain            | Alamat utama TarkamPro            |
| Frontend Hosting  | Menjalankan aplikasi React + Vite |
| PostgreSQL        | Penyimpanan data                  |
| Supabase Auth     | Authentication                    |
| Supabase Storage  | Penyimpanan gambar dan file       |
| Supabase Realtime | Pembaruan data                    |
| Edge Functions    | Operasi backend tepercaya         |

### Keputusan

- Frontend di-host pada domain TarkamPro.
- Supabase menjadi backend.
- Website publik menggunakan subdomain per turnamen.
- Supabase Free Plan digunakan untuk MVP sesuai keputusan proyek.
- Penyedia hosting frontend belum ditentukan dan harus dipilih berdasarkan dukungan wildcard subdomain.

---

## 3. Environment Deployment

TarkamPro menggunakan pemisahan lingkungan.

### 3.1 Development

Digunakan untuk:

- Pengembangan fitur.
- Pengujian awal.
- Perbaikan bug.
- Eksperimen UI.
- Pengujian migration.

Contoh:

```text
localhost:5173
```

### 3.2 Testing / Staging

Digunakan untuk:

- Integration testing.
- E2E testing.
- Pemeriksaan hak akses.
- Pengujian subdomain.
- Validasi sebelum production.

Jika belum memungkinkan menggunakan proyek Supabase terpisah, gunakan Supabase Local Development untuk pengujian database.

### 3.3 Production

Digunakan oleh pengguna sebenarnya.

Contoh:

```text
https://tarkampro.com
https://nama-turnamen.tarkampro.com
```

### Aturan

- Jangan menggunakan database production untuk eksperimen.
- Jangan memasukkan data pengujian sembarangan ke production.
- Jangan menggunakan credential development di production.
- Perubahan production harus melalui proses yang terkontrol.

---

## 4. Persiapan Frontend

### 4.1 Build Production

Frontend dibangun menggunakan Vite.

Perintah umum:

```bash
npm install
npm run build
```

Hasil build secara default berada di:

```text
dist/
```

Folder `dist/` merupakan hasil build yang akan dipublikasikan oleh penyedia hosting.

### 4.2 Environment Variables

Variabel frontend:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Aturan:

- Gunakan URL proyek Supabase yang sesuai.
- Gunakan key publik yang memang diperuntukkan bagi frontend.
- Jangan menyimpan Service Role Key di frontend.
- Jangan memasukkan password database ke file frontend.
- Jangan melakukan commit file `.env` yang berisi credential.

### 4.3 Build Validation

Sebelum deployment:

1. Jalankan lint.
2. Jalankan unit test.
3. Jalankan test yang relevan.
4. Jalankan build.
5. Periksa hasil build.
6. Uji aplikasi melalui preview atau staging.

Build yang gagal tidak boleh dipublikasikan.

---

## 5. Persiapan Supabase Production

### 5.1 Project Configuration

Pastikan proyek Supabase memiliki:

- PostgreSQL aktif.
- Authentication aktif.
- Storage aktif jika digunakan.
- Realtime sesuai kebutuhan.
- Edge Functions jika digunakan.
- RLS pada tabel yang memerlukan perlindungan.

### 5.2 Authentication Configuration

Periksa:

- Site URL.
- Redirect URL.
- Password recovery URL.
- Email authentication.
- Konfigurasi SMTP jika dibutuhkan.
- Pengaturan session.

Sesuaikan redirect URL dengan domain production.

### 5.3 Database Migration

Semua perubahan struktur database harus menggunakan migration yang tersimpan di repository.

Contoh struktur:

```text
supabase/
├── config.toml
├── migrations/
│   ├── 202612060001_initial_schema.sql
│   ├── 202612060002_core_rls.sql
│   └── 202612060003_roster_rules.sql
└── functions/
```

Nama file di atas merupakan contoh format, bukan migration yang sudah tersedia.

### Aturan Migration

1. Migration harus ditinjau.
2. Migration diuji pada lingkungan lokal atau staging.
3. Perubahan production dilakukan secara terencana.
4. Migration tidak boleh menghapus data penting tanpa prosedur.
5. Perubahan schema harus disesuaikan dengan dokumen database.
6. Migration yang sudah diterapkan tidak boleh diedit sembarangan.

### 5.4 RLS Verification

Sebelum production, pastikan:

- RLS aktif pada tabel yang memerlukan isolasi.
- Policy sudah diuji.
- Organizer tidak dapat mengakses tenant lain.
- Pengunjung hanya membaca data publik.
- Service Role hanya digunakan pada backend tepercaya.

---

## 6. Konfigurasi Domain Utama

Domain utama TarkamPro menggunakan domain milik proyek.

Contoh:

```text
tarkampro.com
```

Domain digunakan untuk:

- Landing page.
- Login.
- Dashboard Super Admin.
- Dashboard Organizer.
- Halaman informasi produk.
- Dokumentasi publik jika diperlukan.

Penyedia domain dan hosting masih TBD.

### Persyaratan

Penyedia harus mendukung:

- Custom domain.
- HTTPS.
- Konfigurasi DNS.
- SPA fallback untuk React Router.
- Pengaturan environment variables.
- Deployment dari Git atau metode build yang setara.

---

## 7. Konfigurasi Wildcard Subdomain

Setiap turnamen dapat memiliki subdomain.

Contoh:

```text
tarkampro.com
turnamen-desa.tarkampro.com
liga-kemerdekaan.tarkampro.com
piala-kecamatan.tarkampro.com
```

### 7.1 Wildcard DNS

Tambahkan record DNS wildcard sesuai instruksi penyedia hosting.

Contoh konseptual:

```text
Type: CNAME
Name: *
Target: TARGET-HOSTING
```

Record tersebut hanya contoh. Nilai sebenarnya harus mengikuti instruksi penyedia hosting dan konfigurasi DNS domain.

### 7.2 Wildcard Hosting

Wildcard DNS saja tidak cukup.

Penyedia hosting harus menerima dan mengarahkan seluruh subdomain ke aplikasi TarkamPro.

Pastikan:

- Domain wildcard telah ditambahkan.
- Domain utama telah ditambahkan.
- Routing hostname berjalan.
- SPA fallback berjalan.
- SSL/TLS berlaku untuk subdomain.

### 7.3 SSL/TLS

Pastikan HTTPS aktif untuk:

```text
https://tarkampro.com
https://*.tarkampro.com
```

Jangan menganggap sertifikat untuk domain utama otomatis mencakup seluruh subdomain.

### 7.4 Hostname Resolver

Aplikasi harus membaca hostname untuk menentukan halaman yang ditampilkan.

Alur:

1. Pengunjung membuka domain.
2. Aplikasi membaca hostname.
3. Hostname dibandingkan dengan domain utama.
4. Jika hostname merupakan subdomain, aplikasi mencari pemetaan domain.
5. Sistem menemukan turnamen yang sesuai.
6. Sistem memeriksa status publikasi.
7. Website turnamen ditampilkan.

### 7.5 Validasi Subdomain

Subdomain harus:

- Unik secara global.
- Tidak menggunakan nama yang dipesan.
- Mengikuti format slug yang diizinkan.
- Terhubung ke satu turnamen yang valid.
- Tidak dapat digunakan untuk mengakses tenant lain.

Subdomain bukan mekanisme authorization.

---

## 8. Supabase dan Public Subdomain

Frontend menggunakan konfigurasi Supabase yang sama untuk domain utama dan subdomain.

Pemetaan turnamen dilakukan berdasarkan hostname dan data domain yang tersimpan.

Contoh:

```text
hostname:
nama-turnamen.tarkampro.com

lookup:
tournament_domains.subdomain

result:
tournament_id
```

### Aturan

- Hostname harus dinormalisasi.
- Jangan percaya nilai `tournament_id` dari URL tanpa validasi.
- Pastikan domain terdaftar dan aktif.
- Pastikan turnamen dipublikasikan.
- Public query hanya boleh mengambil data yang diizinkan.
- Jangan mengirim data privat Organizer ke halaman publik.

---

## 9. Deployment Edge Functions

Edge Functions digunakan untuk operasi backend yang membutuhkan kontrol khusus.

Contoh:

- Membuat akun Organizer.
- Operasi Super Admin.
- Validasi transaksi kompleks.
- Proses yang memerlukan credential backend.
- Operasi yang tidak boleh dijalankan langsung oleh frontend.

### Aturan

1. Secret disimpan pada konfigurasi backend.
2. Jangan mengirim Service Role Key ke browser.
3. Validasi token pemanggil.
4. Periksa role dan hak akses.
5. Periksa kepemilikan tenant.
6. Validasi seluruh input.
7. Catat operasi penting.
8. Gunakan transaksi database untuk perubahan yang memerlukan konsistensi.

Ingat bahwa Service Role dapat melewati RLS. Setiap operasi yang menggunakannya harus melakukan pemeriksaan otorisasi sendiri.

---

## 10. Storage Deployment

Supabase Storage digunakan untuk aset seperti:

- Logo Organizer.
- Logo turnamen.
- Logo tim.
- Foto pemain jika diizinkan.
- File pendukung yang memang dibutuhkan.

### Aturan

- Gunakan bucket sesuai kategori.
- Tetapkan batas ukuran file.
- Validasi MIME type.
- Hindari nama file yang dapat menyebabkan konflik.
- Atur policy upload dan read.
- File privat tidak boleh dipublikasikan melalui URL yang dapat diakses bebas.
- Gunakan signed URL untuk kebutuhan akses terbatas jika sesuai.

Contoh struktur konseptual:

```text
organizers/
  organizer-id/

tournaments/
  tournament-id/

teams/
  tournament-id/
  team-id/
```

Struktur final harus disesuaikan dengan kebijakan Storage dan RLS.

---

## 11. Deployment Realtime

Sebelum Realtime production:

1. Aktifkan fitur yang dibutuhkan.
2. Tentukan tabel dan event yang diperlukan.
3. Pastikan hak akses sesuai.
4. Batasi subscription berdasarkan kebutuhan.
5. Uji akses Organizer.
6. Uji akses publik.
7. Uji pemutusan koneksi.
8. Uji fallback polling.

Realtime tidak boleh menjadi satu-satunya sumber data.

Jika koneksi terputus, aplikasi harus dapat mengambil ulang data dari database melalui mekanisme yang sesuai.

---

## 12. CI/CD

**Status:** TBD.

Penyedia CI/CD belum ditetapkan.

Workflow yang disarankan:

```text
Developer Push
      |
      v
Git Repository
      |
      v
Install Dependencies
      |
      v
Lint and Format Check
      |
      v
Run Tests
      |
      v
Build Application
      |
      v
Review and Approval
      |
      v
Deploy to Hosting
```

### Aturan

- Jangan deploy perubahan yang gagal build.
- Jangan deploy migration yang belum diuji.
- Production deployment harus memiliki proses persetujuan.
- Simpan riwayat deployment.
- Hindari deployment langsung dari perubahan yang belum ditinjau.

---

## 13. Backup dan Recovery

Backup merupakan bagian wajib operasional.

### 13.1 Database

Siapkan:

- Export database berkala.
- Penyimpanan backup terpisah.
- Dokumentasi prosedur pemulihan.
- Pengujian pemulihan secara berkala.

Jangan mengandalkan asumsi bahwa Free Plan menyediakan seluruh kebutuhan backup dan point-in-time recovery.

### 13.2 Storage

Siapkan strategi penyimpanan salinan file penting.

Periksa apakah seluruh aset penting dapat dipulihkan setelah kehilangan atau penghapusan data.

### 13.3 Source Code

Source code disimpan di Git.

Pastikan:

- Repository dapat diakses oleh pihak berwenang.
- Branch utama terlindungi.
- Commit penting memiliki pesan jelas.
- Release dapat ditelusuri.

### 13.4 Recovery Procedure

Jika terjadi kegagalan:

1. Identifikasi sumber masalah.
2. Hentikan perubahan yang berisiko memperburuk kondisi.
3. Periksa integritas database.
4. Tentukan backup yang akan digunakan.
5. Pulihkan pada lingkungan yang aman.
6. Verifikasi relasi dan data.
7. Verifikasi RLS.
8. Uji fungsi utama.
9. Dokumentasikan kejadian.

---

## 14. Monitoring dan Operasional

Monitoring awal mencakup:

- Ketersediaan frontend.
- Ketersediaan Supabase.
- Error frontend.
- Error Edge Functions.
- Penggunaan database.
- Penggunaan Storage.
- Penggunaan bandwidth.
- Realtime connection.
- Status deployment.

### Logging

Log harus membantu menemukan masalah tanpa membocorkan:

- Password.
- Token autentikasi.
- Service Role Key.
- Informasi pribadi yang tidak diperlukan.
- Data sensitif pengguna.

### Alert

Jika memungkinkan, siapkan pemberitahuan untuk:

- Aplikasi tidak dapat diakses.
- Database bermasalah.
- Error backend meningkat.
- Resource mendekati batas.
- Kegagalan deployment.

Tool monitoring dan alerting masih TBD.

---

## 15. Security Checklist Production

### Frontend

- [ ] Tidak ada Service Role Key.
- [ ] Tidak ada password database.
- [ ] Environment variables benar.
- [ ] HTTPS aktif.
- [ ] Error tidak membocorkan detail internal.
- [ ] Route privat dilindungi.

### Supabase

- [ ] RLS aktif sesuai kebutuhan.
- [ ] Policy diuji.
- [ ] Authentication redirect benar.
- [ ] Edge Functions memvalidasi pemanggil.
- [ ] Service Role hanya berada di backend.
- [ ] Storage policy diuji.
- [ ] Realtime access diperiksa.

### Domain

- [ ] Domain utama aktif.
- [ ] Wildcard DNS benar.
- [ ] Wildcard hosting aktif.
- [ ] SSL/TLS aktif.
- [ ] SPA fallback aktif.
- [ ] Hostname resolver diuji.
- [ ] Subdomain tidak dapat digunakan untuk melewati authorization.

### Database

- [ ] Migration telah diuji.
- [ ] Constraint aktif.
- [ ] Indeks penting tersedia.
- [ ] Backup tersedia.
- [ ] Prosedur recovery terdokumentasi.
- [ ] Data production tidak digunakan untuk eksperimen.

---

## 16. Release Checklist

Sebelum setiap release:

### Persiapan

- [ ] Perubahan sudah ditinjau.
- [ ] Changelog diperbarui.
- [ ] Dokumen terkait diperbarui.
- [ ] Migration diperiksa.
- [ ] Environment variables diperiksa.

### Pengujian

- [ ] Lint berhasil.
- [ ] Unit test berhasil.
- [ ] Integration test terkait berhasil.
- [ ] Build berhasil.
- [ ] Security test terkait berhasil.
- [ ] Regression test terkait berhasil.

### Deployment

- [ ] Backup tersedia jika perubahan berisiko terhadap data.
- [ ] Migration dijalankan sesuai urutan.
- [ ] Frontend berhasil dipublikasikan.
- [ ] Domain dapat diakses.
- [ ] Subdomain diuji.
- [ ] Login diuji.
- [ ] Akses Organizer diuji.
- [ ] Halaman publik diuji.

### Setelah Deployment

- [ ] Periksa error.
- [ ] Periksa penggunaan resource.
- [ ] Periksa fungsi utama.
- [ ] Catat versi release.
- [ ] Siapkan prosedur rollback jika diperlukan.

---

## 17. Rollback Strategy

Rollback harus mempertimbangkan frontend dan database secara terpisah.

### Frontend

Jika deployment frontend bermasalah:

1. Identifikasi release sebelumnya yang stabil.
2. Kembalikan deployment frontend ke release tersebut.
3. Uji login dan halaman utama.
4. Uji subdomain.
5. Catat penyebab kegagalan.

### Database

Migration tidak boleh otomatis dibalik dengan menghapus tabel atau kolom tanpa analisis dampak.

Jika migration bermasalah:

1. Hentikan perubahan lanjutan.
2. Periksa apakah data sudah berubah.
3. Tentukan apakah rollback aman.
4. Jika diperlukan, gunakan migration perbaikan baru.
5. Pulihkan backup hanya setelah dampaknya dipahami.
6. Uji integritas data setelah pemulihan.

### Prinsip

Utamakan migration yang kompatibel dengan versi aplikasi sebelumnya ketika perubahan besar dilakukan.

Untuk perubahan yang berisiko, gunakan pendekatan bertahap:

1. Tambahkan struktur baru.
2. Jalankan kompatibilitas.
3. Migrasikan data.
4. Ubah aplikasi.
5. Hapus struktur lama setelah aman.

---

## 18. Free Plan Operational Constraints

Supabase Free Plan tetap digunakan untuk tahap awal sesuai keputusan proyek.

Tim wajib memperhatikan:

- Kuota database.
- Kapasitas Storage.
- Bandwidth.
- Realtime usage.
- Edge Function usage.
- Kebijakan pause proyek tidak aktif.
- Ketersediaan backup.
- Batasan layanan.

Jangan menganggap Free Plan sebagai jaminan kapasitas production tanpa batas.

Jika kebutuhan pengguna melampaui kemampuan Free Plan, lakukan evaluasi dan ajukan persetujuan sebelum melakukan upgrade.

---

## 19. Informasi Deployment yang Masih TBD

Informasi berikut belum ditetapkan dan tidak boleh diasumsikan oleh AI Agent:

| Keputusan                   | Status |
| --------------------------- | ------ |
| Penyedia domain             | TBD    |
| Penyedia frontend hosting   | TBD    |
| DNS provider                | TBD    |
| CI/CD provider              | TBD    |
| Monitoring provider         | TBD    |
| Backup storage provider     | TBD    |
| Production Supabase project | TBD    |
| Staging hosting             | TBD    |

Sebelum deployment production, semua informasi wajib yang diperlukan harus ditetapkan dan dicatat.

---

## 20. Aturan untuk AI Agent

AI Agent wajib:

1. Membaca dokumen deployment yang relevan.
2. Memeriksa konfigurasi project yang benar-benar digunakan.
3. Tidak mengasumsikan provider hosting.
4. Tidak mengarang DNS record.
5. Tidak mengubah credential.
6. Tidak menampilkan secret dalam laporan.
7. Tidak menjalankan migration production tanpa persetujuan.
8. Memeriksa kompatibilitas frontend dan backend.
9. Menguji domain dan subdomain.
10. Memperbarui dokumentasi deployment.

AI Agent tidak boleh:

- Memasukkan Service Role Key ke frontend.
- Menghapus data production tanpa persetujuan.
- Menonaktifkan RLS untuk memperbaiki masalah deployment.
- Menganggap wildcard DNS otomatis mengaktifkan wildcard hosting.
- Mengklaim deployment berhasil sebelum hasilnya diverifikasi.

---

## 21. Definition of Done

Deployment dinyatakan selesai jika:

- Frontend production aktif.
- Supabase production aktif.
- Environment variables benar.
- Migration berhasil.
- Authentication berfungsi.
- Authorization berfungsi.
- RLS diuji.
- Domain utama aktif.
- Wildcard subdomain berfungsi.
- SSL/TLS aktif.
- Halaman publik dapat diakses.
- Data antar-Organizer terisolasi.
- Backup dan recovery terdokumentasi.
- Release checklist terpenuhi.
- Tidak ada bug Critical yang terbuka.

---

## 22. Dokumen Terkait

- `00-PROJECT-MASTER.md`
- `02-TECH-STACK.md`
- `03-ARCHITECTURE.md`
- `04-CODING-STANDARDS.md`
- `05-DATABASE-DESIGN.md`
- `06-AUTHENTICATION-AUTHORIZATION.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `09-ROUTING-AND-PUBLIC-PAGES.md`
- `19-REALTIME-SYSTEM.md`
- `20-IMPLEMENTATION-ROADMAP.md`
- `21-TESTING-AND-QUALITY.md`
- `23-CHANGELOG.md`

---

**Status:** Approved for Initial Implementation

Dokumen ini menjadi acuan deployment dan operasional TarkamPro. Detail provider, DNS, dan CI/CD harus diperbarui setelah keputusan infrastrukturnya ditetapkan.
