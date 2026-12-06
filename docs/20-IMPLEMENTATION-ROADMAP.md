# 20 — IMPLEMENTATION ROADMAP

**Project:** TarkamPro  
**Document:** Implementation Roadmap  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menjadi panduan resmi tahapan implementasi TarkamPro dari persiapan proyek hingga siap diluncurkan.

Tujuannya:

1. Mengembangkan aplikasi secara bertahap berdasarkan ketergantungan fitur.
2. Menghindari implementasi fitur yang belum memiliki fondasi.
3. Mengurangi perubahan berulang pada file yang sama.
4. Menjaga konsistensi antara frontend, backend, database, dan dokumentasi.
5. Memastikan setiap fase memiliki hasil dan kriteria penyelesaian.
6. Membantu AI Agent memahami pekerjaan tanpa harus membaca seluruh repository setiap kali.

Dokumen ini harus dibaca bersama:

- `00-PROJECT-MASTER.md`
- `03-ARCHITECTURE.md`
- `04-CODING-STANDARDS.md`
- Dokumen modul yang berkaitan dengan fase yang sedang dikerjakan.

## 2. Prinsip Pelaksanaan

### 2.1 Development bertahap

Pengembangan harus mengikuti urutan dependensi. Fitur yang membutuhkan autentikasi, database, atau modul lain tidak boleh dibangun menggunakan asumsi sementara yang berpotensi menjadi implementasi permanen.

### 2.2 Database sebagai sumber kebenaran

Validasi penting harus dijalankan di backend atau database. Frontend hanya membantu pengguna memahami aturan dan memberikan umpan balik.

Contohnya:

- Batas jumlah pemain.
- Kepemilikan data Organizer.
- Masa aktif langganan.
- Penguncian DSP.
- Konfirmasi hasil pertandingan.
- Perhitungan klasemen.

### 2.3 Tidak membangun fitur terlalu besar sekaligus

Setiap fase dipecah menjadi pekerjaan kecil yang dapat diperiksa dan diuji secara mandiri.

Hindari membuat satu komponen, service, atau file yang menangani terlalu banyak tanggung jawab.

### 2.4 Satu sumber kebenaran

`00-PROJECT-MASTER.md` merupakan sumber utama keputusan proyek.

Dokumen modul menjadi acuan teknis untuk fitur tertentu. Jika ada perubahan keputusan, perbarui dokumen terkait sebelum mengubah implementasi.

### 2.5 Tidak menambahkan dependensi tanpa alasan

Gunakan teknologi yang telah disetujui dalam `02-TECH-STACK.md`.

Jika membutuhkan library tambahan, jelaskan kebutuhan, alternatif, dampak, dan persetujuannya sebelum menambahkannya.

---

## 3. Prioritas Pengembangan

| Prioritas | Keterangan                                                 |
| --------- | ---------------------------------------------------------- |
| P0        | Wajib tersedia untuk MVP                                   |
| P1        | Penting, tetapi dapat menyusul setelah fungsi utama stabil |
| P2        | Pengembangan lanjutan                                      |

### P0 — MVP

- Authentication dan authorization.
- Super Admin.
- Organizer Management.
- Manual Subscription Management.
- Tournament Management.
- Team Management.
- Player Management.
- Roster Registration.
- Competition Engine.
- Match Center.
- Public Tournament Website.
- Multi-tenancy dan RLS.
- Deployment dan keamanan dasar.

### P1 — Penyempurnaan

- Statistik lanjutan.
- Audit dashboard yang lebih lengkap.
- Pengalaman pengguna yang lebih baik.
- SEO dan optimasi halaman publik.
- Peningkatan monitoring dan performa.

### P2 — Pengembangan mendatang

- Payment Gateway otomatis.
- Aplikasi mobile.
- Live streaming.
- Integrasi statistik eksternal.
- Ticketing.
- Marketplace pemain.
- Sistem transfer antartim yang lebih kompleks.
- Sistem perangkat pertandingan lanjutan.

Fitur P1 dan P2 tidak boleh menghambat penyelesaian MVP.

---

## 4. Tahapan Implementasi

## PHASE 0 — Project Preparation

**Prioritas:** P0  
**Status:** Sebelum implementasi kode

### Tujuan

Memastikan semua keputusan dasar proyek telah tersedia dan dipahami.

### Pekerjaan

1. Menyiapkan repository Git.
2. Membuat struktur folder proyek.
3. Memastikan dokumen utama tersedia.
4. Memeriksa konsistensi keputusan teknologi.
5. Menentukan aturan branch dan commit.
6. Menyiapkan daftar pekerjaan implementasi.
7. Memastikan keputusan yang belum final ditandai TBD.

### Output

- Repository TarkamPro.
- Folder `docs/`.
- Folder `src/` yang masih dapat dikembangkan.
- Dokumen proyek yang terorganisasi.
- Daftar pekerjaan awal.

### Acceptance Criteria

- Dokumen utama dapat ditemukan.
- Stack teknologi tidak saling bertentangan.
- Tidak ada keputusan penting yang hanya tersimpan dalam percakapan.
- Repository memiliki struktur awal yang jelas.

---

## PHASE 1 — Frontend Foundation

**Prioritas:** P0

### Tujuan

Membangun fondasi frontend yang konsisten sebelum mengembangkan fitur bisnis.

### Teknologi

- React.js.
- Vite.
- JavaScript ES Modules.
- Tailwind CSS.
- React Router.
- Lucide React.
- React Hook Form.
- Zod.
- npm.

### Pekerjaan

1. Membuat proyek React menggunakan Vite.
2. Mengatur Tailwind CSS.
3. Mengatur struktur folder feature-based.
4. Membuat konfigurasi routing.
5. Membuat layout dasar.
6. Membuat komponen UI reusable.
7. Membuat sistem warna dan typography.
8. Membuat halaman error dan not-found.
9. Menyiapkan konfigurasi environment.
10. Menyiapkan linting dan formatting.

### Struktur Awal

```text
src/
├── app/
│   ├── router/
│   ├── providers/
│   └── layouts/
├── components/
│   ├── ui/
│   ├── forms/
│   └── shared/
├── features/
├── hooks/
├── lib/
├── services/
├── utils/
├── constants/
└── styles/
```

### Output

- React application berjalan.
- Layout dashboard dasar.
- Komponen UI dasar.
- Routing awal.
- Konfigurasi tema.
- Struktur folder siap dikembangkan.

### Acceptance Criteria

- Aplikasi berjalan tanpa error.
- Layout responsif.
- Komponen dapat digunakan kembali.
- Tidak ada satu file yang menampung seluruh UI.
- Konfigurasi tidak mengandung secret.

---

## PHASE 2 — Supabase Foundation

**Prioritas:** P0

### Tujuan

Menyiapkan backend Supabase sebagai fondasi seluruh data aplikasi.

### Pekerjaan

1. Membuat proyek Supabase Free Plan.
2. Mengonfigurasi koneksi frontend.
3. Mengatur environment variables.
4. Menyiapkan Supabase CLI untuk migration workflow.
5. Menyiapkan struktur migration.
6. Membuat migration awal.
7. Menguji koneksi database.
8. Menyiapkan aturan dasar penggunaan Storage.
9. Memeriksa batas penggunaan Free Plan.

### Environment Variables

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Service Role Key hanya boleh digunakan pada lingkungan backend tepercaya. Jangan pernah memasukkannya ke variabel frontend dengan awalan `VITE_`.

### Output

- Proyek Supabase aktif.
- Koneksi frontend berhasil.
- Migration workflow tersedia.
- Konfigurasi environment terdokumentasi.

### Acceptance Criteria

- Frontend dapat terhubung ke Supabase.
- Migration dapat dijalankan.
- Tidak ada secret backend di browser.
- Konfigurasi Free Plan dipahami oleh tim.

---

## PHASE 3 — Core Database dan Multi-Tenancy

**Prioritas:** P0  
**Ketergantungan:** Phase 2

### Tujuan

Membangun struktur database inti dan isolasi data setiap Organizer.

### Pekerjaan

1. Membuat tabel profil pengguna.
2. Membuat tabel Organizer.
3. Membuat relasi anggota Organizer.
4. Membuat tabel Subscription.
5. Membuat tabel Audit Log.
6. Menentukan foreign key dan unique constraint.
7. Membuat indeks penting.
8. Mengaktifkan RLS.
9. Membuat policy untuk setiap jenis pengguna.
10. Menguji isolasi antar-Organizer.

### Tabel Utama

- `profiles`
- `organizers`
- `organizer_members`
- `organizer_subscriptions`
- `audit_logs`

Tabel lain dibuat sesuai urutan migration dan kebutuhan modulnya berdasarkan `05-DATABASE-DESIGN.md`.

### Output

- Database inti.
- Relasi data.
- RLS policies.
- Tenant isolation.
- Audit dasar.

### Acceptance Criteria

- Organizer A tidak dapat membaca data privat Organizer B.
- Organizer A tidak dapat mengubah data Organizer B.
- Pengguna tidak dapat menaikkan role sendiri.
- Super Admin memiliki akses sesuai kebijakan.
- Operasi backend tetap melakukan validasi tenant meskipun menggunakan Service Role.

**Gate:** Jangan melanjutkan implementasi fitur bisnis sebelum isolasi tenant diuji.

---

## PHASE 4 — Authentication dan Authorization

**Prioritas:** P0  
**Ketergantungan:** Phase 3

### Tujuan

Membangun sistem login, sesi, dan pembatasan akses.

### Pekerjaan

1. Membuat halaman login.
2. Mengintegrasikan Supabase Auth.
3. Membuat Auth Provider.
4. Membuat pengelolaan session.
5. Membuat logout.
6. Membuat reset password.
7. Membuat protected route.
8. Membuat role guard.
9. Membuat subscription guard.
10. Membuat halaman akses ditolak dan sesi berakhir.
11. Menyiapkan proses bootstrap Super Admin yang aman.

### Role

- `super_admin`
- `organizer`
- Pengunjung publik tanpa akun.

### Output

- Login berjalan.
- Session berjalan.
- Role dapat dikenali.
- Route terlindungi.
- Hak akses sesuai kebijakan.

### Acceptance Criteria

- Pengguna tanpa login tidak dapat membuka dashboard privat.
- Organizer tidak dapat membuka dashboard Super Admin.
- Pengunjung publik hanya mengakses data publik.
- Session berakhir ditangani dengan benar.
- Tidak tersedia pendaftaran publik untuk Super Admin.

---

## PHASE 5 — Super Admin dan Manual Subscription

**Prioritas:** P0  
**Ketergantungan:** Phase 4

### Tujuan

Membuat pusat pengelolaan SaaS oleh pemilik TarkamPro.

### Pekerjaan

1. Membuat Super Admin Dashboard.
2. Menampilkan statistik Organizer.
3. Membuat Organizer baru.
4. Membuat akun Organizer melalui backend tepercaya.
5. Mengatur status akun Organizer.
6. Membuat Subscription.
7. Mengatur tanggal mulai dan berakhir.
8. Memperpanjang Subscription.
9. Menangguhkan dan mengaktifkan kembali akses.
10. Menampilkan riwayat perubahan.
11. Membuat audit untuk tindakan penting.

### Output

- Dashboard Super Admin.
- Organizer Management.
- Manual Subscription Management.
- Pengelolaan status akun.

### Acceptance Criteria

- Super Admin dapat membuat Organizer.
- Akun dibuat melalui proses backend yang aman.
- Super Admin dapat mengatur masa sewa.
- Organizer yang kedaluwarsa tidak dapat melakukan operasi manajemen yang dilarang.
- Data Organizer tidak dihapus saat masa sewa berakhir.
- Semua perubahan penting tercatat.

**Catatan:** Payment Gateway otomatis tidak termasuk dalam fase ini.

---

## PHASE 6 — Organizer Dashboard dan Tournament Management

**Prioritas:** P0  
**Ketergantungan:** Phase 5

### Tujuan

Membangun area kerja Organizer dan pengelolaan turnamen.

### Pekerjaan

1. Membuat Organizer Dashboard.
2. Membuat navigasi Organizer.
3. Membuat pengelolaan profil Organizer.
4. Membuat daftar turnamen.
5. Membuat turnamen baru.
6. Membuat halaman detail turnamen.
7. Membuat pengaturan kompetisi.
8. Membuat pengaturan jumlah tim.
9. Membuat konfigurasi roster minimum dan maksimum.
10. Membuat pengaturan penambahan pemain pada putaran berikutnya.
11. Membuat lifecycle turnamen.
12. Membuat pengaturan publikasi.
13. Membuat konfigurasi subdomain.

### Lifecycle

- Draft.
- Registration.
- Preparation.
- Ongoing.
- Completed.
- Archived.

### Output

- Organizer Dashboard.
- Tournament Management.
- Pengaturan turnamen.
- Pengelolaan status dan publikasi.

### Acceptance Criteria

- Organizer dapat memiliki lebih dari satu turnamen.
- Organizer hanya dapat mengelola turnamen miliknya.
- Konfigurasi kompetisi tersimpan dengan benar.
- Perubahan konfigurasi yang sudah terkunci ditolak oleh backend.
- Status publikasi terpisah dari lifecycle turnamen.

---

## PHASE 7 — Team, Player, dan Roster Management

**Prioritas:** P0  
**Ketergantungan:** Phase 6

### Tujuan

Membangun pengelolaan tim dan pemain beserta aturan registrasi yang ketat.

### Pekerjaan

1. Membuat Team Management.
2. Membuat Player Management.
3. Membuat pengajuan dan persetujuan tim.
4. Membuat registrasi pemain.
5. Membuat pengelolaan anggota roster.
6. Membuat pengaturan nomor punggung.
7. Membuat registration window.
8. Membuat roster submission.
9. Membuat validasi minimum dan maksimum pemain.
10. Membuat aturan penambahan pemain antarputaran.
11. Membuat riwayat keanggotaan roster.
12. Membuat audit perubahan roster.

### Aturan Wajib

- Jumlah pemain tidak boleh melewati batas maksimum.
- Jumlah minimum diperiksa pada checkpoint yang ditentukan.
- Penambahan pemain harus diizinkan oleh konfigurasi turnamen.
- Penambahan hanya dilakukan jika slot tersedia dan periode registrasi masih terbuka.
- Pemain dari tim yang sudah tereliminasi tidak boleh dipindahkan ke tim lain.
- Kebijakan transfer lainnya secara default ditolak sampai ada keputusan resmi.
- Roster yang memiliki riwayat pertandingan harus tetap dapat ditelusuri.

### Validasi Database

Pengecekan jumlah pemain tidak boleh hanya dilakukan pada frontend.

Gunakan transaksi atau mekanisme atomic validation yang sesuai, termasuk penguncian data ketika diperlukan, agar dua permintaan bersamaan tidak menyebabkan roster melebihi batas.

### Output

- Team Management.
- Player Management.
- Roster Management.
- Registration Window.
- Riwayat perubahan roster.

### Acceptance Criteria

- Batas pemain dipatuhi.
- Tidak terjadi over-registration akibat request bersamaan.
- Penambahan pemain mengikuti konfigurasi.
- Pemain dari tim tereliminasi tidak dapat bergabung dengan tim lain.
- Riwayat keanggotaan tidak hilang.
- Operasi roster menghasilkan audit yang sesuai.

**Gate:** Aturan roster harus lulus pengujian sebelum Match Center dibuat.

---

## PHASE 8 — Competition Engine

**Prioritas:** P0  
**Ketergantungan:** Phase 7

### Tujuan

Membangun sistem format kompetisi dan pembentukan pertandingan.

### Format Kompetisi

- Group Stage.
- Knockout.
- League.
- Group Stage + Knockout.
- Home & Away.

### Pekerjaan

1. Membuat pengaturan format.
2. Membuat pembagian grup.
3. Membuat penempatan tim.
4. Membuat generator jadwal.
5. Membuat pengaturan babak.
6. Membuat klasemen.
7. Membuat aturan poin.
8. Membuat tie-breaker.
9. Membuat sistem kualifikasi.
10. Membuat bracket knockout.
11. Membuat agregat Home & Away.
12. Membuat validasi konsistensi fixture.

### Output

- Competition Management.
- Group Management.
- Fixture Generator.
- Standings Engine.
- Knockout Bracket.

### Acceptance Criteria

- Jadwal sesuai format kompetisi.
- Tim tidak memperoleh jadwal yang bertentangan.
- Klasemen dihitung dari hasil pertandingan yang sudah dikonfirmasi.
- Tie-breaker berjalan sesuai konfigurasi.
- Babak berikutnya tidak terbentuk dari hasil yang belum sah.
- Perubahan fixture tercatat dan divalidasi.

---

## PHASE 9 — Match Center dan DSP

**Prioritas:** P0  
**Ketergantungan:** Phase 8 dan Phase 7

### Tujuan

Membangun pusat pengelolaan pertandingan, pencatatan kejadian, dan konfirmasi hasil.

### Pekerjaan

1. Membuat daftar pertandingan.
2. Membuat detail pertandingan.
3. Membuat pengaturan jadwal dan venue.
4. Membuat DSP.
5. Membuat daftar pemain utama dan cadangan.
6. Membuat snapshot identitas pemain.
7. Membuat konfirmasi DSP.
8. Membuat pencatatan gol.
9. Membuat pencatatan kartu.
10. Membuat pencatatan pergantian pemain.
11. Membuat extra time dan adu penalti.
12. Membuat konfirmasi hasil.
13. Membuat status sengketa hasil.
14. Membuat alur koreksi hasil.
15. Membuat audit kejadian pertandingan.

### Aturan DSP

- DSP draft masih dapat diedit sesuai hak akses.
- DSP yang sudah dikonfirmasi harus terkunci.
- Snapshot nama dan identitas pemain disimpan untuk menjaga histori.
- Perubahan data pemain tidak boleh mengubah DSP pertandingan terdahulu.
- Pemain yang telah tercatat dalam DSP resmi tidak boleh dihapus dari histori pertandingan.
- Koreksi harus melalui proses resmi dan tercatat.

### Output

- Match Center.
- DSP Management.
- Match Events.
- Result Confirmation.
- Result Correction Workflow.

### Acceptance Criteria

- Pertandingan memiliki status yang jelas.
- DSP resmi tidak dapat diedit sembarangan.
- Hasil yang belum dikonfirmasi tidak memengaruhi klasemen resmi.
- Koreksi hasil dapat ditelusuri.
- Statistik pertandingan konsisten dengan data kejadian.

---

## PHASE 10 — Public Tournament Website

**Prioritas:** P0  
**Ketergantungan:** Phase 6, 8, dan 9

### Tujuan

Membangun website publik untuk setiap turnamen.

### Pekerjaan

1. Membuat resolver subdomain.
2. Menghubungkan subdomain dengan turnamen.
3. Membuat halaman beranda.
4. Membuat halaman informasi turnamen.
5. Membuat halaman tim.
6. Membuat halaman pemain dengan data aman.
7. Membuat halaman jadwal.
8. Membuat halaman hasil.
9. Membuat halaman klasemen.
10. Membuat halaman statistik.
11. Membuat tampilan responsif.
12. Membuat metadata halaman dan social sharing.

### Strategi Domain

Contoh:

```text
tarkampro.com
nama-turnamen.tarkampro.com
turnamen-lain.tarkampro.com
```

TarkamPro menggunakan domain dan hosting miliknya sendiri. Supabase tetap digunakan sebagai backend dan tidak harus menggunakan custom domain.

Sebelum implementasi, pastikan penyedia hosting mendukung:

- Wildcard domain.
- Wildcard DNS.
- SSL/TLS untuk subdomain.
- Routing SPA berdasarkan hostname.
- Konfigurasi domain utama dan subdomain.

### Output

- Website publik turnamen.
- Sistem pemetaan subdomain.
- Halaman informasi dan kompetisi.
- Tampilan publik yang aman.

### Acceptance Criteria

- Setiap subdomain menampilkan turnamen yang tepat.
- Pengunjung tidak dapat mengakses data privat.
- Hanya turnamen yang dipublikasikan yang dapat diakses.
- Hasil dan klasemen menggunakan data resmi.
- Informasi kontak dan pemain mengikuti aturan privasi.

**Catatan SEO:** React + Vite perlu dievaluasi untuk kebutuhan SEO. Jika SEO menjadi prioritas utama, pertimbangkan prerendering atau SSR melalui keputusan teknis terpisah sebelum mengganti stack.

---

## PHASE 11 — Realtime System

**Prioritas:** P0  
**Ketergantungan:** Phase 9 dan 10

### Tujuan

Menampilkan perubahan data pertandingan dan turnamen tanpa pengguna harus selalu memuat ulang halaman.

### Pekerjaan

1. Mengatur Supabase Realtime.
2. Membuat subscription berdasarkan turnamen.
3. Membuat update skor.
4. Membuat update status pertandingan.
5. Membuat update hasil resmi.
6. Membuat pembaruan klasemen.
7. Membuat indikator koneksi.
8. Membuat fallback polling.
9. Mengatur pembersihan subscription.
10. Menguji pembatasan akses channel.

### Prinsip

Realtime hanya menjadi mekanisme pemberitahuan perubahan. Database tetap menjadi sumber kebenaran.

### Output

- Realtime Match Updates.
- Realtime Public Updates.
- Realtime Standings Refresh.
- Fallback ketika koneksi terputus.

### Acceptance Criteria

- Perubahan data diterima secara konsisten.
- Tidak terjadi pemrosesan event ganda.
- Pengguna tidak menerima data dari tenant yang tidak berhak diakses.
- Aplikasi tetap dapat digunakan ketika Realtime terputus.

---

## PHASE 12 — Integration Testing dan Security Review

**Prioritas:** P0  
**Ketergantungan:** Seluruh fase fitur utama

### Tujuan

Memastikan seluruh modul bekerja bersama dan tidak menimbulkan celah keamanan.

### Pengujian

#### Authentication

- Login.
- Logout.
- Session expiry.
- Role authorization.
- Protected routes.

#### Multi-Tenancy

- Akses silang Organizer.
- Manipulasi ID.
- RLS.
- Akses backend melalui Service Role.
- Storage access.
- Realtime access.

#### Tournament

- Lifecycle.
- Penguncian konfigurasi.
- Publikasi.
- Subdomain.

#### Roster

- Minimum pemain.
- Maksimum pemain.
- Registrasi terlambat.
- Registration window.
- Transfer pemain.
- Pemain dari tim tereliminasi.
- Concurrent registration.
- DSP snapshot.
- DSP immutability.

#### Competition dan Match

- Generator jadwal.
- Klasemen.
- Knockout.
- Home & Away.
- Konfirmasi hasil.
- Koreksi hasil.
- Statistik.

#### Public Website

- Data publik.
- Data privat.
- Subdomain salah.
- Turnamen tidak dipublikasikan.
- Responsive layout.
- Error dan empty state.

### Output

- Laporan pengujian.
- Daftar bug.
- Hasil security review.
- Daftar perbaikan.
- Persetujuan kelayakan MVP.

### Acceptance Criteria

- Tidak ada bug kritis terbuka.
- Isolasi tenant lulus.
- RLS dan backend authorization lulus.
- Aturan roster lulus.
- DSP resmi terlindungi.
- Hasil dan klasemen konsisten.
- Halaman publik tidak membocorkan data privat.

---

## PHASE 13 — Deployment dan MVP Launch

**Prioritas:** P0  
**Ketergantungan:** Phase 12

### Tujuan

Mempersiapkan TarkamPro agar dapat digunakan pada lingkungan produksi.

### Pekerjaan

1. Memilih penyedia hosting frontend.
2. Menghubungkan repository Git.
3. Mengatur environment production.
4. Mengonfigurasi domain utama.
5. Mengonfigurasi wildcard DNS.
6. Mengonfigurasi wildcard SSL/TLS.
7. Menguji routing subdomain.
8. Memastikan konfigurasi Supabase production.
9. Menjalankan migration production.
10. Menguji Super Admin bootstrap.
11. Menguji pembuatan Organizer.
12. Menguji alur turnamen dari awal sampai selesai.
13. Menyiapkan prosedur backup dan export.
14. Menyiapkan monitoring dasar.
15. Membuat panduan operasional.

### Catatan Supabase Free Plan

MVP menggunakan Supabase Free Plan sesuai keputusan proyek.

Sebelum peluncuran, evaluasi:

- Batas database.
- Batas Storage.
- Batas bandwidth.
- Batas Realtime.
- Kebijakan penghentian proyek akibat tidak aktif.
- Kebutuhan backup dan export.
- Ketersediaan layanan.

Free Plan tidak boleh dianggap sebagai pengganti strategi backup. Siapkan export database dan prosedur pemulihan yang dapat dijalankan.

### Output

- Frontend production.
- Backend production.
- Domain TarkamPro.
- Subdomain turnamen.
- Prosedur operasional.
- MVP siap diuji oleh pengguna awal.

### Acceptance Criteria

- Domain utama dapat diakses.
- Subdomain turnamen berfungsi.
- SSL/TLS aktif.
- Login dan hak akses berjalan.
- Data antar-Organizer terisolasi.
- Seluruh fitur P0 dapat digunakan.
- Backup dan prosedur pemulihan terdokumentasi.
- Tidak ada secret backend pada frontend.

---

## 5. Urutan Ketergantungan

Urutan utama implementasi:

```text
PHASE 0
   |
   v
PHASE 1
   |
   v
PHASE 2
   |
   v
PHASE 3
   |
   v
PHASE 4
   |
   v
PHASE 5
   |
   v
PHASE 6
   |
   v
PHASE 7
   |
   v
PHASE 8
   |
   v
PHASE 9
   |
   v
PHASE 10
   |
   v
PHASE 11
   |
   v
PHASE 12
   |
   v
PHASE 13
```

Beberapa pekerjaan dokumentasi, desain, dan pengujian dapat berjalan paralel. Namun, dependensi database, autentikasi, roster, kompetisi, dan pertandingan harus tetap dihormati.

---

## 6. Milestone Proyek

| Milestone | Hasil                                    |
| --------- | ---------------------------------------- |
| M0        | Dokumentasi dan repository siap          |
| M1        | Frontend foundation siap                 |
| M2        | Supabase dan database inti siap          |
| M3        | Authentication dan authorization siap    |
| M4        | Super Admin dan subscription siap        |
| M5        | Organizer dan tournament management siap |
| M6        | Team, player, dan roster siap            |
| M7        | Competition engine siap                  |
| M8        | Match Center siap                        |
| M9        | Public tournament website siap           |
| M10       | Realtime siap                            |
| M11       | Integration testing selesai              |
| M12       | Deployment dan MVP launch                |

Setiap milestone harus ditutup dengan pemeriksaan acceptance criteria.

---

## 7. Aturan Pengerjaan dengan AI Agent

AI Agent wajib mengikuti prosedur berikut.

### Sebelum mengerjakan

1. Baca `00-PROJECT-MASTER.md`.
2. Baca dokumen fase atau modul yang sedang dikerjakan.
3. Periksa file yang langsung berkaitan dengan tugas.
4. Periksa import dan dependensi langsung jika perubahan memerlukannya.
5. Periksa migration atau schema terkait jika pekerjaan menyentuh database.
6. Identifikasi keputusan yang belum ditetapkan.

### Saat mengerjakan

1. Kerjakan satu fitur atau subfitur dalam satu waktu.
2. Jangan mengubah file yang tidak berkaitan.
3. Jangan membuat ulang struktur yang sudah benar.
4. Jangan menambahkan dependency tanpa persetujuan.
5. Jangan memindahkan business logic ke komponen UI.
6. Jangan menambahkan tabel atau kolom tanpa migration yang ditinjau.
7. Jangan mengubah kontrak API tanpa memeriksa pemanggil langsungnya.

### Setelah mengerjakan

1. Jalankan pemeriksaan yang relevan.
2. Periksa error dan regresi.
3. Periksa akses dan validasi backend.
4. Perbarui dokumentasi jika ada perubahan keputusan.
5. Catat perubahan pada `23-CHANGELOG.md`.
6. Laporkan file yang berubah dan hasil pengujian.

### Menghindari Pemeriksaan Berulang

AI Agent tidak perlu membaca seluruh repository pada setiap tugas.

Gunakan pola berikut:

```text
Task
  |
  v
Read Master Document
  |
  v
Read Relevant Module Document
  |
  v
Inspect Directly Related Files
  |
  v
Inspect Direct Dependencies
  |
  v
Implement Small Change
  |
  v
Run Relevant Tests
  |
  v
Update Documentation
```

Jika tidak ada hubungan langsung dengan suatu file, jangan memeriksanya hanya untuk formalitas.

---

## 8. Standar Ukuran File

Ukuran file harus tetap terkendali agar mudah dipahami dan dirawat.

| Jenis File        |        Target |
| ----------------- | ------------: |
| React Component   | 100–200 baris |
| Custom Hook       |  50–150 baris |
| Service/API       |  50–150 baris |
| Utility           |  30–100 baris |
| Validation Schema |  50–150 baris |

Angka tersebut merupakan target, bukan batas mutlak.

Jika file mulai terlalu panjang:

- Pecah berdasarkan tanggung jawab.
- Pisahkan komponen visual.
- Pisahkan business logic.
- Pisahkan validasi.
- Pisahkan service.
- Hindari pemecahan file yang tidak memberikan manfaat nyata.

Detail standar berada di `04-CODING-STANDARDS.md`.

---

## 9. Manajemen Perubahan

Setiap perubahan yang memengaruhi arsitektur, database, keamanan, atau aturan bisnis harus melalui pemeriksaan dampak.

### Perubahan kecil

Contoh:

- Perbaikan UI.
- Perbaikan teks.
- Perbaikan validasi tampilan.

Dapat dilakukan tanpa ADR baru selama tidak mengubah keputusan proyek.

### Perubahan besar

Contoh:

- Mengganti database.
- Mengganti stack frontend.
- Mengubah model multi-tenancy.
- Mengubah aturan DSP.
- Mengubah kebijakan subscription.
- Mengubah sistem domain publik.

Wajib:

1. Menjelaskan alasan.
2. Mengidentifikasi dampak.
3. Meninjau dokumen terkait.
4. Membuat atau memperbarui ADR.
5. Memperbarui migration jika diperlukan.
6. Menguji regresi.

---

## 10. Risiko dan Mitigasi

| Risiko                         | Mitigasi                              |
| ------------------------------ | ------------------------------------- |
| RLS tidak tepat                | Pengujian akses lintas tenant         |
| Service Role bocor             | Hanya digunakan di backend tepercaya  |
| Roster melebihi batas          | Validasi atomik di database           |
| DSP berubah setelah konfirmasi | Snapshot dan penguncian               |
| Klasemen tidak konsisten       | Perhitungan dari hasil terkonfirmasi  |
| Realtime gagal                 | Fallback polling                      |
| Subdomain tidak berfungsi      | Uji wildcard DNS, hosting, dan TLS    |
| Free Plan mencapai batas       | Monitoring dan evaluasi kapasitas     |
| Backup tidak tersedia          | Prosedur export dan pemulihan         |
| File kode terlalu panjang      | Pemisahan berdasarkan tanggung jawab  |
| Perubahan menimbulkan regresi  | Pengujian terarah dan regression test |

---

## 11. Definition of Done

Sebuah fase dinyatakan selesai jika:

- Semua pekerjaan fase telah diimplementasikan.
- Acceptance criteria terpenuhi.
- Validasi frontend dan backend sesuai.
- Keamanan dan authorization diperiksa.
- Tidak ada error kritis.
- File tidak memiliki tanggung jawab yang berlebihan.
- Pengujian relevan berhasil.
- Dokumentasi diperbarui.
- Changelog diperbarui.
- Tidak ada keputusan penting yang hanya tersimpan dalam percakapan.

---

## 12. Batas MVP

MVP TarkamPro dinyatakan siap ketika:

1. Super Admin dapat membuat dan mengelola Organizer.
2. Super Admin dapat mengatur masa sewa secara manual.
3. Organizer dapat mengelola beberapa turnamen.
4. Organizer dapat mengelola tim dan pemain.
5. Sistem dapat menegakkan aturan roster.
6. Sistem dapat membuat format kompetisi dan jadwal.
7. Sistem dapat mengelola DSP dan pertandingan.
8. Sistem dapat menghitung klasemen berdasarkan hasil resmi.
9. Setiap turnamen dapat memiliki halaman publik melalui subdomain.
10. Pengunjung dapat melihat informasi turnamen yang dipublikasikan.
11. Perubahan penting dapat diperbarui melalui Realtime atau fallback.
12. Data setiap Organizer terlindungi.
13. Aplikasi dapat digunakan pada lingkungan production.

---

## 13. Dokumen Terkait

- `00-PROJECT-MASTER.md`
- `02-TECH-STACK.md`
- `03-ARCHITECTURE.md`
- `04-CODING-STANDARDS.md`
- `05-DATABASE-DESIGN.md`
- `06-AUTHENTICATION-AUTHORIZATION.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `08-UI-UX-GUIDELINES.md`
- `09-ROUTING-AND-PUBLIC-PAGES.md`
- `10-TOURNAMENT-MANAGEMENT.md`
- `11-TEAM-AND-PLAYER-MANAGEMENT.md`
- `12-ROSTER-REGISTRATION-RULES.md`
- `13-COMPETITION-ENGINE.md`
- `14-MATCH-CENTER.md`
- `15-SUPER-ADMIN-MODULE.md`
- `16-ORGANIZER-MODULE.md`
- `17-PUBLIC-TOURNAMENT-MODULE.md`
- `18-SUBSCRIPTION-MANAGEMENT.md`
- `19-REALTIME-SYSTEM.md`
- `21-TESTING-AND-QUALITY.md`
- `22-DEPLOYMENT-GUIDE.md`
- `23-CHANGELOG.md`

---

**Status:** Approved for Initial Implementation

Dokumen ini menjadi panduan urutan implementasi TarkamPro. Perubahan tahapan harus mengikuti keputusan arsitektur dan kebutuhan dependensi teknis.
