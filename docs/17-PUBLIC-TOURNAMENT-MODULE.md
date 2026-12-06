# 17 — PUBLIC TOURNAMENT MODULE

**Project:** TarkamPro  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan spesifikasi Public Tournament Module TarkamPro.

Public Tournament merupakan website yang menampilkan informasi turnamen secara publik.

Setiap turnamen yang dipublikasikan memiliki alamat subdomain sendiri.

Contoh:

`https://liga-desa.tarkampro.com`

Website publik dirancang agar penonton dapat memperoleh informasi turnamen dengan mudah melalui komputer maupun smartphone.

Pengunjung tidak perlu memiliki akun TarkamPro.

## 2. Prinsip Dasar

Ketentuan utama:

1. Setiap halaman publik terhubung dengan satu turnamen.
2. Setiap turnamen memiliki subdomain unik.
3. Hanya turnamen yang dipublikasikan yang dapat diakses.
4. Pengunjung tidak perlu login.
5. Pengunjung hanya dapat membaca data yang diizinkan.
6. Data pribadi dan informasi internal tidak boleh ditampilkan.
7. Data publik harus berasal dari database TarkamPro.
8. Perubahan data harus mengikuti aturan publikasi.
9. Tampilan harus responsif.
10. Website publik harus tetap ringan dan cepat.

## 3. Public Website URL

Setiap turnamen menggunakan subdomain TarkamPro.

Contoh:

```text
https://liga-desa.tarkampro.com
https://piala-kemerdekaan.tarkampro.com
https://turnamen-desa.tarkampro.com
```

Subdomain harus unik secara global.

### 3.1 Subdomain Rules

Ketentuan:

- Hanya menggunakan huruf kecil.
- Menggunakan angka jika diperlukan.
- Tanda hubung diperbolehkan.
- Tidak boleh menggunakan spasi.
- Tidak boleh menggunakan karakter khusus.
- Tidak boleh menggunakan nama subdomain yang dicadangkan.
- Tidak boleh sama dengan subdomain turnamen lain.

Contoh valid:

- `liga-desa`
- `piala-kemerdekaan-2026`
- `tarkam-manggelewa`

Contoh tidak valid:

- `Liga Desa`
- `-turnamen`
- `admin`
- `www`

Daftar reserved subdomain mengikuti `09-ROUTING-AND-PUBLIC-PAGES.md`.

## 4. Public Website Structure

Struktur halaman publik:

```text
Public Tournament
├── Home
├── About
├── Teams
│   └── Team Detail
├── Players
│   └── Player Detail
├── Competition
│   ├── Groups
│   ├── Standings
│   └── Bracket
├── Matches
│   ├── Schedule
│   ├── Results
│   └── Match Detail
├── Statistics
└── Contact / Organizer Information
```

Tidak semua menu harus ditampilkan untuk setiap format kompetisi.

Contohnya:

- Turnamen League dapat menampilkan klasemen.
- Turnamen Knockout dapat menampilkan bracket.
- Turnamen Group Stage dapat menampilkan klasemen per grup.
- Turnamen Group Stage + Knockout dapat menampilkan keduanya.

Menu harus menyesuaikan konfigurasi turnamen.

## 5. Public Homepage

Homepage menjadi halaman utama pengunjung.

### 5.1 Hero Section

Menampilkan:

- Logo turnamen.
- Nama turnamen.
- Nama penyelenggara jika dipublikasikan.
- Lokasi turnamen.
- Tanggal pelaksanaan.
- Status turnamen.
- Banner atau cover.

Contoh:

```text
[LOGO TURNAMEN]

PIALA KEMERDEKAAN 2026

Turnamen Sepak Bola Antar Desa

20 Agustus – 10 September 2026
Manggelewa, Indonesia

[ Lihat Jadwal ] [ Lihat Klasemen ]
```

### 5.2 Tournament Overview

Menampilkan:

- Jumlah tim.
- Jumlah pertandingan.
- Jumlah pertandingan selesai.
- Jumlah gol.
- Status kompetisi.

Angka statistik harus berasal dari data pertandingan yang valid.

### 5.3 Upcoming Matches

Menampilkan pertandingan yang akan datang.

Informasi:

- Nama tim.
- Logo tim.
- Tanggal.
- Waktu.
- Lokasi.
- Status pertandingan.

Pertandingan yang dibatalkan atau ditunda harus memiliki label yang jelas.

### 5.4 Latest Results

Menampilkan hasil pertandingan terbaru yang telah dikonfirmasi.

Hasil yang masih pending atau disputed tidak boleh ditampilkan sebagai hasil resmi.

### 5.5 Standings Preview

Menampilkan ringkasan klasemen.

Untuk format grup, tampilkan klasemen grup yang relevan.

Untuk format liga, tampilkan klasemen keseluruhan.

Untuk format knockout, tampilkan informasi bracket.

### 5.6 News and Announcements

Fitur berita atau pengumuman dapat menjadi pengembangan lanjutan.

Jika belum tersedia modul pengelolaan berita, jangan membuat data berita statis yang seolah-olah berasal dari database.

## 6. About Tournament

Halaman About menampilkan informasi lengkap turnamen:

- Nama turnamen.
- Deskripsi.
- Penyelenggara.
- Lokasi.
- Jadwal pelaksanaan.
- Format kompetisi.
- Aturan umum jika dipublikasikan.
- Informasi kontak publik.

Informasi internal Organizer tidak boleh ditampilkan.

## 7. Teams Page

Halaman Teams menampilkan seluruh tim yang berpartisipasi dan berstatus layak ditampilkan.

Data:

- Logo tim.
- Nama tim.
- Nama manajer jika diizinkan.
- Status tim yang aman untuk publik.
- Jumlah pemain terdaftar jika dipublikasikan.

Fitur:

- Pencarian tim.
- Filter grup.
- Pengurutan.
- Pagination jika jumlah tim besar.

### 7.1 Team Detail

Halaman detail tim menampilkan:

- Logo.
- Nama tim.
- Deskripsi.
- Grup atau posisi kompetisi.
- Daftar pemain yang diizinkan tampil.
- Jadwal pertandingan.
- Hasil pertandingan.
- Statistik tim.

Jangan menampilkan nomor telepon pribadi, alamat pribadi, atau data sensitif manajer dan pemain.

## 8. Players Page

Halaman pemain menampilkan pemain yang telah disetujui untuk tampil secara publik.

Data yang dapat ditampilkan:

- Nama pemain.
- Foto jika tersedia dan diizinkan.
- Nomor punggung.
- Posisi.
- Tim.
- Statistik pertandingan yang relevan.

Data yang tidak boleh ditampilkan secara publik:

- Nomor identitas pribadi.
- Alamat rumah.
- Nomor telepon pribadi.
- Email pribadi.
- Dokumen pendaftaran.
- Informasi administratif.

### 8.1 Player Detail

Halaman detail pemain dapat menampilkan:

- Nama.
- Foto publik.
- Tim.
- Nomor punggung.
- Posisi.
- Statistik gol.
- Kartu.
- Penampilan.

Statistik harus dihitung dari match events dan data pertandingan yang valid.

Jika belum ada statistik, tampilkan informasi yang tersedia tanpa mengarang angka.

## 9. Competition Page

Halaman kompetisi menampilkan struktur turnamen.

Konten mengikuti format kompetisi yang dipilih Organizer.

### 9.1 Group Stage

Menampilkan:

- Daftar grup.
- Tim peserta.
- Klasemen per grup.
- Jadwal pertandingan grup.
- Hasil pertandingan grup.

### 9.2 Knockout

Menampilkan:

- Bracket.
- Babak pertandingan.
- Tim peserta.
- Skor.
- Status pertandingan.
- Tim yang lolos.

### 9.3 League

Menampilkan:

- Klasemen keseluruhan.
- Jadwal pertandingan.
- Hasil pertandingan.
- Statistik tim.

### 9.4 Group Stage + Knockout

Menampilkan:

- Klasemen grup.
- Tim lolos.
- Bracket babak knockout.
- Hasil pertandingan setiap babak.

### 9.5 Home & Away

Menampilkan:

- Leg pertama.
- Leg kedua.
- Skor setiap pertandingan.
- Skor agregat jika format menggunakan agregat.
- Tim yang lolos.

Aturan penentuan pemenang harus mengikuti konfigurasi kompetisi.

## 10. Standings Page

Halaman klasemen menampilkan posisi tim berdasarkan hasil pertandingan resmi.

Kolom dasar:

| Kolom | Keterangan      |
| ----- | --------------- |
| Pos   | Peringkat       |
| Team  | Nama tim        |
| P     | Played          |
| W     | Win             |
| D     | Draw            |
| L     | Loss            |
| GF    | Goals For       |
| GA    | Goals Against   |
| GD    | Goal Difference |
| PTS   | Points          |

Ketentuan:

- Hanya hasil yang telah dikonfirmasi yang digunakan.
- Hasil disputed tidak boleh memengaruhi klasemen resmi.
- Perubahan hasil harus memperbarui klasemen.
- Aturan tie-breaker mengikuti konfigurasi turnamen.
- Klasemen tidak boleh dihitung berbeda antara dashboard Organizer dan website publik.

Klasemen harus menggunakan sumber perhitungan yang sama dengan Competition Engine.

## 11. Matches Page

Halaman Matches memiliki beberapa tampilan.

### 11.1 Schedule

Menampilkan pertandingan berdasarkan tanggal.

Informasi:

- Tim tuan rumah.
- Tim tamu.
- Logo tim.
- Tanggal.
- Waktu.
- Stadion atau lokasi.
- Babak atau grup.
- Status pertandingan.

### 11.2 Results

Menampilkan hasil pertandingan yang telah dikonfirmasi.

Informasi:

- Tim.
- Skor.
- Tanggal.
- Babak.
- Status hasil.

### 11.3 Match Detail

Halaman detail pertandingan menampilkan:

- Informasi kedua tim.
- Skor.
- Waktu dan lokasi.
- Babak kompetisi.
- DSP yang telah dikonfirmasi dan diizinkan untuk publik.
- Pencetak gol.
- Kartu.
- Pergantian pemain.
- Statistik pertandingan jika tersedia.

DSP publik harus mengikuti pengaturan privasi turnamen.

DSP resmi yang dikunci tidak boleh berubah akibat perubahan roster berikutnya.

## 12. Statistics Page

Halaman statistik menampilkan data performa turnamen.

Statistik awal:

- Top Scorer.
- Most Goals by Team.
- Total Goals.
- Average Goals per Match.
- Yellow Cards.
- Red Cards.
- Match Played.
- Team Performance.

Ketentuan:

- Sumber statistik adalah match events.
- Hanya data pertandingan yang valid yang digunakan.
- Statistik harus mengikuti koreksi hasil yang sah.
- Data kosong harus ditangani dengan empty state.
- Jangan menganggap pemain yang tidak memiliki event sebagai pemain dengan statistik nol jika datanya belum lengkap.

Fitur statistik lanjutan dapat dikembangkan setelah MVP.

## 13. Public Design and Branding

Website publik memiliki tampilan yang menarik dan mudah dipahami.

Arah desain:

- Modern Football Tournament.
- Sporty.
- Professional.
- Clean.
- Responsive.
- Mobile-first.

### 13.1 Visual Direction

Gunakan identitas visual TarkamPro dengan fleksibilitas branding turnamen.

Elemen:

- Logo turnamen.
- Warna utama turnamen.
- Banner.
- Kartu tim.
- Kartu pertandingan.
- Klasemen.
- Bracket.

### 13.2 Layout

Desktop:

- Navbar.
- Hero.
- Konten utama.
- Sidebar informasi jika diperlukan.
- Footer.

Mobile:

- Navbar responsif.
- Navigasi ringkas.
- Kartu pertandingan vertikal.
- Tabel klasemen yang dapat digulir horizontal.
- Bracket yang dapat digeser atau ditampilkan secara bertahap.

### 13.3 Branding Rules

Organizer dapat mengatur:

- Logo.
- Banner.
- Warna aksen.
- Nama turnamen.
- Deskripsi.

Organizer tidak boleh mengubah domain utama TarkamPro atau elemen keamanan platform.

## 14. Public Data Access

Website publik tidak boleh mengakses seluruh tabel database secara bebas.

Gunakan pendekatan data publik yang terkontrol.

Prinsip:

1. Hanya turnamen published yang dapat dibaca.
2. Hanya data yang diizinkan untuk publik yang dapat diakses.
3. Data internal Organizer tidak boleh bocor.
4. Data pribadi pemain harus dilindungi.
5. Data hasil pertandingan mengikuti status konfirmasi.
6. Query harus dibatasi berdasarkan tournament ID.
7. Public visitor tidak memiliki hak menulis data turnamen.

Gunakan public view atau fungsi database yang aman apabila diperlukan.

Jangan mengandalkan penyembunyian elemen UI sebagai perlindungan data.

## 15. Realtime Updates

Website publik dapat menerima pembaruan secara realtime.

Contoh:

- Perubahan skor.
- Hasil pertandingan dikonfirmasi.
- Jadwal pertandingan berubah.
- Klasemen berubah.
- Tim berubah status.
- Pengumuman baru jika fitur tersedia.

Ketentuan:

- Hanya perubahan data yang diizinkan untuk publik yang boleh disiarkan.
- Jangan menyiarkan data pribadi.
- Jangan memberikan akses Realtime ke seluruh tabel internal.
- Gunakan subscription yang dibatasi sesuai turnamen.
- Sediakan fallback refresh jika koneksi realtime terputus.

Detail mengikuti `19-REALTIME-SYSTEM.md`.

## 16. SEO and Social Sharing

Setiap website publik harus memiliki metadata yang sesuai.

Metadata:

- Page title.
- Meta description.
- Open Graph title.
- Open Graph description.
- Open Graph image.
- Canonical URL.

Contoh title:

`Piala Kemerdekaan 2026 - Jadwal, Hasil, dan Klasemen`

Contoh description:

`Ikuti informasi Piala Kemerdekaan 2026, termasuk jadwal pertandingan, hasil, klasemen, tim peserta, dan statistik turnamen.`

Ketentuan:

- Gunakan URL subdomain sebagai canonical URL.
- Setiap halaman memiliki metadata relevan.
- Jangan membuat metadata yang sama untuk semua turnamen.
- Hindari menampilkan data privat pada metadata.
- Gunakan gambar Open Graph yang sesuai.

Karena aplikasi menggunakan React dan Vite, kebutuhan SEO harus diperhatikan sejak perancangan. Jika SEO mesin pencari menjadi kebutuhan utama, evaluasi rendering server atau prerendering sebagai bagian dari implementasi teknis.

## 17. Performance

Website publik harus optimal untuk pengguna dengan koneksi internet terbatas.

Ketentuan:

- Gunakan gambar yang dioptimalkan.
- Lazy load gambar.
- Gunakan pagination untuk daftar panjang.
- Batasi query database.
- Hindari mengambil seluruh event pertandingan sekaligus.
- Gunakan caching secara terukur.
- Hindari request berulang.
- Optimalkan ukuran bundle frontend.
- Gunakan Realtime hanya pada data yang membutuhkan pembaruan langsung.

MVP tetap mengikuti batas sumber daya Supabase Free Plan.

## 18. Error and Empty States

Website harus menangani:

| Kondisi                  | Tampilan                             |
| ------------------------ | ------------------------------------ |
| Subdomain tidak dikenal  | 404 Tournament Not Found             |
| Turnamen belum published | Halaman tidak tersedia               |
| Turnamen archived        | Halaman arsip jika diizinkan         |
| Tidak ada tim            | Empty state                          |
| Belum ada pertandingan   | Informasi jadwal belum tersedia      |
| Belum ada hasil          | Informasi hasil belum tersedia       |
| Belum ada klasemen       | Klasemen belum tersedia              |
| Realtime terputus        | Fallback refresh                     |
| Database gagal diakses   | Error state dan opsi mencoba kembali |

Jangan menampilkan pesan teknis database kepada pengunjung.

## 19. Security Requirements

- Public visitor hanya memiliki hak baca.
- Tidak ada operasi tulis publik pada data turnamen.
- Semua data publik harus melalui pembatasan akses.
- Data pribadi pemain tidak boleh terekspos.
- Subdomain bukan mekanisme otorisasi.
- Tournament ID harus divalidasi.
- Public query harus dibatasi pada turnamen yang published.
- Storage harus membatasi akses file privat.
- Realtime harus mengikuti kebijakan akses.
- Jangan pernah menggunakan Service Role Key pada frontend.

## 20. Struktur Folder Frontend

```text
src/
└── features/
    └── public-tournament/
        ├── components/
        │   ├── public-navbar.jsx
        │   ├── public-footer.jsx
        │   ├── tournament-hero.jsx
        │   ├── match-card.jsx
        │   ├── team-card.jsx
        │   ├── standings-table.jsx
        │   ├── match-timeline.jsx
        │   └── tournament-stat-card.jsx
        ├── hooks/
        │   ├── use-public-tournament.js
        │   ├── use-public-teams.js
        │   ├── use-public-matches.js
        │   ├── use-public-standings.js
        │   └── use-public-statistics.js
        ├── services/
        │   ├── public-tournament.service.js
        │   ├── public-team.service.js
        │   ├── public-match.service.js
        │   └── public-statistics.service.js
        ├── pages/
        │   ├── public-home-page.jsx
        │   ├── public-about-page.jsx
        │   ├── public-teams-page.jsx
        │   ├── public-team-detail-page.jsx
        │   ├── public-players-page.jsx
        │   ├── public-player-detail-page.jsx
        │   ├── public-competition-page.jsx
        │   ├── public-standings-page.jsx
        │   ├── public-matches-page.jsx
        │   ├── public-match-detail-page.jsx
        │   └── public-statistics-page.jsx
        └── utils/
            ├── public-formatters.js
            └── public-route-helpers.js
```

File dapat dibagi lebih lanjut jika tanggung jawabnya bertambah.

Jangan membuat satu file yang menangani seluruh halaman publik.

## 21. Testing

### Public Access

- [ ] Website dapat dibuka tanpa login.
- [ ] Subdomain mengarah ke turnamen yang benar.
- [ ] Turnamen unpublished tidak dapat diakses.
- [ ] Subdomain tidak dikenal menampilkan 404.
- [ ] Data antar-turnamen tidak tercampur.

### Public Information

- [ ] Informasi turnamen tampil benar.
- [ ] Tim tampil sesuai status publikasi.
- [ ] Data pemain mengikuti aturan privasi.
- [ ] Jadwal pertandingan tampil benar.
- [ ] Hasil pending tidak tampil sebagai hasil resmi.
- [ ] Klasemen sesuai Competition Engine.
- [ ] Statistik sesuai match events.

### Security

- [ ] Public visitor tidak dapat menulis data.
- [ ] Data pribadi tidak terekspos.
- [ ] Public query hanya mengambil data yang diperlukan.
- [ ] Realtime tidak membocorkan data internal.
- [ ] Service Role Key tidak terdapat di bundle frontend.

### Performance and SEO

- [ ] Website responsif.
- [ ] Gambar dioptimalkan.
- [ ] Halaman memiliki metadata.
- [ ] Canonical URL benar.
- [ ] Halaman dapat digunakan pada koneksi internet terbatas.

## 22. Acceptance Criteria

Public Tournament Module dinyatakan selesai apabila:

- Setiap turnamen dapat memiliki subdomain.
- Pengunjung dapat membuka website tanpa login.
- Informasi turnamen tampil sesuai konfigurasi.
- Tim dan pemain dapat ditampilkan secara aman.
- Jadwal dan hasil dapat dibaca.
- Klasemen sesuai Competition Engine.
- Statistik menggunakan data valid.
- Halaman responsif.
- Data privat terlindungi.
- Realtime dapat berjalan dengan aman.
- SEO dasar tersedia.

## 23. Panduan untuk AI Coding Agent

Sebelum mengerjakan modul:

1. Baca `00-PROJECT-MASTER.md`.
2. Baca dokumen ini.
3. Baca `05-DATABASE-DESIGN.md`.
4. Baca `07-MULTI-TENANCY-SECURITY.md`.
5. Baca `08-UI-UX-GUIDELINES.md`.
6. Baca `09-ROUTING-AND-PUBLIC-PAGES.md`.
7. Baca `13-COMPETITION-ENGINE.md` jika menyentuh klasemen atau bracket.
8. Baca `14-MATCH-CENTER.md` jika menyentuh pertandingan.
9. Periksa source file dan dependency langsung yang relevan.

Aturan wajib:

- Jangan membuat akses tulis publik.
- Jangan menampilkan data privat.
- Jangan menganggap subdomain sebagai mekanisme keamanan.
- Jangan menghitung ulang klasemen dengan logika berbeda.
- Jangan menampilkan hasil pertandingan yang belum dikonfirmasi sebagai hasil resmi.
- Jangan membuat satu file terlalu panjang.
- Gunakan service dan komponen terpisah.
- Perbarui pengujian dan dokumentasi.

Jika kebutuhan SEO membutuhkan perubahan arsitektur rendering, catat sebagai keputusan teknis sebelum mengubah stack.

## 24. Definition of Done

Public Tournament Module dinyatakan selesai apabila:

- Website publik dapat diakses menggunakan subdomain.
- Semua halaman utama berfungsi.
- Data turnamen tampil sesuai izin publikasi.
- Klasemen dan statistik akurat.
- Realtime berjalan sesuai kebijakan.
- Keamanan data publik telah diuji.
- Tampilan responsif.
- SEO dasar tersedia.
- Dokumentasi dan changelog diperbarui.

---

**Dokumen terkait:**

- `00-PROJECT-MASTER.md`
- `05-DATABASE-DESIGN.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `08-UI-UX-GUIDELINES.md`
- `09-ROUTING-AND-PUBLIC-PAGES.md`
- `10-TOURNAMENT-MANAGEMENT.md`
- `13-COMPETITION-ENGINE.md`
- `14-MATCH-CENTER.md`
- `19-REALTIME-SYSTEM.md`
