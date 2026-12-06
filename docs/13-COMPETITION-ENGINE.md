# 13 — COMPETITION ENGINE

**Project:** TarkamPro  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan spesifikasi Competition Engine TarkamPro.

Competition Engine bertanggung jawab mengelola struktur dan aturan kompetisi, meliputi:

- Format kompetisi.
- Pembagian grup.
- Pengelolaan babak.
- Penentuan peserta setiap babak.
- Perhitungan klasemen.
- Penentuan tim yang lolos.
- Pembentukan fase gugur.
- Sistem home and away.
- Validasi hasil pertandingan.
- Integrasi dengan Match Center.

Competition Engine harus dirancang modular agar format kompetisi baru dapat ditambahkan tanpa merusak format yang sudah tersedia.

## 2. Prinsip Arsitektur

Competition Engine harus mengikuti prinsip berikut:

1. Aturan kompetisi menjadi tanggung jawab backend/database.
2. Frontend hanya menampilkan dan mengirim permintaan.
3. Hasil pertandingan resmi menjadi sumber data utama klasemen.
4. Klasemen dihitung berdasarkan hasil pertandingan yang valid dan telah dikonfirmasi.
5. Perubahan hasil pertandingan harus dapat memperbarui perhitungan kompetisi.
6. Setiap babak harus memiliki identitas dan konfigurasi sendiri.
7. Data historis tidak boleh hilang akibat perubahan struktur kompetisi.
8. Proses pembentukan babak harus dapat diaudit.
9. Validasi kompetisi harus dilakukan sebelum perubahan status atau pembentukan pertandingan.

## 3. Format Kompetisi

TarkamPro mendukung lima format utama.

### 3.1 Group Stage

<AsyncImage query="football tournament group stage standings table football competition infographic" aspectRatio="16:9" width="100%"/>

Tim dibagi ke dalam beberapa grup.

Contoh:

- Grup A: 4 tim.
- Grup B: 4 tim.
- Grup C: 4 tim.
- Grup D: 4 tim.

Setiap tim bertanding melawan tim lain dalam grup sesuai konfigurasi.

Sistem menghasilkan klasemen masing-masing grup.

Ketentuan:

- Setiap tim hanya dapat menjadi anggota grup yang sesuai dengan struktur kompetisi.
- Pertandingan harus memiliki referensi grup.
- Klasemen dihitung per grup.
- Tim lolos ditentukan berdasarkan aturan kualifikasi turnamen.

### 3.2 Knockout

<AsyncImage query="football tournament single elimination knockout bracket diagram" aspectRatio="16:9" width="100%"/>

Sistem gugur menggunakan pertandingan eliminasi.

Contoh tahapan:

- Round of 32.
- Round of 16.
- Quarter Final.
- Semi Final.
- Third Place.
- Final.

Ketentuan:

- Pemenang pertandingan maju ke babak berikutnya.
- Tim yang kalah tereliminasi sesuai aturan kompetisi.
- Pertandingan yang belum memiliki hasil resmi tidak boleh menghasilkan peserta lanjutan.
- Jika hasil seri, sistem mengikuti aturan penentuan pemenang yang dikonfigurasi.

### 3.3 League

<AsyncImage query="football league round robin competition standings table" aspectRatio="16:9" width="100%"/>

Seluruh tim berada dalam satu kompetisi liga.

Setiap tim bertanding melawan peserta lain sesuai jumlah pertemuan yang ditentukan.

Sistem menghitung klasemen berdasarkan hasil pertandingan.

Ketentuan:

- Semua tim berada dalam satu tabel klasemen.
- Jumlah pertemuan mengikuti konfigurasi.
- Peringkat ditentukan melalui aturan tie-breaker.
- Juara ditentukan setelah seluruh pertandingan yang diwajibkan selesai.

### 3.4 Group Stage + Knockout

<AsyncImage query="football world cup group stage knockout bracket tournament diagram" aspectRatio="16:9" width="100%"/>

Format gabungan:

1. Tim dibagi ke dalam grup.
2. Pertandingan fase grup dimainkan.
3. Sistem menghitung klasemen.
4. Tim yang memenuhi syarat lolos ke fase gugur.
5. Sistem membentuk bracket.
6. Pemenang melanjutkan hingga final.

Contoh:

- 16 tim.
- 4 grup.
- 4 tim per grup.
- 2 tim teratas setiap grup lolos.
- 8 tim masuk perempat final.

Jumlah peserta yang lolos harus sesuai konfigurasi dan dapat dibentuk menjadi struktur fase berikutnya yang valid.

### 3.5 Home & Away

Format ini memungkinkan dua tim bertanding dalam dua leg.

Contoh:

- Leg 1: Tim A menjadi tuan rumah.
- Leg 2: Tim B menjadi tuan rumah.

Sistem menyimpan hasil setiap leg secara terpisah.

Agregat dihitung dari hasil kedua pertandingan.

Ketentuan:

- Kedua leg harus memiliki identitas pasangan pertandingan yang sama.
- Skor agregat dihitung dari hasil resmi kedua leg.
- Penentuan pemenang mengikuti aturan kompetisi.
- Aturan gol tandang tidak boleh diterapkan secara otomatis.
- Extra time dan adu penalti mengikuti konfigurasi pertandingan atau kompetisi.

## 4. Struktur Competition Engine

Competition Engine dibagi menjadi beberapa bagian.

| Komponen                  | Tanggung Jawab                        |
| ------------------------- | ------------------------------------- |
| Competition Configuration | Mengelola format dan aturan kompetisi |
| Round Manager             | Mengelola babak                       |
| Group Manager             | Mengelola grup                        |
| Fixture Generator         | Membentuk jadwal pertandingan         |
| Standings Engine          | Menghitung klasemen                   |
| Qualification Engine      | Menentukan tim yang lolos             |
| Knockout Engine           | Mengelola bracket                     |
| Aggregate Engine          | Menghitung hasil dua leg              |
| Competition Validator     | Memvalidasi aturan kompetisi          |

Setiap komponen harus memiliki tanggung jawab terpisah.

## 5. Tournament Rounds

### 5.1 Pengertian

Babak merupakan bagian dari struktur kompetisi.

Contoh:

| Babak         | Format   |
| ------------- | -------- |
| Group Stage   | Group    |
| Round of 16   | Knockout |
| Quarter Final | Knockout |
| Semi Final    | Knockout |
| Final         | Knockout |

Satu turnamen dapat memiliki beberapa babak.

### 5.2 Data Babak

Tabel utama: `tournament_rounds`.

Field konseptual:

| Field         | Keterangan                        |
| ------------- | --------------------------------- |
| id            | UUID babak                        |
| tournament_id | Turnamen                          |
| name          | Nama babak                        |
| round_order   | Urutan babak                      |
| round_type    | Jenis babak                       |
| status        | Status babak                      |
| configuration | Konfigurasi babak jika diperlukan |
| starts_at     | Waktu mulai                       |
| ends_at       | Waktu selesai                     |
| created_at    | Waktu dibuat                      |
| updated_at    | Waktu diperbarui                  |

Jenis babak dapat berupa:

- group.
- league.
- knockout.
- home_away.

Status babak:

- draft.
- ready.
- ongoing.
- completed.
- archived.

Status babak harus berubah melalui validasi backend.

### 5.3 Hubungan Antarbabak

Babak dapat dihubungkan melalui konfigurasi kelanjutan.

Contoh:

`Group Stage → Quarter Final → Semi Final → Final`

Sistem harus mengetahui sumber peserta untuk setiap babak.

Peserta dapat berasal dari:

- Pendaftaran manual.
- Hasil klasemen.
- Pemenang pertandingan.
- Tim yang lolos berdasarkan aturan kualifikasi.

Sumber peserta harus tersimpan dan dapat ditelusuri.

## 6. Competition Groups

### 6.1 Struktur Grup

Untuk format grup, setiap grup memiliki:

- Nama grup.
- Nomor atau urutan.
- Babak.
- Daftar tim.
- Pertandingan.
- Klasemen.

Contoh:

| Grup | Peserta                    |
| ---- | -------------------------- |
| A    | Tim 1, Tim 2, Tim 3, Tim 4 |
| B    | Tim 5, Tim 6, Tim 7, Tim 8 |

### 6.2 Database

Gunakan:

- `competition_groups`
- `competition_group_teams`

Aturan:

- Grup harus berada dalam turnamen dan babak yang valid.
- Tim harus terdaftar dalam turnamen tersebut.
- Tim tidak boleh didaftarkan berulang pada grup yang sama.
- Pembagian grup harus mengikuti jumlah peserta dan konfigurasi.
- Perubahan grup setelah pertandingan dimulai harus dibatasi.

### 6.3 Pembagian Grup

MVP mendukung pembagian grup secara manual.

Sistem dapat menyediakan fitur pengacakan sebagai bantuan, tetapi hasil pengacakan harus ditinjau dan disimpan oleh Organizer.

Fitur pembagian otomatis berdasarkan pot atau kekuatan tim dapat dikembangkan pada fase berikutnya.

## 7. Fixture Generator

### 7.1 Tujuan

Fixture Generator membentuk daftar pertandingan berdasarkan struktur kompetisi.

Untuk MVP, sistem mendukung pembentukan jadwal:

- Group Stage.
- League.
- Knockout.
- Home & Away.

### 7.2 Round Robin

Untuk format Group Stage dan League, sistem menggunakan algoritma round robin.

Jika jumlah tim genap, setiap putaran dapat membentuk pasangan pertandingan sehingga setiap tim bermain satu kali per putaran.

Jika jumlah tim ganjil, satu tim mendapatkan bye pada setiap putaran.

Contoh empat tim:

| Putaran | Pertandingan   |
| ------- | -------------- |
| 1       | A vs B, C vs D |
| 2       | A vs C, B vs D |
| 3       | A vs D, B vs C |

Jika konfigurasi home and away digunakan, jadwal leg kedua dibuat dengan membalik tuan rumah dan tandang.

### 7.3 Validasi Fixture

Sebelum jadwal dibuat:

- Peserta harus valid.
- Tidak boleh ada peserta duplikat.
- Struktur grup harus lengkap.
- Jumlah peserta harus sesuai konfigurasi.
- Babak harus berada pada status yang mengizinkan pembuatan jadwal.
- Tidak boleh ada duplikasi fixture untuk kombinasi peserta dan tahap yang sama.

Fixture yang sudah digunakan dalam kompetisi tidak boleh dihapus tanpa prosedur koreksi resmi.

### 7.4 Pengubahan Jadwal

Organizer dapat mengubah jadwal yang belum dikunci sesuai hak akses.

Perubahan meliputi:

- Tanggal pertandingan.
- Waktu pertandingan.
- Venue.
- Status penjadwalan.

Perubahan jadwal tidak boleh mengubah hasil pertandingan resmi.

## 8. Standings Engine

### 8.1 Tujuan

Standings Engine menghitung klasemen berdasarkan pertandingan yang telah memiliki hasil resmi.

### 8.2 Statistik Klasemen

Data klasemen:

| Kolom | Keterangan      |
| ----- | --------------- |
| P     | Played          |
| W     | Won             |
| D     | Draw            |
| L     | Lost            |
| GF    | Goals For       |
| GA    | Goals Against   |
| GD    | Goal Difference |
| PTS   | Points          |

Rumus:

\[
GD = GF - GA
\]

\[
PTS = (W \times P_w) + (D \times P_d)
\]

`P_w` dan `P_d` merupakan poin kemenangan dan hasil seri yang dikonfigurasi turnamen.

Nilai default yang umum digunakan:

- Menang: 3 poin.
- Seri: 1 poin.
- Kalah: 0 poin.

Namun sistem harus mendukung konfigurasi apabila aturan turnamen berbeda.

### 8.3 Sumber Perhitungan

Hanya pertandingan dengan hasil yang memenuhi status resmi yang boleh masuk perhitungan.

Pertandingan:

- Scheduled: tidak dihitung.
- Ongoing: tidak dihitung sebagai hasil akhir.
- Completed dengan hasil terkonfirmasi: dihitung.
- Cancelled: tidak dihitung.
- Walkover: mengikuti aturan hasil resmi turnamen.

Status pertandingan dan proses konfirmasi diatur dalam `14-MATCH-CENTER.md`.

### 8.4 Tie-Breaker

Jika dua atau lebih tim memiliki poin sama, sistem menggunakan aturan tie-breaker yang dikonfigurasi.

Urutan default yang disarankan:

1. Total poin.
2. Selisih gol.
3. Jumlah gol memasukkan.
4. Hasil pertemuan langsung jika format dan data memungkinkan.
5. Fair play jika datanya tersedia dan aturan turnamen menggunakannya.
6. Mekanisme penentuan tambahan yang ditetapkan Organizer.

Catatan:

- Urutan tie-breaker harus dapat dikonfigurasi.
- Jangan menganggap semua turnamen menggunakan aturan yang sama.
- Jika aturan yang diperlukan belum ditentukan, sistem tidak boleh menentukan peringkat secara diam-diam.
- Sistem harus menandai hasil seri peringkat yang membutuhkan keputusan manual jika aturan belum mencukupi.

### 8.5 Perhitungan Ulang

Klasemen harus dapat dihitung ulang apabila:

- Hasil pertandingan dikoreksi secara resmi.
- Hasil pertandingan dibatalkan.
- Keputusan administratif mengubah hasil.
- Konfigurasi poin atau aturan kompetisi diubah melalui prosedur yang sah.

Perhitungan ulang tidak boleh menghapus riwayat perubahan.

## 9. Qualification Engine

### 9.1 Tujuan

Qualification Engine menentukan tim yang berhak melanjutkan ke babak berikutnya.

Contoh aturan:

- Juara grup.
- Runner-up grup.
- Dua tim terbaik dari seluruh grup.
- Pemenang pertandingan.
- Pemenang agregat dua leg.

### 9.2 Konfigurasi Kualifikasi

Setiap babak lanjutan harus memiliki konfigurasi sumber peserta.

Contoh:

- Posisi 1 Grup A.
- Posisi 2 Grup A.
- Posisi 1 Grup B.
- Posisi 2 Grup B.

Konfigurasi tersebut harus menghasilkan jumlah peserta yang sesuai dengan struktur babak berikutnya.

### 9.3 Validasi

Sistem harus memastikan:

- Seluruh pertandingan sumber telah selesai.
- Klasemen telah diperbarui.
- Semua peserta lolos dapat ditentukan.
- Tidak ada tim yang dimasukkan dua kali.
- Jumlah peserta sesuai dengan bracket.
- Tidak ada tim tereliminasi yang masuk kembali tanpa prosedur koreksi resmi.

### 9.4 Konfirmasi

Sebelum babak lanjutan dibentuk, Organizer dapat melihat daftar tim yang lolos.

Untuk MVP, pembentukan babak berikutnya memerlukan konfirmasi Organizer.

Setelah dikonfirmasi, hasil kualifikasi dan hubungan sumber-peserta harus disimpan.

## 10. Knockout Engine

### 10.1 Struktur Bracket

Knockout Engine mengelola:

- Babak 32 besar.
- Babak 16 besar.
- Perempat final.
- Semifinal.
- Perebutan tempat ketiga.
- Final.

Nama babak harus dapat disesuaikan dengan jumlah peserta.

### 10.2 Pembentukan Bracket

Sistem harus mendukung:

- Pengaturan pasangan secara manual.
- Pengundian pasangan.
- Penempatan berdasarkan hasil grup.
- Pengaturan seeded jika dikonfigurasi.

Untuk MVP, Organizer dapat menentukan pasangan secara manual atau menggunakan pengundian sederhana.

### 10.3 Pergerakan Pemenang

Pemenang pertandingan menjadi peserta pada pertandingan berikutnya.

Contoh:

`Quarter Final → Semi Final → Final`

Perpindahan peserta harus berdasarkan hasil resmi yang sudah dikonfirmasi.

Sistem tidak boleh mengisi pertandingan berikutnya berdasarkan skor yang masih sementara.

### 10.4 Penentuan Pemenang

Jika pertandingan knockout berakhir seri, sistem harus memeriksa aturan penentuan pemenang.

Kemungkinan:

- Extra time.
- Adu penalti.
- Pertandingan ulang.
- Keputusan administratif.

Jangan menganggap semua turnamen menggunakan aturan yang sama.

Jika pertandingan menggunakan adu penalti, skor penalti harus disimpan terpisah dari skor gol pertandingan.

### 10.5 Bye

Jika jumlah peserta bukan pangkat dua, sistem dapat menggunakan bye.

Bye harus:

- Ditentukan sebelum bracket dikunci.
- Tidak dihitung sebagai pertandingan dengan skor.
- Dicatat sebagai jalur kelanjutan peserta.
- Tidak menghasilkan statistik gol atau pertandingan palsu.

## 11. Home & Away Engine

### 11.1 Struktur Dua Leg

Setiap pasangan pertandingan memiliki identitas agregat yang sama.

Contoh:

| Leg | Home  | Away  |
| --- | ----- | ----- |
| 1   | Tim A | Tim B |
| 2   | Tim B | Tim A |

Setiap leg memiliki catatan pertandingan sendiri.

### 11.2 Perhitungan Agregat

\[
Aggregate = Goals*{HomeTeam,Leg1} + Goals*{AwayTeam,Leg2}
\]

Untuk masing-masing tim, sistem menjumlahkan gol dari kedua leg.

### 11.3 Penentuan Pemenang

Jika agregat berbeda, tim dengan agregat lebih tinggi menjadi pemenang.

Jika agregat sama:

- Periksa apakah aturan gol tandang diaktifkan.
- Jika tidak, ikuti aturan extra time atau adu penalti yang dikonfigurasi.
- Jika belum ditentukan, pertandingan harus menunggu keputusan resmi.

Jangan mengaktifkan aturan gol tandang secara default.

## 12. Competition Validation

Sebelum kompetisi dimulai, sistem harus menjalankan validasi.

Pemeriksaan:

- Turnamen memiliki peserta yang cukup.
- Semua tim peserta berstatus valid.
- Struktur babak lengkap.
- Pembagian grup valid.
- Jumlah tim per grup sesuai konfigurasi.
- Aturan klasemen tersedia.
- Aturan tie-breaker tersedia.
- Konfigurasi kualifikasi valid.
- Roster tim memenuhi persyaratan yang berlaku.
- Tidak ada jadwal yang bertentangan dengan aturan kompetisi.

Hasil validasi:

- Ready: kompetisi siap dimulai.
- Warning: terdapat hal yang perlu ditinjau.
- Blocked: terdapat kesalahan yang harus diselesaikan.

Organizer harus mendapatkan informasi spesifik untuk setiap kesalahan.

## 13. Database Mapping

Tabel utama:

| Tabel                   | Fungsi                        |
| ----------------------- | ----------------------------- |
| tournaments             | Konfigurasi turnamen          |
| tournament_rounds       | Struktur babak                |
| competition_groups      | Data grup                     |
| competition_group_teams | Anggota grup                  |
| matches                 | Jadwal dan hasil pertandingan |
| match_events            | Peristiwa pertandingan        |
| audit_logs              | Riwayat tindakan              |

Jika diperlukan, tabel tambahan untuk konfigurasi kompetisi dan hubungan antar-babak dapat ditambahkan melalui migration setelah desain relasionalnya ditinjau.

Ketentuan:

- Semua tabel harus mengikuti tournament scope.
- Foreign key harus menjaga integritas data.
- Jangan menyimpan sumber kualifikasi hanya sebagai teks bebas.
- Hubungan babak dan pertandingan harus dapat ditelusuri.
- Klasemen awal dapat dihitung dari data pertandingan.
- Jika menggunakan cache klasemen, data harus dapat direkonstruksi dari hasil pertandingan resmi.

Detail struktur database mengikuti `05-DATABASE-DESIGN.md`.

## 14. Service Layer

Pisahkan tanggung jawab berikut.

### Competition Service

`competition.service.js`

Fungsi:

- `getCompetitionConfig()`
- `updateCompetitionConfig()`
- `validateCompetition()`
- `startCompetition()`

### Round Service

`round.service.js`

Fungsi:

- `getRounds()`
- `createRound()`
- `updateRound()`
- `getRoundDetails()`
- `completeRound()`

### Group Service

`group.service.js`

Fungsi:

- `getGroups()`
- `createGroup()`
- `assignTeamToGroup()`
- `removeTeamFromGroup()`

### Fixture Service

`fixture.service.js`

Fungsi:

- `generateFixtures()`
- `getFixtures()`
- `validateFixtures()`

### Standings Service

`standings.service.js`

Fungsi:

- `getStandings()`
- `recalculateStandings()`

### Qualification Service

`qualification.service.js`

Fungsi:

- `calculateQualifiedTeams()`
- `previewQualification()`
- `confirmQualification()`

### Knockout Service

`knockout.service.js`

Fungsi:

- `generateBracket()`
- `getBracket()`
- `advanceWinner()`

### Aggregate Service

`aggregate.service.js`

Fungsi:

- `calculateAggregate()`
- `determineAggregateWinner()`

Operasi yang mengubah struktur kompetisi atau memindahkan peserta harus menggunakan validasi backend/database.

Jangan menempatkan semua fungsi tersebut dalam satu service besar.

## 15. Struktur Folder Frontend

```text
src/
└── features/
    └── competitions/
        ├── components/
        │   ├── competition-overview.jsx
        │   ├── round-list.jsx
        │   ├── group-card.jsx
        │   ├── group-standings.jsx
        │   ├── fixture-list.jsx
        │   ├── knockout-bracket.jsx
        │   └── qualification-preview.jsx
        ├── hooks/
        │   ├── use-competition.js
        │   ├── use-rounds.js
        │   ├── use-standings.js
        │   └── use-bracket.js
        ├── schemas/
        │   └── competition.schema.js
        ├── services/
        │   ├── competition.service.js
        │   ├── round.service.js
        │   ├── group.service.js
        │   ├── fixture.service.js
        │   ├── standings.service.js
        │   ├── qualification.service.js
        │   ├── knockout.service.js
        │   └── aggregate.service.js
        ├── utils/
        │   ├── round-robin.js
        │   ├── standings.helpers.js
        │   └── bracket.helpers.js
        └── pages/
            ├── competition-page.jsx
            ├── rounds-page.jsx
            ├── groups-page.jsx
            ├── standings-page.jsx
            └── bracket-page.jsx
```

Struktur di atas merupakan pembagian tanggung jawab, bukan kewajiban membuat seluruh file sekaligus. Buat file sesuai fase implementasi.

## 16. UI/UX Guidelines

Competition Engine harus mudah dipahami Organizer.

Halaman utama kompetisi menampilkan:

- Format turnamen.
- Status kompetisi.
- Daftar babak.
- Jumlah peserta.
- Status kesiapan.
- Ringkasan pertandingan.

### 16.1 Group Stage

Tampilkan:

- Tab grup.
- Daftar tim.
- Klasemen.
- Jadwal pertandingan.
- Status lolos.

### 16.2 Knockout

Tampilkan bracket yang responsif.

Setiap pertandingan menampilkan:

- Logo tim.
- Nama tim.
- Skor.
- Status pertandingan.
- Informasi pemenang.

### 16.3 Standings

Tampilkan tabel dengan kolom:

- Posisi.
- Tim.
- P.
- W.
- D.
- L.
- GF.
- GA.
- GD.
- PTS.

Gunakan indikator visual untuk tim yang lolos dan belum lolos.

Semua tampilan harus mengikuti `08-UI-UX-GUIDELINES.md`.

## 17. Realtime Integration

Perubahan yang relevan dapat disebarkan melalui Supabase Realtime.

Contoh:

- Perubahan hasil pertandingan resmi.
- Perubahan klasemen.
- Perubahan status babak.
- Pembentukan bracket.
- Konfirmasi tim yang lolos.

Ketentuan:

- Pengguna hanya menerima data sesuai hak akses.
- Realtime tidak menggantikan validasi database.
- Frontend harus menangani reconnect.
- Perhitungan kompetisi tidak boleh bergantung pada urutan kedatangan event realtime.
- Data harus dapat diambil ulang dari sumber utama jika event terlewat.

Detail realtime mengikuti `19-REALTIME-SYSTEM.md`.

## 18. Error Handling

Contoh error:

| Error                        | Penanganan                        |
| ---------------------------- | --------------------------------- |
| Peserta tidak cukup          | Minta Organizer menambah peserta  |
| Grup tidak valid             | Tampilkan grup yang bermasalah    |
| Fixture duplikat             | Tolak pembuatan jadwal            |
| Pertandingan belum selesai   | Tunda kualifikasi                 |
| Hasil belum dikonfirmasi     | Jangan hitung sebagai hasil resmi |
| Bracket tidak valid          | Minta perbaikan struktur          |
| Tie-breaker belum ditentukan | Minta keputusan konfigurasi       |
| Hasil agregat belum lengkap  | Tunggu kedua leg                  |
| Tim tidak memenuhi syarat    | Tolak proses pembentukan babak    |

Error harus memiliki kode yang konsisten agar mudah ditangani oleh frontend.

## 19. Testing dan Acceptance Criteria

### Format Kompetisi

- [ ] Group Stage berjalan.
- [ ] Knockout berjalan.
- [ ] League berjalan.
- [ ] Group Stage + Knockout berjalan.
- [ ] Home & Away berjalan.

### Fixture

- [ ] Round robin menghasilkan pasangan yang benar.
- [ ] Jumlah pertandingan sesuai format.
- [ ] Tim tidak mendapatkan pertandingan duplikat yang tidak diinginkan.
- [ ] Sistem menangani jumlah peserta ganjil.
- [ ] Leg kedua membalik posisi home dan away.

### Standings

- [ ] Poin dihitung benar.
- [ ] GF, GA, dan GD dihitung benar.
- [ ] Pertandingan yang belum selesai tidak masuk klasemen.
- [ ] Tie-breaker berjalan sesuai konfigurasi.
- [ ] Perhitungan ulang menghasilkan data konsisten.

### Qualification

- [ ] Tim lolos ditentukan dengan benar.
- [ ] Tim tidak masuk dua kali.
- [ ] Jumlah peserta babak berikutnya valid.
- [ ] Hasil kualifikasi dapat ditinjau sebelum dikonfirmasi.

### Knockout

- [ ] Pemenang maju ke babak berikutnya.
- [ ] Tim yang kalah tereliminasi sesuai aturan.
- [ ] Bye tidak menghasilkan pertandingan palsu.
- [ ] Pertandingan seri mengikuti aturan penentuan pemenang.
- [ ] Bracket tidak berubah tanpa prosedur yang sah.

### Home & Away

- [ ] Agregat dua leg dihitung benar.
- [ ] Kedua leg harus lengkap.
- [ ] Aturan gol tandang hanya berlaku jika dikonfigurasi.
- [ ] Adu penalti tersimpan terpisah dari skor pertandingan.

### Security dan Data Integrity

- [ ] Organizer hanya mengelola kompetisi miliknya.
- [ ] Public Visitor hanya membaca data publik.
- [ ] Operasi kompetisi divalidasi backend.
- [ ] Perubahan penting tercatat dalam audit.
- [ ] Riwayat kompetisi tidak hilang akibat koreksi data.

## 20. Panduan untuk AI Coding Agent

Sebelum mengerjakan modul:

1. Baca `00-PROJECT-MASTER.md`.
2. Baca dokumen ini.
3. Baca `05-DATABASE-DESIGN.md`.
4. Baca `07-MULTI-TENANCY-SECURITY.md`.
5. Baca `10-TOURNAMENT-MANAGEMENT.md`.
6. Baca `12-ROSTER-REGISTRATION-RULES.md`.
7. Baca `14-MATCH-CENTER.md`.
8. Periksa hanya migration, service, hook, dan komponen yang berkaitan langsung dengan pekerjaan.

Aturan:

- Jangan menghitung klasemen dari skor yang belum resmi.
- Jangan memindahkan tim ke babak berikutnya tanpa validasi.
- Jangan menganggap seluruh format memiliki tie-breaker yang sama.
- Jangan mengaktifkan aturan gol tandang tanpa konfigurasi.
- Jangan menyimpan logika kompetisi penting hanya di frontend.
- Jangan membuat satu file terlalu panjang.
- Jangan menggandakan fungsi perhitungan yang sudah tersedia.

Jika ada aturan kompetisi yang belum ditentukan, gunakan status TBD dan jangan mengarang keputusan bisnis.

Setiap implementasi harus memiliki unit test untuk algoritma dan integration test untuk alur database.

## 21. Definition of Done

Competition Engine dianggap selesai apabila:

- Seluruh format kompetisi MVP dapat dikonfigurasi.
- Pembentukan babak berjalan.
- Pembagian grup berjalan.
- Fixture dapat dibuat dan divalidasi.
- Klasemen dihitung secara akurat.
- Tie-breaker mengikuti konfigurasi.
- Kualifikasi tim berjalan.
- Bracket knockout berjalan.
- Agregat home and away berjalan.
- Integrasi dengan Match Center berjalan.
- Hak akses dan integritas data diuji.
- Dokumentasi dan changelog diperbarui.

---

**Dokumen terkait:**

- `00-PROJECT-MASTER.md`
- `05-DATABASE-DESIGN.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `10-TOURNAMENT-MANAGEMENT.md`
- `12-ROSTER-REGISTRATION-RULES.md`
- `14-MATCH-CENTER.md`
- `19-REALTIME-SYSTEM.md`
