# 24 — IMPLEMENTATION CHECKLIST

**Project:** TarkamPro  
**Document:** Implementation Checklist  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Date:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menjadi checklist utama untuk mengimplementasikan TarkamPro berdasarkan seluruh keputusan produk, arsitektur, database, keamanan, dan desain yang telah disepakati.

Tujuan utamanya:

1. Memastikan implementasi mengikuti dokumentasi resmi.
2. Menghindari pengerjaan fitur secara acak.
3. Mengurangi pemeriksaan file yang tidak diperlukan.
4. Menjaga konsistensi struktur kode.
5. Mencegah file menjadi terlalu panjang.
6. Memastikan setiap fitur memiliki validasi dan pengujian.
7. Memastikan AI Agent tidak mengubah keputusan proyek tanpa persetujuan.

Dokumen ini digunakan bersama `00-PROJECT-MASTER.md` dan dokumen modul terkait.

## 2. Prinsip Implementasi

Semua pekerjaan wajib mengikuti prinsip berikut.

### 2.1 Documentation First

Sebelum mengerjakan fitur:

- Baca `00-PROJECT-MASTER.md`.
- Baca dokumen modul yang relevan.
- Periksa ADR terkait jika menyentuh keputusan arsitektur.
- Periksa implementasi yang sudah ada sebelum mengubah kode.

Jangan membuat asumsi yang bertentangan dengan dokumentasi.

### 2.2 Small Scope Changes

Setiap pekerjaan harus memiliki ruang lingkup yang jelas.

Contoh:

- Pekerjaan login tidak boleh sekaligus merombak seluruh dashboard.
- Pekerjaan roster tidak boleh mengubah sistem pertandingan tanpa kebutuhan.
- Perbaikan komponen UI tidak boleh mengubah struktur database tanpa alasan.

Ubah file sesedikit mungkin, tetapi jangan mengorbankan pemisahan tanggung jawab.

### 2.3 Single Source of Truth

Gunakan dokumen berikut sebagai sumber keputusan:

| Kebutuhan                   | Dokumen Utama                        |
| --------------------------- | ------------------------------------ |
| Identitas dan aturan proyek | `00-PROJECT-MASTER.md`               |
| Stack teknologi             | `02-TECH-STACK.md`                   |
| Arsitektur                  | `03-ARCHITECTURE.md`                 |
| Standar kode                | `04-CODING-STANDARDS.md`             |
| Database                    | `05-DATABASE-DESIGN.md`              |
| Authentication              | `06-AUTHENTICATION-AUTHORIZATION.md` |
| Keamanan tenant             | `07-MULTI-TENANCY-SECURITY.md`       |
| UI/UX                       | `08-UI-UX-GUIDELINES.md`             |
| Public subdomain            | `09-ROUTING-AND-PUBLIC-PAGES.md`     |
| Aturan roster               | `12-ROSTER-REGISTRATION-RULES.md`    |
| Kompetisi                   | `13-COMPETITION-ENGINE.md`           |
| Pertandingan                | `14-MATCH-CENTER.md`                 |
| Deployment                  | `22-DEPLOYMENT-GUIDE.md`             |

Jika dua dokumen tampak bertentangan, jangan memilih salah satunya secara diam-diam. Identifikasi konflik dan minta keputusan atau lakukan pembaruan dokumentasi yang disetujui.

## 3. Repository Setup

### 3.1 Project Initialization

- [ ] Pastikan Node.js dan npm tersedia.
- [ ] Buat repository Git.
- [ ] Inisialisasi React + Vite.
- [ ] Gunakan JavaScript, bukan TypeScript.
- [ ] Pasang Tailwind CSS sesuai konfigurasi versi yang dipilih.
- [ ] Pasang React Router.
- [ ] Pasang Lucide React.
- [ ] Pasang React Hook Form.
- [ ] Pasang Zod.
- [ ] Pasang @hookform/resolvers.
- [ ] Konfigurasikan ESLint.
- [ ] Buat `.gitignore`.
- [ ] Buat `.env.example`.
- [ ] Pastikan project dapat dijalankan secara lokal.

### 3.2 Initial Repository Structure

```text
TarkamPro/
├── docs/
│   ├── decisions/
│   └── ...
├── public/
├── src/
│   ├── app/
│   │   ├── router/
│   │   ├── providers/
│   │   └── layouts/
│   ├── components/
│   │   ├── ui/
│   │   ├── forms/
│   │   └── shared/
│   ├── features/
│   │   ├── auth/
│   │   ├── super-admin/
│   │   ├── organizers/
│   │   ├── tournaments/
│   │   ├── teams/
│   │   ├── players/
│   │   ├── roster/
│   │   ├── competitions/
│   │   ├── matches/
│   │   └── public-tournament/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── utils/
│   ├── constants/
│   └── styles/
├── supabase/
│   ├── migrations/
│   └── functions/
├── .env.example
├── package.json
└── README.md
```

Struktur tersebut merupakan struktur awal. Folder tambahan hanya dibuat ketika memiliki tanggung jawab nyata.

### 3.3 Initial Quality Check

- [ ] `npm install` berhasil.
- [ ] `npm run dev` berhasil.
- [ ] `npm run build` berhasil.
- [ ] Tidak ada error konfigurasi.
- [ ] Git repository berfungsi.
- [ ] File environment tidak masuk Git.
- [ ] Dependency tidak memiliki duplikasi yang tidak diperlukan.

## 4. Implementation Phases

Urutan implementasi resmi TarkamPro:

### Phase 0 — Documentation and Repository

- [ ] Baca seluruh dokumen keputusan utama yang relevan.
- [ ] Buat repository.
- [ ] Inisialisasi React + Vite.
- [ ] Siapkan struktur folder.
- [ ] Siapkan konfigurasi Tailwind.
- [ ] Siapkan linting.
- [ ] Siapkan environment template.
- [ ] Pastikan build berhasil.

**Acceptance Criteria:**

Project dapat dijalankan dan dibuild tanpa error.

### Phase 1 — Frontend Foundation

- [ ] Buat global CSS.
- [ ] Buat design tokens.
- [ ] Terapkan warna utama TarkamPro.
- [ ] Buat typography.
- [ ] Buat Button.
- [ ] Buat Input.
- [ ] Buat Select.
- [ ] Buat Modal.
- [ ] Buat Dropdown.
- [ ] Buat Badge.
- [ ] Buat Table.
- [ ] Buat Card.
- [ ] Buat Loading State.
- [ ] Buat Empty State.
- [ ] Buat Error State.
- [ ] Buat responsive layout.

**Acceptance Criteria:**

Komponen dasar konsisten dan dapat digunakan ulang oleh seluruh fitur.

### Phase 2 — Supabase Foundation

- [ ] Buat Supabase project.
- [ ] Gunakan Free Plan untuk tahap awal.
- [ ] Hubungkan frontend dengan Supabase.
- [ ] Buat singleton Supabase client.
- [ ] Konfigurasikan environment variable.
- [ ] Buat folder migration.
- [ ] Konfigurasikan Supabase CLI.
- [ ] Uji koneksi database.
- [ ] Uji autentikasi dasar.
- [ ] Pastikan Service Role Key tidak berada di frontend.

**Acceptance Criteria:**

Frontend dapat terhubung ke Supabase menggunakan konfigurasi aman.

### Phase 3 — Database and Security Foundation

- [ ] Buat migration berdasarkan `05-DATABASE-DESIGN.md`.
- [ ] Buat tabel inti.
- [ ] Buat foreign key.
- [ ] Buat unique constraint.
- [ ] Buat index.
- [ ] Buat database function yang diperlukan.
- [ ] Terapkan RLS.
- [ ] Buat policy untuk setiap tabel yang relevan.
- [ ] Buat storage bucket.
- [ ] Atur policy Storage.
- [ ] Uji akses dua organizer berbeda.
- [ ] Uji akses public visitor.

**Acceptance Criteria:**

Struktur database konsisten dan isolasi tenant telah diuji.

### Phase 4 — Authentication and Authorization

- [ ] Buat login.
- [ ] Buat logout.
- [ ] Buat session handling.
- [ ] Buat Auth Provider.
- [ ] Buat Protected Route.
- [ ] Buat Role Guard.
- [ ] Buat Organizer Context.
- [ ] Buat Subscription Guard.
- [ ] Implementasikan reset password.
- [ ] Buat bootstrap Super Admin melalui jalur tepercaya.
- [ ] Uji akses berdasarkan role.

**Acceptance Criteria:**

Pengguna hanya dapat mengakses halaman dan data sesuai hak aksesnya.

### Phase 5 — Super Admin Module

- [x] Dashboard Super Admin.
- [x] Daftar organizer.
- [x] Tambah organizer (provisioning aman dari Phase 4).
- [x] Edit informasi administratif organizer.
- [x] Suspend organizer.
- [x] Aktifkan kembali organizer.
- [x] Pengelolaan akses membership akun organizer (suspend/aktifkan).
- [x] Pengelolaan subscription manual.
- [x] Monitoring turnamen.
- [x] Audit aktivitas administratif.

**Acceptance Criteria:**

Super Admin dapat mengelola Organizer dan masa sewa melalui RPC yang role-checked dan diaudit. Implementasi dan pengujian lokal selesai; migration hosted sudah diterapkan. Verifikasi browser hosted masih tersisa.

### Phase 6 — Organizer Module

- [ ] Organizer Dashboard.
- [ ] Profil organizer.
- [ ] Daftar turnamen.
- [ ] Pemilihan workspace.
- [ ] Ringkasan aktivitas.
- [ ] Status subscription.
- [ ] Navigasi fitur organizer.
- [ ] Validasi akses multi-organizer.

**Acceptance Criteria:**

Organizer dapat mengelola workspace miliknya tanpa dapat mengakses workspace lain.

### Phase 7 — Tournament Management

- [ ] Buat turnamen.
- [ ] Edit turnamen.
- [ ] Hapus atau arsipkan turnamen sesuai aturan.
- [ ] Konfigurasi tanggal.
- [ ] Konfigurasi lokasi.
- [ ] Konfigurasi branding.
- [ ] Konfigurasi format kompetisi.
- [ ] Konfigurasi minimum roster.
- [ ] Konfigurasi maksimum roster.
- [ ] Konfigurasi penambahan roster.
- [ ] Pengaturan lifecycle.
- [ ] Pengaturan publikasi.
- [ ] Pengaturan subdomain.

**Acceptance Criteria:**

Organizer dapat membuat dan mengatur turnamen dengan validasi lifecycle dan konfigurasi yang benar.

### Phase 8 — Team, Player, and Roster

- [ ] CRUD tim.
- [ ] Upload logo tim.
- [ ] CRUD pemain.
- [ ] Upload foto pemain jika digunakan.
- [ ] Pengelolaan membership roster.
- [ ] Validasi minimum roster.
- [ ] Validasi maksimum roster.
- [ ] Registration window.
- [ ] Penambahan pemain pada babak berikutnya.
- [ ] Blokir pemain dari tim gugur.
- [ ] Cegah membership aktif yang bertentangan.
- [ ] Simpan riwayat perubahan roster.
- [ ] Audit seluruh perubahan penting.

**Acceptance Criteria:**

Aturan roster berjalan pada backend/database dan tidak hanya pada frontend.

### Phase 9 — Competition Engine

- [ ] Group Stage.
- [ ] Knockout.
- [ ] League.
- [ ] Group Stage + Knockout.
- [ ] Home & Away.
- [ ] Pengelolaan babak.
- [ ] Pengelolaan grup.
- [ ] Generate jadwal.
- [ ] Generate bracket.
- [ ] Perhitungan klasemen.
- [ ] Penentuan tim lolos.
- [ ] Validasi format kompetisi.

**Acceptance Criteria:**

Sistem dapat membentuk dan mengelola kompetisi sesuai format yang dipilih organizer.

### Phase 10 — Match Center

- [ ] Buat pertandingan.
- [ ] Edit jadwal.
- [ ] Pengelolaan status pertandingan.
- [ ] Penyusunan DSP.
- [ ] Submit DSP.
- [ ] Konfirmasi DSP.
- [ ] Kunci DSP resmi.
- [ ] Input gol.
- [ ] Input kartu.
- [ ] Input pergantian pemain.
- [ ] Input penalti.
- [ ] Pengelolaan skor.
- [ ] Konfirmasi hasil.
- [ ] Koreksi hasil melalui prosedur resmi.
- [ ] Audit aktivitas pertandingan.

**Acceptance Criteria:**

Data pertandingan, DSP, dan hasil resmi konsisten serta memiliki riwayat perubahan.

### Phase 11 — Public Tournament Website

- [ ] Main domain resolver.
- [ ] Tournament subdomain resolver.
- [ ] Halaman beranda.
- [ ] Halaman informasi turnamen.
- [ ] Halaman tim.
- [ ] Halaman pemain.
- [ ] Halaman kompetisi.
- [ ] Halaman klasemen.
- [ ] Halaman pertandingan.
- [ ] Halaman statistik.
- [ ] Branding turnamen.
- [ ] Public data access.
- [ ] Halaman 404.
- [ ] Halaman unpublished tournament.
- [ ] Validasi hostname.
- [ ] Pengujian akses publik.

**Acceptance Criteria:**

Setiap turnamen yang dipublikasikan dapat diakses melalui subdomain masing-masing tanpa membocorkan data internal.

### Phase 12 — Realtime System

- [ ] Realtime match updates.
- [ ] Realtime match status.
- [ ] Realtime confirmed results.
- [ ] Realtime standings refresh.
- [ ] Channel scoping.
- [ ] Connection status.
- [ ] Reconnect handling.
- [ ] Fallback polling.
- [ ] Cleanup subscription.
- [ ] Pengujian akses channel.

**Acceptance Criteria:**

Perubahan penting dapat ditampilkan kepada pengguna tanpa mengorbankan keamanan dan konsistensi database.

### Phase 13 — Testing, Security, and Deployment

- [ ] Unit testing.
- [ ] Component testing.
- [ ] Integration testing.
- [ ] Database testing.
- [ ] RLS testing.
- [ ] Multi-tenant security testing.
- [ ] Roster concurrency testing.
- [ ] DSP immutability testing.
- [ ] End-to-end testing.
- [ ] Responsive testing.
- [ ] Accessibility testing.
- [ ] Performance testing.
- [ ] Production environment.
- [ ] Domain configuration.
- [ ] Wildcard DNS.
- [ ] SSL/TLS.
- [ ] Deployment.
- [ ] Backup and recovery plan.
- [ ] Monitoring.
- [ ] Production smoke test.

**Acceptance Criteria:**

Aplikasi memenuhi standar keamanan, kualitas, dan kesiapan operasional sebelum digunakan secara luas.

## 5. AI Agent Task Workflow

Setiap tugas pengembangan wajib menggunakan alur berikut.

### Step 1 — Understand

- Identifikasi fitur yang diminta.
- Tentukan tujuan perubahan.
- Tentukan acceptance criteria.
- Baca dokumen proyek yang relevan.

### Step 2 — Inspect Only Relevant Files

Jangan memindai seluruh repository secara otomatis.

Periksa:

1. File komponen yang akan diubah.
2. Hook yang digunakan komponen tersebut.
3. Service yang digunakan.
4. Schema validasi terkait.
5. Route atau provider jika memang terdampak.
6. Migration atau database function jika perubahan menyentuh database.

Gunakan pencarian simbol atau import untuk menemukan dependency langsung.

Periksa dependency lanjutan hanya jika diperlukan untuk memahami dampak perubahan.

### Step 3 — Plan

Sebelum menulis kode:

- Sebutkan file yang akan dibuat.
- Sebutkan file yang akan diubah.
- Jelaskan alasan perubahan.
- Jelaskan dependency yang digunakan.
- Tentukan test yang harus dijalankan.

Untuk perubahan kecil, rencana cukup singkat.

### Step 4 — Implement

- Ikuti coding standards.
- Gunakan komponen yang sudah tersedia.
- Gunakan service layer.
- Pisahkan business logic.
- Gunakan schema validasi.
- Terapkan permission dan tenant validation.
- Hindari dependency tambahan yang tidak diperlukan.

### Step 5 — Verify

- Jalankan pemeriksaan yang relevan.
- Jalankan test fitur yang terdampak.
- Jalankan build jika perubahan memengaruhi aplikasi.
- Periksa error console dan hasil operasi.
- Jangan menyatakan berhasil jika belum diuji.

### Step 6 — Report

Setiap tugas harus menghasilkan laporan singkat:

```text
TASK REPORT

Feature:
Status:

Files Created:
- ...

Files Modified:
- ...

Implementation:
- ...

Validation:
- ...

Tests:
- ...

Known Issues:
- ...

Documentation Updated:
- ...
```

## 6. File Length and Code Organization

Semua file harus tetap fokus pada satu tanggung jawab utama.

Target panjang file:

| Jenis File        |        Target |
| ----------------- | ------------: |
| React Component   | 100–200 baris |
| Custom Hook       |  50–150 baris |
| Service/API       |  50–150 baris |
| Utility           |  30–100 baris |
| Validation Schema |  50–150 baris |

Target bukan batas mutlak, tetapi file yang terus berkembang harus dievaluasi dan dipecah.

### 6.1 Wajib Dipisahkan

Contoh pemisahan:

```text
features/
└── tournaments/
    ├── components/
    │   ├── TournamentForm.jsx
    │   └── TournamentTable.jsx
    ├── hooks/
    │   └── useTournaments.js
    ├── services/
    │   └── tournamentService.js
    ├── schemas/
    │   └── tournamentSchema.js
    ├── utils/
    │   └── tournamentHelpers.js
    └── pages/
        └── TournamentListPage.jsx
```

Jangan membuat satu file yang berisi seluruh halaman, form, query, validasi, dan business logic.

## 7. Definition of Done

Sebuah fitur hanya dinyatakan selesai jika:

- [ ] Sesuai kebutuhan produk.
- [ ] Sesuai dokumen arsitektur.
- [ ] Mengikuti coding standards.
- [ ] Permission sudah diperiksa.
- [ ] Tenant isolation sudah diperiksa jika relevan.
- [ ] Validasi frontend dan backend sesuai kebutuhan.
- [ ] Loading state tersedia.
- [ ] Error state tersedia.
- [ ] Empty state tersedia jika diperlukan.
- [ ] Tidak ada error kritis.
- [ ] Test terkait berhasil.
- [ ] Build berhasil jika diperlukan.
- [ ] Dokumentasi diperbarui jika ada perubahan.
- [ ] Tidak ada dependency yang ditambahkan tanpa alasan.
- [ ] Tidak ada file raksasa yang menampung banyak tanggung jawab.

## 8. Change Management

Perubahan terhadap proyek harus mengikuti ketentuan:

1. Perubahan kecil pada implementasi tidak memerlukan ADR baru jika tidak mengubah keputusan arsitektur.
2. Perubahan schema database harus memiliki migration.
3. Perubahan keputusan arsitektur harus dicatat dalam ADR.
4. Perubahan kebutuhan produk harus memperbarui dokumen modul terkait.
5. Perubahan status implementasi harus dicatat dalam changelog.
6. Jangan menandai fitur selesai hanya karena file kodenya sudah dibuat.
7. Status selesai harus didukung bukti implementasi dan pengujian.

## 9. Current Project Status

Status awal setelah penyusunan dokumentasi:

| Area                    | Status      |
| ----------------------- | ----------- |
| Project Documentation   | Completed   |
| Architecture Decisions  | Completed   |
| Repository Setup        | Not Started |
| Frontend Foundation     | Not Started |
| Supabase Foundation     | Not Started |
| Database Implementation | Not Started |
| Authentication          | Not Started |
| Super Admin             | Not Started |
| Organizer               | Not Started |
| Tournament Management   | Not Started |
| Team and Player         | Not Started |
| Roster                  | Not Started |
| Competition Engine      | Not Started |
| Match Center            | Not Started |
| Public Website          | Not Started |
| Realtime                | Not Started |
| Testing and Deployment  | Not Started |

**Catatan:** Dokumentasi yang telah disetujui bukan bukti bahwa fitur sudah diimplementasikan. Status implementasi hanya boleh diperbarui berdasarkan kondisi repository dan hasil pengujian.

## 10. Related Documents

- `00-PROJECT-MASTER.md`
- `03-ARCHITECTURE.md`
- `04-CODING-STANDARDS.md`
- `20-IMPLEMENTATION-ROADMAP.md`
- `21-TESTING-AND-QUALITY.md`
- `22-DEPLOYMENT-GUIDE.md`
- `23-CHANGELOG.md`
- `decisions/ADR-001-TECH-STACK.md`
- `decisions/ADR-002-MULTI-TENANCY.md`
- `decisions/ADR-003-ROSTER-LOCKING.md`
- `decisions/ADR-004-PUBLIC-SUBDOMAIN.md`

---

**Final Status:** Approved for Initial Implementation

Dokumen ini menjadi checklist kerja resmi untuk AI Agent dan developer TarkamPro.
