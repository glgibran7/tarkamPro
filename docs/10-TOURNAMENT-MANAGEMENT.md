# 10 — TOURNAMENT MANAGEMENT

**Project:** TarkamPro  
**Document:** Tournament Management  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan spesifikasi fungsional dan teknis untuk modul Tournament Management.

Modul ini memungkinkan Organizer mengelola beberapa tournament dalam satu akun.

Cakupan:

- Membuat tournament.
- Mengedit informasi tournament.
- Mengatur identitas dan branding.
- Mengatur periode pelaksanaan.
- Mengatur pendaftaran tim.
- Mengatur format kompetisi.
- Mengatur aturan roster.
- Mengatur publikasi tournament.
- Mengatur status tournament.
- Mengarsipkan tournament.
- Mengelola subdomain publik.

Seluruh implementasi harus mengikuti dokumen master, desain database, autentikasi, keamanan, dan UI/UX TarkamPro.

## 2. Tujuan Modul

Tournament Management harus memberikan kemampuan kepada Organizer untuk:

1. Membuat tournament baru.
2. Mengelola informasi tournament.
3. Mengatur aturan kompetisi.
4. Mengatur pendaftaran peserta.
5. Mengatur jumlah tim.
6. Mengatur ketentuan roster pemain.
7. Menyiapkan kompetisi.
8. Mengelola status tournament.
9. Mempublikasikan informasi tournament.
10. Mengarsipkan tournament yang telah selesai.

Satu Organizer dapat memiliki beberapa tournament tanpa mencampurkan data antar-tournament.

## 3. Hak Akses

| Role           | Hak Akses                                                              |
| -------------- | ---------------------------------------------------------------------- |
| Super Admin    | Mengakses dan mengelola seluruh tournament untuk administrasi platform |
| Organizer      | Mengelola tournament miliknya                                          |
| Public Visitor | Membaca informasi tournament yang dipublikasikan                       |

Ketentuan:

- Organizer tidak boleh mengakses tournament organizer lain.
- Public tidak boleh membuat atau mengubah tournament.
- Seluruh operasi harus melewati RLS dan validasi backend/database.
- Super Admin tidak boleh mengubah data kompetisi tanpa mengikuti prosedur audit.

## 4. Tournament Lifecycle

Setiap tournament memiliki siklus hidup.

Status utama:

```text
Draft
  |
  v
Registration
  |
  v
Preparation
  |
  v
Ongoing
  |
  v
Completed
  |
  v
Archived
```

### 4.1 Draft

Tournament baru dibuat dan masih dalam tahap konfigurasi.

Karakteristik:

- Informasi dasar dapat diedit.
- Format kompetisi dapat ditentukan.
- Aturan roster dapat dikonfigurasi.
- Tim dapat disiapkan.
- Belum tersedia untuk publik.
- Belum dianggap siap dimainkan.

### 4.2 Registration

Tournament memasuki periode pendaftaran peserta.

Karakteristik:

- Pendaftaran tim dapat dibuka.
- Organizer dapat menambah atau memproses tim.
- Informasi tournament dapat dipublikasikan.
- Aturan pendaftaran harus sudah ditetapkan.
- Batas jumlah tim harus diterapkan.

### 4.3 Preparation

Pendaftaran telah ditutup atau persiapan kompetisi dimulai.

Karakteristik:

- Data tim diverifikasi.
- Roster disiapkan.
- Grup atau struktur kompetisi dibentuk.
- Jadwal pertandingan dibuat.
- Pengaturan pertandingan diperiksa.

Perubahan konfigurasi kompetisi harus dibatasi setelah persiapan final dilakukan.

### 4.4 Ongoing

Tournament sedang berlangsung.

Karakteristik:

- Pertandingan dapat dijalankan.
- Hasil pertandingan dicatat.
- Klasemen diperbarui.
- Statistik dihitung.
- Roster mengikuti aturan registrasi yang telah ditetapkan.
- Perubahan struktur kompetisi dibatasi.

### 4.5 Completed

Seluruh pertandingan yang diwajibkan telah diselesaikan dan hasil kompetisi telah ditetapkan.

Karakteristik:

- Hasil pertandingan tersedia.
- Klasemen final dapat ditampilkan.
- Statistik akhir dapat dihitung.
- Riwayat pertandingan tetap tersedia.
- Operasi normal yang dapat mengubah hasil akhir dibatasi.

### 4.6 Archived

Tournament telah diarsipkan.

Karakteristik:

- Data tetap tersimpan.
- Riwayat dapat dibaca sesuai hak akses.
- Operasi perubahan normal diblokir.
- Halaman publik mengikuti kebijakan publikasi arsip.
- Penghapusan permanen tidak tersedia melalui operasi biasa.

## 5. Status Transition Rules

Perubahan status harus mengikuti aturan yang jelas.

| Dari         | Ke           | Ketentuan                           |
| ------------ | ------------ | ----------------------------------- |
| Draft        | Registration | Konfigurasi minimum valid           |
| Registration | Preparation  | Pendaftaran ditutup                 |
| Preparation  | Ongoing      | Persiapan kompetisi dinyatakan siap |
| Ongoing      | Completed    | Seluruh pertandingan wajib selesai  |
| Completed    | Archived     | Organizer mengarsipkan tournament   |

Perubahan status tidak boleh dilakukan hanya dengan mengganti nilai melalui frontend.

Gunakan fungsi atau operasi backend/database yang memvalidasi:

- Status saat ini.
- Status tujuan.
- Hak akses.
- Kelengkapan data.
- Aturan kompetisi.
- Kondisi pertandingan.
- Dampak terhadap roster dan hasil pertandingan.

Jika dibutuhkan pembukaan kembali tournament yang sudah selesai atau diarsipkan, tindakan tersebut harus melalui prosedur administratif khusus dan tercatat dalam audit log.

Jangan membuat transisi mundur secara bebas.

## 6. Create Tournament

### 6.1 Informasi Dasar

Form pembuatan tournament mencakup:

| Field              | Tipe     | Wajib          |
| ------------------ | -------- | -------------- |
| Tournament Name    | Text     | Ya             |
| Slug               | Text     | Ya             |
| Description        | Textarea | Tidak          |
| Logo               | Image    | Tidak          |
| Banner             | Image    | Tidak          |
| Organizer          | Relasi   | Otomatis       |
| Year               | Number   | Ya             |
| Venue              | Text     | Tidak          |
| City               | Text     | Tidak          |
| Start Date         | Date     | Ya             |
| End Date           | Date     | Ya             |
| Registration Start | Date     | Ya             |
| Registration End   | Date     | Ya             |
| Status             | Enum     | Otomatis Draft |

Organizer ID harus berasal dari konteks pengguna yang telah diverifikasi, bukan dipercaya dari input frontend.

### 6.2 Validasi

- Nama tournament tidak boleh kosong.
- Slug harus valid dan unik dalam konteks domain yang ditentukan.
- Tahun harus masuk akal.
- Tanggal selesai tidak boleh lebih awal dari tanggal mulai.
- Tanggal pendaftaran harus konsisten dengan periode tournament.
- File logo dan banner harus memenuhi aturan Storage.
- Organizer harus aktif dan memiliki hak operasional.

Tanggal disimpan dengan tipe database yang sesuai. Untuk waktu pertandingan, gunakan aturan timezone yang konsisten dan simpan timestamp secara benar.

### 6.3 Default Value

Saat tournament dibuat:

```text
status = draft
is_published = false
```

Nilai lain mengikuti default pada desain database.

## 7. Tournament Information Management

Organizer dapat mengubah informasi tournament selama perubahan tersebut masih diperbolehkan oleh status tournament.

Data yang dapat dikelola:

- Nama.
- Deskripsi.
- Logo.
- Banner.
- Tahun.
- Venue.
- Kota.
- Tanggal pelaksanaan.
- Informasi kontak publik jika diizinkan.

Perubahan informasi publik harus langsung tercermin pada website tournament setelah data berhasil disimpan.

Perubahan penting dapat dicatat melalui audit log.

## 8. Competition Configuration

Setiap tournament harus memiliki konfigurasi format kompetisi.

Format yang didukung MVP:

1. Group Stage.
2. Knockout.
3. League.
4. Group Stage + Knockout.
5. Home & Away.

### 8.1 Group Stage

Konfigurasi:

- Jumlah grup.
- Jumlah tim per grup.
- Pembagian tim.
- Sistem pertandingan.
- Jumlah tim yang lolos.
- Aturan klasemen.
- Aturan tie-breaker.

### 8.2 Knockout

Konfigurasi:

- Jumlah peserta.
- Sistem bracket.
- Babak kompetisi.
- Aturan penentuan pemenang.
- Extra time jika digunakan.
- Adu penalti jika digunakan.

### 8.3 League

Konfigurasi:

- Jumlah tim.
- Sistem pertemuan.
- Jadwal pertandingan.
- Poin kemenangan.
- Poin seri.
- Poin kekalahan.
- Aturan tie-breaker.

### 8.4 Group Stage + Knockout

Konfigurasi:

- Jumlah grup.
- Jumlah tim per grup.
- Tim yang lolos.
- Aturan klasemen.
- Struktur babak knockout.
- Penentuan pasangan pertandingan.

### 8.5 Home & Away

Konfigurasi:

- Jumlah leg.
- Jadwal setiap leg.
- Aturan agregat skor.
- Aturan penentuan pemenang jika agregat seri.

Konfigurasi format kompetisi secara lengkap dikelola oleh modul Competition Engine.

Tournament Management hanya bertanggung jawab menyimpan konfigurasi awal dan memastikan konfigurasi memenuhi syarat.

## 9. Team Registration Configuration

Organizer dapat menentukan aturan pendaftaran tim.

Konfigurasi:

| Field                       | Fungsi                              |
| --------------------------- | ----------------------------------- |
| `max_teams`                 | Batas maksimum tim                  |
| `min_teams`                 | Batas minimum tim                   |
| `registration_start`        | Awal pendaftaran                    |
| `registration_end`          | Akhir pendaftaran                   |
| `allow_public_registration` | Apakah pendaftaran publik diizinkan |

`allow_public_registration` merupakan konfigurasi opsional yang dapat diaktifkan ketika fitur pendaftaran publik telah diimplementasikan.

Untuk MVP, Organizer dapat mengelola pendaftaran tim secara manual.

Validasi:

- Jumlah tim tidak boleh melebihi batas maksimum.
- Tournament harus berada pada tahap yang mengizinkan pendaftaran.
- Tim harus terhubung ke tournament yang benar.
- Pendaftaran setelah batas waktu harus ditolak kecuali ada tindakan administratif yang sah.

## 10. Roster Configuration

Setiap tournament wajib memiliki aturan roster.

Konfigurasi utama:

| Field                    | Fungsi                                       |
| ------------------------ | -------------------------------------------- |
| `min_players_per_team`   | Minimum pemain                               |
| `max_players_per_team`   | Maksimum pemain                              |
| `allow_roster_additions` | Izin penambahan pemain pada babak berikutnya |

### 10.1 Minimum Roster

Tournament menetapkan jumlah minimum pemain yang harus dipenuhi pada checkpoint validasi yang sesuai.

Jangan memaksa minimum roster harus selalu terpenuhi pada setiap perubahan kecil jika kebijakan kompetisi tidak mengharuskannya.

### 10.2 Maximum Roster

Jumlah pemain tidak boleh melewati batas maksimum.

Validasi dilakukan pada database melalui transaksi atau fungsi atomik.

### 10.3 Roster Additions

Organizer dapat menentukan apakah penambahan pemain pada babak berikutnya diperbolehkan.

Jika diizinkan:

- Harus tersedia slot roster.
- Harus berada dalam registration window.
- Pemain harus memenuhi persyaratan tournament.
- Pemain dari tim yang telah tereliminasi tidak boleh dipindahkan ke tim lain.
- Perubahan harus tercatat dalam riwayat roster.

Detail lengkap mengikuti `12-ROSTER-REGISTRATION-RULES.md`.

### 10.4 Configuration Lock

Setelah tournament memasuki tahap Preparation dan roster atau jadwal telah difinalisasi, perubahan aturan roster harus dibatasi.

Ketika tournament sudah Ongoing, perubahan konfigurasi roster tidak boleh dilakukan melalui edit biasa.

Jika terdapat kebutuhan khusus, gunakan prosedur koreksi administratif yang memiliki audit trail.

## 11. Match and Schedule Configuration

Organizer dapat mengatur:

- Tanggal pertandingan.
- Waktu pertandingan.
- Venue.
- Home team.
- Away team.
- Babak pertandingan.
- Status pertandingan.

Pembuatan dan pengelolaan pertandingan dilakukan melalui Match Center.

Tournament Management bertanggung jawab memastikan konfigurasi tournament memungkinkan pertandingan dibuat.

Validasi:

- Kedua tim harus berasal dari tournament yang sama.
- Tim tidak boleh sama pada pertandingan yang sama.
- Jadwal harus mengikuti struktur kompetisi.
- Tidak boleh ada pertandingan yang tidak sesuai dengan babak.
- Perubahan jadwal tidak boleh merusak riwayat pertandingan.

## 12. Tournament Publication

Tournament dapat dipublikasikan melalui subdomain.

Contoh:

```text
https://liga-desa.tarkampro.com
```

### 12.1 Publication Requirements

Sebelum publikasi:

- Informasi tournament valid.
- Logo atau identitas publik tersedia jika diwajibkan.
- Subdomain valid dan unik.
- Informasi publik tidak mengandung data pribadi yang tidak diizinkan.
- Organizer memiliki akses operasional.
- Status tournament mengizinkan publikasi.

Tournament dapat dipublikasikan sebelum pertandingan dimulai, misalnya pada tahap Registration.

### 12.2 Publication Status

Pisahkan status lifecycle tournament dari status publikasinya.

Contoh:

```text
Tournament Status: registration
Publication Status: published
```

Keduanya memiliki tujuan berbeda.

`status` menunjukkan tahap penyelenggaraan tournament.

`is_published` menunjukkan apakah informasi tournament tersedia untuk publik.

### 12.3 Unpublish

Organizer dapat menonaktifkan publikasi jika memiliki izin dan status tournament mengizinkan tindakan tersebut.

Unpublish tidak boleh menghapus data tournament.

Perubahan status publikasi harus dicatat.

## 13. Subdomain Management

Setiap tournament dapat memiliki subdomain publik utama.

Contoh:

```text
liga-desa.tarkampro.com
```

Organizer dapat:

- Memeriksa ketersediaan subdomain.
- Mengajukan subdomain.
- Mengubah subdomain jika diizinkan.
- Menonaktifkan domain publik.

Ketentuan:

- Subdomain harus unik secara global.
- Reserved subdomain tidak boleh digunakan.
- Subdomain harus tervalidasi di database.
- Perubahan harus tercatat dalam audit log.
- Subdomain tidak boleh menjadi dasar authorization.
- Domain hanya boleh menampilkan tournament yang terkait dan dipublikasikan.

Detail implementasi mengikuti `09-ROUTING-AND-PUBLIC-PAGES.md`.

## 14. Tournament Settings

Halaman pengaturan tournament dapat dibagi menjadi beberapa bagian.

```text
Tournament Settings
│
├── General Information
├── Branding
├── Schedule
├── Registration
├── Competition Format
├── Roster Rules
├── Public Website
└── Advanced Settings
```

Pisahkan form berdasarkan tanggung jawab.

Jangan membuat satu form besar yang menggabungkan semua pengaturan tournament.

Setiap perubahan harus memiliki validasi dan feedback yang jelas.

## 15. Tournament Dashboard

Setiap tournament dapat memiliki dashboard khusus.

Informasi yang ditampilkan:

- Nama tournament.
- Status.
- Jumlah tim.
- Jumlah pemain.
- Total pertandingan.
- Pertandingan selesai.
- Pertandingan mendatang.
- Status roster.
- Status publikasi.
- Subdomain publik.

Contoh:

```text
Tournament Overview
│
├── Tournament Status
├── Teams Registered
├── Players Registered
├── Matches Scheduled
├── Matches Completed
├── Roster Readiness
└── Public Website
```

Semua angka harus berasal dari data database yang sesuai.

Jangan menggunakan angka statis atau menghitung ulang data secara tidak konsisten pada setiap halaman.

## 16. Tournament Archiving

Tournament dapat diarsipkan setelah selesai.

Ketentuan:

- Tournament harus memenuhi syarat pengarsipan.
- Pertandingan wajib telah selesai.
- Hasil final telah ditetapkan.
- Tidak ada proses kompetisi aktif yang tertunda.
- Riwayat pertandingan tetap tersedia.
- DSP resmi tetap tersimpan.
- Audit log tetap dapat ditelusuri.

Tournament archived tidak boleh dihapus melalui fitur normal.

Jika diperlukan penghapusan permanen karena alasan hukum atau kebijakan data, prosesnya harus melalui prosedur administratif khusus dan mempertimbangkan integritas catatan kompetisi.

## 17. Database Integration

Tabel utama yang digunakan:

| Tabel                         | Fungsi                     |
| ----------------------------- | -------------------------- |
| `tournaments`                 | Informasi utama tournament |
| `tournament_domains`          | Identitas subdomain        |
| `teams`                       | Tim peserta                |
| `players`                     | Data pemain                |
| `team_roster_memberships`     | Riwayat roster             |
| `tournament_rounds`           | Babak kompetisi            |
| `roster_registration_windows` | Periode registrasi pemain  |
| `competition_groups`          | Grup kompetisi             |
| `competition_group_teams`     | Relasi grup dan tim        |
| `matches`                     | Pertandingan               |
| `audit_logs`                  | Riwayat operasi            |

Seluruh tabel harus mengikuti relasi dan constraint pada `05-DATABASE-DESIGN.md`.

### 17.1 Ownership

Tournament harus memiliki `organizer_id`.

Semua query dan mutasi harus memverifikasi kepemilikan organizer.

### 17.2 Data Integrity

Gunakan:

- Foreign key.
- Unique constraint.
- Check constraint.
- Composite foreign key jika diperlukan.
- Trigger.
- Database functions.

Jangan mengandalkan validasi frontend untuk menjaga konsistensi relasi.

## 18. Service Layer

Pisahkan logika tournament ke dalam service.

Struktur:

```text
src/
└── features/
    └── tournaments/
        ├── components/
        ├── pages/
        ├── hooks/
        ├── services/
        │   ├── tournament.service.js
        │   ├── tournament-status.service.js
        │   ├── tournament-publication.service.js
        │   └── tournament-domain.service.js
        ├── schemas/
        │   └── tournament.schema.js
        └── utils/
            └── tournament-helpers.js
```

Tanggung jawab:

**tournament.service.js**

- Create tournament.
- Get tournament.
- Update basic information.
- List organizer tournaments.

**tournament-status.service.js**

- Validasi perubahan status.
- Menjalankan transisi status yang diizinkan.

**tournament-publication.service.js**

- Publish tournament.
- Unpublish tournament.
- Memeriksa kesiapan publikasi.

**tournament-domain.service.js**

- Memeriksa ketersediaan subdomain.
- Mengatur domain tournament.
- Mengubah domain sesuai aturan.

Service frontend tidak menggantikan validasi database.

Operasi sensitif harus menggunakan database function atau backend yang sesuai.

## 19. Validation and Error Handling

Validasi harus dilakukan pada dua lapisan:

1. Frontend menggunakan Zod.
2. Backend/database menggunakan constraint dan business logic.

Contoh error:

| Kondisi                    | Pesan                              |
| -------------------------- | ---------------------------------- |
| Nama kosong                | Nama tournament wajib diisi        |
| Slug tidak valid           | Format slug tidak valid            |
| Subdomain sudah digunakan  | Subdomain sudah digunakan          |
| Tanggal tidak valid        | Periksa kembali tanggal tournament |
| Roster tidak valid         | Konfigurasi roster tidak valid     |
| Status tidak dapat diubah  | Perubahan status tidak diizinkan   |
| Tournament tidak ditemukan | Tournament tidak tersedia          |
| Akses ditolak              | Anda tidak memiliki akses          |
| Subscription expired       | Masa sewa organizer telah berakhir |

Jangan menampilkan error SQL mentah kepada pengguna.

## 20. Audit Requirements

Operasi berikut wajib dicatat:

- Create tournament.
- Update informasi tournament.
- Update format kompetisi.
- Update aturan roster.
- Open registration.
- Close registration.
- Publish tournament.
- Unpublish tournament.
- Change subdomain.
- Change tournament status.
- Archive tournament.

Audit minimal mencatat:

- Actor.
- Organizer.
- Tournament.
- Action.
- Entity.
- Old value jika relevan.
- New value jika relevan.
- Timestamp.
- Reason untuk perubahan administratif khusus.

## 21. File Organization

Struktur modul:

```text
src/
└── features/
    └── tournaments/
        ├── components/
        │   ├── tournament-card.jsx
        │   ├── tournament-status-badge.jsx
        │   └── tournament-overview-cards.jsx
        │
        ├── pages/
        │   ├── tournament-list-page.jsx
        │   ├── tournament-create-page.jsx
        │   ├── tournament-detail-page.jsx
        │   └── tournament-settings-page.jsx
        │
        ├── hooks/
        │   ├── use-tournaments.js
        │   └── use-tournament-detail.js
        │
        ├── services/
        ├── schemas/
        └── utils/
```

File di atas merupakan struktur awal. Komponen dapat ditambah sesuai kebutuhan.

Aturan ukuran file:

| Jenis File      |        Target |
| --------------- | ------------: |
| React Component | 100–200 baris |
| Hook            |  50–150 baris |
| Service         |  50–150 baris |
| Schema          |  50–150 baris |
| Utility         |  30–100 baris |

Jika file terlalu panjang, pecah berdasarkan tanggung jawab.

Jangan membuat satu file `tournament.service.js` yang menangani seluruh kompetisi, roster, pertandingan, publikasi, dan domain sekaligus.

## 22. Acceptance Criteria

Tournament Management dinyatakan memenuhi kebutuhan jika:

- [ ] Organizer dapat membuat tournament.
- [ ] Organizer dapat mengedit informasi tournament sesuai status.
- [ ] Organizer dapat mengelola beberapa tournament.
- [ ] Organizer tidak dapat mengakses tournament lain.
- [ ] Format kompetisi dapat ditentukan.
- [ ] Batas tim dapat dikonfigurasi.
- [ ] Aturan roster dapat dikonfigurasi.
- [ ] Status tournament mengikuti lifecycle.
- [ ] Perubahan status divalidasi di backend/database.
- [ ] Tournament dapat dipublikasikan.
- [ ] Subdomain dapat dikelola.
- [ ] Halaman publik hanya menampilkan data yang diizinkan.
- [ ] Tournament dapat diselesaikan.
- [ ] Tournament dapat diarsipkan.
- [ ] Audit log mencatat operasi penting.
- [ ] Data pertandingan dan DSP resmi tetap terjaga.

## 23. Testing Checklist

### Create and Update

- [ ] Membuat tournament dengan data valid.
- [ ] Menolak data wajib yang kosong.
- [ ] Menolak tanggal yang tidak valid.
- [ ] Menolak slug yang tidak valid.
- [ ] Mengedit informasi sesuai status.
- [ ] Memblokir akses organizer lain.

### Configuration

- [ ] Menyimpan format kompetisi.
- [ ] Menyimpan batas tim.
- [ ] Menyimpan aturan roster.
- [ ] Memvalidasi konfigurasi yang tidak lengkap.
- [ ] Memblokir perubahan yang tidak diperbolehkan setelah kompetisi berjalan.

### Lifecycle

- [ ] Draft ke Registration.
- [ ] Registration ke Preparation.
- [ ] Preparation ke Ongoing.
- [ ] Ongoing ke Completed.
- [ ] Completed ke Archived.
- [ ] Menolak transisi status yang tidak valid.

### Publication

- [ ] Publish tournament.
- [ ] Unpublish tournament.
- [ ] Menolak subdomain duplikat.
- [ ] Menolak reserved subdomain.
- [ ] Menampilkan tournament published pada domain yang benar.
- [ ] Tidak menampilkan tournament draft.

### Integrity

- [ ] Tournament tidak dapat diakses organizer lain.
- [ ] Roster mengikuti batas tournament.
- [ ] Match tetap terhubung ke tournament yang benar.
- [ ] DSP resmi tidak dapat diubah melalui operasi biasa.
- [ ] Audit log tersimpan.

## 24. Aturan untuk AI Coding Agent

AI agent yang mengembangkan Tournament Management wajib:

1. Membaca `00-PROJECT-MASTER.md`.
2. Membaca dokumen ini.
3. Membaca `05-DATABASE-DESIGN.md`.
4. Membaca `07-MULTI-TENANCY-SECURITY.md`.
5. Membaca `09-ROUTING-AND-PUBLIC-PAGES.md` jika berkaitan dengan domain atau publikasi.
6. Membaca `12-ROSTER-REGISTRATION-RULES.md` jika berkaitan dengan roster.
7. Memeriksa hanya file tournament dan dependency langsung yang relevan.
8. Tidak mengimplementasikan logika competition engine di dalam komponen UI.
9. Tidak membuat satu service besar untuk seluruh modul.
10. Tidak mengubah aturan status tanpa memperbarui dokumentasi.
11. Tidak melewati validasi database.
12. Menguji operasi dengan minimal dua organizer.
13. Memperbarui changelog setelah implementasi.

Jika terdapat aturan yang belum diputuskan, tandai sebagai `TBD` dan jangan membuat asumsi yang mengubah data kompetisi.

## 25. Definition of Done

Modul dinyatakan selesai apabila:

- Pembuatan dan pengelolaan tournament berfungsi.
- Konfigurasi tournament tersimpan dengan benar.
- Lifecycle berjalan sesuai aturan.
- Organizer isolation teruji.
- Publication dan subdomain berfungsi.
- Roster dan competition configuration terintegrasi.
- Audit log berjalan.
- Error dan validasi ditangani.
- UI responsif.
- Testing berhasil.
- Dokumentasi diperbarui.

---

**Dokumen terkait:**

- `00-PROJECT-MASTER.md`
- `01-PROJECT-OVERVIEW.md`
- `03-ARCHITECTURE.md`
- `04-CODING-STANDARDS.md`
- `05-DATABASE-DESIGN.md`
- `06-AUTHENTICATION-AUTHORIZATION.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `08-UI-UX-GUIDELINES.md`
- `09-ROUTING-AND-PUBLIC-PAGES.md`
- `11-TEAM-AND-PLAYER-MANAGEMENT.md`
- `12-ROSTER-REGISTRATION-RULES.md`
- `13-COMPETITION-ENGINE.md`
- `14-MATCH-CENTER.md`
- `18-SUBSCRIPTION-MANAGEMENT.md`
- `23-CHANGELOG.md`

**Catatan:** Tournament Management menjadi pusat konfigurasi tournament. Pengelolaan tim, pemain, roster, kompetisi, dan pertandingan tetap berada pada modul masing-masing agar tanggung jawab kode dan business logic tidak tercampur.
