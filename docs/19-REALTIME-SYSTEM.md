# 19 — REALTIME SYSTEM

**Project:** TarkamPro  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan arsitektur dan aturan implementasi sistem Realtime TarkamPro menggunakan Supabase Realtime.

Realtime digunakan agar perubahan data penting dapat diterima oleh pengguna tanpa harus memuat ulang halaman.

Fitur utama:

- Pembaruan skor pertandingan.
- Pembaruan status pertandingan.
- Pembaruan jadwal.
- Pembaruan hasil pertandingan.
- Pembaruan klasemen.
- Pembaruan statistik.
- Pembaruan informasi turnamen.
- Sinkronisasi tampilan Organizer dan website publik.

Realtime merupakan mekanisme pemberitahuan perubahan data, bukan pengganti database atau validasi backend.

## 2. Teknologi

Teknologi yang digunakan:

- Supabase Realtime.
- PostgreSQL.
- Supabase Auth.
- React.
- JavaScript.
- React Hooks.

Supabase Realtime digunakan sesuai kemampuan yang tersedia pada Supabase Free Plan.

Tidak boleh mengasumsikan fitur atau kuota yang belum tersedia pada paket tersebut.

## 3. Prinsip Realtime

Ketentuan utama:

1. PostgreSQL tetap menjadi sumber data utama.
2. Realtime hanya mengirimkan perubahan yang diizinkan.
3. Setiap channel harus memiliki cakupan yang jelas.
4. Data antar-Organizer tidak boleh tercampur.
5. Public visitor hanya menerima data publik.
6. Realtime tidak boleh melewati RLS.
7. Perubahan data tetap divalidasi backend.
8. Realtime harus memiliki mekanisme fallback.
9. Subscription channel harus dibersihkan ketika komponen tidak digunakan.
10. Sistem harus menghindari koneksi dan query yang tidak diperlukan.

## 4. Realtime Use Cases

### 4.1 Match Center

Ketika Organizer memperbarui pertandingan, tampilan yang relevan dapat menerima perubahan.

Contoh:

- Skor berubah.
- Pertandingan dimulai.
- Pertandingan selesai.
- Pertandingan ditunda.
- Hasil dikonfirmasi.
- DSP dikonfirmasi.

### 4.2 Public Tournament

Pengunjung dapat menerima pembaruan:

- Skor pertandingan.
- Status pertandingan.
- Hasil resmi.
- Jadwal.
- Klasemen.
- Statistik.

Hanya data yang boleh dipublikasikan yang dapat diterima.

### 4.3 Organizer Dashboard

Dashboard dapat memperbarui:

- Jumlah pertandingan selesai.
- Pertandingan berlangsung.
- Aktivitas turnamen.
- Statistik turnamen.

Tidak semua statistik perlu diperbarui setiap kali ada perubahan database.

Gunakan pembaruan hanya untuk data yang relevan.

## 5. Realtime Architecture

Arsitektur dasar:

```text
Organizer / Public Visitor
          |
          v
      React UI
          |
          v
   Custom Realtime Hook
          |
          v
    Supabase Realtime
          |
          v
   PostgreSQL Changes
          |
          v
      PostgreSQL
```

Untuk perubahan data:

```text
User Action
    |
    v
Service / Backend
    |
    v
Validation and Authorization
    |
    v
PostgreSQL Transaction
    |
    v
Realtime Event
    |
    v
Subscribed Clients
    |
    v
Refresh Relevant Data
```

Realtime tidak boleh digunakan untuk melewati alur penulisan data yang telah ditentukan.

## 6. Realtime Data Scope

Setiap subscription harus dibatasi berdasarkan kebutuhan.

Identitas utama untuk pembatasan:

- Organizer ID.
- Tournament ID.
- Match ID jika diperlukan.

Contoh kebutuhan channel:

| Channel            | Penggunaan                |
| ------------------ | ------------------------- |
| Tournament Updates | Informasi turnamen        |
| Match Updates      | Perubahan pertandingan    |
| Standings Updates  | Perubahan klasemen        |
| Public Updates     | Informasi publik turnamen |

Nama channel hanya identitas teknis dan bukan mekanisme keamanan.

Keamanan harus diterapkan melalui kebijakan akses Realtime dan database.

## 7. Match Realtime

Match Center menjadi salah satu pengguna utama Realtime.

Data yang dapat memicu pembaruan:

- `matches`.
- `match_events`.
- `match_squads`.
- `match_squad_players`.

Tabel tersebut tidak boleh otomatis disiarkan ke semua pengguna.

### 7.1 Score Update

Ketika skor diperbarui:

1. Backend memvalidasi pertandingan.
2. Backend memvalidasi kewenangan Organizer.
3. Data pertandingan diperbarui.
4. Database menyimpan perubahan.
5. Realtime mengirimkan perubahan yang diizinkan.
6. Client memperbarui tampilan pertandingan.

### 7.2 Match Status Update

Perubahan status:

- scheduled.
- ongoing.
- completed.
- postponed.
- cancelled.
- abandoned.
- walkover.

Client menerima perubahan sesuai hak akses.

### 7.3 Result Confirmation

Ketika hasil pertandingan dikonfirmasi:

- Data hasil diperbarui.
- Klasemen perlu dihitung ulang.
- Statistik terkait perlu diperbarui.
- Website publik dapat menerima pembaruan hasil resmi.

Hasil pending atau disputed tidak boleh ditampilkan sebagai hasil resmi.

### 7.4 DSP Update

DSP merupakan data penting yang harus dilindungi.

Ketentuan:

- DSP draft hanya dapat dilihat pihak yang berwenang.
- DSP submitted mengikuti aturan akses.
- DSP confirmed bersifat immutable.
- Snapshot DSP resmi tidak boleh berubah.
- Data DSP privat tidak boleh disiarkan kepada public visitor.

Jika terdapat perubahan DSP draft, hanya pengguna yang berwenang yang boleh menerimanya.

## 8. Standings Realtime

Klasemen diperbarui setelah perubahan hasil pertandingan yang sah.

Alur:

```text
Match Result Confirmed
          |
          v
Standings Recalculation
          |
          v
Database Updated
          |
          v
Realtime Notification
          |
          v
Organizer / Public UI
```

Ketentuan:

- Hasil pertandingan harus confirmed.
- Perhitungan menggunakan Competition Engine.
- Tidak boleh ada logika klasemen berbeda di frontend publik.
- Jika penghitungan gagal, klasemen lama tidak boleh ditampilkan seolah-olah sudah mencerminkan hasil terbaru.
- Sistem harus dapat mengambil ulang klasemen dari sumber data utama.

Untuk MVP, strategi yang disarankan adalah menghitung ulang data turunan melalui backend setelah hasil pertandingan dikonfirmasi.

## 9. Public Realtime

Website publik menggunakan Realtime untuk informasi yang aman ditampilkan.

Data yang dapat diperbarui:

- Skor pertandingan.
- Status pertandingan.
- Hasil resmi.
- Jadwal.
- Klasemen.
- Statistik publik.

Data yang tidak boleh disiarkan:

- Email Organizer.
- Nomor telepon pribadi.
- Data identitas pemain.
- Catatan administratif.
- Audit log internal.
- DSP draft.
- Informasi subscription.
- Data internal yang tidak dipublikasikan.

### 9.1 Public Subscription

Public visitor hanya dapat menerima event untuk turnamen yang telah dipublikasikan.

Jangan menggunakan satu channel global untuk semua turnamen jika hal tersebut dapat menyebabkan kebocoran data.

### 9.2 Public Data Refresh

Ketika menerima event, client sebaiknya mengambil ulang data publik yang relevan dari query yang aman.

Hindari mengirimkan seluruh objek database melalui payload Realtime jika hanya perubahan skor yang diperlukan.

## 10. Realtime Connection Management

Setiap komponen yang menggunakan Realtime harus memiliki pengelolaan koneksi yang jelas.

Ketentuan:

- Subscribe ketika komponen membutuhkan data.
- Unsubscribe ketika komponen dilepas.
- Hindari subscription ganda.
- Gunakan nama channel yang konsisten.
- Tangani status koneksi.
- Tangani error.
- Hindari reconnect berlebihan.
- Bersihkan listener lama ketika parameter berubah.

Jangan membuat channel baru setiap kali komponen mengalami render.

## 11. Connection States

UI perlu menangani status koneksi:

| Status       | Perilaku                               |
| ------------ | -------------------------------------- |
| Connecting   | Menampilkan indikator koneksi          |
| Connected    | Data menerima pembaruan langsung       |
| Disconnected | Menampilkan informasi koneksi terputus |
| Reconnecting | Mencoba menyambungkan kembali          |
| Error        | Menampilkan pemberitahuan dan fallback |

Status Realtime tidak boleh disamakan dengan status server database.

Pengguna tetap dapat melakukan pembacaan data normal jika Realtime terputus dan koneksi database masih tersedia.

## 12. Fallback Strategy

Realtime bukan satu-satunya cara memperoleh data terbaru.

Jika koneksi terputus:

1. Pertahankan data terakhir yang berhasil dimuat.
2. Tampilkan indikator bahwa data mungkin belum terbaru.
3. Coba sambungkan kembali sesuai strategi yang wajar.
4. Ambil ulang data setelah koneksi pulih.
5. Sediakan refresh manual jika diperlukan.

Polling dapat digunakan sebagai fallback terbatas untuk halaman penting.

Jangan menggunakan polling sangat sering pada seluruh halaman karena dapat menghabiskan kuota dan sumber daya Supabase Free Plan.

## 13. Data Consistency

Client tidak boleh menganggap event Realtime sebagai sumber kebenaran final.

Ketentuan:

- Database menjadi sumber kebenaran.
- Event Realtime merupakan pemberitahuan perubahan.
- Data penting harus dapat diambil ulang.
- Event duplikat tidak boleh menyebabkan operasi ganda.
- Perubahan yang tidak berurutan harus ditangani dengan aman.
- Data turunan harus dihitung dari data resmi.

Jika tersedia, gunakan timestamp pembaruan atau versi data untuk mendeteksi informasi yang sudah usang.

Jangan menambahkan kolom versi tanpa migration dan keputusan desain.

## 14. Performance Optimization

Supabase Free Plan harus digunakan secara efisien.

Ketentuan:

- Subscribe hanya pada halaman yang membutuhkan.
- Batasi jumlah channel.
- Hindari satu channel per komponen jika dapat digunakan bersama.
- Jangan subscribe ke seluruh tabel tanpa alasan.
- Gunakan filter sesuai kebutuhan.
- Hindari event payload yang terlalu besar.
- Jangan mengambil ulang seluruh dashboard ketika satu skor berubah.
- Gunakan query selektif.
- Bersihkan koneksi yang tidak digunakan.

Realtime harus memberikan manfaat nyata bagi pengguna.

Tidak semua perubahan database perlu menjadi event yang ditampilkan.

## 15. Realtime Security

Ketentuan keamanan:

1. Terapkan RLS pada tabel terkait.
2. Periksa akses terhadap data Realtime.
3. Batasi public access.
4. Jangan menggunakan channel name sebagai kontrol keamanan.
5. Jangan mengirim data sensitif.
6. Jangan memberikan hak tulis melalui Realtime.
7. Operasi perubahan data tetap menggunakan service/backend.
8. Uji akses antar-Organizer.
9. Uji akses public visitor.
10. Jangan mengekspos Service Role Key.

Jika menggunakan Supabase Realtime Authorization atau private channel, implementasikan sesuai mekanisme resmi Supabase dan kebijakan akses yang sesuai.

Jangan menganggap semua jenis event Realtime otomatis terlindungi dengan cara yang sama. Pengaturan Broadcast, Presence, dan Postgres Changes harus diperiksa sesuai fitur yang digunakan.

## 16. Struktur Folder Frontend

```text
src/
└── lib/
    └── supabase/
        └── realtime-client.js

src/
├── hooks/
│   ├── use-realtime-connection.js
│   └── use-realtime-channel.js
│
└── features/
    ├── matches/
    │   └── hooks/
    │       └── use-match-realtime.js
    │
    ├── competitions/
    │   └── hooks/
    │       └── use-standings-realtime.js
    │
    └── public-tournament/
        └── hooks/
            └── use-public-tournament-realtime.js
```

Struktur dapat disesuaikan ketika implementasi berkembang.

Jangan membuat satu hook global yang menangani seluruh event semua fitur.

## 17. Realtime Hook Responsibilities

### `use-realtime-connection.js`

Tanggung jawab:

- Memantau status koneksi.
- Menyediakan informasi koneksi.
- Menangani status reconnect jika diperlukan.

### `use-realtime-channel.js`

Tanggung jawab:

- Membuat subscription sesuai konfigurasi.
- Mendaftarkan callback.
- Membersihkan channel.
- Menangani lifecycle subscription.

### `use-match-realtime.js`

Tanggung jawab:

- Mendengarkan perubahan pertandingan tertentu.
- Memicu refresh data pertandingan.
- Tidak mengambil alih business logic pertandingan.

### `use-standings-realtime.js`

Tanggung jawab:

- Mendengarkan notifikasi perubahan klasemen.
- Mengambil ulang data klasemen.
- Menghindari perhitungan klasemen di dalam hook.

### `use-public-tournament-realtime.js`

Tanggung jawab:

- Mendengarkan perubahan data publik.
- Mengambil ulang data yang aman ditampilkan.
- Tidak mengakses data internal Organizer.

## 18. Error Handling

| Kondisi              | Perilaku                               |
| -------------------- | -------------------------------------- |
| Subscription gagal   | Tampilkan status error                 |
| Koneksi terputus     | Gunakan fallback                       |
| Event duplikat       | Hindari pemrosesan berulang            |
| Data tidak ditemukan | Ambil ulang atau tampilkan empty state |
| Hak akses ditolak    | Hentikan subscription                  |
| Channel tidak valid  | Catat error dan bersihkan channel      |
| Parameter berubah    | Bersihkan subscription lama            |
| Data tidak sinkron   | Ambil ulang dari database              |

Error teknis dapat dicatat untuk debugging, tetapi tidak boleh menampilkan detail internal kepada pengunjung.

## 19. Testing

### Connection

- [ ] Channel dapat dibuat.
- [ ] Channel dapat dibersihkan.
- [ ] Status koneksi ditampilkan.
- [ ] Reconnect ditangani.
- [ ] Tidak terjadi subscription ganda.

### Match Updates

- [ ] Perubahan skor diterima.
- [ ] Perubahan status diterima.
- [ ] Hasil resmi diperbarui.
- [ ] DSP privat tidak diterima public visitor.

### Standings

- [ ] Klasemen diperbarui setelah hasil dikonfirmasi.
- [ ] Hasil pending tidak memengaruhi klasemen resmi.
- [ ] Hasil disputed tidak ditampilkan sebagai hasil resmi.
- [ ] Data dapat diambil ulang setelah koneksi pulih.

### Public Security

- [ ] Pengunjung hanya menerima data publik.
- [ ] Organizer tidak menerima data Organizer lain.
- [ ] Data sensitif tidak terkirim.
- [ ] Subscription yang tidak diizinkan ditolak.

### Performance

- [ ] Channel tidak dibuat berlebihan.
- [ ] Query refresh dibatasi.
- [ ] Tidak ada listener yang tertinggal.
- [ ] Fallback tidak menghasilkan request berlebihan.

## 20. Acceptance Criteria

Realtime System dinyatakan selesai apabila:

- Supabase Realtime terintegrasi.
- Match updates berjalan.
- Public updates berjalan.
- Klasemen dapat diperbarui.
- Status koneksi dapat diketahui.
- Fallback berjalan.
- Subscription channel dikelola dengan benar.
- Tidak terjadi kebocoran data.
- Penggunaan sumber daya terkendali.
- Pengujian berhasil.

## 21. Panduan untuk AI Coding Agent

Sebelum mengerjakan modul:

1. Baca `00-PROJECT-MASTER.md`.
2. Baca dokumen ini.
3. Baca `05-DATABASE-DESIGN.md`.
4. Baca `07-MULTI-TENANCY-SECURITY.md`.
5. Baca `13-COMPETITION-ENGINE.md` jika menyentuh klasemen.
6. Baca `14-MATCH-CENTER.md` jika menyentuh pertandingan.
7. Baca `17-PUBLIC-TOURNAMENT-MODULE.md` jika menyentuh halaman publik.
8. Periksa service dan hook yang berkaitan langsung.

Aturan wajib:

- Jangan menggunakan Realtime sebagai pengganti validasi backend.
- Jangan mengirimkan seluruh data database ke client.
- Jangan membuat channel tanpa kebutuhan.
- Jangan menganggap channel name sebagai keamanan.
- Jangan menampilkan data privat.
- Jangan menghitung ulang klasemen di frontend.
- Jangan membuat satu file terlalu panjang.
- Selalu bersihkan subscription.
- Pastikan fallback tersedia.
- Perbarui pengujian dan dokumentasi.

## 22. Definition of Done

Realtime System dianggap selesai apabila:

- Koneksi Realtime berfungsi.
- Perubahan pertandingan dapat diterima.
- Hasil resmi dapat diperbarui.
- Klasemen dapat disegarkan.
- Website publik dapat menerima pembaruan aman.
- Fallback berfungsi.
- Tidak ada kebocoran data.
- Performa sesuai kebutuhan MVP.
- Dokumentasi dan changelog diperbarui.

---

**Dokumen terkait:**

- `00-PROJECT-MASTER.md`
- `05-DATABASE-DESIGN.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `13-COMPETITION-ENGINE.md`
- `14-MATCH-CENTER.md`
- `17-PUBLIC-TOURNAMENT-MODULE.md`
