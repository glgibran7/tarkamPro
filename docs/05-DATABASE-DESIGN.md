# 05 — DATABASE DESIGN

**Project:** TarkamPro  
**Document:** Database Design  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan rancangan database utama TarkamPro menggunakan PostgreSQL melalui Supabase.

Database harus mendukung:

1. Multi-organizer dan isolasi data.
2. Manajemen akun dan hak akses.
3. Manajemen penyewaan platform.
4. Manajemen banyak turnamen per organizer.
5. Manajemen tim dan pemain.
6. Registrasi dan riwayat roster.
7. Pengaturan format kompetisi.
8. Penjadwalan dan pengelolaan pertandingan.
9. Daftar Susunan Pemain (DSP).
10. Klasemen dan statistik.
11. Halaman publik turnamen.
12. Pembaruan data secara realtime.
13. Audit aktivitas dan keamanan data.

Database harus dirancang agar penambahan fitur di masa depan tidak mengharuskan perubahan besar terhadap struktur inti.

## 2. Prinsip Desain Database

Seluruh rancangan mengikuti prinsip berikut:

| Prinsip               | Ketentuan                                                        |
| --------------------- | ---------------------------------------------------------------- |
| Data Integrity        | Relasi dan aturan data harus dijaga oleh database                |
| Multi-Tenancy         | Data setiap organizer harus terisolasi                           |
| Normalization         | Hindari penyimpanan data berulang yang tidak diperlukan          |
| Historical Data       | Riwayat penting tidak boleh hilang akibat perubahan data terbaru |
| Referential Integrity | Gunakan foreign key dan aturan penghapusan yang tepat            |
| Security              | Gunakan RLS untuk membatasi akses                                |
| Atomic Operations     | Operasi kritis harus berjalan secara atomik                      |
| Auditability          | Perubahan penting dapat ditelusuri                               |
| Scalability           | Struktur dapat dikembangkan tanpa merusak data lama              |

### 2.1 Database sebagai Sumber Kebenaran

Frontend tidak boleh menjadi satu-satunya tempat untuk memastikan aturan bisnis.

Database menjadi sumber kebenaran untuk:

- Kepemilikan data organizer.
- Batas roster pemain.
- Validitas periode pendaftaran pemain.
- Status eliminasi tim.
- Keabsahan DSP.
- Penguncian riwayat pertandingan.
- Validasi hasil pertandingan.
- Hak akses data.
- Masa aktif akun organizer.

Frontend hanya membantu memberikan validasi awal dan pengalaman pengguna yang baik.

## 3. Teknologi Database

| Komponen           | Teknologi               |
| ------------------ | ----------------------- |
| Database           | PostgreSQL              |
| Platform           | Supabase                |
| Authentication     | Supabase Auth           |
| Authorization      | PostgreSQL RLS          |
| Database Functions | PostgreSQL Functions    |
| Triggers           | PostgreSQL Triggers     |
| Realtime           | Supabase Realtime       |
| File Storage       | Supabase Storage        |
| Schema Management  | Supabase CLI Migrations |

Seluruh implementasi awal harus kompatibel dengan Supabase Free Plan.

Jangan menggunakan fitur berbayar atau layanan eksternal yang belum disetujui.

## 4. Arsitektur Relasi Data

Database dibagi menjadi beberapa kelompok.

| Kelompok    | Tanggung Jawab                     |
| ----------- | ---------------------------------- |
| Identity    | Profil dan identitas pengguna      |
| Organizer   | Data penyelenggara dan keanggotaan |
| Rental      | Masa aktif dan riwayat penyewaan   |
| Tournament  | Informasi dan konfigurasi turnamen |
| Team        | Data tim peserta                   |
| Player      | Data pemain                        |
| Roster      | Riwayat pendaftaran pemain         |
| Competition | Babak, grup, dan format kompetisi  |
| Match       | Pertandingan dan hasil             |
| DSP         | Susunan pemain resmi               |
| Statistics  | Klasemen dan statistik             |
| Audit       | Riwayat perubahan penting          |

### 4.1 Gambaran Hubungan Utama

```text
auth.users
    |
    v
profiles
    |
    +--------------------------+
    |                          |
    v                          v
organizer_members          super_admin
    |
    v
organizers
    |
    +--------------------------+
    |                          |
    v                          v
organizer_subscriptions   tournaments
                               |
             +-----------------+----------------+
             |                 |                |
             v                 v                v
           teams            players       tournament_rounds
             |                 |
             +--------+--------+
                      |
                      v
             team_roster_memberships
                      |
                      v
                 match_squads
                      |
                      v
             match_squad_players

tournaments
    |
    +---- competition_groups
    |
    +---- matches
    |
    +---- tournament_rounds
    |
    +---- audit_logs
```

Gambaran tersebut merupakan hubungan konseptual. Relasi lengkap dijelaskan pada bagian masing-masing tabel.

## 5. Standar Struktur Tabel

Gunakan standar berikut:

- Nama tabel menggunakan `snake_case`.
- Nama kolom menggunakan `snake_case`.
- Primary key menggunakan UUID.
- Foreign key menggunakan nama yang jelas.
- Waktu disimpan menggunakan `timestamptz`.
- Tanggal kompetisi dapat menggunakan tipe `date`.
- Data konfigurasi terstruktur menggunakan kolom khusus.
- `jsonb` hanya digunakan untuk data fleksibel yang memang membutuhkan struktur dinamis.
- Gunakan `created_at` dan `updated_at` untuk tabel yang memerlukan pelacakan perubahan.

### 5.1 Primary Key

Gunakan UUID sebagai primary key.

Contoh:

```sql
id uuid primary key default gen_random_uuid()
```

### 5.2 Timestamp

Kolom waktu standar:

```sql
created_at timestamptz not null default now(),
updated_at timestamptz not null default now()
```

Gunakan trigger `updated_at` pada tabel yang perlu memperbarui timestamp secara otomatis.

### 5.3 Foreign Key

Setiap foreign key harus memiliki aturan penghapusan yang sesuai.

Pedoman:

- `CASCADE`: hanya untuk data anak yang memang tidak memiliki makna tanpa induknya.
- `RESTRICT`: untuk data historis atau data penting yang harus dipertahankan.
- `SET NULL`: untuk relasi opsional ketika data referensi boleh dihapus tetapi catatan historis harus tetap ada.

Jangan menggunakan `ON DELETE CASCADE` secara sembarangan pada data pertandingan, DSP, hasil resmi, dan audit.

## 6. Identity dan User Management

### 6.1 Tabel `profiles`

Menyimpan profil pengguna aplikasi.

| Kolom       | Tipe        | Keterangan               |
| ----------- | ----------- | ------------------------ |
| id          | uuid        | PK, referensi auth.users |
| full_name   | text        | Nama pengguna            |
| phone       | text        | Nomor telepon opsional   |
| avatar_url  | text        | URL foto profil          |
| system_role | text        | Role sistem              |
| created_at  | timestamptz | Waktu dibuat             |
| updated_at  | timestamptz | Waktu diperbarui         |

Nilai `system_role` awal:

- `user`
- `super_admin`

Organizer tidak ditentukan hanya berdasarkan nilai `system_role`, tetapi berdasarkan keanggotaan di `organizer_members`.

Ketentuan:

- `id` harus sama dengan `auth.users.id`.
- Profil dibuat setelah akun berhasil dibuat.
- Password tidak disimpan dalam tabel ini.
- Password dikelola oleh Supabase Auth.

### 6.2 Tabel `organizer_members`

Menghubungkan pengguna dengan organizer.

| Kolom        | Tipe        | Keterangan         |
| ------------ | ----------- | ------------------ |
| id           | uuid        | PK                 |
| organizer_id | uuid        | FK organizers      |
| user_id      | uuid        | FK profiles        |
| role         | text        | Role keanggotaan   |
| is_active    | boolean     | Status keanggotaan |
| created_at   | timestamptz | Waktu dibuat       |

Role awal:

- `organizer`

Struktur ini memungkinkan dukungan staff atau beberapa akun pengelola dalam pengembangan berikutnya.

Constraint:

- Kombinasi `organizer_id` dan `user_id` harus unik.
- Keanggotaan tidak aktif tidak boleh mengakses data organizer.
- Penghapusan akun pengguna tidak boleh menyebabkan hilangnya catatan pertandingan atau audit.

## 7. Organizer Management

### 7.1 Tabel `organizers`

Menyimpan data penyelenggara turnamen.

| Kolom        | Tipe        | Keterangan       |
| ------------ | ----------- | ---------------- |
| id           | uuid        | PK               |
| name         | text        | Nama organizer   |
| slug         | text        | Identitas URL    |
| contact_name | text        | Nama kontak      |
| phone        | text        | Nomor kontak     |
| email        | text        | Email kontak     |
| address      | text        | Alamat           |
| status       | text        | Status organizer |
| created_by   | uuid        | FK profiles      |
| created_at   | timestamptz | Waktu dibuat     |
| updated_at   | timestamptz | Waktu diperbarui |

Status:

- `active`
- `suspended`

Constraint:

- `slug` harus unik.
- Organizer yang disuspend tidak boleh mengelola turnamen.
- Riwayat turnamen tetap dipertahankan.
- Status organizer tidak boleh diubah oleh organizer biasa.

## 8. Rental dan Subscription Management

### 8.1 Tabel `organizer_subscriptions`

Menyimpan riwayat penyewaan platform.

| Kolom        | Tipe        | Keterangan                 |
| ------------ | ----------- | -------------------------- |
| id           | uuid        | PK                         |
| organizer_id | uuid        | FK organizers              |
| start_at     | timestamptz | Awal masa aktif            |
| expires_at   | timestamptz | Akhir masa aktif           |
| status       | text        | Status penyewaan           |
| amount       | numeric     | Nilai pembayaran, opsional |
| notes        | text        | Catatan super admin        |
| created_by   | uuid        | FK profiles                |
| created_at   | timestamptz | Waktu dibuat               |

Status:

- `active`
- `expired`
- `cancelled`

Ketentuan:

- Satu organizer dapat memiliki banyak catatan penyewaan.
- Perpanjangan membuat catatan riwayat baru atau memperbarui periode sesuai prosedur subscription yang ditetapkan.
- Riwayat penyewaan tidak boleh dihapus sembarangan.
- Aktivasi dan perpanjangan hanya dapat dilakukan Super Admin.
- Status aktif harus diperiksa berdasarkan periode dan status organizer.

### 8.2 Validasi Masa Aktif

Organizer dapat mengelola sistem jika:

1. Organizer berstatus `active`.
2. Terdapat penyewaan yang valid.
3. Waktu saat ini berada dalam periode penyewaan.

Pemeriksaan masa aktif dilakukan di backend/database untuk setiap operasi yang membutuhkan akses organizer.

Jangan hanya mengandalkan pengalihan halaman frontend.

## 9. Tournament Management

### 9.1 Tabel `tournaments`

Tabel utama untuk setiap turnamen.

| Kolom                  | Tipe        | Keterangan             |
| ---------------------- | ----------- | ---------------------- |
| id                     | uuid        | PK                     |
| organizer_id           | uuid        | FK organizers          |
| name                   | text        | Nama turnamen          |
| slug                   | text        | Slug publik            |
| description            | text        | Deskripsi              |
| logo_url               | text        | Logo turnamen          |
| banner_url             | text        | Banner                 |
| location               | text        | Lokasi pertandingan    |
| start_date             | date        | Tanggal mulai          |
| end_date               | date        | Tanggal selesai        |
| timezone               | text        | Zona waktu             |
| competition_format     | text        | Format kompetisi       |
| status                 | text        | Status turnamen        |
| min_players_per_team   | integer     | Minimal pemain         |
| max_players_per_team   | integer     | Maksimal pemain        |
| allow_roster_additions | boolean     | Izin penambahan pemain |
| public_status          | text        | Status publikasi       |
| registration_start_at  | timestamptz | Awal pendaftaran       |
| registration_end_at    | timestamptz | Akhir pendaftaran      |
| created_at             | timestamptz | Waktu dibuat           |
| updated_at             | timestamptz | Waktu diperbarui       |

Status turnamen:

- `draft`
- `registration`
- `preparation`
- `ongoing`
- `completed`
- `archived`

Format kompetisi:

- `group_stage`
- `knockout`
- `league`
- `group_knockout`
- `home_away`

Status publikasi:

- `private`
- `published`
- `unpublished`

Constraint:

- `min_players_per_team` minimal 1.
- `max_players_per_team` harus lebih besar atau sama dengan minimum.
- `allow_roster_additions` bernilai boolean.
- Slug publik harus unik dalam cakupan domain publik TarkamPro.
- `end_date` tidak boleh lebih awal dari `start_date`.
- Organizer hanya dapat mengelola turnamennya sendiri.

### 9.2 Identitas Halaman Publik

Setiap turnamen memiliki slug publik.

Contoh:

```text
https://nama-turnamen.domainanda.com
```

Subdomain diarahkan ke turnamen berdasarkan identitas publik yang terdaftar.

Database menyimpan identitas turnamen dan slug, bukan konfigurasi DNS atau sertifikat SSL.

Pemetaan domain dan mekanisme deployment dijelaskan pada `09-ROUTING-AND-PUBLIC-PAGES.md`.

## 10. Team Management

### 10.1 Tabel `teams`

Menyimpan data tim dalam satu turnamen.

| Kolom         | Tipe        | Keterangan                      |
| ------------- | ----------- | ------------------------------- |
| id            | uuid        | PK                              |
| tournament_id | uuid        | FK tournaments                  |
| name          | text        | Nama tim                        |
| short_name    | text        | Singkatan                       |
| logo_url      | text        | Logo tim                        |
| manager_name  | text        | Nama manajer                    |
| contact_phone | text        | Kontak                          |
| status        | text        | Status tim                      |
| group_id      | uuid        | FK competition_groups, opsional |
| created_at    | timestamptz | Waktu dibuat                    |
| updated_at    | timestamptz | Waktu diperbarui                |

Status tim:

- `registered`
- `approved`
- `active`
- `eliminated`
- `withdrawn`

Constraint:

- Nama tim tidak boleh duplikat dalam satu turnamen, sesuai kebijakan penamaan.
- Tim harus memiliki `tournament_id`.
- Tim yang sudah memiliki pertandingan resmi tidak boleh dihapus sembarangan.
- Status eliminasi harus memiliki dasar hasil atau keputusan administrasi yang tercatat.

`group_id` bersifat opsional karena tidak semua format kompetisi menggunakan grup.

Penempatan tim ke grup harus tetap divalidasi agar grup tersebut berasal dari turnamen yang sama.

## 11. Player Management

### 11.1 Tabel `players`

Menyimpan identitas pemain dalam konteks turnamen.

| Kolom           | Tipe        | Keterangan                                |
| --------------- | ----------- | ----------------------------------------- |
| id              | uuid        | PK                                        |
| tournament_id   | uuid        | FK tournaments                            |
| full_name       | text        | Nama lengkap                              |
| date_of_birth   | date        | Tanggal lahir, opsional                   |
| photo_url       | text        | Foto pemain                               |
| identity_number | text        | Nomor identitas, opsional dan terlindungi |
| position        | text        | Posisi                                    |
| created_at      | timestamptz | Waktu dibuat                              |
| updated_at      | timestamptz | Waktu diperbarui                          |

Ketentuan:

- Pemain terdaftar dalam konteks satu turnamen.
- Pemain dapat memiliki riwayat keanggotaan tim dalam turnamen tersebut.
- Identitas pemain tidak boleh digunakan untuk mengubah DSP resmi yang sudah dikonfirmasi.
- Nomor identitas harus dibatasi aksesnya dan tidak ditampilkan pada halaman publik.
- Jangan menjadikan nama pemain sebagai satu-satunya identitas unik.

Pemain dari turnamen berbeda tidak otomatis dianggap sebagai satu orang yang sama. Mekanisme identitas pemain lintas turnamen dapat dipertimbangkan pada pengembangan berikutnya.

## 12. Roster Registration

Bagian ini merupakan salah satu bagian paling kritis dalam database TarkamPro.

### 12.1 Tabel `team_roster_memberships`

Menyimpan riwayat keanggotaan pemain dalam tim.

| Kolom         | Tipe        | Keterangan             |
| ------------- | ----------- | ---------------------- |
| id            | uuid        | PK                     |
| tournament_id | uuid        | FK tournaments         |
| team_id       | uuid        | FK teams               |
| player_id     | uuid        | FK players             |
| jersey_number | integer     | Nomor punggung         |
| joined_at     | timestamptz | Waktu bergabung        |
| left_at       | timestamptz | Waktu keluar, nullable |
| status        | text        | Status keanggotaan     |
| exit_reason   | text        | Alasan keluar          |
| created_at    | timestamptz | Waktu dibuat           |

Status:

- `active`
- `released`
- `suspended`

Ketentuan:

1. Satu pemain hanya boleh memiliki satu keanggotaan tim aktif dalam satu turnamen.
2. Riwayat keanggotaan tidak boleh dihapus sembarangan.
3. Setiap perubahan tim harus tercatat.
4. Pemain dari tim yang sudah tereliminasi tidak boleh dipindahkan ke tim lain.
5. Penambahan pemain harus mengikuti konfigurasi turnamen.
6. Nomor punggung tidak boleh duplikat dalam roster aktif satu tim.

Gunakan partial unique index untuk memastikan seorang pemain hanya memiliki satu keanggotaan aktif.

Konsep:

```sql
create unique index unique_active_player_membership
on team_roster_memberships (tournament_id, player_id)
where left_at is null;
```

Tambahkan unique index untuk nomor punggung aktif dalam tim:

```sql
create unique index unique_active_team_jersey
on team_roster_memberships (team_id, jersey_number)
where left_at is null;
```

### 12.2 Tabel `tournament_rounds`

Menyimpan tahapan atau babak kompetisi.

| Kolom         | Tipe        | Keterangan       |
| ------------- | ----------- | ---------------- |
| id            | uuid        | PK               |
| tournament_id | uuid        | FK tournaments   |
| name          | text        | Nama babak       |
| round_order   | integer     | Urutan babak     |
| round_type    | text        | Jenis babak      |
| status        | text        | Status babak     |
| created_at    | timestamptz | Waktu dibuat     |
| updated_at    | timestamptz | Waktu diperbarui |

Contoh:

- Penyisihan Grup
- Babak 16 Besar
- Perempat Final
- Semifinal
- Final

Status:

- `upcoming`
- `ongoing`
- `completed`

Jenis babak disesuaikan dengan format kompetisi.

### 12.3 Tabel `roster_registration_windows`

Mengatur periode penambahan atau pendaftaran pemain.

| Kolom         | Tipe        | Keterangan                     |
| ------------- | ----------- | ------------------------------ |
| id            | uuid        | PK                             |
| tournament_id | uuid        | FK tournaments                 |
| round_id      | uuid        | FK tournament_rounds, nullable |
| name          | text        | Nama periode                   |
| starts_at     | timestamptz | Waktu mulai                    |
| ends_at       | timestamptz | Waktu berakhir                 |
| status        | text        | Status                         |
| created_at    | timestamptz | Waktu dibuat                   |

Ketentuan:

- Periode harus berada dalam konteks turnamen yang sama.
- Periode tidak boleh memiliki rentang waktu yang tidak valid.
- Penambahan pemain hanya dapat dilakukan jika kebijakan turnamen mengizinkan.
- Periode harus aktif dan berada dalam rentang waktu yang berlaku.
- Kebijakan penambahan pemain dapat berbeda untuk setiap babak.

### 12.4 Tabel `roster_registration_events`

Menyimpan catatan aktivitas roster.

| Kolom         | Tipe        | Keterangan                           |
| ------------- | ----------- | ------------------------------------ |
| id            | uuid        | PK                                   |
| tournament_id | uuid        | FK tournaments                       |
| team_id       | uuid        | FK teams                             |
| player_id     | uuid        | FK players                           |
| membership_id | uuid        | FK team_roster_memberships, nullable |
| event_type    | text        | Jenis aktivitas                      |
| description   | text        | Keterangan                           |
| performed_by  | uuid        | FK profiles                          |
| created_at    | timestamptz | Waktu aktivitas                      |

Jenis aktivitas:

- `player_added`
- `player_released`
- `player_suspended`
- `player_reactivated`
- `jersey_changed`
- `registration_rejected`

Riwayat aktivitas tidak boleh dihapus oleh organizer biasa.

### 12.5 Validasi Roster Wajib

Seluruh aturan berikut harus ditegakkan di database/backend.

**A. Batas maksimum**

Jumlah pemain aktif tidak boleh melebihi `max_players_per_team`.

**B. Batas minimum**

Jumlah minimum diperiksa pada checkpoint yang ditentukan, misalnya:

- Saat roster diajukan untuk persetujuan.
- Saat tim dinyatakan siap mengikuti kompetisi.
- Saat periode pendaftaran ditutup jika kebijakan turnamen mensyaratkannya.

Jangan memaksa jumlah minimum harus selalu terpenuhi pada setiap perubahan sementara roster.

**C. Penambahan pemain**

Pemain baru hanya boleh ditambahkan jika:

- `allow_roster_additions = true`.
- Periode registrasi yang sesuai sedang terbuka.
- Tim belum mencapai batas maksimum.
- Pemain belum memiliki keanggotaan aktif di tim lain.
- Tim tidak dalam status yang melarang perubahan roster.
- Aturan khusus babak terpenuhi.

**D. Pemain dari tim tereliminasi**

Pemain dari tim yang sudah berstatus `eliminated` tidak boleh didaftarkan ke tim lain dalam turnamen yang sama.

**E. Penghapusan pemain**

Pemain yang sudah tercatat dalam DSP resmi tidak boleh menghilangkan jejak sejarah pertandingan.

Penghapusan dari roster aktif harus berupa perubahan status atau penutupan keanggotaan, bukan penghapusan permanen catatan pemain.

### 12.6 Atomic Roster Validation

Pemeriksaan jumlah roster dan penambahan pemain harus dilakukan dalam satu transaksi database.

Jangan melakukan pola berikut:

1. Frontend membaca jumlah pemain.
2. Frontend memeriksa kapasitas.
3. Frontend mengirim penambahan pemain tanpa validasi ulang.

Dua permintaan bersamaan dapat menyebabkan jumlah pemain melewati batas maksimum.

Gunakan PostgreSQL function/RPC dengan transaksi dan penguncian yang tepat, misalnya mengunci baris tim menggunakan `SELECT ... FOR UPDATE` sebelum memeriksa kapasitas dan menambahkan pemain.

Database harus memeriksa ulang seluruh syarat sebelum menyimpan data.

## 13. Competition Management

### 13.1 Tabel `competition_groups`

Menyimpan grup kompetisi.

| Kolom         | Tipe        | Keterangan     |
| ------------- | ----------- | -------------- |
| id            | uuid        | PK             |
| tournament_id | uuid        | FK tournaments |
| name          | text        | Nama grup      |
| group_order   | integer     | Urutan         |
| created_at    | timestamptz | Waktu dibuat   |

Contoh:

- Grup A
- Grup B
- Grup C
- Grup D

Constraint:

- Nama grup unik dalam satu turnamen.
- Grup harus dimiliki satu turnamen.
- Tidak semua format kompetisi membutuhkan grup.

### 13.2 Tabel `competition_group_teams`

Menghubungkan tim dengan grup.

| Kolom      | Tipe        | Keterangan            |
| ---------- | ----------- | --------------------- |
| id         | uuid        | PK                    |
| group_id   | uuid        | FK competition_groups |
| team_id    | uuid        | FK teams              |
| created_at | timestamptz | Waktu dibuat          |

Constraint:

- Satu tim hanya boleh terdaftar satu kali dalam satu grup.
- Tim dan grup harus berasal dari turnamen yang sama.
- Perubahan grup setelah pertandingan dimulai harus dibatasi.

### 13.3 Pengaturan Format Kompetisi

Format kompetisi disimpan pada `tournaments.competition_format`.

Pengaturan tambahan dapat disimpan dalam tabel konfigurasi kompetisi jika format membutuhkan parameter berbeda.

Jangan menyimpan seluruh struktur kompetisi ke satu kolom JSONB apabila data tersebut membutuhkan relasi, validasi, dan query tersendiri.

## 14. Match Center

### 14.1 Tabel `matches`

Menyimpan pertandingan.

| Kolom         | Tipe        | Keterangan                      |
| ------------- | ----------- | ------------------------------- |
| id            | uuid        | PK                              |
| tournament_id | uuid        | FK tournaments                  |
| round_id      | uuid        | FK tournament_rounds            |
| group_id      | uuid        | FK competition_groups, nullable |
| home_team_id  | uuid        | FK teams                        |
| away_team_id  | uuid        | FK teams                        |
| match_number  | integer     | Nomor pertandingan              |
| leg_number    | integer     | Leg pertandingan                |
| scheduled_at  | timestamptz | Jadwal                          |
| venue         | text        | Lokasi                          |
| home_score    | integer     | Skor kandang                    |
| away_score    | integer     | Skor tandang                    |
| status        | text        | Status pertandingan             |
| result_status | text        | Status pengesahan hasil         |
| started_at    | timestamptz | Waktu mulai                     |
| finished_at   | timestamptz | Waktu selesai                   |
| confirmed_at  | timestamptz | Waktu pengesahan                |
| confirmed_by  | uuid        | FK profiles                     |
| created_at    | timestamptz | Waktu dibuat                    |
| updated_at    | timestamptz | Waktu diperbarui                |

Status pertandingan:

- `scheduled`
- `ongoing`
- `completed`
- `postponed`
- `cancelled`

Status hasil:

- `pending`
- `confirmed`
- `disputed`

Ketentuan:

- Tim kandang dan tandang harus berbeda.
- Kedua tim harus berasal dari turnamen yang sama.
- Babak harus berasal dari turnamen yang sama.
- Skor tidak boleh negatif.
- Hasil pertandingan resmi tidak boleh diubah tanpa prosedur koreksi yang tercatat.
- Pertandingan yang sudah dimulai tidak boleh dihapus sembarangan.

### 14.2 Tabel `match_events`

Menyimpan kejadian dalam pertandingan.

| Kolom       | Tipe        | Keterangan           |
| ----------- | ----------- | -------------------- |
| id          | uuid        | PK                   |
| match_id    | uuid        | FK matches           |
| team_id     | uuid        | FK teams             |
| player_id   | uuid        | FK players, nullable |
| event_type  | text        | Jenis kejadian       |
| minute      | integer     | Menit pertandingan   |
| added_time  | integer     | Tambahan waktu       |
| description | text        | Keterangan           |
| metadata    | jsonb       | Informasi tambahan   |
| created_by  | uuid        | FK profiles          |
| created_at  | timestamptz | Waktu dibuat         |

Jenis kejadian awal:

- `goal`
- `own_goal`
- `yellow_card`
- `red_card`
- `substitution`
- `penalty_scored`
- `penalty_missed`
- `other`

Kejadian harus terkait dengan pertandingan dan tim yang valid.

Data kejadian resmi harus mengikuti aturan penguncian hasil pertandingan.

## 15. DSP — Daftar Susunan Pemain

DSP adalah data resmi yang mencatat pemain yang didaftarkan untuk pertandingan tertentu.

Struktur DSP harus mempertahankan snapshot identitas pemain sehingga perubahan data roster tidak mengubah riwayat pertandingan.

### 15.1 Tabel `match_squads`

Menyimpan DSP per tim dalam pertandingan.

| Kolom        | Tipe        | Keterangan       |
| ------------ | ----------- | ---------------- |
| id           | uuid        | PK               |
| match_id     | uuid        | FK matches       |
| team_id      | uuid        | FK teams         |
| status       | text        | Status DSP       |
| submitted_by | uuid        | FK profiles      |
| submitted_at | timestamptz | Waktu pengajuan  |
| confirmed_by | uuid        | FK profiles      |
| confirmed_at | timestamptz | Waktu konfirmasi |
| created_at   | timestamptz | Waktu dibuat     |
| updated_at   | timestamptz | Waktu diperbarui |

Status:

- `draft`
- `submitted`
- `confirmed`
- `rejected`

Constraint:

- Satu tim hanya memiliki satu DSP utama per pertandingan, kecuali sistem revisi resmi nantinya dirancang secara eksplisit.
- Tim harus merupakan peserta pertandingan.
- DSP hanya boleh dikonfirmasi oleh pihak yang memiliki kewenangan.
- DSP berstatus `confirmed` tidak dapat diedit atau dihapus melalui operasi normal.

### 15.2 Tabel `match_squad_players`

Menyimpan pemain dalam DSP beserta snapshot.

| Kolom                  | Tipe        | Keterangan              |
| ---------------------- | ----------- | ----------------------- |
| id                     | uuid        | PK                      |
| match_squad_id         | uuid        | FK match_squads         |
| player_id              | uuid        | FK players, nullable    |
| player_name_snapshot   | text        | Nama saat DSP           |
| jersey_number_snapshot | integer     | Nomor punggung saat DSP |
| position_snapshot      | text        | Posisi saat DSP         |
| player_photo_snapshot  | text        | Foto saat DSP, opsional |
| player_role            | text        | Status pemain           |
| created_at             | timestamptz | Waktu dibuat            |

Nilai `player_role`:

- `starting`
- `substitute`

Ketentuan:

1. Snapshot diambil saat pemain dimasukkan ke DSP.
2. Snapshot tidak mengambil data terbaru ketika halaman sejarah pertandingan dibuka.
3. Pemain yang sudah memiliki catatan DSP resmi tidak boleh dihapus dari riwayat.
4. Perubahan nama, nomor punggung, atau posisi pemain tidak mengubah snapshot.
5. DSP resmi harus immutable.
6. Setiap koreksi resmi harus melalui prosedur khusus yang memiliki audit trail.

Gunakan foreign key yang tidak menghapus snapshot ketika data pemain berubah atau tidak lagi aktif. Jika referensi pemain perlu dilepas karena alasan khusus, snapshot tetap dipertahankan.

### 15.3 Penguncian DSP

Saat DSP dikonfirmasi:

- Status berubah menjadi `confirmed`.
- `confirmed_by` dan `confirmed_at` diisi.
- Baris DSP dikunci dari perubahan.
- Baris pemain DSP tidak dapat ditambah, diubah, atau dihapus.
- Perubahan harus ditolak oleh trigger atau fungsi database.

Jangan hanya menonaktifkan tombol Edit di frontend.

Jika diperlukan koreksi setelah pengesahan, gunakan prosedur pembukaan kembali yang terbatas, memiliki alasan, otorisasi khusus, dan catatan audit. Koreksi tidak boleh menghapus jejak DSP sebelumnya.

## 16. Standings dan Statistics

### 16.1 Prinsip Klasemen

Klasemen harus dihitung berdasarkan pertandingan dan hasil yang telah dikonfirmasi.

Data dasar:

- Main.
- Menang.
- Seri.
- Kalah.
- Gol memasukkan.
- Gol kemasukan.
- Selisih gol.
- Poin.

Rumus umum:

- Menang = 3 poin.
- Seri = 1 poin.
- Kalah = 0 poin.

Aturan poin dan tie-breaker harus dapat mengikuti regulasi turnamen. Jangan mengasumsikan semua kompetisi selalu memakai aturan yang sama.

### 16.2 Penyimpanan Klasemen

Untuk MVP, gunakan database view atau fungsi query sebagai sumber klasemen yang dihitung dari hasil resmi.

Jika performa nantinya membutuhkan cache atau materialized view, implementasikan setelah kebutuhan terbukti.

Jangan menyimpan dua sumber klasemen yang dapat berbeda tanpa mekanisme sinkronisasi.

### 16.3 Statistik Pemain

Statistik pemain dapat dihitung dari `match_events` dan DSP resmi.

Contoh:

- Jumlah gol.
- Kartu kuning.
- Kartu merah.
- Jumlah penampilan.
- Jumlah pertandingan sebagai starter.
- Jumlah pertandingan sebagai pemain pengganti.

Statistik hanya boleh menggunakan data pertandingan yang valid sesuai kebijakan pengesahan hasil.

## 17. Audit Log

### 17.1 Tabel `audit_logs`

Mencatat perubahan penting dalam sistem.

| Kolom         | Tipe        | Keterangan               |
| ------------- | ----------- | ------------------------ |
| id            | uuid        | PK                       |
| organizer_id  | uuid        | FK organizers, nullable  |
| tournament_id | uuid        | FK tournaments, nullable |
| actor_id      | uuid        | FK profiles, nullable    |
| entity_type   | text        | Jenis entitas            |
| entity_id     | uuid        | ID entitas               |
| action        | text        | Jenis tindakan           |
| old_data      | jsonb       | Data sebelum perubahan   |
| new_data      | jsonb       | Data sesudah perubahan   |
| reason        | text        | Alasan perubahan         |
| created_at    | timestamptz | Waktu kejadian           |

Contoh aktivitas:

- Organizer dibuat.
- Masa aktif diperpanjang.
- Turnamen dibuat.
- Tim ditambahkan.
- Pemain didaftarkan.
- Pemain dikeluarkan dari roster.
- DSP dikonfirmasi.
- Hasil pertandingan dikonfirmasi.
- Hasil pertandingan dikoreksi.
- Turnamen dipublikasikan.

Ketentuan:

- Audit log tidak dapat diubah atau dihapus oleh organizer biasa.
- Catatan audit dibuat melalui backend/database.
- Jangan mencatat password, token, atau informasi rahasia.
- Perubahan sensitif harus memiliki actor dan alasan jika diperlukan.

## 18. Relasi dan Integritas Antar-Turnamen

Semua entitas kompetisi harus terikat pada `tournament_id` secara konsisten.

Contoh:

- Tim harus berasal dari turnamen yang sama dengan pertandingan.
- Pemain harus berasal dari turnamen yang sama dengan roster.
- Grup harus berasal dari turnamen yang sama dengan tim.
- Babak harus berasal dari turnamen yang sama dengan pertandingan.
- DSP harus merujuk tim yang benar-benar bertanding.

Foreign key biasa belum tentu cukup untuk menjamin seluruh relasi lintas tabel tersebut.

Untuk aturan yang melibatkan beberapa tabel:

- Gunakan composite foreign key jika sesuai.
- Gunakan constraint tambahan.
- Gunakan trigger atau database function untuk validasi lintas tabel.

Jangan mempercayai ID yang dikirim frontend tanpa pemeriksaan kepemilikan dan konsistensi relasi.

## 19. Multi-Tenancy dan RLS

RLS merupakan mekanisme utama untuk mencegah akses data antarorganizer.

### 19.1 Prinsip Isolasi

Organizer hanya boleh membaca dan mengubah data yang menjadi miliknya.

Contoh:

```text
Organizer A
    |
    +-- Tournament A1
    +-- Tournament A2
    +-- Tournament A3

Organizer B
    |
    +-- Tournament B1
    +-- Tournament B2
```

Organizer A tidak boleh mengakses data Organizer B.

### 19.2 RLS pada Tabel

RLS wajib diaktifkan pada seluruh tabel yang berisi data pengguna, organizer, atau turnamen.

Kebijakan akses harus mempertimbangkan:

- Identitas pengguna dari `auth.uid()`.
- Keanggotaan organizer.
- Status keanggotaan.
- Status akun organizer.
- Masa aktif penyewaan.
- Status dan publikasi turnamen.
- Hak akses Super Admin.

Tabel turunan seperti pemain, tim, roster, pertandingan, dan DSP harus memeriksa kepemilikan melalui relasi induknya.

### 19.3 Public Access

Pengunjung publik hanya boleh membaca data turnamen yang memang dipublikasikan.

Data privat seperti:

- Nomor identitas pemain.
- Informasi kontak pribadi.
- Catatan administrasi.
- Data audit.
- Informasi internal organizer.

tidak boleh tersedia melalui query publik.

Gunakan policy SELECT khusus untuk publik atau view publik yang hanya menampilkan kolom aman.

### 19.4 Helper Functions

Buat helper function untuk memeriksa:

- Apakah pengguna adalah Super Admin.
- Apakah pengguna anggota organizer.
- Apakah organizer aktif.
- Apakah penyewaan masih berlaku.
- Apakah turnamen dapat dikelola pengguna.

Helper function harus dirancang hati-hati agar tidak menimbulkan rekursi RLS.

Jika menggunakan `SECURITY DEFINER`:

- Tetapkan `search_path` yang aman.
- Batasi hak EXECUTE.
- Validasi identitas pemanggil.
- Jangan mengekspos fungsi internal kepada publik tanpa kebutuhan.

Detail implementasi RLS lengkap ditetapkan pada `07-MULTI-TENANCY-SECURITY.md`.

## 20. Database Functions dan Triggers

Operasi berikut harus menggunakan database function, trigger, atau mekanisme transaksi yang sesuai.

| Operasi                                | Mekanisme                             |
| -------------------------------------- | ------------------------------------- |
| Membuat profil setelah registrasi      | Trigger atau backend terkontrol       |
| Memperbarui updated_at                 | Trigger                               |
| Menambahkan pemain ke roster           | RPC dengan transaksi                  |
| Memeriksa batas roster                 | Database function                     |
| Memeriksa periode registrasi           | Database function                     |
| Memblokir transfer pemain tereliminasi | Database validation                   |
| Mengunci DSP resmi                     | Trigger dan validasi transaksi        |
| Mengonfirmasi hasil pertandingan       | Database function                     |
| Mencatat perubahan penting             | Audit trigger atau backend terkontrol |
| Memvalidasi relasi antarentitas        | Constraint dan trigger                |

Jangan menempatkan seluruh business logic dalam satu function besar.

Pisahkan function berdasarkan tanggung jawab.

## 21. Supabase Storage

Gunakan Supabase Storage untuk file yang dibutuhkan aplikasi.

Bucket yang direncanakan:

| Bucket              | Isi                      | Akses                                 |
| ------------------- | ------------------------ | ------------------------------------- |
| `organizer-assets`  | Logo dan aset organizer  | Terbatas                              |
| `tournament-assets` | Logo dan banner turnamen | Publik sesuai status                  |
| `team-assets`       | Logo tim                 | Publik sesuai status                  |
| `player-assets`     | Foto pemain              | Terbatas atau publik sesuai kebijakan |

Ketentuan:

- File harus memiliki validasi ukuran dan tipe.
- Gunakan path yang terorganisasi.
- Akses upload harus memeriksa kepemilikan organizer.
- Jangan menyimpan file sensitif dalam bucket publik.
- Hapus file hanya setelah memastikan tidak digunakan oleh data historis.
- Simpan URL atau storage path pada database sesuai kebutuhan.

Contoh struktur:

```text
organizer-assets/
    {organizer_id}/
        logo/

tournament-assets/
    {organizer_id}/
        {tournament_id}/
            logo/
            banner/

team-assets/
    {organizer_id}/
        {tournament_id}/
            {team_id}/

player-assets/
    {organizer_id}/
        {tournament_id}/
            {player_id}/
```

## 22. Index dan Optimasi Query

Index harus dibuat berdasarkan kebutuhan query.

Index awal yang direkomendasikan:

| Tabel                   | Kolom                       |
| ----------------------- | --------------------------- |
| organizer_members       | user_id, organizer_id       |
| organizer_subscriptions | organizer_id, expires_at    |
| tournaments             | organizer_id, status        |
| tournaments             | slug                        |
| teams                   | tournament_id               |
| players                 | tournament_id               |
| team_roster_memberships | tournament_id, player_id    |
| team_roster_memberships | team_id                     |
| tournament_rounds       | tournament_id, round_order  |
| competition_groups      | tournament_id               |
| matches                 | tournament_id, scheduled_at |
| matches                 | round_id, status            |
| match_squads            | match_id, team_id           |
| match_squad_players     | match_squad_id              |
| match_events            | match_id, event_type        |
| audit_logs              | organizer_id, created_at    |
| audit_logs              | tournament_id, created_at   |

Tambahkan index pada foreign key jika pola query membutuhkannya.

Jangan membuat index secara berlebihan karena index juga menambah biaya penyimpanan dan memperlambat operasi tulis.

## 23. Realtime

Supabase Realtime digunakan untuk data yang membutuhkan pembaruan langsung.

Prioritas awal:

- Skor pertandingan.
- Status pertandingan.
- Kejadian pertandingan.
- Klasemen jika relevan.
- Informasi pertandingan pada halaman publik.

Ketentuan:

- Jangan mengaktifkan realtime untuk semua tabel tanpa kebutuhan.
- Batasi tabel dan event yang disubscribe.
- Pastikan akses data tetap mengikuti kebijakan keamanan.
- Hapus subscription saat komponen tidak lagi digunakan.
- Gunakan query ulang atau mekanisme sinkronisasi untuk memastikan data konsisten.

## 24. Backup dan Pemeliharaan Data

Karena MVP menggunakan Supabase Free Plan:

- Jangan menganggap backup otomatis sebagai satu-satunya perlindungan.
- Simpan migration di Git.
- Lakukan ekspor database secara berkala sesuai kemampuan dan kebijakan yang tersedia.
- Simpan data penting di lingkungan yang aman.
- Jangan menyimpan file backup yang berisi data sensitif secara publik.
- Uji prosedur pemulihan sebelum digunakan untuk kondisi darurat.
- Pantau kapasitas database dan storage.

Jangan menjanjikan kemampuan point-in-time recovery atau fitur backup berbayar pada implementasi Free Plan.

## 25. Struktur Migration

Semua perubahan database harus menggunakan migration.

Struktur:

```text
supabase/
├── migrations/
│   ├── 202612060001_create_profiles.sql
│   ├── 202612060002_create_organizers.sql
│   ├── 202612060003_create_organizer_members.sql
│   ├── 202612060004_create_subscriptions.sql
│   ├── 202612060005_create_tournaments.sql
│   ├── 202612060006_create_teams.sql
│   ├── 202612060007_create_players.sql
│   ├── 202612060008_create_roster_tables.sql
│   ├── 202612060009_create_competition_tables.sql
│   ├── 202612060010_create_match_tables.sql
│   ├── 202612060011_create_dsp_tables.sql
│   ├── 202612060012_create_audit_logs.sql
│   ├── 202612060013_create_rls_policies.sql
│   └── 202612060014_create_database_functions.sql
│
└── seed.sql
```

Nama dan jumlah migration dapat disesuaikan saat implementasi.

Ketentuan:

1. Setiap migration memiliki tujuan yang jelas.
2. Migration harus dapat dijalankan secara berurutan.
3. Jangan memasukkan perubahan yang tidak berkaitan dalam satu migration besar.
4. Jangan mengubah migration yang sudah diterapkan di lingkungan bersama tanpa prosedur khusus.
5. Sertakan constraint, index, dan policy yang dibutuhkan.
6. Uji migration pada database development sebelum diterapkan ke lingkungan lain.

## 26. Strategi Seed Data

Seed data digunakan untuk development dan pengujian.

Contoh data:

- Satu Super Admin.
- Satu organizer contoh.
- Dua turnamen contoh.
- Beberapa tim.
- Beberapa pemain.
- Grup kompetisi.
- Babak pertandingan.
- Jadwal dan hasil contoh.

Jangan memasukkan password produksi atau data pribadi nyata ke dalam seed file.

Akun pengujian harus dibuat melalui prosedur Auth yang sesuai.

## 27. Pengujian Database

Database wajib diuji sebelum digunakan untuk fitur produksi.

| Pengujian                                           | Hasil yang Diharapkan       |
| --------------------------------------------------- | --------------------------- |
| Organizer membaca data sendiri                      | Diizinkan                   |
| Organizer membaca data organizer lain               | Ditolak                     |
| Pengunjung membaca turnamen published               | Diizinkan untuk data publik |
| Pengunjung membaca turnamen private                 | Ditolak                     |
| Menambahkan pemain melewati batas maksimum          | Ditolak                     |
| Menambahkan pemain di luar periode                  | Ditolak                     |
| Menambahkan pemain saat kebijakan tambahan nonaktif | Ditolak                     |
| Memindahkan pemain dari tim tereliminasi            | Ditolak                     |
| Mendaftarkan pemain yang sudah aktif di tim lain    | Ditolak                     |
| Mengubah DSP confirmed                              | Ditolak                     |
| Menghapus pemain yang memiliki DSP resmi            | Riwayat tetap aman          |
| Mengubah hasil resmi tanpa izin                     | Ditolak                     |
| Mengakses akun organizer yang kedaluwarsa           | Operasi pengelolaan ditolak |

Uji juga permintaan bersamaan untuk memastikan batas roster tidak dapat dilampaui akibat race condition.

## 28. Urutan Implementasi Database

Database dibuat secara bertahap.

| Tahap | Pekerjaan                        |
| ----- | -------------------------------- |
| 1     | Profiles dan identity            |
| 2     | Organizers dan organizer members |
| 3     | Subscription management          |
| 4     | Tournament management            |
| 5     | Team dan player management       |
| 6     | Roster dan registration windows  |
| 7     | Competition groups dan rounds    |
| 8     | Matches dan match events         |
| 9     | DSP dan snapshot                 |
| 10    | Audit logs                       |
| 11    | RLS dan security functions       |
| 12    | Index, testing, dan optimization |

Jangan langsung membangun seluruh tabel tanpa menguji relasi dan aturan kritis pada setiap tahap.

## 29. Aturan Perubahan Database

Setiap perubahan database harus mempertimbangkan:

- Apakah tabel lain terdampak?
- Apakah ada foreign key yang perlu diubah?
- Apakah RLS perlu diperbarui?
- Apakah database function atau trigger terdampak?
- Apakah service frontend perlu disesuaikan?
- Apakah data lama tetap valid?
- Apakah perubahan memengaruhi DSP atau riwayat pertandingan?
- Apakah migration dapat dijalankan dengan aman?

Perubahan terhadap tabel historis harus sangat berhati-hati.

Jangan menghapus atau mengganti struktur data yang menjadi dasar bukti pertandingan resmi tanpa strategi migrasi dan pelestarian data.

## 30. Definition of Done

Database dinyatakan siap untuk suatu modul apabila:

- [ ] Struktur tabel sesuai rancangan.
- [ ] Primary key dan foreign key benar.
- [ ] Constraint dan index telah ditentukan.
- [ ] Relasi antar-turnamen tervalidasi.
- [ ] RLS aktif dan telah diuji.
- [ ] Database functions dan triggers telah diuji.
- [ ] Aturan bisnis penting ditegakkan di database.
- [ ] Migration dapat dijalankan ulang pada database development yang bersih.
- [ ] Data historis tetap aman.
- [ ] Query utama telah diuji.
- [ ] Dokumentasi diperbarui.

---

## 31. Keputusan Desain yang Harus Dipertahankan

Keputusan berikut merupakan bagian inti database TarkamPro:

1. Data turnamen selalu berada dalam cakupan organizer.
2. Satu organizer dapat memiliki banyak turnamen.
3. Pemain terdaftar dalam konteks turnamen.
4. Riwayat keanggotaan tim pemain harus dipertahankan.
5. Pemain dari tim yang sudah tereliminasi tidak boleh pindah ke tim lain.
6. Penambahan pemain mengikuti konfigurasi dan periode registrasi.
7. Batas maksimum roster ditegakkan secara atomik di database.
8. Minimum roster diperiksa pada checkpoint yang tepat.
9. DSP resmi menyimpan snapshot identitas pemain.
10. DSP resmi tidak dapat diubah melalui operasi normal.
11. Riwayat pertandingan dan audit tidak boleh hilang akibat penghapusan data biasa.
12. RLS menjadi bagian wajib dari desain, bukan pekerjaan tambahan setelah fitur selesai.

**Prinsip final: Database TarkamPro harus menjaga integritas data kompetisi, melindungi data setiap organizer, dan mempertahankan riwayat resmi pertandingan meskipun data operasional berubah.**
