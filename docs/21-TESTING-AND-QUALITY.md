# 21 — TESTING AND QUALITY

**Project:** TarkamPro  
**Document:** Testing and Quality  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan

Dokumen ini menetapkan standar pengujian dan kualitas perangkat lunak TarkamPro.

Tujuannya:

1. Memastikan setiap fitur berjalan sesuai kebutuhan.
2. Mencegah bug sebelum masuk ke production.
3. Menjaga konsistensi antar-modul.
4. Menguji keamanan data dan isolasi Organizer.
5. Memastikan aturan bisnis dijalankan oleh backend.
6. Mencegah regresi ketika fitur baru ditambahkan.
7. Menjaga kode tetap mudah dipahami dan dikembangkan.
8. Menentukan kriteria sebelum pekerjaan dinyatakan selesai.

Dokumen ini berlaku untuk seluruh pengembangan frontend, backend, database, dan website publik.

## 2. Prinsip Testing

### 2.1 Test sejak awal

Pengujian dilakukan bersamaan dengan implementasi, bukan hanya menjelang deployment.

### 2.2 Backend adalah sumber validasi utama

Validasi penting tidak boleh hanya diuji melalui tampilan frontend.

Contoh:

- Hak akses Organizer.
- Masa aktif subscription.
- Batas jumlah pemain.
- Periode registrasi roster.
- Penguncian DSP.
- Konfirmasi hasil pertandingan.
- Perhitungan klasemen.

### 2.3 Test berdasarkan risiko

Fitur yang berhubungan dengan keamanan, uang, histori pertandingan, dan integritas data harus mendapatkan pengujian lebih ketat.

### 2.4 Regression testing

Setiap perubahan harus diperiksa agar tidak merusak fitur yang sudah selesai.

### 2.5 Pengujian harus dapat diulang

Pengujian penting harus memiliki langkah yang jelas dan hasil yang dapat diperiksa.

---

## 3. Jenis Pengujian

| Jenis                 | Tujuan                                         |
| --------------------- | ---------------------------------------------- |
| Unit Testing          | Menguji fungsi secara terpisah                 |
| Component Testing     | Menguji komponen React                         |
| Integration Testing   | Menguji hubungan beberapa bagian sistem        |
| Database Testing      | Menguji constraint, function, trigger, dan RLS |
| Security Testing      | Menguji keamanan dan hak akses                 |
| End-to-End Testing    | Menguji alur pengguna secara menyeluruh        |
| Regression Testing    | Memastikan perubahan tidak merusak fitur lain  |
| Responsive Testing    | Menguji tampilan berbagai ukuran layar         |
| Performance Testing   | Menguji respons dan penggunaan sumber daya     |
| Accessibility Testing | Menguji kemudahan akses antarmuka              |

## 4. Testing Stack

Stack utama TarkamPro tidak berubah hanya untuk kebutuhan testing.

### Usulan tooling

| Kebutuhan               | Tool                           |
| ----------------------- | ------------------------------ |
| Unit Testing            | Vitest                         |
| React Component Testing | React Testing Library          |
| DOM Environment         | jsdom                          |
| End-to-End Testing      | Playwright                     |
| Database dan RLS        | Supabase Local Development     |
| API Testing             | Vitest dan pengujian integrasi |
| Static Analysis         | ESLint                         |
| Formatting              | Prettier                       |

**Status tooling:** Usulan untuk implementasi awal. Versi dan konfigurasi final harus ditetapkan ketika Phase 1 dikerjakan.

Jangan memasang seluruh dependency sekaligus tanpa kebutuhan. Tambahkan tooling sesuai tahap implementasi dan pastikan kompatibel dengan Vite serta versi React yang digunakan.

## 5. Struktur Folder Testing

Pengujian harus mengikuti struktur feature-based agar mudah ditemukan.

```text
src/
├── features/
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── schemas/
│   │   └── __tests__/
│   ├── tournaments/
│   │   └── __tests__/
│   ├── teams/
│   │   └── __tests__/
│   ├── players/
│   │   └── __tests__/
│   ├── roster/
│   │   └── __tests__/
│   ├── competitions/
│   │   └── __tests__/
│   └── matches/
│       └── __tests__/

tests/
├── integration/
├── e2e/
├── security/
├── fixtures/
└── helpers/
```

File test dapat ditempatkan dekat dengan file sumber atau dalam direktori khusus sesuai kebutuhan.

Jangan membuat struktur testing yang terlalu kompleks untuk fitur sederhana.

## 6. Standar Unit Testing

Unit testing digunakan untuk menguji fungsi yang dapat berjalan secara independen.

### Contoh area pengujian

**Authentication**

- Validasi email.
- Validasi password.
- Pengelolaan status session.
- Pemeriksaan role.

**Subscription**

- Pemeriksaan tanggal mulai.
- Pemeriksaan tanggal berakhir.
- Pemeriksaan status aktif.
- Pemeriksaan akun Organizer.

**Roster**

- Pemeriksaan batas minimum.
- Pemeriksaan batas maksimum.
- Pemeriksaan periode registrasi.
- Pemeriksaan kelayakan penambahan pemain.
- Pemeriksaan status tim.

**Competition**

- Perhitungan poin.
- Perhitungan selisih gol.
- Pengurutan klasemen.
- Penentuan tim yang lolos.

**Match**

- Perhitungan skor.
- Validasi event pertandingan.
- Validasi status pertandingan.
- Perhitungan agregat Home & Away.

### Aturan

- Setiap fungsi penting memiliki skenario normal.
- Setiap fungsi penting memiliki skenario gagal.
- Uji nilai batas atau boundary condition.
- Hindari test yang hanya memeriksa implementasi internal.
- Hasil test harus dapat diprediksi.

## 7. Component Testing

Component testing memastikan komponen antarmuka berperilaku sesuai kebutuhan.

### Komponen yang perlu diuji

- Button.
- Input.
- Select.
- Modal.
- Dialog konfirmasi.
- Data table.
- Pagination.
- Search.
- Filter.
- Form.
- Loading state.
- Empty state.
- Error state.
- Navigation menu.

### Skenario

1. Komponen tampil dengan benar.
2. Pengguna dapat berinteraksi.
3. Validasi berjalan.
4. Loading state muncul ketika diperlukan.
5. Error ditampilkan dengan jelas.
6. Tombol disabled bekerja sesuai kondisi.
7. Komponen tetap dapat digunakan dengan keyboard.

Komponen UI reusable harus diuji berdasarkan perilaku yang benar-benar digunakan aplikasi.

## 8. Integration Testing

Integration testing digunakan untuk menguji interaksi antara frontend, service, database, dan autentikasi.

### Skenario utama

**Authentication**

- Login berhasil.
- Login gagal.
- Session dipulihkan.
- Logout.
- Reset password.

**Organizer**

- Organizer membaca profil sendiri.
- Organizer membuat turnamen.
- Organizer mengubah turnamen sendiri.
- Organizer tidak dapat mengubah turnamen Organizer lain.

**Tournament**

- Membuat turnamen.
- Mengubah konfigurasi.
- Mengubah lifecycle.
- Mengaktifkan publikasi.
- Menonaktifkan publikasi.

**Roster**

- Menambahkan pemain.
- Menghapus pemain yang belum memiliki histori resmi.
- Menolak pemain yang melebihi batas.
- Menolak penambahan di luar periode.
- Menolak perpindahan dari tim tereliminasi.

**Match**

- Membuat pertandingan.
- Mengisi DSP.
- Mengonfirmasi DSP.
- Mencatat kejadian.
- Mengonfirmasi hasil.
- Memperbarui klasemen.

## 9. Database Testing

Database testing wajib dilakukan karena banyak aturan bisnis TarkamPro berada di PostgreSQL.

### 9.1 Constraint

Uji:

- Primary key.
- Foreign key.
- Unique constraint.
- Check constraint.
- NOT NULL.
- Referential integrity.

### 9.2 RLS

Uji menggunakan beberapa identitas berbeda:

- Super Admin.
- Organizer A.
- Organizer B.
- Pengguna tanpa autentikasi.

Pastikan setiap identitas hanya dapat mengakses data sesuai kebijakan.

### 9.3 Function dan Trigger

Uji seluruh function dan trigger yang menjalankan aturan bisnis.

Contohnya:

- Validasi subscription.
- Validasi roster.
- Penguncian DSP.
- Audit perubahan.
- Validasi hasil pertandingan.

### 9.4 Transaction

Uji operasi yang memerlukan konsistensi beberapa perubahan database.

Contoh:

- Pembuatan Organizer dan keanggotaannya.
- Pembuatan subscription.
- Penambahan anggota roster.
- Konfirmasi DSP.
- Konfirmasi hasil pertandingan.

Jika satu bagian transaksi gagal, perubahan terkait harus dibatalkan sesuai rancangan transaksi.

### 9.5 Migration

Setiap migration harus:

- Memiliki nama yang jelas.
- Dapat dijalankan pada database pengujian.
- Tidak menghapus data secara tidak sengaja.
- Memiliki rollback atau prosedur pemulihan jika diperlukan.
- Ditinjau sebelum masuk production.

## 10. Security Testing

Pengujian keamanan menjadi prioritas utama karena TarkamPro merupakan aplikasi multi-tenant.

### 10.1 Authentication

- Pengguna tidak login tidak dapat mengakses halaman privat.
- Session tidak dapat dipalsukan melalui manipulasi frontend.
- Pengguna tidak dapat mengubah role sendiri.
- Logout mengakhiri akses sesuai mekanisme session.

### 10.2 Authorization

- Organizer tidak dapat mengakses fungsi Super Admin.
- Organizer hanya mengelola turnamennya sendiri.
- ID yang dimanipulasi tidak memberikan akses tambahan.
- Pengunjung publik hanya memperoleh data yang memang dipublikasikan.

### 10.3 RLS dan Multi-Tenancy

Wajib melakukan pengujian:

1. Organizer A mencoba membaca data Organizer B.
2. Organizer A mencoba mengubah data Organizer B.
3. Organizer A mencoba menghapus data Organizer B.
4. Organizer A mencoba mengakses turnamen milik Organizer B.
5. Pengguna publik mencoba membaca data privat.
6. Request backend mencoba melewati batas tenant.

Semua akses yang tidak diizinkan harus ditolak.

### 10.4 Service Role

- Service Role Key tidak boleh ada di frontend.
- Operasi dengan Service Role harus memvalidasi identitas pemanggil.
- Tenant dan hak akses harus divalidasi secara eksplisit.
- Jangan menganggap RLS otomatis melindungi operasi yang menggunakan Service Role.

### 10.5 Input Validation

Uji:

- Input kosong.
- Format tidak valid.
- Panjang karakter berlebihan.
- Data duplikat.
- Karakter khusus.
- Manipulasi ID.
- Payload yang tidak sesuai schema.

### 10.6 Public Data

Pastikan data publik tidak menampilkan:

- Email privat.
- Nomor telepon privat.
- Informasi internal Organizer.
- Token dan credential.
- Catatan audit internal.
- Data yang belum dipublikasikan.

## 11. Roster dan DSP Testing

Bagian ini memiliki tingkat prioritas tinggi karena berkaitan dengan keabsahan pertandingan.

### 11.1 Batas Roster

Uji:

- Jumlah pemain di bawah minimum.
- Jumlah pemain tepat minimum.
- Jumlah pemain tepat maksimum.
- Jumlah pemain melebihi maksimum.
- Penambahan beberapa pemain bersamaan.
- Pengurangan pemain.

Minimum roster diperiksa pada checkpoint yang ditentukan, bukan secara otomatis setiap kali jumlah pemain berubah.

### 11.2 Registration Window

Uji:

- Penambahan saat periode terbuka.
- Penambahan sebelum periode dimulai.
- Penambahan setelah periode berakhir.
- Penambahan pada putaran berikutnya ketika diizinkan.
- Penambahan ketika fitur tambahan pemain dinonaktifkan.

Gunakan waktu database sebagai acuan.

### 11.3 Pemain Tereliminasi

Uji:

- Pemain dari tim aktif mengikuti aturan roster.
- Pemain dari tim tereliminasi ditolak ketika mencoba bergabung dengan tim lain.
- Manipulasi request tidak dapat melewati aturan tersebut.

### 11.4 Concurrency

Uji dua atau lebih request yang menambahkan pemain secara bersamaan.

Hasil akhir tidak boleh melampaui batas maksimum roster.

Validasi harus dilakukan secara atomik di database atau backend tepercaya.

### 11.5 DSP

Uji:

- DSP draft dapat diedit sesuai izin.
- DSP yang dikonfirmasi menjadi immutable.
- Snapshot pemain tetap sama setelah profil pemain berubah.
- Pemain yang tercatat dalam DSP resmi tidak hilang dari histori.
- Koreksi dilakukan melalui mekanisme resmi dan tercatat.

## 12. Competition dan Match Testing

### 12.1 Competition Engine

Uji seluruh format:

- Group Stage.
- Knockout.
- League.
- Group Stage + Knockout.
- Home & Away.

Skenario pengujian:

- Jumlah tim genap.
- Jumlah tim ganjil.
- Tim tidak memenuhi jumlah minimum.
- Pembagian grup.
- Jadwal round robin.
- Tim lolos ke babak berikutnya.
- Tie-breaker.
- Bracket.
- Hasil agregat dua leg.

### 12.2 Standings

Uji:

- Menang.
- Seri.
- Kalah.
- Selisih gol.
- Gol memasukkan.
- Tie-breaker.
- Hasil yang belum dikonfirmasi.
- Koreksi hasil pertandingan.

Hanya hasil yang telah dikonfirmasi yang boleh memengaruhi klasemen resmi.

### 12.3 Match Center

Uji:

- Pertandingan terjadwal.
- Pertandingan berjalan.
- Pertandingan selesai.
- Pertandingan ditunda.
- Pertandingan dibatalkan.
- Walkover.
- Abandoned.
- Result pending.
- Result confirmed.
- Result disputed.
- Result corrected.

Pastikan status pertandingan dan status konfirmasi hasil tidak tercampur.

## 13. End-to-End Testing

End-to-end testing menguji alur pengguna dari awal sampai akhir.

### Skenario 1 — Super Admin

1. Super Admin login.
2. Membuka dashboard.
3. Membuat Organizer.
4. Mengatur subscription.
5. Memeriksa status Organizer.
6. Memperpanjang masa sewa.

### Skenario 2 — Organizer

1. Organizer login.
2. Membuka dashboard.
3. Membuat turnamen.
4. Mengatur format kompetisi.
5. Mengatur batas roster.
6. Membuat tim.
7. Menambahkan pemain.
8. Mengatur roster.
9. Membuat jadwal.
10. Mengelola pertandingan.
11. Mempublikasikan turnamen.

### Skenario 3 — Pengunjung Publik

1. Pengunjung membuka subdomain turnamen.
2. Melihat informasi turnamen.
3. Membuka daftar tim.
4. Membuka jadwal.
5. Melihat hasil.
6. Melihat klasemen.
7. Melihat statistik.

### Skenario 4 — Subscription Kedaluwarsa

1. Organizer memiliki subscription aktif.
2. Masa sewa berakhir.
3. Sistem memblokir operasi manajemen yang tidak lagi diizinkan.
4. Data Organizer tetap tersimpan.
5. Super Admin memperpanjang subscription.
6. Akses manajemen pulih sesuai aturan.

### Skenario 5 — DSP dan Histori

1. Organizer mengisi DSP.
2. DSP dikonfirmasi.
3. Data pemain kemudian diperbarui.
4. DSP lama tetap menampilkan snapshot resmi.
5. Histori pertandingan tetap utuh.

## 14. Responsive Testing

TarkamPro harus dapat digunakan pada desktop, tablet, dan smartphone.

### Ukuran Pengujian

| Perangkat    | Target          |
| ------------ | --------------- |
| Mobile kecil | 320–375 px      |
| Mobile umum  | 376–430 px      |
| Tablet       | 768–1024 px     |
| Desktop      | 1280 px ke atas |

### Area yang Diperiksa

- Sidebar.
- Navbar.
- Dashboard cards.
- Table.
- Form.
- Modal.
- Dropdown.
- Match Center.
- Public tournament.
- Navigation mobile.

### Kriteria

- Tidak ada horizontal overflow yang tidak diperlukan.
- Teks mudah dibaca.
- Tombol mudah disentuh.
- Tabel memiliki strategi tampilan mobile.
- Modal tidak keluar dari layar.
- Navigasi dapat digunakan pada layar kecil.

## 15. Accessibility Testing

Pengujian aksesibilitas minimal meliputi:

- Navigasi keyboard.
- Focus indicator.
- Label form.
- Kontras warna.
- Struktur heading.
- Alt text gambar.
- Pesan error yang dapat dikenali.
- Penggunaan semantik HTML.
- Aksesibilitas dialog dan modal.

Gunakan prinsip WCAG sebagai acuan pengembangan. Target kepatuhan rinci dapat ditetapkan pada tahap penyempurnaan.

## 16. Performance Testing

### Area Pengujian

- Waktu pemuatan halaman.
- Ukuran JavaScript bundle.
- Query database.
- Jumlah request.
- Pemuatan gambar.
- Realtime subscription.
- Rendering tabel besar.
- Penggunaan memori browser.

### Aturan

- Hindari query berulang yang tidak diperlukan.
- Gunakan pagination untuk daftar besar.
- Gunakan indeks pada kolom yang sering dicari.
- Hindari memuat seluruh data turnamen sekaligus.
- Optimalkan ukuran gambar.
- Batasi Realtime subscription sesuai kebutuhan.

### Supabase Free Plan

Pengujian harus memperhatikan batas resource Free Plan.

Jangan menjalankan load test agresif pada proyek production atau menghabiskan kuota tanpa perencanaan.

## 17. Error Handling Testing

Pastikan setiap modul memiliki penanganan untuk:

- Network error.
- Database error.
- Validation error.
- Unauthorized.
- Forbidden.
- Not found.
- Session expired.
- Realtime disconnected.
- Server error.
- Timeout.

### Standar UI

Setiap halaman yang mengambil data harus memiliki:

1. Loading state.
2. Success state.
3. Empty state.
4. Error state.

Jangan menampilkan pesan error teknis internal atau secret kepada pengguna.

Detail error dapat dicatat melalui mekanisme logging yang aman.

## 18. Test Data dan Fixtures

Gunakan data pengujian terpisah dari data production.

### Identitas Pengujian

- Super Admin.
- Organizer A.
- Organizer B.
- Pengunjung publik.

### Data Kompetisi

- Turnamen Group Stage.
- Turnamen Knockout.
- Turnamen League.
- Turnamen kombinasi.
- Turnamen Home & Away.

### Data Roster

- Tim dengan roster minimum.
- Tim dengan roster maksimum.
- Tim dengan roster belum lengkap.
- Tim tereliminasi.
- Pemain dengan DSP resmi.

Jangan memasukkan data pribadi nyata ke dalam fixture tanpa alasan dan izin yang jelas.

## 19. CI dan Quality Gate

Continuous Integration dapat ditambahkan setelah workflow repository ditetapkan.

**Status:** TBD untuk penyedia CI.

Pemeriksaan minimum sebelum perubahan digabungkan:

1. Dependency installation berhasil.
2. Linting berhasil.
3. Formatting check berhasil.
4. Unit tests berhasil.
5. Component tests yang relevan berhasil.
6. Build production berhasil.
7. Migration dan database tests terkait berhasil.
8. Security checks yang relevan berhasil.

Pengujian E2E dapat dijalankan pada milestone dan perubahan yang berdampak pada alur pengguna utama.

## 20. Test Coverage

Coverage digunakan sebagai indikator, bukan satu-satunya ukuran kualitas.

Target awal yang disarankan:

| Area                   |                            Target |
| ---------------------- | --------------------------------: |
| Business logic penting |                               80% |
| Utility                |                               80% |
| Validasi               |                               80% |
| Komponen UI            |                     Sesuai risiko |
| Integrasi database     |          Skenario kritis tercakup |
| Security               | Seluruh aturan akses kritis diuji |

Coverage tidak boleh dikejar dengan membuat test yang tidak memberikan perlindungan nyata.

## 21. Bug Management

Setiap bug harus memiliki:

- ID atau nomor laporan.
- Modul terkait.
- Deskripsi.
- Langkah reproduksi.
- Hasil yang diharapkan.
- Hasil aktual.
- Tingkat prioritas.
- Status perbaikan.
- Hasil pengujian ulang.

### Klasifikasi

| Tingkat  | Penjelasan                                            |
| -------- | ----------------------------------------------------- |
| Critical | Kebocoran data, kehilangan data, atau akses ilegal    |
| High     | Fungsi utama gagal                                    |
| Medium   | Fitur tertentu bermasalah tetapi masih ada workaround |
| Low      | Masalah visual atau minor                             |

Bug Critical harus diselesaikan sebelum release.

## 22. Definition of Done

Sebuah fitur dinyatakan selesai apabila:

- Kebutuhan sesuai dokumen modul.
- UI dan business logic dipisahkan.
- Validasi frontend tersedia.
- Validasi backend tersedia untuk aturan penting.
- Hak akses diuji.
- Loading, empty, success, dan error state tersedia sesuai kebutuhan.
- Unit atau component test relevan tersedia.
- Integration test tersedia untuk proses kritis.
- Tidak ada bug Critical atau High yang belum diselesaikan.
- Build berhasil.
- Dokumentasi diperbarui jika ada perubahan.
- Changelog diperbarui.

## 23. Aturan untuk AI Agent

AI Agent wajib:

1. Membaca `00-PROJECT-MASTER.md`.
2. Membaca dokumen modul yang relevan.
3. Memeriksa hanya file sumber dan dependensi langsung yang berkaitan.
4. Menentukan risiko perubahan.
5. Membuat atau memperbarui test sesuai kebutuhan.
6. Menjalankan pengujian yang relevan.
7. Memeriksa regresi pada modul yang terdampak.
8. Memperbarui dokumentasi.
9. Melaporkan file yang berubah dan hasil test.

AI Agent tidak boleh:

- Mengklaim test berhasil jika belum dijalankan.
- Menghapus test yang gagal hanya agar build berhasil.
- Mengubah ekspektasi test tanpa memahami aturan bisnis.
- Menonaktifkan RLS untuk mengatasi error akses.
- Menyimpan Service Role Key di frontend.
- Mengabaikan kegagalan validasi backend.
- Mengubah database production secara langsung tanpa migration dan prosedur yang disetujui.

## 24. Dokumen Terkait

- `00-PROJECT-MASTER.md`
- `03-ARCHITECTURE.md`
- `04-CODING-STANDARDS.md`
- `05-DATABASE-DESIGN.md`
- `06-AUTHENTICATION-AUTHORIZATION.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `12-ROSTER-REGISTRATION-RULES.md`
- `13-COMPETITION-ENGINE.md`
- `14-MATCH-CENTER.md`
- `19-REALTIME-SYSTEM.md`
- `20-IMPLEMENTATION-ROADMAP.md`
- `22-DEPLOYMENT-GUIDE.md`
- `23-CHANGELOG.md`

---

**Status:** Approved for Initial Implementation

Dokumen ini merupakan standar pengujian dan kualitas TarkamPro. Seluruh fitur P0 wajib mengikuti standar ini sebelum dinyatakan siap untuk production.
