# 23 — CHANGELOG

**Project:** TarkamPro  
**Document:** Changelog  
**Version:** 1.0  
**Status:** Active  
**Last Updated:** 2026-12-06

---

## 1. Tujuan

Dokumen ini mencatat seluruh perubahan penting pada proyek TarkamPro.

Changelog digunakan untuk:

1. Melacak perkembangan proyek.
2. Mencatat perubahan fitur.
3. Mencatat perubahan database.
4. Mencatat revisi arsitektur.
5. Mencatat keputusan teknis.
6. Membantu AI Agent memahami kondisi terbaru proyek.
7. Mencegah penggunaan spesifikasi lama.
8. Mempermudah proses debugging dan maintenance.

Setiap perubahan penting harus memiliki catatan yang dapat ditelusuri.

## 2. Aturan Changelog

### 2.1 Perubahan yang wajib dicatat

Catat perubahan yang memengaruhi:

- Arsitektur.
- Tech stack.
- Database.
- Authentication.
- Authorization.
- Multi-tenancy.
- Security.
- Aturan bisnis.
- Fitur utama.
- Struktur routing.
- API dan service contract.
- Deployment.
- Keputusan produk.

### 2.2 Perubahan yang tidak wajib dicatat

Perubahan kecil yang tidak memengaruhi perilaku aplikasi, seperti:

- Perbaikan typo.
- Perubahan whitespace.
- Perbaikan komentar.
- Perapian kode tanpa perubahan perilaku.

Perubahan tersebut tetap dapat dicatat jika merupakan bagian dari release penting.

### 2.3 Format tanggal

Gunakan format:

```text
YYYY-MM-DD
```

### 2.4 Format kategori

Gunakan kategori berikut:

| Kategori      | Penggunaan                              |
| ------------- | --------------------------------------- |
| Added         | Penambahan fitur                        |
| Changed       | Perubahan fitur atau perilaku           |
| Fixed         | Perbaikan bug                           |
| Security      | Perubahan keamanan                      |
| Database      | Perubahan struktur atau aturan database |
| Architecture  | Perubahan arsitektur                    |
| Documentation | Perubahan dokumentasi                   |
| Deprecated    | Fitur yang tidak lagi direkomendasikan  |
| Removed       | Penghapusan fitur                       |
| Deployment    | Perubahan konfigurasi deployment        |

---

## 3. Riwayat Perubahan Proyek

## [2026-12-06] — Initial Project Documentation

**Version:** 1.0.0  
**Type:** Project Initialization

### Added

- Identitas produk TarkamPro.
- Konsep SaaS penyewaan platform turnamen.
- Sistem multi-tenant.
- Peran Super Admin dan Organizer.
- Sistem pengelolaan beberapa turnamen per Organizer.
- Format kompetisi utama.
- Aturan pengelolaan tim dan pemain.
- Aturan roster dan DSP.
- Strategi website publik per subdomain.
- Strategi subscription manual.
- Standar arsitektur frontend dan backend.

### Technology Decisions

- React.js.
- Vite.
- JavaScript.
- Tailwind CSS.
- Supabase.
- PostgreSQL.
- Supabase Auth.
- Supabase Storage.
- Supabase Realtime.
- Supabase Edge Functions.
- React Router.
- Lucide React.
- React Hook Form.
- Zod.
- npm.
- Git.

### Infrastructure Decisions

- Supabase Free Plan digunakan untuk tahap awal dan MVP.
- Domain utama dikelola oleh TarkamPro.
- Website publik menggunakan subdomain per turnamen.
- Hosting frontend harus mendukung wildcard subdomain.
- Subscription dikelola secara manual oleh Super Admin.

### Security Decisions

- Data Organizer harus terisolasi.
- RLS digunakan untuk perlindungan database.
- Service Role Key tidak boleh digunakan di frontend.
- Pengunjung publik hanya membaca data yang dipublikasikan.
- Hak akses harus divalidasi di backend.

### Business Rules

- Setiap turnamen memiliki batas minimum dan maksimum pemain.
- Penambahan pemain pada putaran berikutnya bergantung pada konfigurasi turnamen.
- Pemain dari tim tereliminasi tidak dapat dipindahkan ke tim lain.
- DSP resmi harus immutable.
- Snapshot pemain harus dipertahankan untuk histori pertandingan.
- Validasi batas roster harus dijalankan secara atomik.

---

## 4. Daftar Dokumen Proyek

| File                                 | Deskripsi                     | Status   |
| ------------------------------------ | ----------------------------- | -------- |
| `00-PROJECT-MASTER.md`               | Sumber utama keputusan proyek | Approved |
| `01-PROJECT-OVERVIEW.md`             | Gambaran umum produk          | Approved |
| `02-TECH-STACK.md`                   | Teknologi proyek              | Approved |
| `03-ARCHITECTURE.md`                 | Arsitektur sistem             | Approved |
| `04-CODING-STANDARDS.md`             | Standar kode                  | Approved |
| `05-DATABASE-DESIGN.md`              | Desain database               | Approved |
| `06-AUTHENTICATION-AUTHORIZATION.md` | Autentikasi dan hak akses     | Approved |
| `07-MULTI-TENANCY-SECURITY.md`       | Isolasi tenant dan keamanan   | Approved |
| `08-UI-UX-GUIDELINES.md`             | Standar desain antarmuka      | Approved |
| `09-ROUTING-AND-PUBLIC-PAGES.md`     | Routing dan subdomain publik  | Approved |
| `10-TOURNAMENT-MANAGEMENT.md`        | Pengelolaan turnamen          | Approved |
| `11-TEAM-AND-PLAYER-MANAGEMENT.md`   | Pengelolaan tim dan pemain    | Approved |
| `12-ROSTER-REGISTRATION-RULES.md`    | Aturan roster                 | Approved |
| `13-COMPETITION-ENGINE.md`           | Sistem kompetisi              | Approved |
| `14-MATCH-CENTER.md`                 | Pengelolaan pertandingan      | Approved |
| `15-SUPER-ADMIN-MODULE.md`           | Modul Super Admin             | Approved |
| `16-ORGANIZER-MODULE.md`             | Modul Organizer               | Approved |
| `17-PUBLIC-TOURNAMENT-MODULE.md`     | Website publik turnamen       | Approved |
| `18-SUBSCRIPTION-MANAGEMENT.md`      | Pengelolaan masa sewa         | Approved |
| `19-REALTIME-SYSTEM.md`              | Sistem pembaruan Realtime     | Approved |
| `20-IMPLEMENTATION-ROADMAP.md`       | Tahapan implementasi          | Approved |
| `21-TESTING-AND-QUALITY.md`          | Pengujian dan kualitas        | Approved |
| `22-DEPLOYMENT-GUIDE.md`             | Deployment dan operasional    | Approved |
| `23-CHANGELOG.md`                    | Riwayat perubahan             | Active   |

Status Approved menunjukkan dokumen telah disetujui sebagai acuan awal implementasi, bukan berarti seluruh fitur yang dijelaskan sudah selesai dibuat.

---

## 5. Template Pencatatan Perubahan

Gunakan format berikut setiap kali terdapat perubahan penting.

```markdown
## [YYYY-MM-DD] — Nama Perubahan

**Version:** X.Y.Z
**Type:** Feature / Fix / Security / Architecture

### Added

- Penambahan fitur.

### Changed

- Perubahan perilaku atau struktur.

### Fixed

- Perbaikan bug.

### Database

- Perubahan tabel, kolom, constraint, policy, atau migration.

### Security

- Perubahan authorization, RLS, atau validasi.

### Documentation

- Dokumen yang diperbarui.

### Impact

- Modul yang terdampak.

### Testing

- Pengujian yang dilakukan dan hasilnya.

### Notes

- Informasi tambahan.
```

Bagian yang tidak relevan boleh dihilangkan.

---

## 6. Aturan Versioning

Gunakan Semantic Versioning untuk release aplikasi.

Format:

```text
MAJOR.MINOR.PATCH
```

### MAJOR

Perubahan besar yang dapat menyebabkan ketidakcocokan.

Contoh:

- Perubahan arsitektur utama.
- Perubahan besar model database.
- Perubahan API yang tidak kompatibel.

### MINOR

Penambahan fitur baru yang tetap kompatibel.

Contoh:

- Penambahan modul statistik.
- Penambahan fitur pengelolaan turnamen.
- Penambahan fitur dashboard.

### PATCH

Perbaikan tanpa perubahan besar.

Contoh:

- Perbaikan bug.
- Perbaikan validasi.
- Perbaikan tampilan minor.

Versioning dokumentasi dapat mengikuti versi dokumen masing-masing dan tidak harus selalu sama dengan versi aplikasi.

---

## 7. Aturan Database Migration History

Setiap perubahan database harus memiliki migration tersendiri.

Contoh:

```text
supabase/migrations/
├── 202612060001_initial_schema.sql
├── 202612060002_core_rls.sql
├── 202612060003_roster_constraints.sql
└── 202612060004_match_squad_snapshot.sql
```

Aturan:

1. Jangan mengubah migration lama yang sudah diterapkan pada lingkungan bersama tanpa prosedur yang disetujui.
2. Buat migration baru untuk perubahan berikutnya.
3. Catat perubahan penting dalam changelog.
4. Uji migration sebelum production.
5. Pastikan dokumentasi database tetap sesuai dengan kondisi aktual.
6. Jangan membuat migration hanya berdasarkan asumsi AI Agent.

---

## 8. Aturan AI Agent

AI Agent wajib membaca changelog ketika:

- Melanjutkan pekerjaan sebelumnya.
- Mengubah fitur yang sudah ada.
- Memeriksa keputusan terbaru.
- Melakukan perubahan database.
- Mengubah arsitektur.
- Memperbaiki bug yang mungkin berkaitan dengan perubahan terdahulu.

### Prosedur

1. Baca `00-PROJECT-MASTER.md`.
2. Baca dokumen modul terkait.
3. Periksa bagian changelog yang relevan.
4. Periksa file implementasi yang langsung berkaitan.
5. Lakukan perubahan.
6. Jalankan pengujian.
7. Perbarui dokumentasi.
8. Tambahkan catatan changelog.

### Larangan

- Jangan menganggap fitur sudah selesai hanya karena dokumentasinya Approved.
- Jangan menganggap migration sudah diterapkan hanya karena tercantum di dokumentasi.
- Jangan mengarang riwayat implementasi.
- Jangan menghapus keputusan lama tanpa mencatat perubahan.
- Jangan mengubah keputusan utama secara diam-diam.
- Jangan membaca seluruh repository jika tugas hanya menyentuh satu modul.

---

## 9. Status Implementasi

Bagian ini diperbarui selama pengembangan berlangsung.

| Phase | Modul                          | Status              |
| ----- | ------------------------------ | ------------------- |
| 0     | Project Preparation            | Documentation Ready |
| 1     | Frontend Foundation            | Not Started         |
| 2     | Supabase Foundation            | Not Started         |
| 3     | Core Database & Multi-Tenancy  | Not Started         |
| 4     | Authentication & Authorization | Not Started         |
| 5     | Super Admin & Subscription     | Not Started         |
| 6     | Organizer & Tournament         | Not Started         |
| 7     | Team, Player & Roster          | Not Started         |
| 8     | Competition Engine             | Not Started         |
| 9     | Match Center & DSP             | Not Started         |
| 10    | Public Tournament Website      | Not Started         |
| 11    | Realtime System                | Not Started         |
| 12    | Testing & Security Review      | Not Started         |
| 13    | Deployment & MVP Launch        | Not Started         |

**Penting:** Status di atas merupakan status dokumentasi dan rencana awal. Status implementasi harus diperbarui berdasarkan pemeriksaan repository dan hasil pekerjaan nyata.

---

## 10. Prinsip Utama

Changelog TarkamPro harus selalu:

- Akurat.
- Ringkas.
- Dapat ditelusuri.
- Tidak mengandung asumsi.
- Sesuai dengan perubahan aktual.
- Konsisten dengan dokumentasi lainnya.

**Status:** Active

Dokumen ini menjadi catatan resmi perkembangan TarkamPro dan harus diperbarui sepanjang siklus pengembangan proyek.
