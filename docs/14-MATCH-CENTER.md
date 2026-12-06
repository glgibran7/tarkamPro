# 14 — MATCH CENTER

**Project:** TarkamPro  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan spesifikasi Match Center TarkamPro.

Match Center merupakan modul untuk mengelola seluruh aktivitas pertandingan dalam sebuah turnamen.

Fungsi utama:

- Melihat jadwal pertandingan.
- Melihat detail pertandingan.
- Mengelola susunan pemain.
- Membuat dan mengonfirmasi DSP.
- Memasukkan skor pertandingan.
- Mencatat peristiwa pertandingan.
- Mengelola status pertandingan.
- Mengonfirmasi hasil pertandingan.
- Melakukan koreksi hasil melalui prosedur resmi.
- Menyediakan data untuk klasemen dan statistik.
- Menjaga integritas catatan pertandingan historis.

Match Center harus menjadi sumber utama data hasil pertandingan resmi.

## 2. Ruang Lingkup

Modul Match Center terdiri dari:

1. Match Schedule.
2. Match Detail.
3. Match Status Management.
4. Match Squad.
5. Official DSP.
6. Match Events.
7. Score Management.
8. Match Result Confirmation.
9. Match Correction.
10. Match History.
11. Match Statistics Integration.

## 3. Hak Akses

| Role           | Hak Akses                                                 |
| -------------- | --------------------------------------------------------- |
| Super Admin    | Pengawasan dan tindakan administratif sesuai kewenangan   |
| Organizer      | Mengelola pertandingan turnamen miliknya                  |
| Public Visitor | Melihat jadwal dan hasil pertandingan yang dipublikasikan |

Ketentuan:

- Organizer hanya dapat mengelola pertandingan pada turnamen miliknya.
- Public Visitor hanya dapat membaca data publik.
- Pengubahan hasil pertandingan harus melalui validasi backend.
- DSP resmi tidak boleh diedit langsung.
- Tindakan administratif harus dicatat dalam audit log.

## 4. Match Data

### 4.1 Data Pertandingan

Tabel utama: `matches`.

Field konseptual:

| Field         | Keterangan                  |
| ------------- | --------------------------- |
| id            | UUID pertandingan           |
| tournament_id | Turnamen                    |
| round_id      | Babak                       |
| group_id      | Grup, jika ada              |
| home_team_id  | Tim tuan rumah              |
| away_team_id  | Tim tandang                 |
| match_number  | Nomor pertandingan          |
| scheduled_at  | Jadwal pertandingan         |
| venue         | Lokasi pertandingan         |
| status        | Status pertandingan         |
| home_score    | Skor tuan rumah             |
| away_score    | Skor tim tandang            |
| result_status | Status pengesahan hasil     |
| confirmed_at  | Waktu konfirmasi            |
| confirmed_by  | Pengguna yang mengonfirmasi |
| created_at    | Waktu pembuatan             |
| updated_at    | Waktu pembaruan             |

Field tambahan dapat ditambahkan sesuai kebutuhan kompetisi, seperti identitas pasangan agregat dan nomor leg untuk format Home & Away.

### 4.2 Relasi Pertandingan

Setiap pertandingan harus memiliki:

- Turnamen yang valid.
- Babak yang valid.
- Dua tim peserta yang valid, kecuali terdapat mekanisme bye yang tidak menghasilkan pertandingan.
- Jadwal atau status penjadwalan yang jelas.
- Referensi grup jika pertandingan berada dalam fase grup.

Tim tuan rumah dan tim tandang tidak boleh sama.

Seluruh relasi harus berada dalam cakupan turnamen yang sama.

## 5. Match Status Management

Status pertandingan:

| Status    | Keterangan                       |
| --------- | -------------------------------- |
| scheduled | Dijadwalkan                      |
| ongoing   | Sedang berlangsung               |
| completed | Pertandingan selesai             |
| postponed | Ditunda                          |
| cancelled | Dibatalkan                       |
| abandoned | Dihentikan sebelum selesai       |
| walkover  | Menang tanpa pertandingan normal |

Status hasil merupakan hal terpisah dari status pertandingan.

Contoh:

- Pertandingan `completed` belum tentu hasilnya sudah dikonfirmasi.
- Pertandingan `cancelled` tidak boleh otomatis masuk klasemen.
- Pertandingan `walkover` memerlukan hasil resmi berdasarkan aturan kompetisi.

### 5.1 Transisi Status

Alur normal:

`scheduled → ongoing → completed`

Alur alternatif:

- `scheduled → postponed`
- `scheduled → cancelled`
- `ongoing → abandoned`

Pertandingan yang ditunda dapat dijadwalkan ulang sesuai kewenangan Organizer.

Pertandingan yang sudah selesai tidak boleh kembali ke status `ongoing` hanya melalui edit biasa.

Koreksi status harus melalui prosedur administratif dan audit.

## 6. Match Center Dashboard

Halaman utama Match Center menampilkan:

- Total pertandingan.
- Pertandingan hari ini.
- Pertandingan sedang berlangsung.
- Pertandingan selesai.
- Pertandingan ditunda.
- Pertandingan menunggu konfirmasi hasil.

Filter:

- Babak.
- Grup.
- Tanggal.
- Status.
- Tim.

Setiap pertandingan ditampilkan dalam kartu atau tabel dengan:

- Nama tim.
- Logo tim.
- Skor jika tersedia.
- Jadwal.
- Venue.
- Status pertandingan.

## 7. Match Detail

Halaman detail pertandingan menampilkan:

1. Informasi pertandingan.
2. Tim tuan rumah dan tandang.
3. Jadwal dan venue.
4. Skor.
5. Status pertandingan.
6. Susunan pemain.
7. DSP.
8. Match Events.
9. Riwayat perubahan.
10. Hasil resmi.

Detail yang ditampilkan kepada pengunjung publik harus mengikuti kebijakan publikasi turnamen.

## 8. Match Squad dan DSP

### 8.1 Pengertian DSP

DSP adalah Daftar Susunan Pemain yang digunakan sebagai catatan resmi pemain dalam suatu pertandingan.

DSP berfungsi untuk:

- Mencatat pemain yang dipilih untuk pertandingan.
- Mencatat pemain utama.
- Mencatat pemain cadangan.
- Mencatat nomor punggung.
- Menjadi referensi peristiwa pertandingan.
- Menjadi bukti historis susunan pemain.

### 8.2 Struktur DSP

Gunakan tabel:

- `match_squads`
- `match_squad_players`

`match_squads` menyimpan informasi DSP untuk suatu pertandingan dan tim.

`match_squad_players` menyimpan daftar pemain dan snapshot identitas mereka.

Konsep field `match_squad_players`:

| Field                  | Keterangan                     |
| ---------------------- | ------------------------------ |
| id                     | UUID                           |
| match_squad_id         | Referensi DSP                  |
| player_id              | Referensi pemain jika tersedia |
| player_name_snapshot   | Nama pemain saat DSP dibuat    |
| jersey_number_snapshot | Nomor punggung saat DSP dibuat |
| position_snapshot      | Posisi pemain                  |
| player_role            | Starting atau substitute       |
| created_at             | Waktu pembuatan                |

Field snapshot harus menyimpan informasi yang cukup untuk mempertahankan catatan resmi meskipun data master berubah.

### 8.3 Validasi DSP

Sebelum pemain dimasukkan:

- Pemain harus terdaftar dalam turnamen.
- Pemain harus memiliki keanggotaan roster yang memenuhi syarat.
- Pemain harus terdaftar pada tim yang sedang bertanding.
- Tim harus berstatus valid untuk pertandingan.
- Pemain tidak berasal dari tim tereliminasi yang dilarang.
- Pemain harus memenuhi ketentuan kompetisi.

Sistem juga harus memeriksa:

- Tidak ada pemain yang dimasukkan dua kali dalam DSP yang sama.
- Nomor punggung tidak bertentangan.
- Jumlah pemain utama dan cadangan mengikuti konfigurasi pertandingan.
- Batas susunan pemain tidak melebihi aturan kompetisi.

Jumlah pemain utama, jumlah pemain cadangan, dan aturan pergantian harus dapat dikonfigurasi sesuai kebutuhan turnamen.

Jangan mengasumsikan seluruh turnamen menggunakan aturan yang sama.

### 8.4 Status DSP

Status DSP:

| Status    | Keterangan                      |
| --------- | ------------------------------- |
| draft     | Masih dapat diedit              |
| submitted | Telah diajukan                  |
| confirmed | Telah dikonfirmasi secara resmi |

Aturan:

- DSP `draft` dapat diedit selama masih memenuhi aturan.
- DSP `submitted` menunggu konfirmasi sesuai alur yang digunakan.
- DSP `confirmed` dikunci.
- DSP resmi tidak boleh diubah atau dihapus secara langsung.

### 8.5 Penguncian DSP

Ketika DSP dikonfirmasi:

1. Sistem memvalidasi seluruh pemain.
2. Sistem mengambil snapshot identitas pemain.
3. Sistem menyimpan nomor punggung yang berlaku.
4. Sistem menyimpan identitas tim dan pertandingan.
5. Sistem mengubah status menjadi `confirmed`.
6. Sistem mengunci perubahan.
7. Sistem mencatat audit event.

Snapshot resmi tidak boleh berubah karena:

- Nama pemain diedit.
- Foto pemain diganti.
- Nomor punggung roster berubah.
- Data pemain diarsipkan.
- Keanggotaan roster diakhiri.

### 8.6 Koreksi DSP

DSP yang sudah dikonfirmasi tidak boleh diedit secara langsung.

Jika terdapat kesalahan:

- Buat permintaan koreksi.
- Catat alasan.
- Catat pihak yang meminta.
- Catat pihak yang menyetujui.
- Simpan nilai sebelum dan sesudah koreksi.
- Pertahankan snapshot asli.
- Buat catatan koreksi yang dapat diaudit.

Implementasi koreksi harus menggunakan mekanisme terkontrol, bukan membuka kembali DSP resmi tanpa jejak.

## 9. Match Events

### 9.1 Jenis Peristiwa

Match Events mencatat aktivitas selama pertandingan.

Jenis awal:

| Event           | Keterangan                   |
| --------------- | ---------------------------- |
| goal            | Gol                          |
| own_goal        | Gol bunuh diri               |
| penalty_goal    | Gol penalti dalam permainan  |
| yellow_card     | Kartu kuning                 |
| red_card        | Kartu merah                  |
| substitution    | Pergantian pemain            |
| penalty_missed  | Penalti gagal                |
| extra_time      | Informasi perpanjangan waktu |
| shootout_goal   | Gol adu penalti              |
| shootout_missed | Penalti adu penalti gagal    |

Jenis event dapat dikembangkan sesuai kebutuhan.

### 9.2 Data Match Event

Tabel: `match_events`.

Field konseptual:

| Field             | Keterangan                   |
| ----------------- | ---------------------------- |
| id                | UUID event                   |
| match_id          | Pertandingan                 |
| team_id           | Tim terkait                  |
| player_id         | Pemain utama jika tersedia   |
| related_player_id | Pemain kedua jika diperlukan |
| event_type        | Jenis event                  |
| minute            | Menit pertandingan           |
| added_time        | Tambahan waktu               |
| description       | Keterangan                   |
| created_by        | Pengguna pencatat            |
| created_at        | Waktu dibuat                 |

Untuk menjaga sejarah, event resmi harus mengacu pada snapshot identitas pemain yang sesuai dengan DSP ketika diperlukan.

### 9.3 Validasi Event

- Pertandingan harus berada pada status yang mengizinkan pencatatan.
- Pemain harus berasal dari DSP resmi jika event mensyaratkannya.
- Tim harus merupakan peserta pertandingan.
- Menit pertandingan harus valid.
- Pergantian pemain harus mengikuti aturan kompetisi.
- Kartu dan gol harus memiliki referensi pemain yang valid jika identitas pemain diketahui.

Event yang berkaitan dengan adu penalti harus dibedakan dari gol dalam waktu normal dan extra time.

### 9.4 Koreksi Event

Event yang sudah menjadi bagian dari catatan pertandingan resmi tidak boleh dihapus tanpa audit.

Jika terjadi kesalahan:

- Gunakan mekanisme koreksi.
- Simpan data sebelumnya.
- Catat alasan.
- Catat pengguna yang melakukan koreksi.
- Hitung ulang data turunan yang terpengaruh.

## 10. Score Management

### 10.1 Input Skor

Skor dapat diperbarui oleh Organizer selama pertandingan berlangsung sesuai status dan kewenangan.

Sistem menyimpan:

- Skor tuan rumah.
- Skor tim tandang.
- Waktu pembaruan.
- Pengguna yang melakukan pembaruan.

### 10.2 Sumber Skor

Skor pertandingan harus konsisten dengan event gol yang tercatat.

Sistem perlu membedakan:

- Skor waktu normal.
- Skor extra time.
- Skor adu penalti.

Jika skor dimasukkan secara manual tanpa pencatatan event lengkap, sistem harus tetap menjaga konsistensi hasil resmi dan memberikan indikator bahwa detail event belum lengkap.

### 10.3 Skor Walkover

Walkover merupakan hasil administratif.

Sistem harus mencatat:

- Tim yang menang.
- Tim yang kalah.
- Skor resmi jika ditentukan oleh aturan turnamen.
- Alasan walkover.
- Pihak yang mengesahkan.
- Waktu pengesahan.

Skor walkover tidak boleh diasumsikan sebagai nilai tertentu untuk seluruh turnamen.

## 11. Result Confirmation

### 11.1 Status Hasil

Status hasil:

| Status    | Keterangan                             |
| --------- | -------------------------------------- |
| pending   | Menunggu konfirmasi                    |
| confirmed | Hasil resmi                            |
| disputed  | Dipersengketakan                       |
| corrected | Telah dikoreksi melalui prosedur resmi |

Status hasil dipisahkan dari status pertandingan.

### 11.2 Proses Konfirmasi

Alur:

1. Pertandingan selesai.
2. Organizer memeriksa skor.
3. Organizer memeriksa event.
4. Organizer memeriksa DSP.
5. Sistem menjalankan validasi.
6. Hasil diajukan untuk konfirmasi.
7. Hasil disahkan oleh pihak yang memiliki kewenangan.
8. Sistem menyimpan waktu dan aktor konfirmasi.
9. Hasil menjadi sumber resmi Competition Engine.

MVP dapat menggunakan satu langkah konfirmasi oleh Organizer yang berwenang.

Dukungan persetujuan dari beberapa pihak dapat dikembangkan kemudian.

### 11.3 Setelah Hasil Dikonfirmasi

Hasil resmi:

- Tidak dapat diubah melalui form edit biasa.
- Menjadi sumber perhitungan klasemen.
- Menjadi sumber statistik pertandingan.
- Menjadi dasar kelanjutan babak.
- Harus memiliki catatan audit.

## 12. Match Correction

### 12.1 Prinsip

Kesalahan pertandingan harus dapat diperbaiki tanpa menghapus sejarah.

Koreksi bukan edit biasa.

### 12.2 Alur Koreksi

1. Pengguna berwenang membuat permintaan koreksi.
2. Pengguna memasukkan alasan.
3. Sistem menyimpan data lama.
4. Sistem memeriksa dampak terhadap klasemen dan kompetisi.
5. Pihak berwenang menyetujui koreksi.
6. Sistem menerapkan perubahan secara terkontrol.
7. Sistem mencatat audit.
8. Sistem menjalankan perhitungan ulang pada data turunan.

### 12.3 Dampak Koreksi

Koreksi hasil dapat berdampak pada:

- Klasemen.
- Statistik pemain.
- Statistik tim.
- Penentuan juara grup.
- Kualifikasi babak berikutnya.
- Bracket knockout.
- Hasil akhir turnamen.

Jika babak lanjutan sudah berjalan, sistem tidak boleh otomatis mengubah seluruh bracket tanpa pemeriksaan dampak.

Kasus tersebut memerlukan keputusan administratif dan prosedur koreksi yang terkontrol.

## 13. Match History

Setiap pertandingan harus memiliki riwayat.

Informasi yang dipertahankan:

- Jadwal awal.
- Perubahan jadwal.
- Perubahan status.
- DSP.
- Skor.
- Event.
- Konfirmasi hasil.
- Koreksi.
- Aktor dan waktu tindakan.

Riwayat harus dapat ditelusuri oleh Organizer yang berwenang.

Data publik hanya menampilkan bagian yang aman untuk dipublikasikan.

## 14. Database Mapping

Tabel utama:

| Tabel                   | Fungsi                                 |
| ----------------------- | -------------------------------------- |
| matches                 | Informasi pertandingan dan hasil       |
| match_events            | Peristiwa pertandingan                 |
| match_squads            | Identitas DSP per tim dan pertandingan |
| match_squad_players     | Snapshot pemain dalam DSP              |
| players                 | Data master pemain                     |
| team_roster_memberships | Keanggotaan roster                     |
| teams                   | Data tim                               |
| tournaments             | Konfigurasi turnamen                   |
| audit_logs              | Riwayat aktivitas                      |

Tabel tambahan untuk koreksi hasil atau permintaan koreksi dapat dibuat melalui migration tersendiri setelah struktur dan alur persetujuannya ditinjau.

Ketentuan database:

- Gunakan foreign key yang sesuai.
- Pastikan seluruh relasi berada dalam tournament scope yang benar.
- DSP resmi harus dilindungi dari perubahan langsung.
- Snapshot harus dipertahankan.
- Audit harus mencatat perubahan penting.
- Hindari cascade delete pada data historis.
- Operasi konfirmasi harus dilakukan secara atomik.

## 15. Backend dan Business Logic

Aturan pertandingan tidak boleh hanya berada pada frontend.

Backend/database bertanggung jawab atas:

- Validasi status pertandingan.
- Validasi DSP.
- Validasi kelayakan pemain.
- Penguncian DSP.
- Konfirmasi hasil.
- Koreksi hasil.
- Validasi event.
- Konsistensi skor.
- Audit.

Gunakan database function atau Edge Functions sesuai kebutuhan.

Jika Edge Function menggunakan Service Role Key:

- Kunci hanya berada di lingkungan backend.
- Identitas pemanggil harus divalidasi.
- Hak akses harus diperiksa secara eksplisit.
- Tournament ownership harus diverifikasi.
- Jangan menganggap Service Role otomatis aman hanya karena berjalan di backend.

## 16. Service Layer

Pisahkan service berdasarkan tanggung jawab.

### Match Service

`match.service.js`

- `getMatches()`
- `getMatchById()`
- `createMatch()`
- `updateMatchSchedule()`
- `updateMatchStatus()`

### Match Squad Service

`match-squad.service.js`

- `getMatchSquad()`
- `createMatchSquad()`
- `addPlayerToSquad()`
- `removePlayerFromDraftSquad()`
- `submitMatchSquad()`
- `confirmMatchSquad()`

### Match Event Service

`match-event.service.js`

- `getMatchEvents()`
- `createMatchEvent()`
- `requestEventCorrection()`

### Match Result Service

`match-result.service.js`

- `updateMatchScore()`
- `submitMatchResult()`
- `confirmMatchResult()`
- `requestResultCorrection()`
- `applyApprovedCorrection()`

Jangan menggabungkan semua fungsi menjadi satu service besar.

## 17. Struktur Folder Frontend

```text
src/
└── features/
    └── matches/
        ├── components/
        │   ├── match-card.jsx
        │   ├── match-header.jsx
        │   ├── match-score.jsx
        │   ├── match-status-badge.jsx
        │   ├── match-event-timeline.jsx
        │   ├── match-squad-table.jsx
        │   ├── dsp-summary.jsx
        │   └── result-confirmation-dialog.jsx
        ├── hooks/
        │   ├── use-matches.js
        │   ├── use-match-detail.js
        │   ├── use-match-events.js
        │   └── use-match-squad.js
        ├── schemas/
        │   ├── match.schema.js
        │   └── match-event.schema.js
        ├── services/
        │   ├── match.service.js
        │   ├── match-squad.service.js
        │   ├── match-event.service.js
        │   └── match-result.service.js
        ├── pages/
        │   ├── matches-page.jsx
        │   └── match-detail-page.jsx
        └── utils/
            └── match.helpers.js
```

Struktur tersebut menjadi acuan modular. Buat file secara bertahap sesuai kebutuhan implementasi.

## 18. UI/UX Guidelines

Match Center harus memberikan pengalaman seperti dashboard pertandingan sepak bola modern.

### 18.1 Match Dashboard

Menampilkan:

- Pertandingan hari ini.
- Pertandingan berlangsung.
- Pertandingan selesai.
- Pertandingan menunggu hasil.
- Filter berdasarkan babak dan status.

### 18.2 Match Detail

Gunakan susunan:

1. Match Header.
2. Scoreboard.
3. Match Status.
4. DSP.
5. Match Events.
6. Match Information.
7. Match History.

### 18.3 DSP Interface

Tampilan DSP harus menyerupai daftar susunan pemain resmi.

Pisahkan:

- Starting XI atau pemain utama sesuai konfigurasi.
- Substitute atau pemain cadangan.
- Nomor punggung.
- Nama pemain.
- Posisi.

Jika DSP telah dikonfirmasi, tampilkan indikator terkunci.

### 18.4 Event Timeline

Event ditampilkan berdasarkan urutan waktu.

Contoh:

- Gol.
- Kartu kuning.
- Kartu merah.
- Pergantian pemain.

Adu penalti harus ditampilkan dalam bagian terpisah jika digunakan.

Ikuti `08-UI-UX-GUIDELINES.md`.

## 19. Realtime Integration

Match Center dapat menggunakan Supabase Realtime untuk menyebarkan perubahan:

- Skor.
- Status pertandingan.
- Match Events.
- Konfirmasi hasil.
- DSP yang dipublikasikan.

Ketentuan:

- Realtime hanya menyebarkan data sesuai hak akses.
- Realtime bukan sumber kebenaran utama.
- Frontend harus dapat melakukan refresh data.
- Event yang terlewat tidak boleh menyebabkan data permanen salah.
- Perubahan hasil resmi harus tetap divalidasi backend.

Detail mengikuti `19-REALTIME-SYSTEM.md`.

## 20. Testing dan Acceptance Criteria

### Match Management

- [ ] Pertandingan dapat dibuat.
- [ ] Jadwal dapat diubah sesuai aturan.
- [ ] Status pertandingan mengikuti transisi yang diizinkan.
- [ ] Pertandingan tidak dapat mengubah hasil resmi melalui edit biasa.

### DSP

- [ ] Pemain yang tidak memenuhi syarat ditolak.
- [ ] Pemain tidak dapat dimasukkan dua kali.
- [ ] Batas susunan pemain divalidasi.
- [ ] DSP dapat dibuat dan diajukan.
- [ ] DSP dapat dikonfirmasi.
- [ ] DSP resmi tidak dapat diedit langsung.
- [ ] Snapshot tidak berubah setelah data master diedit.
- [ ] Pemain tidak dapat dihapus dari sejarah DSP.

### Match Events

- [ ] Event dapat dicatat.
- [ ] Event memiliki referensi pertandingan.
- [ ] Event memvalidasi pemain dan tim.
- [ ] Event adu penalti dibedakan dari gol pertandingan.
- [ ] Koreksi event tercatat dalam audit.

### Score and Result

- [ ] Skor dapat dimasukkan sesuai status pertandingan.
- [ ] Hasil belum dikonfirmasi tidak masuk klasemen.
- [ ] Hasil resmi dapat dikonfirmasi.
- [ ] Hasil resmi tidak dapat diedit secara langsung.
- [ ] Koreksi hasil menggunakan alur khusus.
- [ ] Perubahan hasil memperbarui data turunan secara benar.

### Security

- [ ] Organizer hanya mengelola pertandingan miliknya.
- [ ] Public Visitor hanya membaca informasi publik.
- [ ] RLS berjalan.
- [ ] Validasi backend berjalan.
- [ ] Operasi administratif tercatat dalam audit log.

## 21. Panduan untuk AI Coding Agent

Sebelum mengerjakan modul:

1. Baca `00-PROJECT-MASTER.md`.
2. Baca dokumen ini.
3. Baca `05-DATABASE-DESIGN.md`.
4. Baca `06-AUTHENTICATION-AUTHORIZATION.md`.
5. Baca `07-MULTI-TENANCY-SECURITY.md`.
6. Baca `11-TEAM-AND-PLAYER-MANAGEMENT.md`.
7. Baca `12-ROSTER-REGISTRATION-RULES.md`.
8. Baca `13-COMPETITION-ENGINE.md`.
9. Periksa migration dan service yang terkait langsung.

Aturan wajib:

- Jangan menghapus DSP resmi.
- Jangan mengubah snapshot DSP ketika data master berubah.
- Jangan mengubah hasil resmi melalui edit biasa.
- Jangan menghitung klasemen dari hasil yang belum dikonfirmasi.
- Jangan mengizinkan pemain yang tidak memenuhi syarat masuk DSP.
- Jangan menyebarkan business logic ke banyak komponen.
- Jangan membuat satu file terlalu panjang.
- Jangan mengabaikan audit trail.

Setiap perubahan harus disertai pengujian dan pembaruan dokumentasi yang relevan.

## 22. Definition of Done

Match Center dinyatakan selesai apabila:

- Pengelolaan pertandingan berjalan.
- Status pertandingan berjalan sesuai aturan.
- DSP dapat dibuat dan dikonfirmasi.
- Snapshot pemain terlindungi.
- Match Events dapat dicatat.
- Skor dapat dikelola.
- Hasil resmi dapat dikonfirmasi.
- Koreksi hasil memiliki audit trail.
- Integrasi dengan Competition Engine berjalan.
- Data historis tetap aman.
- Hak akses dan isolasi data telah diuji.
- Dokumentasi dan changelog diperbarui.

---

**Dokumen terkait:**

- `00-PROJECT-MASTER.md`
- `05-DATABASE-DESIGN.md`
- `06-AUTHENTICATION-AUTHORIZATION.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `11-TEAM-AND-PLAYER-MANAGEMENT.md`
- `12-ROSTER-REGISTRATION-RULES.md`
- `13-COMPETITION-ENGINE.md`
- `19-REALTIME-SYSTEM.md`
