# TARKAMPRO — PROJECT OVERVIEW

**Document:** 01-PROJECT-OVERVIEW.md  
**Project:** TarkamPro  
**Version:** 1.0  
**Status:** Approved for Planning

---

## 1. Product Description

TarkamPro adalah platform SaaS untuk pengelolaan turnamen sepak bola lokal, khususnya kompetisi antardesa, tarkam, dan turnamen independen di Indonesia.

Platform memungkinkan penyelenggara mengelola kompetisi melalui dashboard digital tanpa harus menggunakan banyak aplikasi terpisah.

TarkamPro menyediakan:

- Manajemen turnamen.
- Manajemen tim.
- Manajemen pemain.
- Pendaftaran dan perubahan roster.
- Pengaturan format kompetisi.
- Pembuatan jadwal pertandingan.
- Input hasil pertandingan.
- Pengelolaan DSP.
- Klasemen otomatis.
- Bracket pertandingan.
- Statistik pemain dan tim.
- Halaman publik turnamen.

TarkamPro menggunakan model bisnis berlangganan atau penyewaan akun kepada penyelenggara.

## 2. Problem Statement

Pengelolaan turnamen lokal sering menghadapi masalah:

1. Data peserta tersebar di berbagai dokumen.
2. Pembuatan jadwal dilakukan secara manual.
3. Perhitungan klasemen rawan kesalahan.
4. Perubahan jadwal sulit diinformasikan.
5. Riwayat hasil pertandingan tidak tersimpan dengan baik.
6. Data pemain dan susunan pemain sulit dikontrol.
7. Informasi turnamen tidak tersedia dalam satu halaman publik.

TarkamPro bertujuan menyelesaikan masalah tersebut melalui satu sistem terintegrasi.

## 3. Target Users

### 3.1 Platform Owner

Pemilik dan pengelola layanan TarkamPro.

Kebutuhan:

- Mengelola penyelenggara.
- Mengelola masa sewa.
- Mengontrol status akun.
- Memantau penggunaan platform.

### 3.2 Tournament Organizer

Panitia atau penyelenggara turnamen sepak bola.

Kebutuhan:

- Membuat turnamen.
- Mengatur peserta.
- Mengatur pemain.
- Membuat kompetisi.
- Mengelola pertandingan.
- Mempublikasikan informasi turnamen.

### 3.3 Support Staff

Petugas yang membantu penyelenggara mengoperasikan turnamen.

Ruang lingkup hak akses staf dapat dikembangkan setelah sistem role organizer ditentukan.

### 3.4 Public Visitor

Penonton, peserta, dan masyarakat umum yang ingin melihat informasi turnamen.

Kebutuhan:

- Melihat jadwal.
- Melihat hasil.
- Melihat klasemen.
- Melihat statistik.
- Melihat informasi tim dan pemain.

## 4. Product Structure

TarkamPro memiliki tiga area utama.

### 4.1 Super Admin Panel

Area khusus pemilik platform.

Fitur:

- Dashboard.
- Organizer Management.
- Subscription Management.
- Tournament Monitoring.
- Account Status Management.
- Rental History.

### 4.2 Organizer Dashboard

Area khusus penyelenggara.

Fitur:

- Dashboard.
- Tournament Management.
- Team Management.
- Player Management.
- Roster Management.
- Competition Management.
- Match Center.
- Standings.
- Statistics.
- Public Page Settings.

### 4.3 Public Tournament Website

Halaman yang dapat diakses tanpa login.

Fitur:

- Tournament Overview.
- Tournament Information.
- Teams.
- Players.
- Fixtures.
- Results.
- Standings.
- Knockout Bracket.
- Statistics.
- Top Scorers.
- Champion Information.

## 5. Organizer and Tournament Relationship

Ketentuan:

- Satu akun organizer dapat mengelola banyak turnamen.
- Setiap turnamen dimiliki oleh satu organizer.
- Setiap tim terdaftar pada satu turnamen.
- Pemain terdaftar dalam konteks satu turnamen dan satu tim.
- Data antarorganizer harus terisolasi.
- Turnamen yang berbeda tidak boleh berbagi data kompetisi secara tidak sengaja.

## 6. Tournament Lifecycle

Siklus turnamen:

1. Draft
2. Registration
3. Preparation
4. Ongoing
5. Completed
6. Archived

Penjelasan:

**Draft:** Turnamen sedang dibuat dan belum dibuka.

**Registration:** Pendaftaran tim dan pemain berlangsung.

**Preparation:** Data peserta dan konfigurasi kompetisi dipersiapkan.

**Ongoing:** Pertandingan sedang berlangsung.

**Completed:** Seluruh kompetisi telah selesai.

**Archived:** Turnamen disimpan sebagai arsip.

Perubahan status harus mengikuti validasi dan aturan transisi yang ditetapkan pada modul tournament management.

## 7. Supported Competition Formats

### Group Stage

Tim dibagi ke dalam grup dan bermain menggunakan sistem round robin.

### Knockout

Tim bertanding dalam sistem gugur.

### League

Semua tim bertanding dalam format liga.

### Group Stage + Knockout

Babak grup dilanjutkan dengan babak gugur.

### Home & Away

Pertandingan dimainkan dalam dua leg dengan kandang dan tandang.

Setiap format memiliki aturan penjadwalan, perhitungan poin, dan penentuan kelolosan tersendiri.

Detail implementasi berada pada `13-COMPETITION-ENGINE.md`.

## 8. Business Model

TarkamPro menggunakan model penyewaan akun organizer.

Ketentuan awal:

- Akun organizer dibuat oleh Super Admin.
- Masa sewa ditentukan oleh Super Admin.
- Status langganan dikelola secara manual.
- Organizer tidak dapat membuat akun organizer lain.
- Masa sewa dapat diperpanjang oleh Super Admin.
- Akun dapat dinonaktifkan ketika masa sewa berakhir atau terjadi pelanggaran.

Pembayaran otomatis dan payment gateway bukan bagian dari tahap awal.

## 9. Public Access Model

Setiap turnamen dapat memiliki halaman publik.

Contoh konsep alamat:

`https://nama-turnamen.domain.com`

Ketentuan:

- Halaman publik tidak memerlukan login.
- Hanya data yang diizinkan untuk publik yang boleh ditampilkan.
- Data internal organizer tidak boleh terekspos.
- Setiap turnamen memiliki identitas publik yang unik.
- Status publikasi dapat dikontrol organizer.

Teknis routing dan subdomain mengikuti `09-ROUTING-AND-PUBLIC-PAGES.md`.

## 10. MVP Scope

Fitur MVP yang wajib tersedia:

1. Login Super Admin.
2. Pembuatan akun organizer manual.
3. Pengaturan masa sewa organizer.
4. Login organizer.
5. Dashboard organizer.
6. Pembuatan dan pengelolaan turnamen.
7. Pengelolaan tim.
8. Pengelolaan pemain.
9. Aturan roster dan DSP.
10. Pengaturan format kompetisi.
11. Pembuatan jadwal.
12. Input hasil pertandingan.
13. Klasemen.
14. Halaman publik turnamen.

## 11. Out of Scope for Initial MVP

Fitur berikut tidak menjadi prioritas tahap awal:

- Payment gateway otomatis.
- Aplikasi Android dan iOS.
- Live streaming pertandingan.
- Integrasi penyedia statistik eksternal.
- Sistem tiket penonton.
- Marketplace pemain.
- Transfer pemain antarorganizer.
- Sistem wasit dan perangkat pertandingan yang kompleks.

Fitur dapat dipertimbangkan pada pengembangan berikutnya.

## 12. Success Criteria

MVP dianggap berhasil apabila:

- Super Admin dapat membuat dan mengelola organizer.
- Organizer dapat mengelola beberapa turnamen.
- Data antarorganizer benar-benar terisolasi.
- Tim dan pemain dapat dikelola dengan aturan roster.
- DSP pertandingan resmi tersimpan dan terkunci.
- Format kompetisi dapat dijalankan sesuai aturan.
- Hasil pertandingan memperbarui klasemen dengan benar.
- Halaman publik dapat menampilkan informasi turnamen.
- Aplikasi dapat digunakan pada desktop dan smartphone.

## 13. Related Documents

- `00-PROJECT-MASTER.md`
- `02-TECH-STACK.md`
- `03-ARCHITECTURE.md`
- `05-DATABASE-DESIGN.md`
- `10-TOURNAMENT-MANAGEMENT.md`
- `12-ROSTER-REGISTRATION-RULES.md`
- `13-COMPETITION-ENGINE.md`
- `17-PUBLIC-TOURNAMENT-MODULE.md`
