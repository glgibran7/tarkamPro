# 18 — SUBSCRIPTION MANAGEMENT

**Project:** TarkamPro  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan spesifikasi Subscription Management TarkamPro.

Subscription Management merupakan sistem pengelolaan masa sewa layanan TarkamPro oleh Super Admin.

TarkamPro menggunakan model SaaS rental dengan pengelolaan masa sewa secara manual untuk MVP.

Super Admin bertanggung jawab untuk:

- Membuat masa sewa Organizer.
- Menentukan tanggal mulai.
- Menentukan tanggal berakhir.
- Mengaktifkan subscription.
- Memperpanjang masa sewa.
- Menangguhkan subscription.
- Membatalkan subscription.
- Melihat riwayat masa sewa.
- Memantau subscription yang mendekati kedaluwarsa.
- Mengelola status akses Organizer.

MVP tidak menggunakan payment gateway otomatis.

## 2. Prinsip Subscription

Sistem harus mengikuti prinsip berikut:

1. Setiap subscription terhubung dengan satu Organizer.
2. Super Admin menjadi pihak yang mengelola subscription.
3. Organizer tidak dapat mengaktifkan atau memperpanjang subscription sendiri.
4. Masa sewa ditentukan berdasarkan waktu yang tersimpan di database.
5. Subscription yang kedaluwarsa harus membatasi akses operasional.
6. Data Organizer tidak dihapus ketika masa sewa berakhir.
7. Riwayat subscription harus tetap tersedia.
8. Status akun Organizer dan subscription harus dipisahkan.
9. Seluruh perubahan subscription harus tercatat.
10. Backend menjadi sumber kebenaran status akses.

## 3. Model Bisnis MVP

TarkamPro menggunakan model penyewaan manual.

Alur:

```text
Organizer Menghubungi TarkamPro
            |
            v
Super Admin Membuat Akun
            |
            v
Super Admin Menentukan Masa Sewa
            |
            v
Verifikasi Administratif
            |
            v
Subscription Diaktifkan
            |
            v
Organizer Menggunakan TarkamPro
            |
            v
Masa Sewa Mendekati Berakhir
            |
            v
Super Admin Memperpanjang
            |
            v
Organizer Melanjutkan Penggunaan
```

Pembayaran dilakukan di luar sistem.

Super Admin mencatat informasi administratif sesuai kebutuhan.

Tidak ada integrasi pembayaran otomatis pada MVP.

## 4. Subscription Data Model

Tabel utama:

`organizer_subscriptions`

Field konseptual:

| Field        | Tipe        | Keterangan          |
| ------------ | ----------- | ------------------- |
| id           | UUID        | Primary key         |
| organizer_id | UUID        | Relasi Organizer    |
| starts_at    | TIMESTAMPTZ | Awal masa sewa      |
| expires_at   | TIMESTAMPTZ | Akhir masa sewa     |
| status       | TEXT        | Status subscription |
| created_by   | UUID        | Super Admin pembuat |
| created_at   | TIMESTAMPTZ | Waktu dibuat        |
| updated_at   | TIMESTAMPTZ | Waktu diperbarui    |

Tambahan kolom harus melalui migration dan pembaruan dokumentasi database.

Gunakan UTC untuk penyimpanan waktu.

Tampilan tanggal mengikuti zona waktu pengguna atau zona waktu operasional yang ditetapkan aplikasi.

## 5. Subscription Status

Status subscription:

| Status    | Keterangan   |
| --------- | ------------ |
| pending   | Belum aktif  |
| active    | Aktif        |
| expired   | Kedaluwarsa  |
| suspended | Ditangguhkan |
| cancelled | Dibatalkan   |

### 5.1 Pending

Subscription dibuat tetapi belum aktif.

Ketentuan:

- Belum memberikan akses operasional.
- Menunggu aktivasi Super Admin.
- Tanggal mulai dan berakhir harus valid.

### 5.2 Active

Subscription telah diaktifkan.

Ketentuan:

- Waktu sekarang harus berada dalam periode subscription.
- Organizer harus memiliki status akun aktif.
- Subscription tidak boleh suspended atau cancelled.

### 5.3 Expired

Masa sewa telah berakhir.

Ketentuan:

- Organizer tidak dapat melakukan operasi pengelolaan.
- Data tetap disimpan.
- Riwayat tetap tersedia.
- Super Admin dapat membuat perpanjangan atau masa sewa baru sesuai kebijakan.

### 5.4 Suspended

Subscription ditangguhkan oleh Super Admin.

Ketentuan:

- Akses operasional diblokir.
- Data tetap disimpan.
- Status penangguhan harus memiliki alasan administratif.
- Super Admin dapat mengaktifkan kembali jika memenuhi kebijakan.

### 5.5 Cancelled

Subscription dibatalkan.

Ketentuan:

- Tidak memberikan akses.
- Tidak dapat diaktifkan kembali dengan mengubah tanggal secara sembarangan.
- Jika Organizer menyewa kembali, gunakan subscription baru atau prosedur perpanjangan yang ditentukan.

## 6. Access Calculation

Status akses tidak boleh hanya bergantung pada kolom `status`.

Backend harus memeriksa:

- Status akun Organizer.
- Status subscription.
- Waktu mulai.
- Waktu kedaluwarsa.
- Keanggotaan pengguna pada Organizer.

Aturan akses:

```text
ALLOW ORGANIZER ACCESS IF:

Organizer Account = active
AND Membership = valid
AND Subscription Status = active
AND Current Time >= starts_at
AND Current Time < expires_at
```

Jika salah satu kondisi tidak terpenuhi, operasi operasional ditolak.

Gunakan waktu database sebagai acuan utama.

Jangan mempercayai waktu perangkat pengguna.

## 7. Subscription Creation

Super Admin dapat membuat subscription untuk Organizer.

### 7.1 Input

- Organizer.
- Tanggal mulai.
- Tanggal berakhir.
- Status awal.
- Catatan administratif jika diperlukan.

### 7.2 Validation

Sistem harus memastikan:

- Organizer tersedia.
- Organizer tidak dalam status yang melarang aktivasi.
- Tanggal mulai valid.
- Tanggal berakhir setelah tanggal mulai.
- Tidak ada konflik subscription yang melanggar aturan akses.
- Super Admin memiliki kewenangan.

### 7.3 Process

1. Super Admin memilih Organizer.
2. Mengisi tanggal masa sewa.
3. Backend memvalidasi data.
4. Database menyimpan subscription.
5. Sistem mencatat audit log.
6. Status akses Organizer dihitung ulang.

Pembuatan subscription dan perubahan status terkait harus menggunakan operasi backend yang konsisten.

## 8. Subscription Renewal

Perpanjangan masa sewa dilakukan oleh Super Admin.

### 8.1 Aturan Perpanjangan

Jika subscription masih aktif:

- Perpanjangan dihitung dari tanggal berakhir sebelumnya secara default.
- Masa sewa baru tidak boleh mengurangi periode yang sudah dibayar.
- Tanggal akhir harus lebih besar dari tanggal sebelumnya.

Jika subscription sudah expired:

- Perpanjangan dapat dihitung dari tanggal aktivasi baru.
- Super Admin dapat menentukan tanggal mulai baru.
- Masa kedaluwarsa lama tidak boleh diubah tanpa catatan.

Jika subscription suspended:

- Super Admin harus menentukan apakah penangguhan dicabut atau masa sewa baru dibuat.
- Sistem tidak boleh otomatis memberikan akses hanya karena tanggal kedaluwarsa masih di masa depan.

### 8.2 Renewal History

Setiap perpanjangan harus memiliki histori.

Informasi histori:

- Subscription.
- Tanggal akhir sebelumnya.
- Tanggal akhir baru.
- Waktu perubahan.
- Super Admin yang melakukan perubahan.
- Alasan perubahan.
- Catatan administratif.

Riwayat harus dapat ditelusuri.

### 8.3 Concurrency

Perubahan subscription harus dilakukan secara atomik.

Jika dua permintaan perpanjangan terjadi bersamaan, sistem tidak boleh kehilangan salah satu perubahan atau menghasilkan masa sewa yang tidak konsisten.

Gunakan transaksi database dan penguncian data yang sesuai.

## 9. Expiration Management

Sistem harus dapat mendeteksi subscription yang mendekati kedaluwarsa dan yang telah berakhir.

### 9.1 Expiring Soon

Subscription dapat ditandai sebagai mendekati kedaluwarsa.

Untuk MVP, gunakan ambang awal:

- 7 hari sebelum berakhir.
- 3 hari sebelum berakhir.
- 1 hari sebelum berakhir.

Nilai tersebut merupakan konfigurasi awal dan dapat disesuaikan.

### 9.2 Expired Detection

Sistem harus memeriksa:

`expires_at <= current_database_time`

Jika kondisi terpenuhi, subscription tidak lagi memberikan akses operasional.

Jangan bergantung pada cron job untuk memblokir akses.

Cron atau scheduled task hanya diperlukan untuk memperbarui status administratif, membuat notifikasi, atau menjalankan proses pemeliharaan.

### 9.3 Expiration Notification

MVP dapat menampilkan notifikasi pada dashboard Super Admin.

Informasi:

- Nama Organizer.
- Tanggal kedaluwarsa.
- Sisa waktu.
- Status subscription.

Notifikasi kepada Organizer melalui email atau WhatsApp dapat dikembangkan kemudian.

## 10. Suspension Management

Super Admin dapat menangguhkan subscription.

### 10.1 Suspension Reasons

Contoh alasan:

- Permintaan Organizer.
- Masalah administratif.
- Pelanggaran ketentuan penggunaan.
- Masalah keamanan.
- Keputusan pengelola platform.

Alasan penangguhan wajib dicatat.

### 10.2 Suspension Process

1. Super Admin membuka detail subscription.
2. Memilih Suspend.
3. Mengisi alasan.
4. Sistem menampilkan konfirmasi.
5. Backend memvalidasi kewenangan.
6. Status subscription diubah.
7. Audit log dibuat.
8. Akses operasional diblokir.

### 10.3 Reactivation

Super Admin dapat mengaktifkan kembali subscription yang ditangguhkan jika:

- Alasan penangguhan telah diselesaikan.
- Masa sewa masih berlaku.
- Akun Organizer aktif.
- Status subscription memenuhi syarat.

Jika masa sewa sudah berakhir, Super Admin harus melakukan perpanjangan atau membuat masa sewa baru.

## 11. Account Status vs Subscription Status

Kedua status harus dikelola secara terpisah.

### Organizer Account Status

- active.
- suspended.
- archived.

### Subscription Status

- pending.
- active.
- expired.
- suspended.
- cancelled.

Contoh kondisi:

| Account   | Subscription             | Akses     |
| --------- | ------------------------ | --------- |
| active    | active dan belum expired | Diizinkan |
| active    | expired                  | Ditolak   |
| active    | suspended                | Ditolak   |
| suspended | active                   | Ditolak   |
| archived  | active                   | Ditolak   |
| active    | pending                  | Ditolak   |
| active    | cancelled                | Ditolak   |

Status akses merupakan hasil evaluasi beberapa kondisi, bukan satu kolom tunggal.

## 12. Subscription Dashboard

Super Admin Dashboard harus menampilkan:

- Total subscription.
- Active subscription.
- Pending subscription.
- Expired subscription.
- Suspended subscription.
- Expiring soon.
- Organizer tanpa subscription aktif.

### 12.1 Subscription Table

Kolom:

| Kolom      | Keterangan          |
| ---------- | ------------------- |
| Organizer  | Nama Organizer      |
| Status     | Status subscription |
| Starts At  | Tanggal mulai       |
| Expires At | Tanggal berakhir    |
| Remaining  | Sisa masa sewa      |
| Created By | Super Admin         |
| Actions    | Tindakan            |

Fitur:

- Search.
- Filter.
- Sort.
- Pagination.
- Detail subscription.
- Renewal history.

## 13. Organizer Experience

Organizer dapat melihat informasi subscription miliknya.

Informasi:

- Status layanan.
- Tanggal mulai.
- Tanggal berakhir.
- Sisa masa sewa.
- Pemberitahuan mendekati kedaluwarsa.
- Informasi kontak pengelola TarkamPro.

Organizer tidak dapat:

- Mengubah tanggal berakhir.
- Mengubah status subscription.
- Mengaktifkan subscription sendiri.
- Menghapus riwayat masa sewa.

Jika subscription expired, tampilkan halaman pemberitahuan yang jelas dan informasi untuk menghubungi pengelola TarkamPro.

## 14. Public Tournament Policy

Berakhirnya subscription tidak otomatis menghapus data publik.

Kebijakan awal:

- Data turnamen tetap tersimpan.
- Data historis tetap tersedia.
- Website publik yang sudah dipublikasikan dapat tetap dibaca.
- Akses pengelolaan Organizer diblokir.
- Super Admin dapat menonaktifkan publikasi secara terpisah jika diperlukan.

Kebijakan publikasi harus mempertimbangkan keamanan, permintaan Organizer, dan ketentuan layanan.

Jangan menggabungkan status subscription dengan status publikasi turnamen.

## 15. Audit and History

Semua tindakan penting wajib dicatat.

Aktivitas:

- Subscription dibuat.
- Subscription diaktifkan.
- Subscription diperpanjang.
- Subscription ditangguhkan.
- Subscription diaktifkan kembali.
- Subscription dibatalkan.
- Perubahan tanggal.
- Perubahan catatan administratif.

Informasi audit minimal:

- Actor.
- Organizer.
- Subscription.
- Action.
- Timestamp.
- Data sebelum perubahan jika relevan.
- Data sesudah perubahan jika relevan.
- Reason.

Gunakan `audit_logs` sesuai desain database.

Jika diperlukan tabel histori khusus, tambahkan melalui migration setelah desainnya ditinjau.

Jangan mengandalkan hanya kolom `updated_at` untuk menyimpan histori perubahan.

## 16. Security Requirements

- Hanya Super Admin yang dapat mengelola subscription.
- Organizer hanya dapat membaca subscription miliknya.
- Public visitor tidak dapat membaca data subscription.
- Backend memvalidasi role.
- RLS harus diterapkan.
- Perubahan subscription harus menggunakan backend tepercaya.
- Service Role Key tidak boleh berada di frontend.
- Semua perubahan harus tercatat.
- Validasi tanggal harus dilakukan di backend.
- Operasi perpanjangan harus atomik.
- Jangan mengizinkan manipulasi tanggal melalui request frontend.

Jika Edge Function menggunakan Service Role, fungsi tersebut wajib memvalidasi identitas dan kewenangan pengguna pemanggil secara eksplisit.

## 17. Backend Logic

Operasi subscription sebaiknya dipisahkan berdasarkan tanggung jawab.

Fungsi konseptual:

```text
createSubscription()
activateSubscription()
renewSubscription()
suspendSubscription()
reactivateSubscription()
cancelSubscription()
getSubscriptionStatus()
getSubscriptionHistory()
getExpiringSubscriptions()
```

Validasi akses Organizer:

```text
checkOrganizerAccess()
```

Operasi yang mengubah beberapa tabel harus menggunakan transaksi database.

Jangan membuat frontend sebagai sumber kebenaran perhitungan subscription.

## 18. Struktur Folder

```text
src/
└── features/
    └── subscriptions/
        ├── components/
        │   ├── subscription-card.jsx
        │   ├── subscription-table.jsx
        │   ├── subscription-form.jsx
        │   ├── subscription-status-badge.jsx
        │   ├── renewal-dialog.jsx
        │   └── suspension-dialog.jsx
        ├── hooks/
        │   ├── use-subscriptions.js
        │   ├── use-subscription-detail.js
        │   └── use-subscription-history.js
        ├── schemas/
        │   └── subscription.schema.js
        ├── services/
        │   ├── subscription.service.js
        │   └── subscription-admin.service.js
        ├── utils/
        │   └── subscription-date.js
        └── pages/
            ├── subscriptions-page.jsx
            └── subscription-detail-page.jsx
```

Operasi sensitif tetap dijalankan melalui backend atau Edge Function.

## 19. Error Handling

| Kondisi                      | Perilaku                                    |
| ---------------------------- | ------------------------------------------- |
| Organizer tidak ditemukan    | Tolak operasi                               |
| Subscription tidak ditemukan | Tampilkan not found                         |
| Tanggal tidak valid          | Tampilkan validasi                          |
| Masa sewa sudah berakhir     | Minta perpanjangan atau masa sewa baru      |
| Subscription suspended       | Tolak akses                                 |
| Tidak memiliki hak akses     | Tolak operasi                               |
| Perpanjangan gagal           | Jangan ubah data sebagian                   |
| Request bersamaan            | Tangani dengan transaksi                    |
| Database tidak tersedia      | Tampilkan error dan pertahankan konsistensi |

Pesan error tidak boleh membocorkan struktur internal database.

## 20. Testing

### Subscription Creation

- [ ] Super Admin dapat membuat subscription.
- [ ] Organizer yang tidak valid ditolak.
- [ ] Rentang tanggal tidak valid ditolak.
- [ ] Organizer tidak memperoleh akses sebelum aktivasi.

### Renewal

- [ ] Subscription aktif dapat diperpanjang.
- [ ] Subscription expired dapat memperoleh masa sewa baru.
- [ ] Tanggal sebelumnya tetap tercatat.
- [ ] Riwayat perpanjangan tersimpan.
- [ ] Permintaan bersamaan tidak menyebabkan inkonsistensi.

### Expiration

- [ ] Subscription mendekati kedaluwarsa terdeteksi.
- [ ] Subscription expired tidak memberikan akses.
- [ ] Perhitungan menggunakan waktu database.
- [ ] Data Organizer tetap tersimpan.

### Suspension

- [ ] Subscription dapat ditangguhkan.
- [ ] Alasan penangguhan wajib dicatat.
- [ ] Subscription suspended memblokir akses.
- [ ] Reactivation mengikuti validasi.

### Security

- [ ] Organizer tidak dapat mengubah subscription.
- [ ] Organizer tidak dapat membaca subscription Organizer lain.
- [ ] Public visitor tidak dapat membaca data subscription.
- [ ] Service Role Key tidak terekspos.
- [ ] Semua perubahan tercatat dalam audit log.

## 21. Acceptance Criteria

Subscription Management dinyatakan selesai apabila:

- Super Admin dapat membuat subscription.
- Masa sewa dapat diaktifkan.
- Masa sewa dapat diperpanjang.
- Masa sewa dapat ditangguhkan.
- Masa sewa dapat diaktifkan kembali.
- Masa sewa dapat dibatalkan.
- Expiration detection berjalan.
- Organizer memperoleh informasi masa sewa.
- Akses operasional dibatasi berdasarkan status yang benar.
- Histori perubahan tersimpan.
- Tidak ada penghapusan data akibat kedaluwarsa.
- Keamanan dan konsistensi telah diuji.

## 22. Panduan untuk AI Coding Agent

Sebelum mengerjakan modul:

1. Baca `00-PROJECT-MASTER.md`.
2. Baca dokumen ini.
3. Baca `05-DATABASE-DESIGN.md`.
4. Baca `06-AUTHENTICATION-AUTHORIZATION.md`.
5. Baca `07-MULTI-TENANCY-SECURITY.md`.
6. Baca `15-SUPER-ADMIN-MODULE.md`.
7. Periksa migration dan service subscription yang relevan.

Aturan wajib:

- Jangan menaruh logika akses hanya di frontend.
- Jangan menghapus data setelah masa sewa berakhir.
- Jangan menyamakan status akun dan subscription.
- Jangan mengubah histori tanpa audit.
- Jangan menggunakan waktu perangkat sebagai sumber kebenaran.
- Jangan membuat sistem pembayaran otomatis pada MVP.
- Jangan membuat satu file terlalu panjang.
- Jangan membuat tabel baru tanpa migration dan pembaruan dokumentasi.
- Pastikan seluruh operasi sensitif dijalankan di backend tepercaya.

Setiap perubahan harus disertai pengujian dan pembaruan dokumentasi.

## 23. Definition of Done

Subscription Management dinyatakan selesai apabila:

- Sistem masa sewa berfungsi.
- Perpanjangan berjalan dengan benar.
- Expiration detection berjalan.
- Suspension dan reactivation berjalan.
- Access guard terintegrasi.
- Riwayat subscription tersimpan.
- Audit log berjalan.
- Tidak ada kebocoran data antar-Organizer.
- Semua skenario penting telah diuji.
- Dokumentasi dan changelog diperbarui.

---

**Dokumen terkait:**

- `00-PROJECT-MASTER.md`
- `05-DATABASE-DESIGN.md`
- `06-AUTHENTICATION-AUTHORIZATION.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `15-SUPER-ADMIN-MODULE.md`
- `16-ORGANIZER-MODULE.md`
- `19-REALTIME-SYSTEM.md`
