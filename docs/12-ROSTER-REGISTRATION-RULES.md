# 12 — ROSTER REGISTRATION RULES

**Project:** TarkamPro  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan aturan resmi pendaftaran pemain dan pengelolaan roster dalam setiap turnamen TarkamPro.

Roster merupakan daftar pemain yang terdaftar sebagai anggota suatu tim dalam turnamen.

Sistem harus memastikan:

- Jumlah pemain sesuai batas minimum dan maksimum.
- Pemain hanya memiliki keanggotaan aktif yang diizinkan.
- Penambahan pemain mengikuti periode pendaftaran.
- Penambahan pemain pada babak berikutnya mengikuti konfigurasi turnamen.
- Pemain dari tim tereliminasi tidak dapat bergabung dengan tim lain.
- Riwayat roster tetap tersimpan.
- Pemain yang sudah masuk DSP resmi tidak dapat dihapus dari sejarah pertandingan.
- Semua validasi penting dilakukan di backend/database.

Dokumen ini menjadi sumber aturan utama untuk seluruh proses roster.

## 2. Ruang Lingkup

Modul roster mencakup:

1. Pendaftaran roster tim.
2. Penambahan pemain.
3. Pengurangan atau pengakhiran keanggotaan pemain.
4. Validasi jumlah pemain.
5. Pengaturan periode pendaftaran.
6. Penambahan pemain pada babak berikutnya.
7. Validasi status tim.
8. Validasi kelayakan pemain.
9. Riwayat keanggotaan pemain.
10. Integrasi dengan DSP.
11. Audit perubahan roster.

Modul ini tidak menangani pembuatan jadwal pertandingan atau pengelolaan hasil pertandingan. Bagian tersebut ditangani Competition Engine dan Match Center.

## 3. Konfigurasi Roster Turnamen

Setiap turnamen memiliki konfigurasi roster sendiri.

### 3.1 Konfigurasi Minimum dan Maksimum

| Field                  | Tipe    | Keterangan                                          |
| ---------------------- | ------- | --------------------------------------------------- |
| min_players_per_team   | Integer | Jumlah minimum pemain                               |
| max_players_per_team   | Integer | Jumlah maksimum pemain                              |
| allow_roster_additions | Boolean | Mengizinkan penambahan pemain pada babak berikutnya |

Aturan:

- Minimum harus lebih besar dari atau sama dengan 1.
- Maksimum harus lebih besar dari atau sama dengan minimum.
- Jumlah pemain aktif tidak boleh melampaui maksimum.
- Jumlah minimum diperiksa pada tahapan validasi roster atau kesiapan kompetisi yang ditentukan.
- Sistem tidak boleh memaksa jumlah minimum tetap terpenuhi setiap saat apabila pengurangan pemain yang sah menyebabkan jumlah roster sementara berkurang.

Contoh:

Turnamen memiliki konfigurasi:

- Minimum: 11 pemain.
- Maksimum: 20 pemain.
- Penambahan pada babak berikutnya: Diizinkan.

Tim dapat mendaftarkan maksimal 20 pemain.

Jika jumlah pemain turun menjadi 10 akibat perubahan yang diizinkan, sistem dapat menandai roster belum memenuhi persyaratan minimum. Sistem tidak boleh menghapus riwayat atau mengubah DSP secara otomatis.

### 3.2 Penguncian Konfigurasi

Perubahan konfigurasi roster harus mengikuti status turnamen.

| Status Turnamen | Perubahan Konfigurasi     |
| --------------- | ------------------------- |
| Draft           | Diizinkan                 |
| Registration    | Diizinkan dengan validasi |
| Preparation     | Terbatas                  |
| Ongoing         | Dikunci secara default    |
| Completed       | Tidak diizinkan           |
| Archived        | Tidak diizinkan           |

Perubahan setelah turnamen memasuki tahap Preparation memerlukan tindakan administratif yang sah dan harus dicatat.

Perubahan konfigurasi tidak boleh membuat roster yang sudah ada menjadi tidak konsisten.

## 4. Model Keanggotaan Roster

### 4.1 Sumber Data Utama

Tabel `team_roster_memberships` menjadi sumber utama hubungan pemain dan tim.

Jangan menggunakan `players.team_id` sebagai sumber utama hubungan pemain dengan tim.

Setiap keanggotaan menyimpan:

- Identitas pemain.
- Identitas tim.
- Identitas turnamen.
- Nomor punggung pada keanggotaan tersebut.
- Status keanggotaan.
- Waktu bergabung.
- Waktu berakhir jika ada.

### 4.2 Status Keanggotaan

Status keanggotaan roster:

| Status   | Keterangan                         |
| -------- | ---------------------------------- |
| pending  | Menunggu persetujuan atau validasi |
| active   | Keanggotaan aktif                  |
| released | Keanggotaan diakhiri secara sah    |
| rejected | Pendaftaran ditolak                |

Ketentuan:

- Hanya keanggotaan `active` yang dihitung sebagai roster aktif.
- Keanggotaan `pending` belum dihitung sebagai pemain resmi.
- Keanggotaan `released` tetap tersimpan sebagai sejarah.
- Keanggotaan `rejected` tetap dapat dicatat untuk audit jika proses pendaftaran memerlukannya.

Status keanggotaan tidak boleh disamakan dengan status master pemain atau status tim.

## 5. Aturan Pendaftaran Pemain

### 5.1 Persyaratan Dasar

Pemain dapat didaftarkan ke tim apabila:

1. Turnamen valid.
2. Tim termasuk dalam turnamen tersebut.
3. Tim memiliki status yang mengizinkan pendaftaran.
4. Pemain termasuk dalam turnamen yang sama.
5. Pemain tidak memiliki keanggotaan aktif lain yang dilarang.
6. Jumlah roster belum mencapai batas maksimum.
7. Periode pendaftaran sedang dibuka.
8. Pemain tidak berasal dari tim yang sudah tereliminasi dalam turnamen tersebut.
9. Penambahan pemain diizinkan oleh konfigurasi dan tahapan turnamen.

Seluruh persyaratan tersebut harus diperiksa di backend/database.

### 5.2 Validasi Jumlah Pemain

Sistem menghitung jumlah keanggotaan roster aktif berdasarkan:

- `tournament_id`
- `team_id`
- `status = active`

Pendaftaran harus ditolak jika jumlah pemain aktif telah mencapai `max_players_per_team`.

Validasi harus menggunakan transaksi database agar dua permintaan bersamaan tidak dapat menyebabkan jumlah roster melewati batas maksimum.

Jangan hanya mengandalkan pemeriksaan jumlah pemain dari frontend.

### 5.3 Validasi Minimum Pemain

Minimum pemain diperiksa pada titik validasi yang relevan, seperti:

- Pengajuan roster.
- Persetujuan roster.
- Persiapan turnamen.
- Validasi kesiapan tim sebelum kompetisi.

Sistem harus memberikan informasi jumlah pemain yang kurang.

Contoh:

`Roster belum memenuhi batas minimum. Tim membutuhkan 2 pemain tambahan.`

Pengurangan pemain yang sah tidak otomatis membatalkan sejarah pertandingan.

## 6. Periode Pendaftaran Pemain

### 6.1 Registration Window

Sistem menggunakan tabel `roster_registration_windows`.

Setiap periode pendaftaran memiliki:

| Field         | Keterangan             |
| ------------- | ---------------------- |
| id            | UUID periode           |
| tournament_id | Turnamen               |
| round_id      | Babak terkait jika ada |
| name          | Nama periode           |
| starts_at     | Waktu mulai            |
| ends_at       | Waktu berakhir         |
| status        | Status periode         |

Periode dapat digunakan untuk:

- Pendaftaran awal.
- Pendaftaran tambahan.
- Pendaftaran babak berikutnya.
- Periode khusus yang disetujui Organizer.

### 6.2 Validasi Waktu

Penambahan pemain hanya dapat dilakukan jika waktu server berada dalam periode yang sah.

Gunakan waktu database/server sebagai sumber waktu utama.

Jangan menggunakan jam perangkat pengguna sebagai penentu validitas pendaftaran.

Validasi:

- Periode harus aktif.
- Waktu saat ini berada dalam rentang yang diizinkan.
- Turnamen mengizinkan pendaftaran.
- Babak terkait masih mengizinkan penambahan pemain.
- Tidak ada aturan penguncian roster yang sedang berlaku.

Semua waktu disimpan menggunakan standar waktu yang konsisten, seperti UTC, kemudian ditampilkan sesuai zona waktu pengguna atau konfigurasi turnamen.

## 7. Penambahan Pemain pada Babak Berikutnya

### 7.1 Konfigurasi Turnamen

Setiap turnamen memiliki pilihan:

`allow_roster_additions`

Jika bernilai `true`, penambahan pemain pada babak berikutnya dapat dilakukan dengan syarat seluruh validasi terpenuhi.

Jika bernilai `false`, penambahan pemain setelah roster awal ditutup harus ditolak.

### 7.2 Syarat Penambahan

Pemain baru hanya dapat ditambahkan apabila:

1. Penambahan diizinkan turnamen.
2. Periode pendaftaran babak terkait terbuka.
3. Tim masih aktif dalam kompetisi.
4. Slot roster masih tersedia.
5. Pemain memenuhi persyaratan kelayakan.
6. Pemain tidak memiliki keanggotaan aktif yang bertentangan.
7. Pemain bukan berasal dari tim yang sudah tereliminasi.
8. Tidak ada larangan lain dari konfigurasi kompetisi.

### 7.3 Batas Maksimum Tetap Berlaku

Penambahan pemain pada babak berikutnya tidak boleh melewati batas maksimum roster.

Contoh:

- Maksimum roster: 20 pemain.
- Pemain aktif saat ini: 18 pemain.
- Slot tersedia: 2 pemain.

Tim hanya dapat menambahkan maksimal 2 pemain.

## 8. Larangan Perpindahan Pemain

### 8.1 Pemain dari Tim Tereliminasi

Aturan wajib:

**Pemain dari tim yang sudah tereliminasi tidak boleh dipindahkan atau didaftarkan ke tim lain dalam turnamen yang sama.**

Sistem harus menolak proses tersebut meskipun:

- Tim tujuan memiliki slot kosong.
- Periode pendaftaran sedang terbuka.
- Organizer mencoba mendaftarkan pemain secara manual.
- Keanggotaan pemain sebelumnya telah diakhiri.

Status eliminasi tim menjadi salah satu dasar validasi kelayakan pemain.

### 8.2 Perpindahan Antar-Tim Lainnya

Kebijakan transfer antar-tim yang tidak melibatkan tim tereliminasi belum ditetapkan secara lengkap.

Status kebijakan: **TBD**.

Sebelum ada keputusan resmi:

- Jangan membuat fitur transfer bebas.
- Jangan mengizinkan perpindahan otomatis.
- Tolak perubahan keanggotaan yang belum secara eksplisit diizinkan.
- Pertahankan seluruh riwayat keanggotaan.
- Catat setiap tindakan administratif yang disetujui.

### 8.3 Pengakhiran Keanggotaan

Organizer dapat mengakhiri keanggotaan pemain sesuai aturan dan periode yang berlaku.

Pengakhiran keanggotaan:

- Tidak menghapus data master pemain.
- Tidak menghapus riwayat roster.
- Tidak menghapus DSP.
- Tidak mengubah catatan pertandingan.
- Harus mencatat waktu dan alasan jika diwajibkan oleh kebijakan turnamen.

## 9. Penguncian Roster

Roster dapat dikunci pada tahap tertentu.

Contoh kondisi:

- Pendaftaran awal ditutup.
- Roster telah disetujui.
- Kompetisi dimulai.
- Babak tertentu dimulai.
- Periode pendaftaran tambahan berakhir.

Penguncian harus ditentukan berdasarkan status dan konfigurasi turnamen.

Ketika roster terkunci:

- Penambahan pemain ditolak.
- Pengakhiran keanggotaan ditolak kecuali ada mekanisme resmi.
- Perubahan nomor punggung ditolak untuk data yang sudah terikat pada dokumen resmi.
- Riwayat roster tetap dapat dilihat.
- Operasi administratif khusus harus memiliki izin dan audit trail.

Penguncian roster tidak boleh mengunci seluruh data turnamen secara tidak sengaja.

## 10. Integrasi dengan DSP

DSP atau Daftar Susunan Pemain merupakan catatan resmi pemain yang digunakan dalam pertandingan.

Sebelum pemain dimasukkan ke DSP, sistem harus memeriksa:

1. Pemain terdaftar dalam turnamen.
2. Pemain memiliki keanggotaan yang memenuhi syarat.
3. Tim terkait masih sah mengikuti pertandingan.
4. Pemain tidak melanggar ketentuan roster.
5. Pemain tidak berasal dari tim yang sudah tereliminasi.
6. Pemain memenuhi ketentuan kompetisi.

### 10.1 Snapshot DSP

Ketika DSP dikonfirmasi, sistem menyimpan snapshot identitas pemain.

Snapshot minimal:

- `player_id`
- `player_name_snapshot`
- `jersey_number_snapshot`
- `position_snapshot` jika diperlukan
- Identitas tim yang terkait dengan DSP

### 10.2 DSP Resmi Tidak Dapat Diubah

Setelah DSP dikonfirmasi:

- Data DSP tidak boleh diedit secara langsung.
- Pemain tidak boleh dihapus dari DSP.
- Data master pemain tidak boleh mengubah snapshot.
- Keanggotaan roster tidak boleh menghapus referensi DSP.
- Koreksi harus menggunakan prosedur resmi dengan audit.

Ketentuan ini wajib diterapkan pada database/backend.

## 11. Database Validation

### 11.1 Validasi Atomik

Operasi penambahan roster harus dilakukan melalui transaksi database atau mekanisme atomik yang setara.

Alur konseptual:

1. Validasi pengguna dan Organizer.
2. Validasi turnamen.
3. Validasi tim.
4. Validasi status kompetisi.
5. Validasi registration window.
6. Validasi pemain.
7. Validasi kelayakan keanggotaan.
8. Kunci data yang diperlukan.
9. Hitung ulang roster aktif.
10. Validasi batas maksimum.
11. Simpan keanggotaan.
12. Simpan audit event.
13. Commit transaksi.

Jika satu validasi gagal, seluruh operasi dibatalkan.

Gunakan mekanisme penguncian database yang tepat, misalnya `SELECT ... FOR UPDATE`, dengan memperhatikan desain indeks dan transaksi agar tidak menimbulkan race condition.

### 11.2 Constraint Database

Gunakan constraint untuk menjaga aturan yang dapat diekspresikan di tingkat database.

Contoh:

- Foreign key untuk konsistensi relasi.
- Partial unique index untuk keanggotaan aktif.
- Unique constraint untuk nomor punggung aktif sesuai ruang lingkup aturan.
- Check constraint untuk validasi nilai tertentu.

Validasi yang membutuhkan pemeriksaan beberapa tabel atau perubahan bersamaan harus dilakukan melalui database function atau transaksi yang dirancang secara khusus.

Jangan menganggap trigger sederhana selalu cukup untuk mengatasi seluruh race condition.

### 11.3 Backend sebagai Sumber Keputusan

Frontend boleh melakukan validasi awal untuk kenyamanan pengguna.

Namun:

- Backend/database tetap menjadi sumber keputusan.
- Pengguna tidak boleh melewati validasi dengan memanggil API secara langsung.
- Service Role Key tidak boleh digunakan di browser.
- Operasi administratif tetap harus memvalidasi identitas dan kewenangan pemanggil.

## 12. Audit dan Riwayat Roster

Setiap perubahan roster penting harus memiliki audit event.

Contoh tindakan:

- `roster.player_added`
- `roster.player_released`
- `roster.player_rejected`
- `roster.locked`
- `roster.unlocked`
- `roster.registration_window_created`
- `roster.registration_window_updated`

Data audit minimal:

- Actor ID.
- Organizer ID.
- Tournament ID.
- Team ID.
- Player ID jika tersedia.
- Jenis tindakan.
- Waktu.
- Alasan perubahan jika relevan.
- Metadata yang diperlukan.

Audit tidak boleh menjadi tempat penyimpanan data pribadi yang berlebihan.

Riwayat roster harus dapat digunakan untuk menjelaskan status pemain pada waktu tertentu.

## 13. Alur UI/UX

### 13.1 Halaman Roster Tim

Menampilkan:

- Nama tim.
- Logo tim.
- Jumlah pemain aktif.
- Minimum roster.
- Maksimum roster.
- Status kelengkapan.
- Status penguncian.
- Daftar pemain.
- Riwayat pendaftaran.

Contoh:

| Informasi     |            Nilai |
| ------------- | ---------------: |
| Minimum       |               11 |
| Maksimum      |               20 |
| Pemain aktif  |               18 |
| Slot tersedia |                2 |
| Status        | Memenuhi minimum |

### 13.2 Penambahan Pemain

Alur:

1. Organizer membuka roster tim.
2. Memilih Tambah Pemain.
3. Mengisi data pemain atau memilih pemain yang tersedia sesuai kebijakan.
4. Sistem melakukan validasi awal.
5. Organizer mengirim pendaftaran.
6. Backend menjalankan validasi lengkap.
7. Sistem menyimpan keanggotaan jika valid.
8. Sistem memperbarui jumlah pemain.
9. Sistem mencatat audit event.

Jika gagal, tampilkan alasan yang spesifik.

### 13.3 Pesan Validasi

Contoh pesan:

- `Jumlah pemain telah mencapai batas maksimum.`
- `Periode pendaftaran pemain telah ditutup.`
- `Tim tidak dapat mendaftarkan pemain pada status turnamen saat ini.`
- `Pemain telah memiliki keanggotaan aktif yang tidak diizinkan.`
- `Pemain dari tim yang tereliminasi tidak dapat didaftarkan ke tim lain.`
- `Penambahan pemain pada babak berikutnya tidak diizinkan.`
- `Roster sedang dikunci.`
- `Pemain tidak memenuhi persyaratan DSP.`

Pesan tidak boleh membocorkan data milik Organizer lain.

## 14. Struktur Folder

```text
src/
└── features/
    └── roster/
        ├── components/
        │   ├── roster-table.jsx
        │   ├── roster-summary.jsx
        │   ├── roster-player-row.jsx
        │   ├── add-player-dialog.jsx
        │   └── roster-status-badge.jsx
        ├── hooks/
        │   ├── use-roster.js
        │   ├── use-roster-validation.js
        │   └── use-registration-windows.js
        ├── schemas/
        │   └── roster.schema.js
        ├── services/
        │   ├── roster.service.js
        │   └── registration-window.service.js
        ├── utils/
        │   └── roster.helpers.js
        └── pages/
            ├── team-roster-page.jsx
            └── roster-management-page.jsx
```

Database functions dan migrations dikelola melalui struktur Supabase sesuai `05-DATABASE-DESIGN.md`.

## 15. Coding Standards

Gunakan:

- React + Vite + JavaScript.
- React Hook Form.
- Zod.
- Supabase client singleton.
- Service layer.
- Custom hooks.
- Reusable UI components.

Target panjang file:

| Jenis File |        Target |
| ---------- | ------------: |
| Component  | 100–200 baris |
| Hook       |  50–150 baris |
| Service    |  50–150 baris |
| Schema     |  50–150 baris |
| Utility    |  30–100 baris |

Jika file melewati target, evaluasi pemisahan tanggung jawab.

Jangan:

- Menempatkan seluruh proses roster dalam satu komponen.
- Mengulang aturan validasi di banyak file.
- Menyimpan aturan bisnis penting hanya di frontend.
- Membuat query database langsung tersebar di seluruh komponen.
- Menghapus riwayat keanggotaan untuk menyederhanakan implementasi.

## 16. Testing dan Acceptance Criteria

### Pendaftaran

- [ ] Pemain dapat didaftarkan pada periode yang benar.
- [ ] Pendaftaran ditolak ketika periode ditutup.
- [ ] Pendaftaran ditolak ketika tim tidak memenuhi syarat.
- [ ] Pendaftaran ditolak ketika pemain tidak memenuhi kelayakan.

### Batas Roster

- [ ] Batas minimum divalidasi pada tahap yang sesuai.
- [ ] Batas maksimum tidak dapat dilanggar.
- [ ] Dua permintaan bersamaan tidak menyebabkan roster melebihi maksimum.
- [ ] Jumlah pemain dihitung berdasarkan keanggotaan aktif.

### Penambahan Babak Berikutnya

- [ ] Penambahan berhasil jika diizinkan dan semua persyaratan terpenuhi.
- [ ] Penambahan ditolak jika konfigurasi melarang.
- [ ] Penambahan ditolak ketika slot penuh.
- [ ] Periode pendaftaran babak berikutnya divalidasi.

### Transfer

- [ ] Pemain dari tim tereliminasi tidak dapat bergabung dengan tim lain.
- [ ] Transfer yang belum diizinkan ditolak.
- [ ] Riwayat keanggotaan tidak hilang.
- [ ] Pengakhiran keanggotaan tidak menghapus data pemain.

### DSP

- [ ] Pemain yang tercatat dalam DSP resmi tidak dapat dihapus dari sejarah.
- [ ] Snapshot tidak berubah setelah data master diedit.
- [ ] DSP resmi tidak dapat diubah secara langsung.
- [ ] Koreksi resmi tercatat dalam audit.

### Security

- [ ] RLS diterapkan.
- [ ] Organizer tidak dapat mengelola roster Organizer lain.
- [ ] Public Visitor tidak dapat mengubah roster.
- [ ] Validasi tetap berlaku ketika API dipanggil langsung.
- [ ] Operasi penting tercatat.

## 17. Panduan untuk AI Coding Agent

Sebelum mengimplementasikan modul:

1. Baca `00-PROJECT-MASTER.md`.
2. Baca dokumen ini.
3. Baca `05-DATABASE-DESIGN.md`.
4. Baca `07-MULTI-TENANCY-SECURITY.md`.
5. Baca `10-TOURNAMENT-MANAGEMENT.md`.
6. Baca `11-TEAM-AND-PLAYER-MANAGEMENT.md`.
7. Baca `14-MATCH-CENTER.md` untuk aturan DSP.
8. Periksa migration dan database function yang berkaitan langsung.
9. Periksa service roster dan komponen yang akan diubah saja.

Aturan penting:

- Jangan mengimplementasikan validasi roster hanya di frontend.
- Jangan membuat duplikasi sumber aturan bisnis.
- Jangan mengizinkan transfer bebas.
- Jangan menghapus keanggotaan historis.
- Jangan mengubah DSP resmi.
- Jangan membuat asumsi untuk kebijakan TBD.
- Jangan membuat satu file terlalu panjang.

Setiap perubahan harus disertai pengujian yang relevan dan pembaruan dokumentasi jika terdapat perubahan keputusan.

## 18. Definition of Done

Modul Roster Registration dinyatakan selesai apabila:

- Semua aturan roster inti diterapkan.
- Validasi berjalan di backend/database.
- Batas maksimum aman terhadap permintaan bersamaan.
- Periode pendaftaran berfungsi.
- Aturan penambahan babak berikutnya berjalan.
- Larangan transfer pemain dari tim tereliminasi diterapkan.
- Riwayat keanggotaan terjaga.
- DSP resmi terlindungi.
- Isolasi data antar-Organizer telah diuji.
- Seluruh acceptance criteria utama lulus.
- Dokumentasi dan changelog diperbarui.

---

**Dokumen terkait:**

- `00-PROJECT-MASTER.md`
- `05-DATABASE-DESIGN.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `10-TOURNAMENT-MANAGEMENT.md`
- `11-TEAM-AND-PLAYER-MANAGEMENT.md`
- `13-COMPETITION-ENGINE.md`
- `14-MATCH-CENTER.md`
