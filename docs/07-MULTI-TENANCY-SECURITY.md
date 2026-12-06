# 07 — MULTI-TENANCY & SECURITY

**Project:** TarkamPro  
**Document:** Multi-Tenancy & Security  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan standar keamanan dan isolasi data dalam TarkamPro.

Sebagai platform SaaS multi-tenant, TarkamPro harus memastikan setiap organizer hanya dapat mengakses dan mengelola data yang menjadi haknya.

Keamanan tidak boleh hanya bergantung pada validasi frontend. Semua akses data harus dilindungi melalui PostgreSQL, Supabase Row Level Security (RLS), database constraints, serta validasi backend.

Dokumen ini menjadi acuan ketika mengembangkan:

- Authentication dan authorization.
- Organizer Management.
- Tournament Management.
- Team dan Player Management.
- Roster Registration.
- Competition Engine.
- Match Center.
- Public Tournament.
- Storage dan Realtime.
- Super Admin Dashboard.

## 2. Prinsip Keamanan Utama

Semua implementasi wajib mengikuti prinsip berikut:

1. **Tenant Isolation:** Data antar-organizer harus terisolasi.
2. **Least Privilege:** Pengguna hanya mendapatkan akses yang diperlukan.
3. **Database-Level Security:** Keamanan tidak hanya diterapkan di frontend.
4. **Server-Side Validation:** Semua operasi penting harus divalidasi di backend atau database.
5. **No Trust in Client:** ID yang dikirim frontend tidak otomatis dianggap valid.
6. **Immutable Official Records:** Catatan pertandingan dan DSP resmi tidak boleh diubah sembarangan.
7. **Public Data Minimization:** Halaman publik hanya menampilkan informasi yang memang boleh dipublikasikan.
8. **Auditability:** Operasi sensitif harus memiliki jejak audit.
9. **Secure by Default:** Akses ditolak secara default jika tidak ada aturan yang mengizinkan.

## 3. Model Multi-Tenancy

### 3.1 Hierarki Data

Struktur kepemilikan data TarkamPro:

```text
TarkamPro
│
├── Super Admin
│
└── Organizer
    │
    ├── Organizer A
    │   ├── Tournament A1
    │   │   ├── Teams
    │   │   ├── Players
    │   │   ├── Rosters
    │   │   ├── Matches
    │   │   └── Statistics
    │   │
    │   └── Tournament A2
    │
    └── Organizer B
        └── Tournament B1
```

Organizer A tidak boleh mengakses data Organizer B.

Organizer hanya boleh mengakses tournament yang dimiliki organizer tersebut.

### 3.2 Kepemilikan Data

Setiap tabel harus memiliki aturan kepemilikan yang jelas.

| Data                | Identitas Kepemilikan                           |
| ------------------- | ----------------------------------------------- |
| Organizers          | `id`                                            |
| Organizer Members   | `organizer_id`                                  |
| Subscriptions       | `organizer_id`                                  |
| Tournaments         | `organizer_id`                                  |
| Teams               | `tournament_id` dan `organizer_id`              |
| Players             | `tournament_id` dan `organizer_id`              |
| Roster Memberships  | `tournament_id` dan `organizer_id`              |
| Tournament Rounds   | `tournament_id` dan `organizer_id`              |
| Competition Groups  | `tournament_id` dan `organizer_id`              |
| Matches             | `tournament_id` dan `organizer_id`              |
| Match Squads        | `tournament_id` dan `organizer_id`              |
| Match Squad Players | `tournament_id` dan `organizer_id`              |
| Audit Logs          | `organizer_id`, jika berkaitan dengan organizer |

Kolom `organizer_id` pada tabel anak digunakan untuk mempermudah kebijakan keamanan dan query.

Nilai `organizer_id` tidak boleh dipercaya hanya karena dikirim oleh frontend. Kepemilikannya harus diverifikasi terhadap relasi induk di database.

### 3.3 Tenant Boundary Invariants

Aturan berikut tidak boleh dilanggar:

- Setiap tournament hanya dimiliki satu organizer.
- Setiap team hanya terdaftar dalam satu tournament.
- Setiap player hanya menjadi bagian dari tournament tempat player tersebut didaftarkan.
- Roster hanya menghubungkan player dan team dalam tournament yang sama.
- Match hanya menghubungkan team dari tournament yang sama.
- Match squad hanya menggunakan player yang memenuhi aturan roster tournament tersebut.
- Organizer tidak dapat memindahkan data ke organizer lain dengan mengganti ID melalui request.
- Data yang sudah tercatat sebagai DSP resmi harus tetap dapat ditelusuri meskipun roster berubah.

Gunakan foreign key, composite foreign key, unique constraint, trigger, dan fungsi database sesuai kebutuhan untuk memastikan konsistensi relasi.

## 4. Identitas dan Hak Akses

### 4.1 Sumber Identitas

Identitas pengguna berasal dari Supabase Auth.

Gunakan:

```javascript
const {
  data: { user },
} = await supabase.auth.getUser();
```

Untuk operasi sensitif, verifikasi identitas pengguna melalui konteks autentikasi yang terpercaya.

Jangan menjadikan nilai berikut dari frontend sebagai bukti otorisasi:

- `user_id`
- `organizer_id`
- `system_role`
- `subscription_status`
- `is_super_admin`

Semua nilai tersebut harus diverifikasi melalui database atau mekanisme backend terpercaya.

### 4.2 System Role

Role sistem yang digunakan:

| Role             | Hak Akses                                        |
| ---------------- | ------------------------------------------------ |
| `super_admin`    | Mengelola keseluruhan platform                   |
| `organizer`      | Mengelola organizer dan tournament miliknya      |
| `public_visitor` | Membaca informasi tournament yang dipublikasikan |

Role `super_admin` disimpan pada `profiles.system_role`.

Ketentuan:

- Pengguna tidak boleh mengubah role sistem miliknya sendiri.
- Role tidak boleh ditentukan dari input form publik.
- Organizer tidak boleh membuat akun Super Admin.
- Perubahan role harus melalui proses backend terpercaya.
- Setiap perubahan role harus dicatat dalam audit log.

Bootstrap Super Admin pertama harus dilakukan melalui prosedur administrasi yang terkendali, bukan melalui registrasi publik atau endpoint yang dapat dipanggil bebas.

### 4.3 Organizer Membership

Akses organizer harus diverifikasi melalui tabel `organizer_members`.

Sebuah pengguna dianggap memiliki akses ke organizer jika:

1. Pengguna sudah login.
2. Terdapat membership yang valid.
3. Membership terhubung ke organizer yang diminta.
4. Status membership mengizinkan akses.

Jangan menyimpulkan kepemilikan organizer hanya dari email atau data profil pengguna.

## 5. Row Level Security (RLS)

### 5.1 Aturan Umum

RLS wajib diaktifkan pada seluruh tabel yang dapat diakses melalui Supabase API.

Aturan dasar:

```sql
ALTER TABLE public.tournaments
ENABLE ROW LEVEL SECURITY;
```

Aktifkan juga `FORCE ROW LEVEL SECURITY` apabila sesuai dengan kebutuhan tabel dan desain akses database.

Perlu diperhatikan bahwa RLS tidak menggantikan hak akses PostgreSQL (`GRANT` dan `REVOKE`). Keduanya harus dikonfigurasi secara konsisten.

Jangan membuat policy yang memberikan akses luas kepada `authenticated` tanpa pemeriksaan kepemilikan.

### 5.2 Pola Pemeriksaan Organizer

Gunakan fungsi database terpusat untuk memeriksa membership.

Contoh konseptual:

```sql
CREATE OR REPLACE FUNCTION public.is_organizer_member(
  target_organizer_id UUID
)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.organizer_members AS om
    WHERE om.organizer_id = target_organizer_id
      AND om.user_id = (SELECT auth.uid())
      AND om.status = 'active'
  );
$$;
```

Sesuaikan nama kolom dan status membership dengan implementasi final database.

Fungsi ini hanya memeriksa membership. Pemeriksaan status organizer, subscription, dan izin operasi tetap harus diterapkan sesuai kebutuhan.

Jika fungsi tersebut dipanggil melalui RLS, pastikan hak akses dan policy tabel `organizer_members` tidak menimbulkan recursive RLS.

### 5.3 Kebijakan per Tabel

| Tabel                       | Organizer                                      | Super Admin                  | Public                                |
| --------------------------- | ---------------------------------------------- | ---------------------------- | ------------------------------------- |
| profiles                    | Profil sendiri                                 | Akses administratif terbatas | Tidak                                 |
| organizers                  | Organizer sendiri                              | Semua organizer              | Tidak                                 |
| organizer_members           | Membership sendiri dan pengelolaan sesuai izin | Semua                        | Tidak                                 |
| organizer_subscriptions     | Membaca informasi miliknya                     | Semua                        | Tidak                                 |
| tournaments                 | Tournament miliknya                            | Semua                        | Tournament published                  |
| teams                       | Tournament miliknya                            | Semua                        | Data tim published                    |
| players                     | Tournament miliknya                            | Semua                        | Data pemain yang aman dipublikasikan  |
| team_roster_memberships     | Tournament miliknya                            | Semua                        | Roster published yang aman            |
| tournament_rounds           | Tournament miliknya                            | Semua                        | Informasi published                   |
| roster_registration_windows | Tournament miliknya                            | Semua                        | Tidak                                 |
| roster_registration_events  | Tournament miliknya sesuai kebutuhan           | Semua                        | Tidak                                 |
| competition_groups          | Tournament miliknya                            | Semua                        | Informasi published                   |
| competition_group_teams     | Tournament miliknya                            | Semua                        | Informasi published                   |
| matches                     | Tournament miliknya                            | Semua                        | Match published                       |
| match_events                | Tournament miliknya                            | Semua                        | Match events published                |
| match_squads                | Tournament miliknya                            | Semua                        | DSP yang dipublikasikan               |
| match_squad_players         | Tournament miliknya                            | Semua                        | Data DSP yang dipublikasikan dan aman |
| audit_logs                  | Audit miliknya sesuai izin                     | Semua                        | Tidak                                 |

Tabel di atas merupakan matriks akses konseptual. Policy aktual harus disesuaikan dengan operasi SELECT, INSERT, UPDATE, dan DELETE setiap tabel.

### 5.4 Organizer Policy

Setiap policy organizer harus memastikan bahwa pengguna merupakan anggota organizer yang memiliki data tersebut.

Contoh konseptual policy:

```sql
CREATE POLICY "Organizer can read own tournaments"
ON public.tournaments
FOR SELECT
TO authenticated
USING (
  public.is_organizer_member(organizer_id)
);
```

Untuk operasi INSERT, jangan hanya mengandalkan `WITH CHECK (true)`.

Pastikan:

- `organizer_id` merupakan organizer yang boleh dikelola pengguna.
- Status organizer mengizinkan operasi.
- Subscription masih aktif jika operasi mensyaratkannya.
- Relasi tournament dan organizer valid.

### 5.5 Super Admin Policy

Super Admin harus diverifikasi dari sumber role yang terpercaya.

Jangan membuat policy yang mempercayai klaim role dari frontend.

Contoh konseptual:

```sql
-- Pseudocode: implementasikan helper role
-- berdasarkan profiles.system_role yang terlindungi.
USING (public.is_super_admin());
```

Fungsi `is_super_admin()` harus dirancang dengan hati-hati agar tidak menimbulkan recursive RLS atau membuka akses yang tidak diperlukan.

Jangan memberikan akses Super Admin kepada seluruh pengguna `authenticated`.

## 6. Subscription-Based Authorization

Masa sewa organizer harus ikut menentukan izin operasional.

### 6.1 Aturan Status

Organizer dapat memiliki status:

- Active
- Suspended
- Expired

Status subscription dapat mencakup:

- Active
- Expired
- Cancelled

Gunakan sumber data subscription yang terpercaya untuk menentukan apakah masa sewa masih berlaku.

### 6.2 Aturan Akses

| Kondisi                                | Akses                                 |
| -------------------------------------- | ------------------------------------- |
| Organizer aktif dan subscription aktif | Operasional sesuai izin               |
| Organizer suspended                    | Operasional diblokir                  |
| Subscription expired                   | Perubahan data utama diblokir         |
| Subscription cancelled                 | Operasional diblokir sesuai kebijakan |
| Super Admin                            | Tetap dapat melakukan administrasi    |

Setelah subscription expired, organizer dapat diberikan akses terbatas untuk melihat informasi akun dan status sewa. Akses ke fitur pengelolaan tournament dapat dibatasi.

Pemeriksaan subscription harus diterapkan di backend atau database, bukan hanya menyembunyikan tombol di frontend.

Gunakan fungsi validasi terpusat agar aturan tidak berbeda antara satu modul dengan modul lainnya.

## 7. Public Tournament Security

### 7.1 Prinsip

Pengunjung publik hanya boleh membaca tournament dengan status publik yang valid, misalnya:

```text
tournaments.status = 'published'
```

Status tersebut harus disesuaikan dengan status final yang digunakan pada implementasi database.

Pengunjung tidak boleh:

- Mengubah skor.
- Menambahkan pemain.
- Mengubah roster.
- Mengubah jadwal.
- Mengakses audit log.
- Membaca data organizer.
- Membaca subscription.
- Membaca data pribadi pemain yang tidak dipublikasikan.

### 7.2 Public Data Minimization

Jangan memberikan akses SELECT seluruh kolom tabel `players` jika terdapat informasi pribadi.

Informasi berikut tidak boleh diekspos melalui halaman publik tanpa dasar dan izin yang sesuai:

- Nomor identitas pribadi.
- Nomor telepon pribadi.
- Email pribadi.
- Alamat pribadi.
- Informasi sensitif lainnya.

Buat public view atau endpoint khusus yang hanya mengembalikan kolom yang aman.

Contoh konseptual:

```sql
CREATE VIEW public.public_tournament_players
WITH (security_invoker = true)
AS
SELECT
  p.id,
  p.tournament_id,
  p.name,
  p.jersey_number,
  p.position
FROM public.players AS p;
```

View tersebut tetap harus dihubungkan dengan kebijakan publik yang memverifikasi tournament berstatus published.

Jangan mengandalkan view saja jika akses tabel dasar masih dapat digunakan untuk membaca kolom sensitif. Batasi privilege dan gunakan RLS atau fungsi backend yang sesuai.

### 7.3 Public Query

Frontend publik hanya menggunakan endpoint atau query yang memang dirancang untuk publik.

Jangan menggunakan service role key di browser untuk mengambil data tournament publik.

## 8. Perlindungan dari IDOR

IDOR (Insecure Direct Object Reference) terjadi ketika pengguna dapat mengakses data milik pengguna lain hanya dengan mengganti ID.

Contoh request berbahaya:

```javascript
await supabase
  .from("tournaments")
  .select("*")
  .eq("id", "OTHER_ORGANIZER_TOURNAMENT_ID");
```

Walaupun frontend mengetahui ID tersebut, database harus tetap menolak akses jika pengguna bukan pemilik atau anggota organizer terkait.

Ketentuan:

- Jangan menganggap UUID sebagai mekanisme keamanan.
- Jangan mengandalkan ID tersembunyi di frontend.
- Semua query harus dilindungi RLS.
- Semua operasi mutasi harus memvalidasi kepemilikan.
- Relasi antar-entitas harus diverifikasi.
- Error tidak boleh membocorkan data milik tenant lain.

## 9. Validasi Relasi Antar-Tournament

Sistem harus mencegah pencampuran data antar-tournament.

Contoh kasus yang harus ditolak:

- Team dari Tournament A dimasukkan ke Match Tournament B.
- Player Tournament A dimasukkan ke roster Tournament B.
- Match Squad menggunakan player yang tidak memenuhi ketentuan roster.
- Competition Group menghubungkan team dari tournament berbeda.

Gunakan:

1. Foreign key.
2. Composite foreign key jika diperlukan.
3. Unique constraint.
4. Trigger atau fungsi database.
5. Transaksi untuk operasi yang melibatkan beberapa tabel.

Validasi harus berada di database agar tidak dapat dilewati dengan memanggil Supabase API secara langsung.

## 10. Perlindungan Roster dan DSP

Aturan roster merupakan bagian dari keamanan dan integritas data kompetisi.

### 10.1 Roster

Sistem wajib memvalidasi:

- Batas minimum dan maksimum pemain.
- Periode pendaftaran.
- Izin penambahan pemain pada babak berikutnya.
- Ketersediaan slot roster.
- Keanggotaan pemain pada tournament.
- Larangan pemain dari tim yang sudah tereliminasi untuk pindah ke tim lain.

Semua validasi penting dilakukan di database melalui transaksi atau fungsi atomik.

### 10.2 DSP Resmi

DSP yang sudah dikonfirmasi harus dikunci.

Ketentuan:

- DSP resmi tidak dapat diubah melalui operasi biasa.
- Pemain yang sudah tercatat pada DSP resmi tidak boleh dihapus dari sejarah pertandingan.
- Identitas pemain, nama, dan nomor punggung disimpan sebagai snapshot.
- Perubahan roster setelah pertandingan tidak boleh mengubah catatan pertandingan lama.
- Koreksi khusus harus melalui prosedur administratif yang diaudit.

Implementasikan proteksi melalui trigger, privilege database, dan fungsi koreksi khusus.

Jangan hanya menonaktifkan tombol edit di frontend.

## 11. SECURITY DEFINER Functions

Fungsi `SECURITY DEFINER` dapat berjalan menggunakan hak akses pemilik fungsi. Karena itu, fungsi tersebut berpotensi melewati batas akses yang seharusnya.

Gunakan hanya jika benar-benar diperlukan.

Setiap fungsi `SECURITY DEFINER` wajib:

1. Menggunakan `SET search_path = ''` atau konfigurasi aman yang setara.
2. Menggunakan nama tabel dan fungsi dengan schema yang eksplisit.
3. Memvalidasi `auth.uid()` jika operasi memerlukan pengguna login.
4. Memeriksa hak akses dan kepemilikan tenant secara eksplisit.
5. Menghindari dynamic SQL yang tidak aman.
6. Tidak memberikan privilege lebih luas dari kebutuhan.
7. Mengatur `EXECUTE` grant secara eksplisit.
8. Tidak mengekspos data sensitif.
9. Memiliki pengujian akses yang memadai.

Jangan menganggap `SECURITY DEFINER` otomatis aman hanya karena fungsi berada di database.

Jika fungsi tidak membutuhkan privilege khusus, utamakan `SECURITY INVOKER`.

## 12. Supabase Edge Functions

Edge Functions digunakan untuk operasi yang memerlukan validasi backend atau akses administratif.

Contoh penggunaan:

- Membuat akun organizer.
- Mengatur subscription.
- Mengubah status organizer.
- Mengirim undangan.
- Melakukan operasi administratif.
- Menjalankan proses yang membutuhkan transaksi atau validasi kompleks.

### 12.1 Service Role Key

Service Role Key:

- Tidak boleh disimpan dalam source code frontend.
- Tidak boleh menggunakan prefix `VITE_`.
- Tidak boleh dikirim ke browser.
- Tidak boleh dimasukkan ke repository Git.
- Hanya boleh digunakan pada lingkungan backend yang terpercaya.

### 12.2 Peringatan RLS Bypass

Service Role Key dapat melewati RLS.

Artinya, penggunaan Service Role Key tidak otomatis membuat operasi aman.

Setiap Edge Function yang menggunakannya wajib:

1. Memverifikasi identitas pemanggil.
2. Memastikan pemanggil memiliki role yang sesuai.
3. Memvalidasi organizer dan tournament yang diminta.
4. Memvalidasi input.
5. Membatasi operasi hanya pada data yang diizinkan.
6. Mencatat operasi sensitif.
7. Mengembalikan data seminimal mungkin.

Jangan menggunakan Service Role Key untuk menggantikan pemeriksaan otorisasi.

### 12.3 Admin Account Creation

Pembuatan akun organizer hanya boleh dilakukan oleh Super Admin yang terverifikasi.

Alur:

```text
Super Admin
    |
    v
Protected Admin Interface
    |
    v
Edge Function
    |
    v
Verify User Identity
    |
    v
Verify Super Admin Role
    |
    v
Validate Organizer Data
    |
    v
Create Auth Account
    |
    v
Create Organizer Records
    |
    v
Write Audit Log
```

Jika salah satu proses gagal, tangani kegagalan secara aman dan cegah terciptanya data yang tidak konsisten.

## 13. Storage Security

File yang disimpan melalui Supabase Storage harus memiliki aturan akses.

Contoh kategori file:

- Logo organizer.
- Logo tournament.
- Foto tim.
- Foto pemain.
- Dokumen internal.
- File pendukung pertandingan.

### 13.1 Struktur Penyimpanan

Gunakan struktur folder yang mengandung identitas organizer dan tournament.

Contoh:

```text
storage/
├── organizers/
│   └── {organizer_id}/
│       ├── logo/
│       └── tournaments/
│           └── {tournament_id}/
│               ├── logos/
│               ├── teams/
│               ├── players/
│               └── documents/
```

### 13.2 Storage Policies

Ketentuan:

- Organizer hanya boleh mengunggah file pada folder miliknya.
- Organizer tidak boleh mengubah atau menghapus file organizer lain.
- Public hanya boleh membaca file yang memang dipublikasikan.
- Dokumen internal tidak boleh menggunakan akses publik.
- Validasi ukuran file.
- Validasi MIME type dan ekstensi.
- Gunakan nama file yang aman.
- Jangan percaya path yang dikirim frontend tanpa pemeriksaan.

Jangan menyimpan dokumen pribadi pemain pada bucket publik.

## 14. Realtime Security

Realtime digunakan untuk memperbarui:

- Skor pertandingan.
- Status pertandingan.
- Klasemen.
- Statistik.
- Jadwal.

Ketentuan:

1. Organizer hanya menerima event dari tournament yang boleh dikelolanya.
2. Public hanya menerima event yang memang boleh dipublikasikan.
3. Jangan menyiarkan audit log atau data pribadi.
4. Pastikan channel dan tabel mengikuti aturan authorization.
5. Jangan memasukkan informasi sensitif ke payload event.
6. Uji akses Realtime menggunakan akun dari organizer berbeda.

Jangan menganggap subscription Realtime aman hanya karena pengguna sudah login.

## 15. Environment dan Secret Management

### 15.1 Frontend Environment

Contoh:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Kedua nilai tersebut digunakan untuk konfigurasi frontend. Anon key bukan pengganti RLS.

### 15.2 Backend Environment

Secret backend dikelola melalui secret management lingkungan deployment atau Supabase Edge Functions.

Contoh nama secret:

```env
SUPABASE_SERVICE_ROLE_KEY=
```

Jangan menaruh nilai rahasia asli dalam file dokumentasi, source code, screenshot, atau commit Git.

### 15.3 Git Security

Pastikan file berikut masuk `.gitignore`:

```gitignore
.env
.env.local
.env.*.local
```

Gunakan `.env.example` yang hanya berisi nama variabel tanpa nilai rahasia.

Jika secret terlanjur masuk repository, segera lakukan rotasi secret. Menghapus file dari commit terbaru saja tidak menghilangkan secret dari riwayat Git.

## 16. Input Validation dan Abuse Prevention

Setiap input harus divalidasi.

Gunakan Zod untuk validasi frontend dan ulangi validasi penting di backend/database.

Validasi meliputi:

- Panjang teks.
- Format email.
- Format nomor telepon.
- UUID.
- Nilai numerik.
- Batas ukuran file.
- Jenis file.
- Status tournament.
- Status pertandingan.
- Batas roster.
- Periode pendaftaran.

Tambahkan perlindungan terhadap:

- Spam login.
- Percobaan akses berulang.
- Request yang terlalu sering.
- Input yang terlalu besar.
- Manipulasi parameter.
- Penyalahgunaan endpoint administratif.

Gunakan rate limiting sesuai kemampuan layanan dan kebutuhan deployment. Jangan menganggap validasi frontend sebagai perlindungan dari abuse.

## 17. Audit Logging

Operasi sensitif wajib dicatat.

Contoh:

- Membuat organizer.
- Mengubah status organizer.
- Mengubah masa sewa.
- Membuat tournament.
- Mengubah status publikasi.
- Menambah atau menghapus pemain.
- Mengubah roster.
- Mengonfirmasi DSP.
- Mengoreksi DSP resmi.
- Mengubah hasil pertandingan.
- Mengubah role pengguna.

Informasi minimal audit:

```text
id
actor_user_id
organizer_id
tournament_id
action
entity_type
entity_id
old_values
new_values
created_at
```

Ketentuan:

- Audit log tidak dapat diubah oleh organizer biasa.
- Audit log tidak dapat dihapus melalui fitur normal.
- Data sensitif tidak boleh dicatat tanpa kebutuhan.
- Super Admin memiliki akses administratif sesuai kebijakan.
- Semua koreksi terhadap catatan resmi harus memiliki alasan.

## 18. Error Handling dan Informasi Sensitif

Error yang ditampilkan kepada pengguna harus informatif tanpa membocorkan detail internal.

Contoh pesan yang aman:

- "Anda tidak memiliki akses ke data ini."
- "Masa sewa organizer telah berakhir."
- "Tournament tidak tersedia."
- "Operasi tidak dapat dilakukan pada status saat ini."

Jangan menampilkan:

- Secret key.
- SQL query internal.
- Stack trace kepada pengguna.
- Data tenant lain.
- Informasi autentikasi sensitif.

Detail teknis dapat dicatat di log backend dengan pembatasan akses yang sesuai.

## 19. Security Testing

Pengujian keamanan wajib dilakukan sebelum fitur dinyatakan selesai.

### 19.1 Tenant Isolation Test

- [ ] Organizer A dapat membaca tournament miliknya.
- [ ] Organizer A tidak dapat membaca tournament Organizer B.
- [ ] Organizer A tidak dapat mengubah team Organizer B.
- [ ] Organizer A tidak dapat menghapus player Organizer B.
- [ ] Organizer A tidak dapat mengakses subscription Organizer B.
- [ ] Mengganti UUID pada request tidak memberikan akses tambahan.
- [ ] Pengguna tanpa membership tidak dapat mengakses data organizer.

### 19.2 Role Test

- [ ] Pengguna biasa tidak dapat menjadi Super Admin melalui frontend.
- [ ] Organizer tidak dapat membuat organizer lain.
- [ ] Organizer tidak dapat mengubah subscription.
- [ ] Super Admin dapat menjalankan fungsi administratif yang diizinkan.
- [ ] Pengguna yang tidak login tidak dapat mengakses fitur privat.

### 19.3 Public Access Test

- [ ] Public dapat membaca tournament published.
- [ ] Public tidak dapat membaca tournament draft.
- [ ] Public tidak dapat mengubah skor.
- [ ] Public tidak dapat mengubah roster.
- [ ] Public tidak dapat membaca audit log.
- [ ] Public tidak dapat membaca nomor identitas dan kontak pribadi pemain.

### 19.4 Roster dan DSP Test

- [ ] Batas maksimum roster tidak dapat dilewati.
- [ ] Dua request bersamaan tidak menyebabkan over-registration.
- [ ] Pemain dari tim tereliminasi tidak dapat bergabung dengan tim lain.
- [ ] Pemain yang tercatat pada DSP resmi tidak dapat dihapus dari sejarah pertandingan.
- [ ] DSP resmi tidak dapat diubah melalui operasi biasa.
- [ ] Snapshot DSP tetap sama setelah roster berubah.

### 19.5 Backend dan Storage Test

- [ ] Edge Function memverifikasi identitas pemanggil.
- [ ] Edge Function memverifikasi role dan kepemilikan organizer.
- [ ] Service Role Key tidak ditemukan di frontend.
- [ ] Organizer tidak dapat mengakses file organizer lain.
- [ ] Public hanya dapat membaca file yang dipublikasikan.
- [ ] Realtime tidak membocorkan event antar-organizer.

Pengujian harus menggunakan akun dan data dari minimal dua organizer berbeda.

## 20. Supabase Free Plan Security Considerations

Selama MVP, TarkamPro menggunakan Supabase Free Plan.

Ketentuan operasional:

- Jangan menyimpan secret di frontend.
- Aktifkan RLS pada seluruh tabel yang terekspos.
- Gunakan migration untuk perubahan database.
- Lakukan pengujian policy sebelum deployment.
- Pantau penggunaan database dan storage.
- Batasi ukuran upload.
- Hindari menyimpan file yang tidak diperlukan.
- Siapkan prosedur backup dan pemulihan data.
- Jangan menganggap Free Plan sebagai jaminan backup otomatis atau high availability.

Untuk data kompetisi yang penting, pengelola harus memiliki prosedur backup yang sesuai dengan kemampuan dan batas layanan yang digunakan.

## 21. Security Implementation Checklist

Sebelum aplikasi dipublikasikan:

- [ ] RLS aktif pada seluruh tabel yang terekspos.
- [ ] Policy SELECT, INSERT, UPDATE, dan DELETE telah diperiksa.
- [ ] Organizer isolation sudah diuji.
- [ ] Super Admin role terlindungi.
- [ ] Subscription enforcement berjalan di backend/database.
- [ ] Public view tidak menampilkan informasi pribadi.
- [ ] Edge Functions melakukan validasi otorisasi.
- [ ] Service Role Key hanya berada di backend.
- [ ] Storage policy telah diuji.
- [ ] Realtime authorization telah diuji.
- [ ] Roster validation berjalan di database.
- [ ] DSP resmi tidak dapat dimodifikasi secara normal.
- [ ] Audit logging berjalan.
- [ ] Secret tidak masuk repository.
- [ ] Security test lintas-organizer berhasil.

## 22. Aturan untuk AI Coding Agent

Setiap AI agent yang mengerjakan TarkamPro wajib mengikuti aturan ini:

1. Baca `00-PROJECT-MASTER.md`.
2. Baca dokumen modul yang sedang dikerjakan.
3. Baca `05-DATABASE-DESIGN.md`, `06-AUTHENTICATION-AUTHORIZATION.md`, dan dokumen ini jika perubahan berkaitan dengan data atau akses.
4. Periksa hanya file source dan dependency langsung yang relevan.
5. Jangan membaca ulang seluruh repository tanpa alasan teknis.
6. Jangan membuat policy RLS tanpa memahami struktur relasi tabel.
7. Jangan menambahkan akses publik ke tabel yang memiliki informasi sensitif.
8. Jangan menggunakan Service Role Key di frontend.
9. Jangan menganggap validasi frontend cukup untuk mengamankan data.
10. Jangan mengubah aturan roster atau DSP tanpa memperbarui dokumentasi terkait.
11. Lakukan pengujian akses menggunakan lebih dari satu organizer.
12. Perbarui dokumentasi dan changelog setelah perubahan keamanan.

Jika aturan keamanan belum jelas, jangan menebak. Tandai sebagai `TBD` dan minta keputusan sebelum menerapkan perubahan yang berisiko.

## 23. Definition of Done

Implementasi keamanan dinyatakan selesai jika:

- Isolasi data antar-organizer terbukti berjalan.
- Semua tabel yang terekspos telah memiliki kebijakan akses yang sesuai.
- Role dan subscription diperiksa secara terpercaya.
- Data publik hanya menampilkan informasi yang diizinkan.
- Operasi sensitif divalidasi di backend/database.
- DSP resmi dan sejarah roster terlindungi.
- Storage dan Realtime telah diuji.
- Audit log berfungsi.
- Pengujian lintas-tenant berhasil.
- Dokumentasi diperbarui.

---

**Dokumen terkait:**

- `00-PROJECT-MASTER.md`
- `03-ARCHITECTURE.md`
- `05-DATABASE-DESIGN.md`
- `06-AUTHENTICATION-AUTHORIZATION.md`
- `09-ROUTING-AND-PUBLIC-PAGES.md`
- `12-ROSTER-REGISTRATION-RULES.md`
- `14-MATCH-CENTER.md`
- `23-CHANGELOG.md`

**Catatan:** Dokumen ini menjadi standar keamanan untuk seluruh modul TarkamPro. Implementasi berikutnya tidak boleh melemahkan aturan isolasi tenant, perlindungan data pribadi, dan integritas catatan pertandingan.
