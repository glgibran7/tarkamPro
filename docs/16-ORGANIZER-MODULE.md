# 16 — ORGANIZER MODULE

**Project:** TarkamPro  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan spesifikasi Organizer Module TarkamPro.

Organizer merupakan pengguna utama yang menyewa platform TarkamPro untuk mengelola satu atau beberapa turnamen sepak bola.

Organizer bertanggung jawab atas:

- Mengelola informasi organisasi.
- Membuat dan mengelola turnamen.
- Mengatur format kompetisi.
- Mendaftarkan dan mengelola tim.
- Mengelola pemain.
- Mengatur roster pemain.
- Menyusun jadwal pertandingan.
- Mengelola DSP (Daftar Susunan Pemain).
- Memasukkan hasil pertandingan.
- Mengelola klasemen.
- Memantau statistik.
- Mengatur halaman publik turnamen.

Dokumen ini berfokus pada pengalaman dan tanggung jawab Organizer. Detail teknis setiap modul mengikuti dokumen spesifik yang terkait.

## 2. Prinsip Dasar Organizer

Ketentuan utama:

1. Organizer hanya dapat mengakses data miliknya.
2. Satu Organizer dapat mengelola beberapa turnamen.
3. Setiap turnamen memiliki konfigurasi dan data sendiri.
4. Data tim dan pemain terikat pada turnamen.
5. Organizer tidak dapat mengakses data Organizer lain.
6. Akses operasional bergantung pada status akun dan subscription.
7. Seluruh operasi penting harus divalidasi backend.
8. Perubahan penting harus tercatat dalam audit log.

Organizer tidak memiliki akses administratif tingkat platform.

## 3. Organizer Access

Organizer dapat masuk apabila:

- Pengguna telah terautentikasi.
- Pengguna memiliki keanggotaan Organizer yang valid.
- Akun Organizer berstatus aktif.
- Subscription masih berlaku.
- Pengguna tidak sedang diblokir oleh kebijakan keamanan.

Jika salah satu syarat tidak terpenuhi, akses operasional harus ditolak.

### 3.1 Kondisi Akses

| Kondisi                         | Hak Akses             |
| ------------------------------- | --------------------- |
| Akun aktif + subscription aktif | Akses operasional     |
| Akun suspended                  | Tidak dapat mengelola |
| Subscription expired            | Tidak dapat mengelola |
| Subscription suspended          | Tidak dapat mengelola |
| Belum login                     | Diarahkan ke login    |
| Membership tidak valid          | Akses ditolak         |

Jika subscription berakhir, data tidak boleh dihapus.

Organizer dapat tetap melihat informasi akun dan status masa sewanya sesuai kebijakan akses.

## 4. Organizer Dashboard

Dashboard menjadi halaman utama setelah Organizer berhasil login.

Dashboard harus memberikan gambaran cepat tentang kondisi seluruh turnamen milik Organizer.

### 4.1 Statistik Utama

| Statistik             | Keterangan                |
| --------------------- | ------------------------- |
| Total Tournaments     | Semua turnamen            |
| Active Tournaments    | Turnamen berlangsung      |
| Upcoming Tournaments  | Turnamen yang akan datang |
| Completed Tournaments | Turnamen selesai          |
| Total Teams           | Jumlah tim                |
| Total Players         | Jumlah pemain             |
| Total Matches         | Jumlah pertandingan       |
| Completed Matches     | Pertandingan selesai      |

Statistik harus dihitung berdasarkan data Organizer yang sedang login.

### 4.2 Dashboard Sections

Bagian dashboard:

1. Welcome Header.
2. Overview Statistics.
3. My Tournaments.
4. Upcoming Matches.
5. Recent Activities.
6. Subscription Information.
7. Quick Actions.

### 4.3 Quick Actions

Tombol tindakan cepat:

- Buat Turnamen.
- Lihat Turnamen.
- Tambah Tim.
- Kelola Pemain.
- Lihat Pertandingan.

Quick Actions harus menyesuaikan hak akses dan kondisi subscription.

## 5. Organizer Profile

Organizer dapat melihat dan memperbarui informasi organisasinya.

Data profil:

- Nama Organizer.
- Nama penanggung jawab.
- Email kontak.
- Nomor telepon.
- Logo organisasi.
- Alamat atau lokasi organisasi jika diperlukan.
- Deskripsi singkat.

Ketentuan:

- Informasi sensitif tidak otomatis ditampilkan kepada publik.
- Perubahan informasi harus divalidasi.
- Perubahan penting dapat dicatat dalam audit log.
- Email autentikasi mengikuti prosedur Supabase Auth.
- Organizer tidak boleh mengubah `system_role`.

Pengelolaan profil tidak memberikan hak untuk mengubah status subscription.

## 6. Tournament Management

Organizer dapat membuat dan mengelola beberapa turnamen.

Fitur utama:

- Membuat turnamen.
- Mengedit informasi turnamen.
- Mengatur format kompetisi.
- Mengatur tanggal pelaksanaan.
- Mengatur jumlah tim.
- Mengatur aturan roster.
- Mengatur branding turnamen.
- Mengatur publikasi.
- Mengarsipkan turnamen.

### 6.1 Tournament Lifecycle

Status turnamen:

1. Draft.
2. Registration.
3. Preparation.
4. Ongoing.
5. Completed.
6. Archived.

Perubahan status mengikuti validasi dan aturan pada `10-TOURNAMENT-MANAGEMENT.md`.

### 6.2 Multiple Tournaments

Organizer dapat memiliki banyak turnamen.

Setiap turnamen harus memiliki:

- Identitas unik.
- Nama dan slug.
- Format kompetisi.
- Pengaturan sendiri.
- Tim sendiri.
- Pemain sendiri.
- Roster sendiri.
- Jadwal sendiri.
- Hasil pertandingan sendiri.
- Halaman publik sendiri jika dipublikasikan.

Data tidak boleh tercampur antar-turnamen.

## 7. Team Management

Organizer dapat mengelola tim yang berpartisipasi dalam turnamen.

Fitur:

- Menambahkan tim.
- Mengedit informasi tim.
- Mengunggah logo.
- Menyetujui pendaftaran tim.
- Menolak pendaftaran.
- Mengubah status tim.
- Melihat daftar pemain.
- Melihat riwayat tim.

Status tim:

- pending.
- approved.
- rejected.
- withdrawn.
- eliminated.
- archived.

Tim yang telah tereliminasi tidak boleh memindahkan pemainnya ke tim lain dalam turnamen yang sama melalui alur pendaftaran biasa.

Detail mengikuti `11-TEAM-AND-PLAYER-MANAGEMENT.md`.

## 8. Player Management

Organizer dapat mengelola pemain dalam lingkup turnamen.

Fitur:

- Menambahkan pemain.
- Mengedit data pemain.
- Mengatur nomor punggung.
- Mengatur posisi pemain.
- Melihat status pemain.
- Melihat riwayat keanggotaan roster.

Data pemain harus memiliki cakupan turnamen.

Jangan menggunakan satu data pemain global yang dapat membuat data pribadi atau riwayat pemain tercampur antar-Organizer.

Detail mengikuti `11-TEAM-AND-PLAYER-MANAGEMENT.md`.

## 9. Roster Registration

Roster merupakan salah satu bagian paling penting dalam TarkamPro.

Organizer harus dapat mengatur:

- Jumlah minimum pemain per tim.
- Jumlah maksimum pemain per tim.
- Periode pendaftaran pemain.
- Izin penambahan pemain pada babak berikutnya.
- Status pemain dalam roster.
- Riwayat perubahan roster.

### 9.1 Aturan Utama

- Setiap turnamen memiliki batas minimum dan maksimum roster.
- Penambahan pemain mengikuti aturan turnamen.
- Penambahan pemain hanya diperbolehkan jika masih ada slot.
- Penambahan harus berada dalam periode pendaftaran yang diizinkan.
- Tim harus memenuhi persyaratan roster pada checkpoint yang ditentukan.
- Pemain dari tim yang telah tereliminasi tidak boleh dipindahkan ke tim lain.
- Pemain yang telah tercatat pada DSP resmi tidak boleh dihapus dari histori pertandingan.

### 9.2 DSP Locking

DSP resmi harus dikunci setelah dikonfirmasi.

Sistem harus menyimpan snapshot:

- Nama pemain.
- Nomor punggung.
- Posisi pemain.
- Identitas pemain yang relevan.

Perubahan data pemain setelah pertandingan tidak boleh mengubah DSP historis.

Detail lengkap mengikuti `12-ROSTER-REGISTRATION-RULES.md`.

## 10. Competition Management

Organizer dapat mengatur format dan struktur kompetisi.

Format yang didukung:

- Group Stage.
- Knockout.
- League.
- Group Stage + Knockout.
- Home & Away.

Fitur:

- Membuat grup.
- Menentukan peserta grup.
- Membuat babak.
- Menghasilkan jadwal.
- Mengatur pasangan pertandingan.
- Mengelola kualifikasi.
- Mengatur bracket.
- Melihat klasemen.

Hasil perhitungan harus berasal dari backend atau sumber data yang konsisten.

Detail mengikuti `13-COMPETITION-ENGINE.md`.

## 11. Match Center

Organizer dapat mengelola seluruh pertandingan turnamen.

Fitur:

- Membuat pertandingan.
- Mengatur tanggal dan waktu.
- Mengatur lokasi.
- Menentukan tim bertanding.
- Mengelola DSP.
- Mengelola kejadian pertandingan.
- Memasukkan skor.
- Mengonfirmasi hasil.
- Menunda atau membatalkan pertandingan.

### 11.1 Match Events

Sistem mendukung pencatatan:

- Goal.
- Own Goal.
- Penalty.
- Yellow Card.
- Red Card.
- Substitution.
- Penalty Shootout.

### 11.2 Result Confirmation

Hasil pertandingan tidak langsung memengaruhi klasemen sebelum melewati proses konfirmasi.

Hanya hasil yang telah dikonfirmasi yang digunakan oleh sistem klasemen.

Koreksi hasil harus melalui alur yang tercatat dan dapat diaudit.

Detail mengikuti `14-MATCH-CENTER.md`.

## 12. Statistics and Reports

Organizer dapat melihat statistik turnamen.

Statistik awal:

- Jumlah pertandingan.
- Jumlah gol.
- Rata-rata gol per pertandingan.
- Tim dengan gol terbanyak.
- Pemain pencetak gol terbanyak.
- Kartu kuning.
- Kartu merah.
- Klasemen.
- Hasil pertandingan.

Statistik harus dihitung dari sumber data pertandingan yang valid.

Jangan membuat angka statistik manual yang tidak memiliki sumber data.

Jika statistik belum tersedia karena belum ada data pertandingan, tampilkan empty state.

## 13. Public Tournament Management

Organizer dapat mengatur halaman publik turnamen.

Fitur:

- Mengatur nama dan slug subdomain.
- Mengunggah logo turnamen.
- Mengatur banner.
- Mengatur informasi turnamen.
- Mengaktifkan atau menonaktifkan publikasi.
- Mengatur informasi yang boleh ditampilkan.
- Melihat preview halaman publik.

Contoh:

`https://nama-turnamen.tarkampro.com`

Halaman publik dapat menampilkan:

- Informasi turnamen.
- Daftar tim.
- Jadwal pertandingan.
- Hasil pertandingan.
- Klasemen.
- Statistik.
- Informasi babak kompetisi.

Data publik harus berasal dari data yang memang diizinkan untuk ditampilkan.

Data pribadi dan informasi internal tidak boleh ikut terekspos.

Detail mengikuti `09-ROUTING-AND-PUBLIC-PAGES.md` dan `17-PUBLIC-TOURNAMENT-MODULE.md`.

## 14. Organizer Navigation

Struktur navigasi utama:

```text
Organizer Dashboard
├── Dashboard
├── Tournaments
│   ├── All Tournaments
│   ├── Create Tournament
│   └── Tournament Detail
├── Teams
├── Players
├── Roster
├── Competition
│   ├── Groups
│   ├── Rounds
│   ├── Fixtures
│   └── Standings
├── Match Center
│   ├── All Matches
│   ├── Match Detail
│   └── Match DSP
├── Statistics
├── Public Website
└── Settings
    ├── Organizer Profile
    └── Account
```

Menu yang berhubungan dengan turnamen harus memiliki konteks turnamen yang jelas.

Jangan membuat pengguna bingung ketika memiliki beberapa turnamen.

## 15. Multi-Tournament Context

Ketika Organizer memiliki beberapa turnamen, sistem harus menyediakan mekanisme pemilihan turnamen aktif.

Contoh:

```text
Current Tournament:
[ Turnamen Kemerdekaan 2026 ▼ ]
```

Setelah turnamen dipilih:

- Dashboard turnamen menampilkan data turnamen tersebut.
- Menu tim menampilkan tim turnamen tersebut.
- Menu pemain menampilkan pemain turnamen tersebut.
- Menu roster menampilkan roster turnamen tersebut.
- Menu pertandingan menampilkan pertandingan turnamen tersebut.
- Menu klasemen menampilkan klasemen turnamen tersebut.

ID turnamen harus divalidasi terhadap Organizer yang sedang login.

Jangan hanya mengandalkan ID dari URL atau local storage.

## 16. Struktur Folder Frontend

```text
src/
└── features/
    └── organizer/
        ├── components/
        │   ├── organizer-sidebar.jsx
        │   ├── organizer-header.jsx
        │   ├── tournament-switcher.jsx
        │   ├── organizer-stat-card.jsx
        │   └── subscription-alert.jsx
        ├── hooks/
        │   ├── use-organizer-dashboard.js
        │   ├── use-organizer-profile.js
        │   └── use-current-tournament.js
        ├── schemas/
        │   └── organizer-profile.schema.js
        ├── services/
        │   ├── organizer-dashboard.service.js
        │   └── organizer-profile.service.js
        └── pages/
            ├── organizer-dashboard-page.jsx
            ├── organizer-profile-page.jsx
            └── organizer-settings-page.jsx
```

Fitur turnamen, tim, pemain, roster, kompetisi, dan pertandingan tetap berada dalam folder fitur masing-masing.

Jangan menumpuk seluruh fungsi Organizer dalam satu folder atau satu komponen besar.

## 17. Error Handling

Sistem harus menangani kondisi berikut:

| Kondisi                  | Perilaku                                 |
| ------------------------ | ---------------------------------------- |
| Subscription expired     | Tampilkan informasi masa sewa berakhir   |
| Account suspended        | Tampilkan pemberitahuan penangguhan      |
| Tidak memiliki turnamen  | Tampilkan empty state                    |
| Turnamen tidak ditemukan | Tampilkan halaman 404                    |
| Bukan pemilik turnamen   | Tolak akses                              |
| Koneksi gagal            | Tampilkan pesan dan opsi mencoba kembali |
| Data tidak tersedia      | Tampilkan empty state                    |
| Sesi berakhir            | Arahkan ke login                         |

Pesan error harus jelas dan tidak membocorkan detail internal database.

## 18. Security Requirements

Ketentuan keamanan:

- Semua data harus memiliki batas kepemilikan Organizer.
- RLS wajib aktif pada tabel yang relevan.
- Validasi kepemilikan dilakukan di backend.
- Jangan mempercayai `organizer_id` dari frontend tanpa verifikasi.
- Jangan menggunakan Service Role Key di browser.
- Akses Storage harus dibatasi.
- Realtime hanya mengirimkan data yang boleh diakses pengguna.
- Data publik harus dipisahkan dari data internal.
- Operasi penting harus tercatat dalam audit log.

Organizer tidak boleh dapat membaca atau memodifikasi data Organizer lain dengan mengganti UUID pada URL, request, atau parameter API.

## 19. Performance Guidelines

Dashboard dan halaman Organizer harus memperhatikan performa.

Ketentuan:

- Gunakan pagination untuk tabel besar.
- Hindari mengambil seluruh data turnamen sekaligus.
- Gunakan query yang hanya mengambil kolom yang dibutuhkan.
- Hindari request berulang yang tidak perlu.
- Gunakan indeks database sesuai pola query.
- Pisahkan loading state per bagian dashboard jika diperlukan.
- Gunakan caching secara terukur.
- Jangan mengirim seluruh data pertandingan ke halaman yang hanya membutuhkan ringkasan.

Supabase Free Plan menjadi batas sumber daya selama MVP.

## 20. Coding Standards

Setiap fitur harus mengikuti struktur feature-based.

Target panjang file:

| Jenis File        |        Target |
| ----------------- | ------------: |
| React Component   | 100–200 baris |
| Custom Hook       |  50–150 baris |
| Service           |  50–150 baris |
| Validation Schema |  50–150 baris |
| Utility           |  30–100 baris |

Jika file terlalu panjang:

1. Identifikasi tanggung jawab yang berbeda.
2. Pisahkan komponen.
3. Pisahkan business logic.
4. Pisahkan query atau service.
5. Pastikan tidak ada duplikasi logika.

Hindari satu halaman dashboard yang berisi seluruh query, validasi, dan komponen sekaligus.

## 21. Testing

Pengujian wajib meliputi:

### Authentication and Access

- [ ] Organizer dapat login.
- [ ] Organizer tanpa membership tidak dapat mengakses dashboard.
- [ ] Organizer suspended tidak dapat mengelola data.
- [ ] Subscription expired memblokir operasi yang memerlukan akses aktif.
- [ ] Organizer tidak dapat mengakses tenant lain.

### Tournament Context

- [ ] Organizer dapat memilih turnamen.
- [ ] Data berubah sesuai turnamen aktif.
- [ ] ID turnamen milik Organizer lain ditolak.
- [ ] Data antar-turnamen tidak tercampur.

### Tournament Operations

- [ ] Organizer dapat membuat turnamen.
- [ ] Organizer dapat memperbarui turnamen.
- [ ] Perubahan lifecycle divalidasi.
- [ ] Publikasi mengikuti aturan.

### Team, Player, and Roster

- [ ] Data tim terikat pada turnamen.
- [ ] Pemain terikat pada turnamen.
- [ ] Batas roster diterapkan.
- [ ] Periode pendaftaran diterapkan.
- [ ] DSP resmi tetap immutable.
- [ ] Transfer pemain dari tim tereliminasi ditolak.

### Match and Competition

- [ ] Pertandingan dapat dibuat.
- [ ] DSP dapat dikelola sebelum dikonfirmasi.
- [ ] Hasil pertandingan dapat dikonfirmasi.
- [ ] Klasemen menggunakan hasil yang valid.
- [ ] Koreksi hasil tercatat.

## 22. Acceptance Criteria

Organizer Module dinyatakan memenuhi kebutuhan awal apabila:

- Organizer dapat login dengan aman.
- Dashboard menampilkan data milik Organizer.
- Organizer dapat memiliki beberapa turnamen.
- Organizer dapat memilih konteks turnamen.
- Setiap modul menampilkan data sesuai turnamen aktif.
- Hak akses subscription diterapkan.
- Organizer tidak dapat mengakses tenant lain.
- Seluruh modul menggunakan service dan validasi yang terpisah.
- UI responsif.
- Pengujian keamanan dan fungsional berhasil.

## 23. Panduan untuk AI Coding Agent

Sebelum mengerjakan Organizer Module:

1. Baca `00-PROJECT-MASTER.md`.
2. Baca dokumen ini.
3. Baca dokumen modul yang sedang dikerjakan.
4. Baca `05-DATABASE-DESIGN.md` jika menyentuh database.
5. Baca `06-AUTHENTICATION-AUTHORIZATION.md` dan `07-MULTI-TENANCY-SECURITY.md` jika menyentuh akses.
6. Baca `08-UI-UX-GUIDELINES.md` jika menyentuh UI.
7. Periksa hanya source file dan dependency langsung yang relevan.

Aturan wajib:

- Jangan membaca seluruh repository setiap kali melakukan perubahan kecil.
- Jangan membuat ulang fungsi yang sudah tersedia.
- Jangan membuat satu file terlalu panjang.
- Jangan mencampur business logic dan UI.
- Jangan membuat query database langsung di banyak komponen.
- Gunakan service sebagai lapisan akses data.
- Gunakan schema untuk validasi.
- Gunakan custom hook untuk mengelola state dan proses UI yang kompleks.
- Jangan mengasumsikan fitur yang belum disepakati.
- Perbarui dokumentasi setelah perubahan penting.

Setiap pekerjaan harus menyertakan:

- Ringkasan perubahan.
- Daftar file yang dibuat atau diubah.
- Pengujian yang dilakukan.
- Hasil pengujian.
- Catatan dokumentasi yang diperbarui.

## 24. Definition of Done

Organizer Module dianggap selesai apabila:

- Dashboard Organizer berfungsi.
- Profil Organizer dapat dikelola.
- Multi-tournament context berjalan.
- Akses berdasarkan subscription berjalan.
- Integrasi seluruh modul tersedia.
- Data tenant terisolasi.
- Keamanan database diuji.
- UI responsif dan konsisten.
- Tidak terdapat file dengan tanggung jawab terlalu banyak.
- Dokumentasi dan changelog diperbarui.

---

**Dokumen terkait:**

- `00-PROJECT-MASTER.md`
- `05-DATABASE-DESIGN.md`
- `06-AUTHENTICATION-AUTHORIZATION.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `08-UI-UX-GUIDELINES.md`
- `10-TOURNAMENT-MANAGEMENT.md`
- `11-TEAM-AND-PLAYER-MANAGEMENT.md`
- `12-ROSTER-REGISTRATION-RULES.md`
- `13-COMPETITION-ENGINE.md`
- `14-MATCH-CENTER.md`
- `17-PUBLIC-TOURNAMENT-MODULE.md`
- `18-SUBSCRIPTION-MANAGEMENT.md`

# 16 — ORGANIZER MODULE

**Project:** TarkamPro  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan spesifikasi Organizer Module TarkamPro.

Organizer merupakan pengguna utama yang menyewa platform TarkamPro untuk mengelola satu atau beberapa turnamen sepak bola.

Organizer bertanggung jawab atas:

- Mengelola informasi organisasi.
- Membuat dan mengelola turnamen.
- Mengatur format kompetisi.
- Mendaftarkan dan mengelola tim.
- Mengelola pemain.
- Mengatur roster pemain.
- Menyusun jadwal pertandingan.
- Mengelola DSP (Daftar Susunan Pemain).
- Memasukkan hasil pertandingan.
- Mengelola klasemen.
- Memantau statistik.
- Mengatur halaman publik turnamen.

Dokumen ini berfokus pada pengalaman dan tanggung jawab Organizer. Detail teknis setiap modul mengikuti dokumen spesifik yang terkait.

## 2. Prinsip Dasar Organizer

Ketentuan utama:

1. Organizer hanya dapat mengakses data miliknya.
2. Satu Organizer dapat mengelola beberapa turnamen.
3. Setiap turnamen memiliki konfigurasi dan data sendiri.
4. Data tim dan pemain terikat pada turnamen.
5. Organizer tidak dapat mengakses data Organizer lain.
6. Akses operasional bergantung pada status akun dan subscription.
7. Seluruh operasi penting harus divalidasi backend.
8. Perubahan penting harus tercatat dalam audit log.

Organizer tidak memiliki akses administratif tingkat platform.

## 3. Organizer Access

Organizer dapat masuk apabila:

- Pengguna telah terautentikasi.
- Pengguna memiliki keanggotaan Organizer yang valid.
- Akun Organizer berstatus aktif.
- Subscription masih berlaku.
- Pengguna tidak sedang diblokir oleh kebijakan keamanan.

Jika salah satu syarat tidak terpenuhi, akses operasional harus ditolak.

### 3.1 Kondisi Akses

| Kondisi                         | Hak Akses             |
| ------------------------------- | --------------------- |
| Akun aktif + subscription aktif | Akses operasional     |
| Akun suspended                  | Tidak dapat mengelola |
| Subscription expired            | Tidak dapat mengelola |
| Subscription suspended          | Tidak dapat mengelola |
| Belum login                     | Diarahkan ke login    |
| Membership tidak valid          | Akses ditolak         |

Jika subscription berakhir, data tidak boleh dihapus.

Organizer dapat tetap melihat informasi akun dan status masa sewanya sesuai kebijakan akses.

## 4. Organizer Dashboard

Dashboard menjadi halaman utama setelah Organizer berhasil login.

Dashboard harus memberikan gambaran cepat tentang kondisi seluruh turnamen milik Organizer.

### 4.1 Statistik Utama

| Statistik             | Keterangan                |
| --------------------- | ------------------------- |
| Total Tournaments     | Semua turnamen            |
| Active Tournaments    | Turnamen berlangsung      |
| Upcoming Tournaments  | Turnamen yang akan datang |
| Completed Tournaments | Turnamen selesai          |
| Total Teams           | Jumlah tim                |
| Total Players         | Jumlah pemain             |
| Total Matches         | Jumlah pertandingan       |
| Completed Matches     | Pertandingan selesai      |

Statistik harus dihitung berdasarkan data Organizer yang sedang login.

### 4.2 Dashboard Sections

Bagian dashboard:

1. Welcome Header.
2. Overview Statistics.
3. My Tournaments.
4. Upcoming Matches.
5. Recent Activities.
6. Subscription Information.
7. Quick Actions.

### 4.3 Quick Actions

Tombol tindakan cepat:

- Buat Turnamen.
- Lihat Turnamen.
- Tambah Tim.
- Kelola Pemain.
- Lihat Pertandingan.

Quick Actions harus menyesuaikan hak akses dan kondisi subscription.

## 5. Organizer Profile

Organizer dapat melihat dan memperbarui informasi organisasinya.

Data profil:

- Nama Organizer.
- Nama penanggung jawab.
- Email kontak.
- Nomor telepon.
- Logo organisasi.
- Alamat atau lokasi organisasi jika diperlukan.
- Deskripsi singkat.

Ketentuan:

- Informasi sensitif tidak otomatis ditampilkan kepada publik.
- Perubahan informasi harus divalidasi.
- Perubahan penting dapat dicatat dalam audit log.
- Email autentikasi mengikuti prosedur Supabase Auth.
- Organizer tidak boleh mengubah `system_role`.

Pengelolaan profil tidak memberikan hak untuk mengubah status subscription.

## 6. Tournament Management

Organizer dapat membuat dan mengelola beberapa turnamen.

Fitur utama:

- Membuat turnamen.
- Mengedit informasi turnamen.
- Mengatur format kompetisi.
- Mengatur tanggal pelaksanaan.
- Mengatur jumlah tim.
- Mengatur aturan roster.
- Mengatur branding turnamen.
- Mengatur publikasi.
- Mengarsipkan turnamen.

### 6.1 Tournament Lifecycle

Status turnamen:

1. Draft.
2. Registration.
3. Preparation.
4. Ongoing.
5. Completed.
6. Archived.

Perubahan status mengikuti validasi dan aturan pada `10-TOURNAMENT-MANAGEMENT.md`.

### 6.2 Multiple Tournaments

Organizer dapat memiliki banyak turnamen.

Setiap turnamen harus memiliki:

- Identitas unik.
- Nama dan slug.
- Format kompetisi.
- Pengaturan sendiri.
- Tim sendiri.
- Pemain sendiri.
- Roster sendiri.
- Jadwal sendiri.
- Hasil pertandingan sendiri.
- Halaman publik sendiri jika dipublikasikan.

Data tidak boleh tercampur antar-turnamen.

## 7. Team Management

Organizer dapat mengelola tim yang berpartisipasi dalam turnamen.

Fitur:

- Menambahkan tim.
- Mengedit informasi tim.
- Mengunggah logo.
- Menyetujui pendaftaran tim.
- Menolak pendaftaran.
- Mengubah status tim.
- Melihat daftar pemain.
- Melihat riwayat tim.

Status tim:

- pending.
- approved.
- rejected.
- withdrawn.
- eliminated.
- archived.

Tim yang telah tereliminasi tidak boleh memindahkan pemainnya ke tim lain dalam turnamen yang sama melalui alur pendaftaran biasa.

Detail mengikuti `11-TEAM-AND-PLAYER-MANAGEMENT.md`.

## 8. Player Management

Organizer dapat mengelola pemain dalam lingkup turnamen.

Fitur:

- Menambahkan pemain.
- Mengedit data pemain.
- Mengatur nomor punggung.
- Mengatur posisi pemain.
- Melihat status pemain.
- Melihat riwayat keanggotaan roster.

Data pemain harus memiliki cakupan turnamen.

Jangan menggunakan satu data pemain global yang dapat membuat data pribadi atau riwayat pemain tercampur antar-Organizer.

Detail mengikuti `11-TEAM-AND-PLAYER-MANAGEMENT.md`.

## 9. Roster Registration

Roster merupakan salah satu bagian paling penting dalam TarkamPro.

Organizer harus dapat mengatur:

- Jumlah minimum pemain per tim.
- Jumlah maksimum pemain per tim.
- Periode pendaftaran pemain.
- Izin penambahan pemain pada babak berikutnya.
- Status pemain dalam roster.
- Riwayat perubahan roster.

### 9.1 Aturan Utama

- Setiap turnamen memiliki batas minimum dan maksimum roster.
- Penambahan pemain mengikuti aturan turnamen.
- Penambahan pemain hanya diperbolehkan jika masih ada slot.
- Penambahan harus berada dalam periode pendaftaran yang diizinkan.
- Tim harus memenuhi persyaratan roster pada checkpoint yang ditentukan.
- Pemain dari tim yang telah tereliminasi tidak boleh dipindahkan ke tim lain.
- Pemain yang telah tercatat pada DSP resmi tidak boleh dihapus dari histori pertandingan.

### 9.2 DSP Locking

DSP resmi harus dikunci setelah dikonfirmasi.

Sistem harus menyimpan snapshot:

- Nama pemain.
- Nomor punggung.
- Posisi pemain.
- Identitas pemain yang relevan.

Perubahan data pemain setelah pertandingan tidak boleh mengubah DSP historis.

Detail lengkap mengikuti `12-ROSTER-REGISTRATION-RULES.md`.

## 10. Competition Management

Organizer dapat mengatur format dan struktur kompetisi.

Format yang didukung:

- Group Stage.
- Knockout.
- League.
- Group Stage + Knockout.
- Home & Away.

Fitur:

- Membuat grup.
- Menentukan peserta grup.
- Membuat babak.
- Menghasilkan jadwal.
- Mengatur pasangan pertandingan.
- Mengelola kualifikasi.
- Mengatur bracket.
- Melihat klasemen.

Hasil perhitungan harus berasal dari backend atau sumber data yang konsisten.

Detail mengikuti `13-COMPETITION-ENGINE.md`.

## 11. Match Center

Organizer dapat mengelola seluruh pertandingan turnamen.

Fitur:

- Membuat pertandingan.
- Mengatur tanggal dan waktu.
- Mengatur lokasi.
- Menentukan tim bertanding.
- Mengelola DSP.
- Mengelola kejadian pertandingan.
- Memasukkan skor.
- Mengonfirmasi hasil.
- Menunda atau membatalkan pertandingan.

### 11.1 Match Events

Sistem mendukung pencatatan:

- Goal.
- Own Goal.
- Penalty.
- Yellow Card.
- Red Card.
- Substitution.
- Penalty Shootout.

### 11.2 Result Confirmation

Hasil pertandingan tidak langsung memengaruhi klasemen sebelum melewati proses konfirmasi.

Hanya hasil yang telah dikonfirmasi yang digunakan oleh sistem klasemen.

Koreksi hasil harus melalui alur yang tercatat dan dapat diaudit.

Detail mengikuti `14-MATCH-CENTER.md`.

## 12. Statistics and Reports

Organizer dapat melihat statistik turnamen.

Statistik awal:

- Jumlah pertandingan.
- Jumlah gol.
- Rata-rata gol per pertandingan.
- Tim dengan gol terbanyak.
- Pemain pencetak gol terbanyak.
- Kartu kuning.
- Kartu merah.
- Klasemen.
- Hasil pertandingan.

Statistik harus dihitung dari sumber data pertandingan yang valid.

Jangan membuat angka statistik manual yang tidak memiliki sumber data.

Jika statistik belum tersedia karena belum ada data pertandingan, tampilkan empty state.

## 13. Public Tournament Management

Organizer dapat mengatur halaman publik turnamen.

Fitur:

- Mengatur nama dan slug subdomain.
- Mengunggah logo turnamen.
- Mengatur banner.
- Mengatur informasi turnamen.
- Mengaktifkan atau menonaktifkan publikasi.
- Mengatur informasi yang boleh ditampilkan.
- Melihat preview halaman publik.

Contoh:

`https://nama-turnamen.tarkampro.com`

Halaman publik dapat menampilkan:

- Informasi turnamen.
- Daftar tim.
- Jadwal pertandingan.
- Hasil pertandingan.
- Klasemen.
- Statistik.
- Informasi babak kompetisi.

Data publik harus berasal dari data yang memang diizinkan untuk ditampilkan.

Data pribadi dan informasi internal tidak boleh ikut terekspos.

Detail mengikuti `09-ROUTING-AND-PUBLIC-PAGES.md` dan `17-PUBLIC-TOURNAMENT-MODULE.md`.

## 14. Organizer Navigation

Struktur navigasi utama:

```text
Organizer Dashboard
├── Dashboard
├── Tournaments
│   ├── All Tournaments
│   ├── Create Tournament
│   └── Tournament Detail
├── Teams
├── Players
├── Roster
├── Competition
│   ├── Groups
│   ├── Rounds
│   ├── Fixtures
│   └── Standings
├── Match Center
│   ├── All Matches
│   ├── Match Detail
│   └── Match DSP
├── Statistics
├── Public Website
└── Settings
    ├── Organizer Profile
    └── Account
```

Menu yang berhubungan dengan turnamen harus memiliki konteks turnamen yang jelas.

Jangan membuat pengguna bingung ketika memiliki beberapa turnamen.

## 15. Multi-Tournament Context

Ketika Organizer memiliki beberapa turnamen, sistem harus menyediakan mekanisme pemilihan turnamen aktif.

Contoh:

```text
Current Tournament:
[ Turnamen Kemerdekaan 2026 ▼ ]
```

Setelah turnamen dipilih:

- Dashboard turnamen menampilkan data turnamen tersebut.
- Menu tim menampilkan tim turnamen tersebut.
- Menu pemain menampilkan pemain turnamen tersebut.
- Menu roster menampilkan roster turnamen tersebut.
- Menu pertandingan menampilkan pertandingan turnamen tersebut.
- Menu klasemen menampilkan klasemen turnamen tersebut.

ID turnamen harus divalidasi terhadap Organizer yang sedang login.

Jangan hanya mengandalkan ID dari URL atau local storage.

## 16. Struktur Folder Frontend

```text
src/
└── features/
    └── organizer/
        ├── components/
        │   ├── organizer-sidebar.jsx
        │   ├── organizer-header.jsx
        │   ├── tournament-switcher.jsx
        │   ├── organizer-stat-card.jsx
        │   └── subscription-alert.jsx
        ├── hooks/
        │   ├── use-organizer-dashboard.js
        │   ├── use-organizer-profile.js
        │   └── use-current-tournament.js
        ├── schemas/
        │   └── organizer-profile.schema.js
        ├── services/
        │   ├── organizer-dashboard.service.js
        │   └── organizer-profile.service.js
        └── pages/
            ├── organizer-dashboard-page.jsx
            ├── organizer-profile-page.jsx
            └── organizer-settings-page.jsx
```

Fitur turnamen, tim, pemain, roster, kompetisi, dan pertandingan tetap berada dalam folder fitur masing-masing.

Jangan menumpuk seluruh fungsi Organizer dalam satu folder atau satu komponen besar.

## 17. Error Handling

Sistem harus menangani kondisi berikut:

| Kondisi                  | Perilaku                                 |
| ------------------------ | ---------------------------------------- |
| Subscription expired     | Tampilkan informasi masa sewa berakhir   |
| Account suspended        | Tampilkan pemberitahuan penangguhan      |
| Tidak memiliki turnamen  | Tampilkan empty state                    |
| Turnamen tidak ditemukan | Tampilkan halaman 404                    |
| Bukan pemilik turnamen   | Tolak akses                              |
| Koneksi gagal            | Tampilkan pesan dan opsi mencoba kembali |
| Data tidak tersedia      | Tampilkan empty state                    |
| Sesi berakhir            | Arahkan ke login                         |

Pesan error harus jelas dan tidak membocorkan detail internal database.

## 18. Security Requirements

Ketentuan keamanan:

- Semua data harus memiliki batas kepemilikan Organizer.
- RLS wajib aktif pada tabel yang relevan.
- Validasi kepemilikan dilakukan di backend.
- Jangan mempercayai `organizer_id` dari frontend tanpa verifikasi.
- Jangan menggunakan Service Role Key di browser.
- Akses Storage harus dibatasi.
- Realtime hanya mengirimkan data yang boleh diakses pengguna.
- Data publik harus dipisahkan dari data internal.
- Operasi penting harus tercatat dalam audit log.

Organizer tidak boleh dapat membaca atau memodifikasi data Organizer lain dengan mengganti UUID pada URL, request, atau parameter API.

## 19. Performance Guidelines

Dashboard dan halaman Organizer harus memperhatikan performa.

Ketentuan:

- Gunakan pagination untuk tabel besar.
- Hindari mengambil seluruh data turnamen sekaligus.
- Gunakan query yang hanya mengambil kolom yang dibutuhkan.
- Hindari request berulang yang tidak perlu.
- Gunakan indeks database sesuai pola query.
- Pisahkan loading state per bagian dashboard jika diperlukan.
- Gunakan caching secara terukur.
- Jangan mengirim seluruh data pertandingan ke halaman yang hanya membutuhkan ringkasan.

Supabase Free Plan menjadi batas sumber daya selama MVP.

## 20. Coding Standards

Setiap fitur harus mengikuti struktur feature-based.

Target panjang file:

| Jenis File        |        Target |
| ----------------- | ------------: |
| React Component   | 100–200 baris |
| Custom Hook       |  50–150 baris |
| Service           |  50–150 baris |
| Validation Schema |  50–150 baris |
| Utility           |  30–100 baris |

Jika file terlalu panjang:

1. Identifikasi tanggung jawab yang berbeda.
2. Pisahkan komponen.
3. Pisahkan business logic.
4. Pisahkan query atau service.
5. Pastikan tidak ada duplikasi logika.

Hindari satu halaman dashboard yang berisi seluruh query, validasi, dan komponen sekaligus.

## 21. Testing

Pengujian wajib meliputi:

### Authentication and Access

- [ ] Organizer dapat login.
- [ ] Organizer tanpa membership tidak dapat mengakses dashboard.
- [ ] Organizer suspended tidak dapat mengelola data.
- [ ] Subscription expired memblokir operasi yang memerlukan akses aktif.
- [ ] Organizer tidak dapat mengakses tenant lain.

### Tournament Context

- [ ] Organizer dapat memilih turnamen.
- [ ] Data berubah sesuai turnamen aktif.
- [ ] ID turnamen milik Organizer lain ditolak.
- [ ] Data antar-turnamen tidak tercampur.

### Tournament Operations

- [ ] Organizer dapat membuat turnamen.
- [ ] Organizer dapat memperbarui turnamen.
- [ ] Perubahan lifecycle divalidasi.
- [ ] Publikasi mengikuti aturan.

### Team, Player, and Roster

- [ ] Data tim terikat pada turnamen.
- [ ] Pemain terikat pada turnamen.
- [ ] Batas roster diterapkan.
- [ ] Periode pendaftaran diterapkan.
- [ ] DSP resmi tetap immutable.
- [ ] Transfer pemain dari tim tereliminasi ditolak.

### Match and Competition

- [ ] Pertandingan dapat dibuat.
- [ ] DSP dapat dikelola sebelum dikonfirmasi.
- [ ] Hasil pertandingan dapat dikonfirmasi.
- [ ] Klasemen menggunakan hasil yang valid.
- [ ] Koreksi hasil tercatat.

## 22. Acceptance Criteria

Organizer Module dinyatakan memenuhi kebutuhan awal apabila:

- Organizer dapat login dengan aman.
- Dashboard menampilkan data milik Organizer.
- Organizer dapat memiliki beberapa turnamen.
- Organizer dapat memilih konteks turnamen.
- Setiap modul menampilkan data sesuai turnamen aktif.
- Hak akses subscription diterapkan.
- Organizer tidak dapat mengakses tenant lain.
- Seluruh modul menggunakan service dan validasi yang terpisah.
- UI responsif.
- Pengujian keamanan dan fungsional berhasil.

## 23. Panduan untuk AI Coding Agent

Sebelum mengerjakan Organizer Module:

1. Baca `00-PROJECT-MASTER.md`.
2. Baca dokumen ini.
3. Baca dokumen modul yang sedang dikerjakan.
4. Baca `05-DATABASE-DESIGN.md` jika menyentuh database.
5. Baca `06-AUTHENTICATION-AUTHORIZATION.md` dan `07-MULTI-TENANCY-SECURITY.md` jika menyentuh akses.
6. Baca `08-UI-UX-GUIDELINES.md` jika menyentuh UI.
7. Periksa hanya source file dan dependency langsung yang relevan.

Aturan wajib:

- Jangan membaca seluruh repository setiap kali melakukan perubahan kecil.
- Jangan membuat ulang fungsi yang sudah tersedia.
- Jangan membuat satu file terlalu panjang.
- Jangan mencampur business logic dan UI.
- Jangan membuat query database langsung di banyak komponen.
- Gunakan service sebagai lapisan akses data.
- Gunakan schema untuk validasi.
- Gunakan custom hook untuk mengelola state dan proses UI yang kompleks.
- Jangan mengasumsikan fitur yang belum disepakati.
- Perbarui dokumentasi setelah perubahan penting.

Setiap pekerjaan harus menyertakan:

- Ringkasan perubahan.
- Daftar file yang dibuat atau diubah.
- Pengujian yang dilakukan.
- Hasil pengujian.
- Catatan dokumentasi yang diperbarui.

## 24. Definition of Done

Organizer Module dianggap selesai apabila:

- Dashboard Organizer berfungsi.
- Profil Organizer dapat dikelola.
- Multi-tournament context berjalan.
- Akses berdasarkan subscription berjalan.
- Integrasi seluruh modul tersedia.
- Data tenant terisolasi.
- Keamanan database diuji.
- UI responsif dan konsisten.
- Tidak terdapat file dengan tanggung jawab terlalu banyak.
- Dokumentasi dan changelog diperbarui.

---

**Dokumen terkait:**

- `00-PROJECT-MASTER.md`
- `05-DATABASE-DESIGN.md`
- `06-AUTHENTICATION-AUTHORIZATION.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `08-UI-UX-GUIDELINES.md`
- `10-TOURNAMENT-MANAGEMENT.md`
- `11-TEAM-AND-PLAYER-MANAGEMENT.md`
- `12-ROSTER-REGISTRATION-RULES.md`
- `13-COMPETITION-ENGINE.md`
- `14-MATCH-CENTER.md`
- `17-PUBLIC-TOURNAMENT-MODULE.md`
- `18-SUBSCRIPTION-MANAGEMENT.md`
