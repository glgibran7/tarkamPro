# TARKAMPRO — SYSTEM ARCHITECTURE

**Document:** 03-ARCHITECTURE.md  
**Version:** 1.0  
**Status:** Approved for Planning

---

## 1. Architecture Overview

TarkamPro menggunakan arsitektur modular berbasis fitur.

Komponen utama:

1. Frontend Application.
2. Supabase Authentication.
3. PostgreSQL Database.
4. Supabase Storage.
5. Supabase Realtime.
6. Supabase Edge Functions.
7. Public Tournament Website.

Frontend bertanggung jawab terhadap presentasi dan interaksi pengguna.

Database bertanggung jawab terhadap penyimpanan data, integritas, transaksi, serta aturan bisnis yang harus dijaga secara konsisten.

Edge Functions menangani operasi server-side yang membutuhkan validasi dan hak istimewa khusus.

## 2. High-Level Architecture

```text
                    USERS
                      |
          +-----------+-----------+
          |                       |
      Super Admin              Organizer
          |                       |
          +-----------+-----------+
                      |
               React Application
                      |
          +-----------+-----------+
          |           |           |
       Router      Services    Components
          |           |
          +-----------+
                      |
               Supabase Client
                      |
       +--------------+--------------+
       |              |              |
   Supabase Auth  PostgreSQL      Storage
                      |
              Database Functions
                      |
               Row Level Security
                      |
             Supabase Realtime

             Supabase Edge Functions
                      |
             Privileged Operations

                Public Website
                      |
              Public Read Access
```

## 3. Frontend Architecture

Frontend menggunakan Feature-Based Architecture.

Struktur utama:

```text
src/
├── app/
│   ├── router/
│   ├── providers/
│   └── layouts/
│
├── components/
│   ├── ui/
│   ├── shared/
│   └── forms/
│
├── features/
│   ├── auth/
│   ├── super-admin/
│   ├── organizers/
│   ├── subscriptions/
│   ├── tournaments/
│   ├── teams/
│   ├── players/
│   ├── roster/
│   ├── competitions/
│   ├── matches/
│   ├── standings/
│   ├── statistics/
│   └── public-tournament/
│
├── hooks/
├── lib/
├── services/
├── utils/
├── constants/
└── styles/
```

### app/

Mengatur konfigurasi aplikasi, router, provider, dan layout utama.

### components/

Berisi komponen UI yang digunakan bersama.

### features/

Berisi implementasi masing-masing modul.

### hooks/

Berisi custom hooks yang digunakan lintas fitur.

### lib/

Berisi konfigurasi library dan client, termasuk Supabase client.

### services/

Berisi service umum yang digunakan lintas fitur. Business logic khusus fitur tetap ditempatkan di dalam feature terkait.

### utils/

Berisi fungsi utilitas murni.

### constants/

Berisi konstanta aplikasi.

### styles/

Berisi global styles dan konfigurasi tema.

## 4. Feature Module Structure

Contoh modul tournaments:

```text
features/
└── tournaments/
    ├── components/
    │   ├── TournamentCard.jsx
    │   ├── TournamentForm.jsx
    │   └── TournamentStatus.jsx
    │
    ├── hooks/
    │   └── useTournaments.js
    │
    ├── services/
    │   └── tournamentService.js
    │
    ├── schemas/
    │   └── tournamentSchema.js
    │
    ├── pages/
    │   ├── TournamentListPage.jsx
    │   ├── TournamentCreatePage.jsx
    │   └── TournamentDetailPage.jsx
    │
    └── index.js
```

Setiap feature memiliki batas tanggung jawab.

Komponen dari satu feature tidak boleh mengakses implementasi internal feature lain secara sembarangan.

Gunakan public exports melalui `index.js` jika diperlukan.

## 5. Backend Architecture

Supabase menjadi backend utama.

Pembagian tanggung jawab:

### PostgreSQL

Digunakan untuk:

- Menyimpan data.
- Menjaga relasi.
- Menjalankan constraint.
- Menjalankan transaksi.
- Menjalankan fungsi database.
- Menjaga integritas business rules.

### Supabase Auth

Digunakan untuk:

- Autentikasi pengguna.
- Pengelolaan session.
- Password reset.
- Identitas pengguna.

### Supabase Edge Functions

Digunakan untuk:

- Pembuatan akun organizer.
- Operasi Super Admin yang membutuhkan hak istimewa.
- Proses yang tidak boleh dijalankan langsung dari browser.
- Integrasi eksternal.

### Supabase Realtime

Digunakan untuk:

- Update skor.
- Update status pertandingan.
- Update hasil.
- Update informasi publik yang relevan.

### Supabase Storage

Digunakan untuk:

- Logo turnamen.
- Logo tim.
- Foto pemain.
- File aset lainnya.

## 6. Data Access Flow

Alur umum pembacaan data:

1. Pengguna membuka halaman.
2. Komponen memanggil custom hook.
3. Custom hook memanggil service.
4. Service melakukan request ke Supabase.
5. PostgreSQL menerapkan RLS.
6. Data dikembalikan ke service.
7. Hook memperbarui state.
8. Komponen menampilkan hasil.

Alur penulisan data:

1. Pengguna mengisi form.
2. React Hook Form mengelola input.
3. Zod memvalidasi format.
4. Service mengirim request.
5. Database memvalidasi constraint dan business rules.
6. Database menyimpan perubahan jika valid.
7. Service mengembalikan hasil.
8. UI menampilkan status operasi.

## 7. Business Logic Placement

Aturan penempatan business logic:

### Frontend

Untuk:

- Validasi tampilan.
- Form interaction.
- Loading state.
- UI state.
- Formatting.
- Feedback pengguna.

### Database

Untuk:

- Foreign key.
- Unique constraint.
- Check constraint.
- Transaksi.
- Roster limit.
- Penguncian DSP.
- Integritas klasemen.
- Validasi kepemilikan data.
- Aturan yang harus atomik.

### Edge Functions

Untuk:

- Pembuatan akun melalui Supabase Admin API.
- Operasi administratif dengan service role.
- Integrasi eksternal.
- Proses server-side yang tidak aman dilakukan di browser.

Jangan menaruh seluruh business logic dalam komponen React.

## 8. Multi-Tenant Architecture

TarkamPro menggunakan shared database dengan isolasi data berdasarkan organizer.

Konsep:

```text
TarkamPro
│
├── Organizer A
│   ├── Tournament A1
│   └── Tournament A2
│
├── Organizer B
│   ├── Tournament B1
│   └── Tournament B2
│
└── Organizer C
    └── Tournament C1
```

Setiap data turnamen harus memiliki hubungan kepemilikan yang dapat diverifikasi.

RLS menjadi pengaman utama.

Frontend tidak boleh menjadi satu-satunya lapisan pengamanan.

Detail terdapat pada `07-MULTI-TENANCY-SECURITY.md`.

## 9. Authentication Architecture

Role utama:

- `super_admin`
- `organizer`

Role disimpan pada tabel profil yang terhubung dengan Supabase Auth.

Setiap akses dashboard harus memeriksa:

- Session.
- Role.
- Status akun.
- Status sewa organizer jika relevan.

Jangan hanya menyembunyikan menu berdasarkan role.

Database dan backend harus tetap memvalidasi hak akses.

## 10. Tournament Architecture

Satu organizer dapat memiliki beberapa turnamen.

Setiap turnamen memiliki:

- Informasi dasar.
- Logo.
- Tim.
- Pemain.
- Aturan roster.
- Format kompetisi.
- Babak.
- Pertandingan.
- Klasemen.
- Statistik.
- Pengaturan publikasi.

Modul tournament menjadi induk dari modul kompetisi.

## 11. Competition Architecture

Competition Engine dipisahkan dari UI.

Tanggung jawab:

- Membuat struktur kompetisi.
- Membuat grup.
- Membuat jadwal.
- Mengatur babak.
- Menghitung klasemen.
- Menentukan kelolosan.
- Membuat bracket.
- Menentukan juara.

Perhitungan harus menggunakan business logic yang dapat diuji secara terpisah.

## 12. Match Architecture

Match Center mengelola:

- Jadwal pertandingan.
- Status pertandingan.
- Skor.
- Pencetak gol.
- Kartu.
- Pergantian pemain.
- DSP.
- Riwayat perubahan.

DSP yang sudah dikonfirmasi harus menjadi catatan resmi yang tidak dapat diubah melalui operasi biasa.

## 13. Public Website Architecture

Halaman publik dipisahkan dari dashboard organizer.

Ketentuan:

- Tidak memerlukan login.
- Hanya membaca data publik.
- Tidak dapat melakukan perubahan data.
- Menggunakan identitas turnamen yang unik.
- Menggunakan mekanisme publikasi dan unpublikasi.

Subdomain diarahkan ke aplikasi publik TarkamPro.

## 14. Realtime Architecture

Realtime digunakan hanya untuk data yang membutuhkan pembaruan langsung.

Contoh:

- Skor pertandingan.
- Status pertandingan.
- Hasil pertandingan.
- Klasemen yang sudah diperbarui.

Jangan menggunakan realtime untuk seluruh tabel tanpa kebutuhan.

Setiap subscription harus:

- Memiliki filter yang sesuai.
- Dibersihkan ketika komponen dilepas.
- Menghindari duplikasi subscription.
- Memastikan akses data tetap mengikuti kebijakan keamanan.

## 15. Error Handling Architecture

Gunakan pola error handling yang konsisten.

Service:

- Menangani response Supabase.
- Mengembalikan hasil dengan format konsisten.
- Tidak menyembunyikan error penting.

Hooks:

- Mengelola loading dan error state.

Components:

- Menampilkan pesan yang dapat dipahami pengguna.

Database:

- Menolak operasi yang melanggar constraint dan business rules.

## 16. Scalability Principles

Arsitektur harus mendukung:

- Banyak organizer.
- Banyak turnamen.
- Banyak tim.
- Banyak pertandingan.
- Pembaruan skor realtime.
- Halaman publik yang dapat diakses banyak pengunjung.

Optimasi dilakukan berdasarkan kebutuhan nyata melalui indexing, query optimization, pagination, dan caching jika diperlukan.

## 17. Architecture Change Policy

Perubahan arsitektur harus:

1. Memiliki alasan teknis.
2. Mempertimbangkan dampak ke modul lain.
3. Memperbarui dokumen terkait.
4. Dicatat dalam ADR.
5. Diperbarui pada Project Master jika mengubah keputusan global.

## 18. Related Documents

- `00-PROJECT-MASTER.md`
- `01-PROJECT-OVERVIEW.md`
- `02-TECH-STACK.md`
- `04-CODING-STANDARDS.md`
- `05-DATABASE-DESIGN.md`
- `06-AUTHENTICATION-AUTHORIZATION.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `12-ROSTER-REGISTRATION-RULES.md`
- `13-COMPETITION-ENGINE.md`
- `19-REALTIME-SYSTEM.md`
