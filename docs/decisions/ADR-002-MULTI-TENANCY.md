# ADR-002 — MULTI-TENANCY ARCHITECTURE

**Project:** TarkamPro  
**Status:** Accepted  
**Date:** 2026-12-06  
**Decision Owner:** Project Owner  
**Version:** 1.0  
**Related Documents:** `05-DATABASE-DESIGN.md`, `06-AUTHENTICATION-AUTHORIZATION.md`, `07-MULTI-TENANCY-SECURITY.md`

---

## 1. Context

TarkamPro merupakan platform SaaS yang digunakan oleh banyak penyelenggara turnamen sepak bola.

Setiap organizer memiliki ruang kerja sendiri dan dapat mengelola beberapa turnamen sekaligus.

Contoh:

- Organizer A mengelola Turnamen Desa Cup.
- Organizer B mengelola Turnamen Kemerdekaan Cup.
- Organizer C mengelola Turnamen Antar Dusun.

Data setiap organizer harus terisolasi.

Organizer A tidak boleh membaca, mengubah, menghapus, atau mengelola data milik Organizer B.

Sistem juga harus memastikan bahwa pembatasan akses tetap berlaku ketika pengguna mencoba memanipulasi URL, parameter request, atau ID data.

Karena itu, TarkamPro membutuhkan arsitektur multi-tenancy yang aman, konsisten, dan mudah dikembangkan.

## 2. Decision

TarkamPro menggunakan pendekatan **Shared Database, Shared Schema, Logical Tenant Isolation**.

Artinya:

- Seluruh organizer menggunakan satu project Supabase.
- Seluruh data disimpan dalam satu database PostgreSQL.
- Struktur tabel digunakan bersama.
- Data setiap organizer dibedakan melalui relasi `organizer_id`.
- Akses data dibatasi melalui PostgreSQL Row Level Security (RLS).
- Validasi kepemilikan data dilakukan di backend dan database.

Tidak menggunakan database terpisah untuk setiap organizer pada tahap awal.

## 3. Tenant Identification

### 3.1 Tenant

Tenant dalam TarkamPro adalah entitas Organizer.

Setiap organizer memiliki identitas unik berupa UUID.

Contoh konseptual:

| Organizer   | Organizer ID |
| ----------- | ------------ |
| Organizer A | UUID-A       |
| Organizer B | UUID-B       |
| Organizer C | UUID-C       |

ID tersebut menjadi identitas utama untuk menghubungkan data operasional milik organizer.

### 3.2 Organizer Membership

Pengguna yang memiliki akses ke workspace organizer dihubungkan melalui tabel:

`organizer_members`

Relasi ini memungkinkan satu pengguna memiliki akses ke lebih dari satu organizer jika fitur tersebut diaktifkan dan diberikan secara sah.

Hak akses harus ditentukan berdasarkan membership yang valid, bukan hanya berdasarkan ID organizer yang dikirim frontend.

### 3.3 Tournament Ownership

Setiap turnamen wajib memiliki `organizer_id`.

Relasi konseptual:

```text
organizers
    |
    ├── tournaments
    |      |
    |      ├── teams
    |      ├── players
    |      ├── tournament_rounds
    |      ├── matches
    |      └── competition_groups
    |
    └── organizer_members
```

Semua data turunan turnamen harus dapat ditelusuri kembali kepada organizer pemiliknya.

## 4. Data Isolation Rules

### 4.1 Organizer-Owned Data

Data berikut wajib terikat dengan organizer:

- Tournament.
- Team.
- Player.
- Roster membership.
- Tournament rounds.
- Competition groups.
- Matches.
- Match events.
- Match squads.
- Statistics yang disimpan.
- Tournament-specific configuration.
- Audit logs yang terkait organizer.

Untuk tabel turunan, kepemilikan harus dapat diverifikasi melalui relasi induk.

Jika `organizer_id` disimpan langsung pada tabel turunan untuk kebutuhan keamanan atau performa, nilainya harus dijaga konsisten dengan relasi induk menggunakan constraint, trigger, atau mekanisme database yang sesuai.

### 4.2 No Cross-Tenant Access

Sistem wajib menolak:

- Membaca data organizer lain.
- Mengubah data organizer lain.
- Menghapus data organizer lain.
- Menghubungkan tim ke turnamen milik organizer lain.
- Menghubungkan pemain ke roster yang tidak sesuai.
- Mengakses pertandingan melalui ID milik organizer lain.
- Menggunakan URL atau request yang dimanipulasi untuk berpindah tenant.

### 4.3 Tenant Context

Setiap operasi organizer harus memiliki konteks organizer yang tervalidasi.

Frontend boleh mengirim `organizer_id` sebagai konteks permintaan, tetapi backend tidak boleh mempercayainya secara langsung.

Backend harus memverifikasi:

1. Pengguna telah terautentikasi.
2. Membership pengguna terhadap organizer masih valid.
3. Organizer masih aktif.
4. Pengguna memiliki izin terhadap operasi yang diminta.
5. Data yang diminta benar-benar berada dalam tenant tersebut.

## 5. Database Strategy

### 5.1 Shared Database

Satu database PostgreSQL digunakan untuk seluruh organizer.

Keuntungannya:

- Pengelolaan database lebih sederhana.
- Migration cukup dilakukan pada satu project.
- Backup dan monitoring lebih terpusat.
- Relasi data lebih mudah dikelola.
- Cocok untuk tahap MVP.

### 5.2 Organizer ID

Kolom `organizer_id` digunakan pada tabel yang kepemilikannya langsung berada pada organizer.

Kolom tersebut harus:

- Menggunakan UUID.
- Memiliki foreign key ke tabel `organizers`.
- Tidak dapat diubah oleh pengguna yang tidak berwenang.
- Memiliki index jika sering digunakan dalam filter.
- Dijaga konsistensinya dengan relasi data.

### 5.3 Relational Integrity

Foreign key harus mencegah relasi lintas organizer.

Contoh aturan:

- Team hanya dapat terhubung dengan tournament milik organizer yang sama.
- Match hanya dapat terhubung dengan tournament yang sesuai.
- Match event hanya dapat terhubung dengan match yang valid.
- Roster membership harus menghubungkan pemain dan tim dalam tournament yang sama.

Jangan hanya mengandalkan filter `organizer_id` pada query frontend.

## 6. Row Level Security

RLS merupakan lapisan utama pembatasan akses data pada PostgreSQL.

### 6.1 Required Policies

Setiap tabel yang menyimpan data tenant harus memiliki policy yang sesuai dengan operasi:

- SELECT.
- INSERT.
- UPDATE.
- DELETE.

Policy harus memeriksa identitas pengguna dan membership organizer yang valid.

### 6.2 Policy Principles

Prinsip implementasi:

1. Menggunakan `auth.uid()` untuk mengidentifikasi pengguna yang login.
2. Memeriksa membership melalui `organizer_members`.
3. Memastikan organizer masih aktif.
4. Memeriksa relasi kepemilikan data.
5. Memisahkan izin baca dan izin tulis jika kebutuhannya berbeda.
6. Tidak memberikan akses hanya karena pengguna mengetahui UUID data.

### 6.3 Policy Function

Jika diperlukan, pemeriksaan membership dapat menggunakan database function yang dirancang secara aman.

Function yang menggunakan `SECURITY DEFINER` wajib:

- Memiliki tujuan yang spesifik.
- Menggunakan schema yang ditentukan secara eksplisit.
- Menggunakan `search_path` yang aman.
- Meminimalkan hak akses.
- Tidak menerima tenant ID sebagai bukti otorisasi.
- Menghindari dynamic SQL yang tidak aman.
- Diuji terhadap akses lintas tenant.

### 6.4 Service Role

Supabase Service Role Key memiliki kemampuan melewati RLS.

Karena itu:

- Tidak boleh disimpan di frontend.
- Hanya digunakan pada lingkungan backend tepercaya.
- Setiap operasi tetap harus memvalidasi pengguna, membership, tenant, dan hak akses.
- Tidak boleh menganggap penggunaan Service Role otomatis membuat operasi aman.

## 7. Access Roles

### 7.1 Super Admin

Super Admin memiliki akses administratif lintas organizer sesuai kewenangan sistem.

Contoh:

- Membuat organizer.
- Mengelola akun organizer.
- Mengaktifkan atau menangguhkan organizer.
- Mengatur masa sewa.
- Memantau status turnamen.

Akses administratif harus menggunakan jalur backend yang terkontrol dan tercatat.

### 7.2 Organizer

Organizer hanya dapat mengakses data milik organizer yang menjadi anggota aktifnya.

Organizer dapat:

- Mengelola turnamen.
- Mengelola tim dan pemain.
- Mengelola roster.
- Mengelola kompetisi.
- Mengelola pertandingan.
- Mengelola website publik turnamen.

Organizer tidak dapat mengakses data organizer lain.

### 7.3 Public Visitor

Pengunjung publik tidak menjadi anggota tenant.

Pengunjung hanya dapat membaca informasi turnamen yang memang dipublikasikan.

Data sensitif dan data administratif tidak boleh terbuka melalui policy publik.

## 8. Public Data Isolation

Website publik setiap turnamen menggunakan subdomain tersendiri.

Contoh:

```text
cup-desa-a.tarkampro.com
cup-desa-b.tarkampro.com
```

Subdomain digunakan untuk menemukan turnamen yang akan ditampilkan, bukan sebagai mekanisme otorisasi.

Public query harus:

1. Memetakan hostname ke turnamen yang valid.
2. Memastikan turnamen berstatus publik.
3. Mengambil data yang memang boleh ditampilkan.
4. Tidak mengembalikan informasi internal organizer.
5. Tidak memberikan akses ke data tenant lain.

Disarankan menggunakan public view atau mekanisme query terbatas untuk data yang memang aman ditampilkan.

Jangan memberikan akses SELECT publik ke seluruh tabel internal hanya untuk memudahkan website turnamen.

## 9. Application Layer Rules

Frontend harus menggunakan service layer untuk mengakses data.

Ketentuan:

- Komponen UI tidak menjalankan query database secara langsung.
- Service harus menggunakan tenant context yang sudah divalidasi.
- ID dari URL harus diperiksa kepemilikannya.
- Jangan menyimpan hak akses sebagai satu-satunya data di localStorage.
- Jangan mempercayai organizer ID dari state frontend.
- Perubahan tenant context harus memicu pemeriksaan ulang akses.

Struktur service mengikuti arsitektur feature-based dalam `03-ARCHITECTURE.md`.

## 10. Tenant Switching

Jika satu pengguna memiliki lebih dari satu organizer membership, sistem dapat menyediakan fitur perpindahan workspace.

Saat pengguna berpindah organizer:

1. Sistem mengambil daftar membership yang valid.
2. Pengguna memilih organizer.
3. Backend memvalidasi membership.
4. Tenant context diperbarui.
5. Data workspace dimuat ulang.
6. Akses ke data organizer sebelumnya tidak boleh terbawa tanpa validasi.

Pemilihan organizer melalui URL atau localStorage tidak dianggap sebagai bukti kepemilikan.

## 11. Security Testing

Pengujian multi-tenancy wajib mencakup:

- Organizer A tidak dapat membaca data Organizer B.
- Organizer A tidak dapat mengubah data Organizer B.
- Organizer A tidak dapat menghapus data Organizer B.
- Manipulasi UUID tidak membuka akses lintas tenant.
- Membership yang dicabut tidak lagi memberikan akses.
- Organizer yang ditangguhkan tidak dapat melakukan operasi terlarang.
- Public visitor hanya dapat membaca data yang dipublikasikan.
- Operasi backend menggunakan Service Role tetap melakukan validasi tenant.
- Relasi antar tabel tidak memungkinkan pencampuran data organizer.

Pengujian harus dilakukan menggunakan akun dan data dari minimal dua organizer berbeda.

## 12. Consequences

### Positive Consequences

- Satu platform dapat melayani banyak organizer.
- Pengelolaan database lebih sederhana.
- Tidak perlu membuat Supabase project untuk setiap organizer.
- Isolasi data dapat diterapkan secara terpusat.
- Biaya dan kompleksitas MVP lebih terkendali.
- Penambahan organizer baru tidak membutuhkan perubahan struktur database.

### Trade-offs

- RLS harus dirancang dengan teliti.
- Query perlu mempertimbangkan tenant context.
- Kesalahan pada relasi data dapat menimbulkan risiko lintas tenant.
- Pengujian keamanan membutuhkan skenario multi-organizer.
- Database bersama berarti kebutuhan performa dan kapasitas perlu dipantau.

## 13. Future Considerations

Arsitektur dapat dievaluasi kembali apabila:

- Jumlah organizer meningkat secara signifikan.
- Ada organizer enterprise dengan kebutuhan isolasi khusus.
- Kebutuhan compliance mengharuskan pemisahan database.
- Beban query satu tenant memengaruhi tenant lain.
- Dibutuhkan dedicated infrastructure untuk pelanggan tertentu.

Database terpisah per tenant tidak termasuk MVP.

Perubahan arsitektur harus melalui evaluasi teknis dan persetujuan Project Owner.

## 14. Related Documents

- `00-PROJECT-MASTER.md`
- `03-ARCHITECTURE.md`
- `05-DATABASE-DESIGN.md`
- `06-AUTHENTICATION-AUTHORIZATION.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `09-ROUTING-AND-PUBLIC-PAGES.md`
- `15-SUPER-ADMIN-MODULE.md`
- `16-ORGANIZER-MODULE.md`
- `23-CHANGELOG.md`

---

**Final Decision:** TarkamPro menggunakan Shared Database, Shared Schema, dan Logical Tenant Isolation dengan PostgreSQL RLS sebagai lapisan utama perlindungan data antar-organizer.

**Status:** Accepted  
**Effective Date:** 2026-12-06
