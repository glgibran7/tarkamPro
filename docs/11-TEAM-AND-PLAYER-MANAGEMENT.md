# 11 — TEAM AND PLAYER MANAGEMENT

**Project:** TarkamPro  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan spesifikasi pengelolaan tim dan pemain dalam platform TarkamPro.

Modul ini memungkinkan Organizer untuk:

- Membuat dan mengelola tim dalam turnamen.
- Mendaftarkan pemain ke dalam turnamen.
- Mengelola identitas dan informasi pemain.
- Mengatur hubungan pemain dengan tim.
- Melihat daftar pemain aktif dan riwayat roster.
- Menjaga konsistensi data tim dan pemain.
- Memastikan riwayat pertandingan dan DSP tetap aman.

Dokumen ini menjadi acuan implementasi modul Team Management dan Player Management.

## 2. Ruang Lingkup

Modul terdiri dari dua bagian utama.

### 2.1 Team Management

Mengelola identitas dan informasi tim yang mengikuti turnamen.

Fitur:

- Tambah tim.
- Edit informasi tim.
- Upload dan mengganti logo.
- Melihat detail tim.
- Mengatur status pendaftaran tim.
- Melihat daftar pemain.
- Mengarsipkan tim.
- Melihat statistik tim.

### 2.2 Player Management

Mengelola data pemain yang terdaftar dalam turnamen.

Fitur:

- Tambah pemain.
- Edit informasi pemain.
- Upload foto pemain.
- Mengatur nomor punggung.
- Mengatur posisi bermain.
- Menghubungkan pemain dengan tim melalui sistem roster.
- Melihat riwayat keanggotaan tim.
- Mengarsipkan pemain.
- Melihat statistik pemain.

## 3. Hak Akses

| Role           | Hak Akses                                                                       |
| -------------- | ------------------------------------------------------------------------------- |
| Super Admin    | Mengelola akun Organizer dan melakukan tindakan administratif sesuai kewenangan |
| Organizer      | Mengelola tim dan pemain pada turnamen miliknya                                 |
| Public Visitor | Melihat informasi tim dan pemain yang dipublikasikan                            |

Ketentuan:

1. Organizer hanya dapat mengakses data milik Organizer sendiri.
2. Organizer tidak dapat mengakses tim atau pemain milik Organizer lain.
3. Public Visitor hanya dapat melihat informasi yang memang ditetapkan sebagai informasi publik.
4. Public Visitor tidak dapat mengubah data.
5. Hak akses wajib diterapkan melalui RLS dan validasi backend, bukan hanya route guard frontend.

## 4. Team Management

### 4.1 Data Tim

Setiap tim memiliki informasi berikut:

| Field          | Keterangan                       |
| -------------- | -------------------------------- |
| id             | UUID tim                         |
| tournament_id  | Turnamen tempat tim terdaftar    |
| name           | Nama tim                         |
| slug           | Identitas URL tim dalam turnamen |
| logo_url       | Lokasi file logo                 |
| manager_name   | Nama manajer                     |
| contact_person | Nama kontak                      |
| contact_phone  | Nomor kontak                     |
| description    | Deskripsi tim                    |
| status         | Status pendaftaran tim           |
| created_at     | Waktu pembuatan                  |
| updated_at     | Waktu pembaruan                  |

Field kontak dan informasi pribadi tidak otomatis menjadi informasi publik.

### 4.2 Pembuatan Tim

Organizer dapat menambahkan tim melalui formulir.

Validasi:

- Nama tim wajib diisi.
- Turnamen harus dimiliki Organizer yang sedang login.
- Nama tim tidak boleh kosong atau hanya berisi spasi.
- Nama tim harus unik dalam satu turnamen setelah normalisasi.
- Slug harus unik dalam satu turnamen.
- Logo harus memenuhi format dan batas ukuran file yang ditetapkan.
- Turnamen harus mengizinkan pengelolaan tim pada status saat ini.

Nama tim yang sama boleh digunakan pada turnamen berbeda.

### 4.3 Perubahan Data Tim

Organizer dapat mengubah:

- Nama tim.
- Logo.
- Informasi manajer.
- Kontak tim.
- Deskripsi.

Perubahan data tim tidak boleh mengubah catatan historis pertandingan yang sudah dikonfirmasi.

Jika nama atau identitas tim ditampilkan dalam catatan pertandingan resmi, data historis harus tetap dapat ditelusuri dan tidak boleh rusak akibat perubahan data master.

### 4.4 Status Tim

Status tim yang digunakan:

| Status     | Keterangan                  |
| ---------- | --------------------------- |
| pending    | Menunggu persetujuan        |
| approved   | Diterima sebagai peserta    |
| rejected   | Ditolak                     |
| withdrawn  | Mengundurkan diri           |
| eliminated | Tereliminasi dari kompetisi |
| archived   | Diarsipkan                  |

Aturan:

- Tim baru dapat menggunakan status `pending`.
- Organizer dapat menyetujui atau menolak pendaftaran sesuai alur turnamen.
- Tim yang sudah mengikuti pertandingan tidak boleh dihapus secara permanen.
- Status `eliminated` harus mengikuti hasil dan aturan kompetisi.
- Status `archived` digunakan untuk pengelolaan data, bukan menghapus sejarah kompetisi.
- Perubahan status penting harus dicatat dalam audit log.

Status tim dan status roster merupakan dua hal berbeda. Tim yang disetujui belum tentu sudah memenuhi seluruh persyaratan roster.

### 4.5 Detail Tim

Halaman detail tim menampilkan:

- Logo dan nama tim.
- Status pendaftaran.
- Informasi manajer.
- Informasi kontak sesuai hak akses.
- Daftar pemain aktif.
- Jumlah pemain.
- Riwayat roster.
- Jadwal pertandingan.
- Hasil pertandingan.
- Statistik tim.

Data yang ditampilkan pada halaman publik mengikuti konfigurasi publikasi dan kebijakan privasi.

## 5. Player Management

### 5.1 Prinsip Data Pemain

Data pemain bersifat tournament-scoped.

Artinya, satu data pemain dibuat untuk satu turnamen dan tidak otomatis menjadi identitas global yang digunakan bersama di seluruh turnamen TarkamPro.

Keputusan ini bertujuan:

- Menjaga isolasi data antar-turnamen.
- Menghindari penggabungan identitas yang keliru.
- Mempermudah pengelolaan roster.
- Menghindari kebocoran data pribadi antar-Organizer.

### 5.2 Data Pemain

| Field           | Keterangan                           |
| --------------- | ------------------------------------ |
| id              | UUID pemain                          |
| tournament_id   | Turnamen tempat pemain terdaftar     |
| full_name       | Nama lengkap                         |
| jersey_number   | Nomor punggung pada data pemain      |
| position        | Posisi bermain                       |
| photo_url       | Foto pemain                          |
| date_of_birth   | Tanggal lahir, opsional              |
| identity_number | Nomor identitas, opsional dan privat |
| contact_phone   | Nomor kontak, opsional dan privat    |
| status          | Status data pemain                   |
| created_at      | Waktu pembuatan                      |
| updated_at      | Waktu pembaruan                      |

Catatan:

- Pengumpulan data pribadi harus dibatasi sesuai kebutuhan operasional turnamen.
- Nomor identitas dan nomor telepon tidak boleh ditampilkan pada halaman publik.
- Tanggal lahir hanya dikumpulkan jika memang diperlukan.
- Informasi pribadi harus dilindungi melalui RLS dan pembatasan akses.
- Field database dapat dikembangkan melalui migration tanpa merusak data yang sudah ada.

### 5.3 Posisi Pemain

Posisi pemain menggunakan pilihan standar:

- Goalkeeper (GK)
- Defender (DF)
- Midfielder (MF)
- Forward (FW)
- Other

Posisi dapat disimpan menggunakan kode konsisten agar mudah digunakan pada filter dan statistik.

### 5.4 Pendaftaran Pemain

Organizer dapat menambahkan pemain ke dalam turnamen.

Validasi:

1. Nama pemain wajib diisi.
2. Turnamen harus valid dan dimiliki Organizer.
3. Pemain tidak boleh dibuat di luar cakupan turnamen.
4. Nomor punggung harus sesuai aturan roster.
5. Jumlah pemain harus mengikuti batas minimum dan maksimum turnamen pada proses validasi yang sesuai.
6. Penambahan pemain harus mengikuti aturan periode pendaftaran.
7. Pemain tidak boleh ditambahkan ke tim lain jika bertentangan dengan aturan keanggotaan roster.
8. Semua perubahan penting harus tercatat.

### 5.5 Status Pemain

Status data pemain:

| Status   | Keterangan                                |
| -------- | ----------------------------------------- |
| active   | Data pemain aktif                         |
| inactive | Tidak aktif untuk proses pendaftaran baru |
| archived | Diarsipkan                                |

Status pemain tidak menggantikan status keanggotaan roster.

Contoh:

- Pemain dapat memiliki status master `active`, tetapi tidak memiliki keanggotaan tim aktif.
- Pemain dapat diarsipkan setelah tidak lagi digunakan.
- Riwayat pemain yang pernah mengikuti pertandingan resmi harus tetap tersedia.

## 6. Hubungan Pemain dengan Tim

### 6.1 Menggunakan Team Roster Membership

Hubungan pemain dengan tim tidak boleh hanya disimpan melalui kolom `team_id` pada tabel `players`.

TarkamPro menggunakan tabel:

`team_roster_memberships`

Tabel ini menjadi sumber utama hubungan pemain dengan tim.

Tujuannya:

- Menyimpan riwayat pemain pada suatu tim.
- Mendeteksi perpindahan atau perubahan keanggotaan.
- Menjaga riwayat roster.
- Mendukung validasi DSP.
- Mencegah perubahan data saat mengakses sejarah pertandingan.

### 6.2 Keanggotaan Aktif

Setiap keanggotaan roster memiliki status yang sesuai dengan desain database.

Contoh konsep:

| Field         | Keterangan                       |
| ------------- | -------------------------------- |
| id            | UUID keanggotaan                 |
| tournament_id | Turnamen                         |
| team_id       | Tim                              |
| player_id     | Pemain                           |
| jersey_number | Nomor punggung dalam keanggotaan |
| status        | Status keanggotaan               |
| joined_at     | Waktu bergabung                  |
| left_at       | Waktu berakhir                   |
| created_at    | Waktu dibuat                     |

Ketentuan:

- Satu pemain tidak boleh memiliki lebih dari satu keanggotaan aktif dalam turnamen yang sama.
- Keanggotaan lama tidak boleh dihapus hanya karena pemain tidak lagi berada dalam tim.
- Riwayat keanggotaan harus dipertahankan.
- Nomor punggung mengikuti aturan unik pada roster aktif sesuai desain database.
- Validasi harus dilakukan pada database/backend.

### 6.3 Perubahan Tim dan Transfer Pemain

Perpindahan pemain bukan fitur bebas.

Aturan awal:

1. Pemain tidak dapat dipindahkan secara otomatis ke tim lain.
2. Pemain dari tim yang sudah tereliminasi tidak boleh bergabung dengan tim lain dalam turnamen yang sama.
3. Perubahan keanggotaan harus mematuhi periode pendaftaran.
4. Perubahan harus memiliki catatan audit.
5. Riwayat keanggotaan sebelumnya harus tetap tersimpan.

Kebijakan transfer untuk kondisi lain yang belum ditentukan berstatus **TBD** dan tidak boleh diasumsikan oleh AI Agent.

Sebelum kebijakan transfer disetujui, implementasi harus menggunakan pendekatan konservatif: menolak perpindahan yang belum secara eksplisit diizinkan.

## 7. Aturan Penghapusan dan Pengarsipan

### 7.1 Data Tim

Tim yang belum memiliki riwayat kompetisi dapat dikelola sesuai aturan penghapusan yang ditetapkan.

Namun:

- Tim yang sudah memiliki pertandingan tidak boleh dihapus secara permanen.
- Tim yang sudah terlibat dalam pertandingan resmi harus mempertahankan referensi historisnya.
- Pengarsipan lebih diutamakan daripada penghapusan.

### 7.2 Data Pemain

Penghapusan pemain harus mempertimbangkan riwayat roster dan DSP.

Aturan:

1. Jangan menghapus pemain yang sudah tercatat dalam DSP resmi.
2. Jangan menghapus keanggotaan roster yang diperlukan untuk sejarah pertandingan.
3. Jangan menggunakan cascade delete yang dapat menghilangkan riwayat pertandingan.
4. Pemain yang tidak lagi digunakan dapat diarsipkan.
5. Data pemain yang memiliki riwayat pertandingan harus tetap dapat ditelusuri.

### 7.3 Perbedaan Penghapusan Data dan Keanggotaan

Tiga operasi berikut harus dibedakan:

- Mengarsipkan data master pemain.
- Mengakhiri keanggotaan pemain dalam tim.
- Menghapus data yang belum pernah digunakan dan tidak memiliki dependensi historis.

Mengakhiri keanggotaan tidak berarti menghapus pemain.

Mengarsipkan pemain juga tidak berarti menghapus catatan pertandingan.

## 8. Integrasi dengan DSP

Modul Team dan Player Management harus terintegrasi dengan Match Center.

Saat pemain dimasukkan ke dalam DSP:

- Sistem memvalidasi keanggotaan pemain.
- Sistem memvalidasi kelayakan pemain.
- Sistem memeriksa aturan turnamen.
- Sistem mengambil identitas dan nomor punggung yang berlaku.
- Sistem membuat snapshot data pemain.

Snapshot minimal mencakup:

- player_id sebagai referensi jika tersedia.
- Nama pemain.
- Nomor punggung.
- Posisi pemain jika diperlukan.
- Identitas tim yang relevan untuk catatan pertandingan.

Setelah DSP dikonfirmasi:

- Snapshot tidak boleh berubah akibat edit data master.
- Pemain tidak boleh dihapus dari sejarah DSP.
- DSP resmi tidak boleh diedit secara langsung.
- Koreksi hanya melalui mekanisme resmi yang memiliki audit trail.

Detail implementasi DSP diatur pada dokumen `14-MATCH-CENTER.md`.

## 9. Integrasi dengan Roster Registration

Modul ini bertanggung jawab atas pengelolaan data master tim dan pemain.

Sedangkan aturan kelayakan roster secara menyeluruh diatur dalam:

`12-ROSTER-REGISTRATION-RULES.md`

Integrasi wajib meliputi:

- Minimum pemain per tim.
- Maksimum pemain per tim.
- Periode pendaftaran pemain.
- Penambahan pemain pada babak berikutnya.
- Validasi keanggotaan aktif.
- Validasi pemain yang berasal dari tim tereliminasi.
- Penguncian roster sesuai tahapan turnamen.

Jangan menggandakan implementasi aturan roster pada banyak service. Gunakan satu sumber validasi backend/database yang konsisten.

## 10. Statistik Tim dan Pemain

Statistik diturunkan dari data kompetisi dan pertandingan.

### 10.1 Statistik Tim

Contoh:

- Jumlah pertandingan.
- Menang.
- Seri.
- Kalah.
- Gol memasukkan.
- Gol kemasukan.
- Selisih gol.
- Poin.
- Posisi klasemen.

### 10.2 Statistik Pemain

Contoh:

- Penampilan.
- Gol.
- Assist.
- Kartu kuning.
- Kartu merah.
- Clean sheet untuk penjaga gawang jika datanya tersedia.

Statistik harus berasal dari data pertandingan resmi.

Jangan menyimpan nilai statistik yang dapat dihitung ulang tanpa alasan teknis yang jelas. Jika nantinya menggunakan tabel agregasi atau cache, data tersebut harus dapat disinkronkan dengan sumber pertandingan.

## 11. Database Mapping

Tabel utama yang digunakan:

| Tabel                   | Fungsi                                 |
| ----------------------- | -------------------------------------- |
| teams                   | Data utama tim                         |
| players                 | Data utama pemain                      |
| team_roster_memberships | Hubungan dan riwayat pemain dengan tim |
| tournaments             | Konfigurasi turnamen                   |
| matches                 | Referensi pertandingan                 |
| match_squad_players     | Snapshot pemain dalam DSP              |
| audit_logs              | Riwayat aktivitas penting              |

Ketentuan database:

- Semua data harus memiliki relasi yang valid.
- Organizer dan tournament scope harus diperiksa.
- Gunakan foreign key untuk menjaga integritas relasi.
- Gunakan unique constraint atau partial unique index untuk aturan keunikan.
- Gunakan RLS untuk membatasi akses.
- Hindari cascade delete pada data historis.
- Operasi roster yang berpotensi konflik harus divalidasi secara atomik.

Detail struktur tabel mengikuti `05-DATABASE-DESIGN.md`.

## 12. Struktur Folder Frontend

Gunakan pendekatan feature-based.

```text
src/
└── features/
    ├── teams/
    │   ├── components/
    │   │   ├── team-table.jsx
    │   │   ├── team-card.jsx
    │   │   ├── team-form.jsx
    │   │   └── team-status-badge.jsx
    │   ├── hooks/
    │   │   ├── use-teams.js
    │   │   └── use-team-detail.js
    │   ├── schemas/
    │   │   └── team.schema.js
    │   ├── services/
    │   │   └── team.service.js
    │   └── pages/
    │       ├── teams-page.jsx
    │       └── team-detail-page.jsx
    │
    └── players/
        ├── components/
        │   ├── player-table.jsx
        │   ├── player-card.jsx
        │   ├── player-form.jsx
        │   └── player-status-badge.jsx
        ├── hooks/
        │   ├── use-players.js
        │   └── use-player-detail.js
        ├── schemas/
        │   └── player.schema.js
        ├── services/
        │   └── player.service.js
        └── pages/
            ├── players-page.jsx
            └── player-detail-page.jsx
```

Service roster tetap mengikuti modul roster dan tidak boleh diduplikasi dalam service tim atau pemain.

## 13. Service Layer

Pisahkan tanggung jawab service.

### 13.1 Team Service

File: `team.service.js`

Fungsi utama:

- `getTeams()`
- `getTeamById()`
- `createTeam()`
- `updateTeam()`
- `updateTeamStatus()`
- `archiveTeam()`
- `getTeamStatistics()`

### 13.2 Player Service

File: `player.service.js`

Fungsi utama:

- `getPlayers()`
- `getPlayerById()`
- `createPlayer()`
- `updatePlayer()`
- `archivePlayer()`
- `getPlayerStatistics()`

### 13.3 Roster Service

Operasi keanggotaan pemain harus diarahkan ke service roster yang ditentukan dalam dokumen `12-ROSTER-REGISTRATION-RULES.md`.

Jangan menempatkan aturan transfer, penambahan pemain, atau validasi batas roster secara tersebar dalam `team.service.js` dan `player.service.js`.

## 14. Validasi Form

Gunakan:

- React Hook Form.
- Zod.
- @hookform/resolvers.

Validasi frontend digunakan untuk meningkatkan pengalaman pengguna.

Validasi backend/database tetap menjadi sumber keputusan akhir.

Contoh validasi:

**Team:**

- Nama tim wajib.
- Nama tim unik dalam turnamen.
- Format logo valid.
- Kontak mengikuti format yang diterima.

**Player:**

- Nama pemain wajib.
- Nomor punggung sesuai aturan.
- Posisi sesuai pilihan yang tersedia.
- Foto sesuai format.
- Data pribadi tidak wajib kecuali dibutuhkan.

Pesan error harus jelas dan mudah dipahami.

## 15. UI/UX

### 15.1 Halaman Tim

Komponen utama:

- Header halaman.
- Tombol tambah tim.
- Pencarian.
- Filter status.
- Tabel atau kartu tim.
- Logo tim.
- Jumlah pemain.
- Status pendaftaran.
- Aksi detail, edit, dan arsip.

### 15.2 Halaman Pemain

Komponen utama:

- Header halaman.
- Tombol tambah pemain.
- Pencarian pemain.
- Filter posisi.
- Filter tim.
- Filter status.
- Tabel atau kartu pemain.
- Foto pemain.
- Nama dan nomor punggung.
- Tim saat ini.
- Aksi detail, edit, dan arsip.

### 15.3 Halaman Detail Pemain

Menampilkan:

- Foto dan nama.
- Nomor punggung.
- Posisi.
- Tim saat ini jika ada.
- Status pemain.
- Riwayat roster.
- Statistik.
- Riwayat pertandingan jika tersedia.

Informasi privat tidak boleh ditampilkan kepada Public Visitor.

### 15.4 Konsistensi Desain

Gunakan panduan:

`08-UI-UX-GUIDELINES.md`

Pertahankan:

- Dark UI sebagai tema default.
- Warna utama TarkamPro.
- Komponen reusable.
- Layout responsif.
- Loading, empty, error, dan success state.
- Konfirmasi sebelum tindakan penting.

## 16. File Size dan Coding Standards

Setiap file harus memiliki tanggung jawab yang jelas.

Target panjang file:

| Jenis File      |        Target |
| --------------- | ------------: |
| React Component | 100–200 baris |
| Custom Hook     |  50–150 baris |
| Service         |  50–150 baris |
| Schema          |  50–150 baris |
| Utility         |  30–100 baris |

Jika file mulai terlalu panjang:

1. Pisahkan komponen berdasarkan tanggung jawab.
2. Pindahkan logika ke custom hook.
3. Pindahkan akses database ke service.
4. Pisahkan validasi ke schema.
5. Hindari membuat satu halaman yang menangani semua operasi.

Jangan memecah file secara berlebihan jika tidak menambah kejelasan.

Ikuti `04-CODING-STANDARDS.md`.

## 17. Keamanan dan Audit

Operasi yang harus memiliki audit log:

- Membuat tim.
- Mengubah identitas tim.
- Mengubah status tim.
- Mengarsipkan tim.
- Membuat pemain.
- Mengubah data pemain.
- Mengarsipkan pemain.
- Menambahkan atau mengakhiri keanggotaan roster.
- Perubahan yang berkaitan dengan kelayakan pemain.

Audit minimal mencatat:

- Aktor.
- Jenis tindakan.
- Entitas terkait.
- Waktu.
- Data relevan sebelum dan sesudah perubahan jika diperlukan.

Jangan mencatat rahasia atau data pribadi yang tidak diperlukan ke dalam log.

Ikuti kebijakan keamanan pada `07-MULTI-TENANCY-SECURITY.md`.

## 18. Testing dan Acceptance Criteria

Modul dinyatakan memenuhi persyaratan apabila:

### Team Management

- [ ] Organizer dapat membuat tim.
- [ ] Organizer dapat mengubah data tim.
- [ ] Nama tim tidak dapat diduplikasi dalam satu turnamen.
- [ ] Tim dapat diarsipkan tanpa merusak sejarah pertandingan.
- [ ] Organizer tidak dapat mengakses tim milik Organizer lain.
- [ ] Status tim mengikuti aturan turnamen.

### Player Management

- [ ] Organizer dapat membuat pemain.
- [ ] Organizer dapat mengubah data pemain.
- [ ] Pemain memiliki cakupan turnamen yang jelas.
- [ ] Data pribadi tidak dapat dibaca oleh Public Visitor.
- [ ] Pemain dapat diarsipkan tanpa menghapus sejarah.
- [ ] Validasi nomor punggung berjalan sesuai aturan roster.

### Roster Integration

- [ ] Hubungan pemain dan tim menggunakan `team_roster_memberships`.
- [ ] Satu pemain tidak memiliki beberapa keanggotaan aktif yang dilarang.
- [ ] Riwayat roster tetap tersimpan.
- [ ] Pemain dari tim tereliminasi tidak dapat bergabung ke tim lain.
- [ ] Penambahan pemain mengikuti periode pendaftaran.
- [ ] Batas roster divalidasi di backend/database.

### DSP Integration

- [ ] Pemain yang sudah tercatat dalam DSP resmi tidak dapat dihapus dari sejarah.
- [ ] Snapshot DSP tidak berubah ketika data master pemain diedit.
- [ ] Riwayat pertandingan tetap tersedia setelah pemain diarsipkan.
- [ ] Tidak ada cascade delete yang menghapus data DSP.

### Security

- [ ] RLS berjalan pada seluruh tabel terkait.
- [ ] Akses lintas Organizer ditolak.
- [ ] Public Visitor hanya dapat membaca data publik.
- [ ] Operasi penting tercatat dalam audit log.

## 19. Panduan untuk AI Coding Agent

Sebelum mengerjakan modul ini:

1. Baca `00-PROJECT-MASTER.md`.
2. Baca dokumen ini.
3. Baca `05-DATABASE-DESIGN.md`.
4. Baca `07-MULTI-TENANCY-SECURITY.md`.
5. Baca `10-TOURNAMENT-MANAGEMENT.md`.
6. Baca `12-ROSTER-REGISTRATION-RULES.md` untuk integrasi roster.
7. Baca `14-MATCH-CENTER.md` untuk integrasi DSP.
8. Periksa hanya file sumber yang berkaitan langsung dengan tugas.
9. Periksa dependency langsung sebelum mengubah interface service atau schema.

Jangan membaca seluruh repository setiap kali mengerjakan perubahan kecil.

Jangan membuat ulang aturan yang sudah tersedia dalam dokumen lain.

Jangan mengasumsikan aturan transfer yang belum disetujui.

Jangan menghapus data historis.

Jangan menempatkan semua logika dalam satu file.

Setiap perubahan wajib:

- Mengikuti standar coding.
- Menjaga kompatibilitas modul terkait.
- Memiliki validasi backend.
- Memiliki pengujian.
- Memperbarui dokumentasi jika ada perubahan keputusan.

## 20. Definition of Done

Modul Team and Player Management dianggap selesai apabila:

- Semua fitur inti berjalan.
- Hak akses dan isolasi data telah diuji.
- Validasi frontend dan backend konsisten.
- Integrasi roster berjalan.
- Integrasi DSP menjaga snapshot dan sejarah.
- Tidak ada penghapusan data historis yang tidak disengaja.
- Struktur kode modular dan mudah dipelihara.
- Pengujian utama lulus.
- Dokumentasi dan changelog diperbarui.

---

**Dokumen terkait:**

- `00-PROJECT-MASTER.md`
- `04-CODING-STANDARDS.md`
- `05-DATABASE-DESIGN.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `08-UI-UX-GUIDELINES.md`
- `10-TOURNAMENT-MANAGEMENT.md`
- `12-ROSTER-REGISTRATION-RULES.md`
- `14-MATCH-CENTER.md`
