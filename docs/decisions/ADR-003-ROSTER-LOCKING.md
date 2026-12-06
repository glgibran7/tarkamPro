# ADR-003 — ROSTER LOCKING AND OFFICIAL MATCH SQUAD

**Project:** TarkamPro  
**Status:** Accepted  
**Date:** 2026-12-06  
**Decision Owner:** Project Owner  
**Version:** 1.0  
**Related Documents:** `05-DATABASE-DESIGN.md`, `11-TEAM-AND-PLAYER-MANAGEMENT.md`, `12-ROSTER-REGISTRATION-RULES.md`, `14-MATCH-CENTER.md`

---

## 1. Context

TarkamPro menyediakan sistem pengelolaan pemain dan roster untuk turnamen sepak bola.

Setiap turnamen memiliki ketentuan jumlah pemain yang dapat didaftarkan oleh setiap tim.

Organizer dapat menentukan:

- Jumlah minimum pemain per tim.
- Jumlah maksimum pemain per tim.
- Apakah penambahan pemain pada babak berikutnya diperbolehkan.
- Periode pendaftaran pemain.
- Aturan penguncian susunan pemain pertandingan.

Sistem harus menjaga agar perubahan roster tidak mengubah catatan pertandingan yang sudah berlangsung.

Contoh permasalahan yang harus dicegah:

1. Pemain dihapus dari roster setelah pernah bermain.
2. Nama pemain pada DSP pertandingan lama berubah karena data profil diedit.
3. Nomor punggung dalam pertandingan lama berubah setelah nomor pemain diperbarui.
4. Pemain dari tim yang sudah gugur dipindahkan ke tim lain.
5. Jumlah pemain melampaui batas akibat beberapa proses pendaftaran bersamaan.
6. DSP yang telah disahkan masih dapat diedit tanpa prosedur koreksi.

Karena itu, diperlukan aturan konsisten untuk mengelola roster dan mengunci DSP resmi.

## 2. Decision

TarkamPro menerapkan prinsip:

**Roster Membership History + Snapshot-Based Official DSP + Database-Level Validation.**

Artinya:

- Keanggotaan pemain dalam roster memiliki riwayat.
- Pemain tidak dihapus secara fisik jika sudah memiliki riwayat pertandingan resmi.
- DSP menyimpan snapshot identitas pemain saat pertandingan disahkan.
- DSP resmi tidak dapat diedit atau dihapus melalui operasi normal.
- Validasi batas roster dilakukan di backend dan database.
- Penambahan pemain mengikuti konfigurasi dan periode pendaftaran turnamen.

## 3. Roster Configuration

Setiap turnamen memiliki konfigurasi:

| Field                    | Fungsi                                              |
| ------------------------ | --------------------------------------------------- |
| `min_players_per_team`   | Jumlah minimum pemain                               |
| `max_players_per_team`   | Jumlah maksimum pemain                              |
| `allow_roster_additions` | Mengizinkan penambahan pemain pada babak berikutnya |

Konfigurasi tersebut disimpan pada data turnamen.

### 3.1 Minimum Players

Batas minimum digunakan pada checkpoint validasi yang ditentukan, seperti:

- Pengajuan roster resmi.
- Persiapan turnamen.
- Validasi kesiapan tim sebelum kompetisi.

Batas minimum tidak harus dipaksakan setiap saat.

Contohnya, pemain yang cedera atau tidak aktif dapat mengurangi jumlah roster sementara tanpa langsung membuat seluruh operasi administratif gagal.

### 3.2 Maximum Players

Batas maksimum wajib dipenuhi setiap kali pemain baru ditambahkan atau status keanggotaan berubah menjadi aktif.

Jumlah pemain aktif tidak boleh melebihi konfigurasi turnamen.

Validasi harus dilakukan pada backend/database, bukan hanya frontend.

### 3.3 Later-Round Additions

Jika `allow_roster_additions = false`, penambahan pemain setelah periode pendaftaran awal ditutup tidak diperbolehkan.

Jika `allow_roster_additions = true`, penambahan hanya dapat dilakukan jika:

- Tim belum gugur.
- Babak yang bersangkutan mengizinkan pendaftaran.
- Periode pendaftaran masih terbuka.
- Kuota roster masih tersedia.
- Pemain memenuhi seluruh aturan kelayakan.
- Tidak terdapat konflik keanggotaan pemain.

Pengaturan ini tidak otomatis membuka transfer antar-tim.

## 4. Roster Membership History

Keanggotaan pemain tidak disimpan hanya sebagai `team_id` pada tabel players.

TarkamPro menggunakan tabel:

`team_roster_memberships`

Tabel tersebut mencatat hubungan pemain dengan tim dalam turnamen.

### 4.1 Membership Status

Status yang digunakan:

| Status     | Keterangan           |
| ---------- | -------------------- |
| `pending`  | Menunggu persetujuan |
| `active`   | Terdaftar aktif      |
| `released` | Keanggotaan berakhir |
| `rejected` | Pendaftaran ditolak  |

Riwayat perubahan harus dipertahankan.

### 4.2 No Physical Deletion

Pemain atau membership tidak boleh dihapus secara fisik jika telah menjadi bagian dari DSP pertandingan resmi.

Jika pemain tidak lagi terdaftar:

- Ubah status membership sesuai kondisi.
- Catat tanggal dan alasan perubahan jika relevan.
- Pertahankan hubungan dengan riwayat pertandingan.
- Jangan menghapus snapshot DSP.

### 4.3 Membership Uniqueness

Satu pemain tidak boleh memiliki lebih dari satu membership aktif yang bertentangan dalam turnamen yang sama.

Database harus mencegah kondisi tersebut menggunakan constraint atau mekanisme validasi yang sesuai.

## 5. Player Transfer Restrictions

### 5.1 Eliminated Team

Pemain dari tim yang telah dinyatakan gugur tidak boleh dipindahkan ke tim lain dalam turnamen yang sama.

Sistem harus memeriksa status tim asal sebelum menerima perubahan keanggotaan.

### 5.2 Other Transfers

Aturan transfer selain kasus tim gugur belum ditetapkan secara lengkap.

Keputusan default untuk MVP adalah:

**Transfer antar-tim dalam turnamen tidak diperbolehkan kecuali ada kebijakan eksplisit yang disetujui Project Owner dan dikonfigurasi dengan aman.**

### 5.3 Historical Membership

Jika perubahan keanggotaan diizinkan pada masa mendatang, sistem harus mempertahankan:

- Tim asal.
- Tim tujuan.
- Waktu perubahan.
- Alasan perubahan.
- Pengguna yang melakukan perubahan.
- Persetujuan yang diperlukan.

Riwayat tidak boleh ditimpa.

## 6. Official DSP Snapshot

DSP merupakan daftar susunan pemain untuk pertandingan.

TarkamPro harus membedakan DSP draft dan DSP resmi.

### 6.1 DSP Draft

DSP draft dapat diedit oleh pengguna yang memiliki izin sebelum disahkan.

Draft dapat berisi:

- Starting players.
- Substitute players.
- Nomor punggung.
- Posisi pemain.
- Informasi pertandingan yang diperlukan.

Data draft masih mengikuti validasi roster dan aturan pertandingan.

### 6.2 DSP Confirmation

Saat DSP disahkan, sistem membuat snapshot identitas pemain.

Snapshot minimal mencakup:

- Player ID sebagai referensi historis.
- Nama pemain saat DSP disahkan.
- Nomor punggung saat DSP disahkan.
- Posisi pemain jika diperlukan.
- Status sebagai pemain inti atau cadangan.
- Identitas tim.
- Identitas pertandingan.

Snapshot tidak boleh bergantung pada tampilan data profil pemain saat ini.

### 6.3 Official DSP Lock

Setelah DSP dikonfirmasi:

- Daftar pemain tidak dapat diedit melalui operasi normal.
- Pemain tidak dapat dihapus dari DSP resmi.
- Nomor punggung historis tidak berubah.
- Nama historis tidak berubah.
- Perubahan profil pemain tidak mengubah snapshot.
- Perubahan roster tidak mengubah DSP pertandingan lama.

DSP resmi hanya dapat diperbaiki melalui prosedur koreksi khusus yang diaudit, bukan dengan mengedit snapshot secara langsung.

### 6.4 Confirmation Timestamp

Sistem harus mencatat:

- `confirmed_at`
- `confirmed_by`
- Status konfirmasi.
- Riwayat perubahan status.

Waktu konfirmasi menggunakan waktu database sebagai sumber kebenaran.

## 7. Database-Level Enforcement

Validasi roster tidak boleh hanya dilakukan di React.

Backend dan database wajib memastikan:

1. Pemain terdaftar pada turnamen yang benar.
2. Pemain memenuhi syarat untuk tim.
3. Tim masih memenuhi syarat mengikuti kompetisi.
4. Jumlah pemain aktif tidak melampaui batas maksimum.
5. Penambahan pemain mengikuti periode pendaftaran.
6. Penambahan pemain mengikuti konfigurasi turnamen.
7. Tidak terjadi membership aktif yang bertentangan.
8. DSP resmi tidak dapat diubah melalui operasi normal.

### 7.1 Atomic Validation

Pendaftaran pemain harus menggunakan transaksi atau mekanisme database yang setara.

Validasi kuota harus dilakukan secara atomik untuk mencegah dua request bersamaan melewati batas maksimum.

Pendekatan yang dapat digunakan:

- Database function.
- Transaction.
- Row locking menggunakan `SELECT ... FOR UPDATE` pada record yang tepat.
- Constraint tambahan jika sesuai.

Jangan menggunakan pola berikut sebagai satu-satunya perlindungan:

1. Frontend membaca jumlah roster.
2. Frontend menghitung slot tersisa.
3. Frontend mengirim insert tanpa validasi ulang.

### 7.2 DSP Protection

Perlindungan DSP harus ditegakkan melalui kombinasi:

- RLS.
- Database function.
- Trigger atau mekanisme database yang sesuai.
- Pembatasan hak akses.
- Audit log.

RLS saja tidak otomatis menjamin snapshot immutable jika terdapat jalur backend dengan hak akses yang lebih tinggi.

## 8. Correction Policy

Koreksi data pertandingan resmi dapat diperlukan jika terjadi kesalahan administratif.

Namun, koreksi harus menggunakan prosedur khusus.

Prinsip koreksi:

- Tidak mengubah riwayat secara diam-diam.
- Mencatat nilai sebelum dan sesudah.
- Mencatat alasan koreksi.
- Mencatat pengguna yang menyetujui.
- Mencatat waktu koreksi.
- Menilai dampak terhadap hasil dan statistik pertandingan.
- Mempertahankan jejak data sebelumnya.

Rincian workflow koreksi hasil pertandingan mengikuti `14-MATCH-CENTER.md`.

Skema tabel khusus untuk koreksi DSP belum menjadi keputusan database tersendiri. Sebelum implementasi, desainnya harus ditinjau terhadap migration dan kebutuhan audit.

## 9. Audit Trail

Setiap operasi penting harus dicatat.

Contoh event:

- `roster_player_added`
- `roster_player_released`
- `roster_player_rejected`
- `roster_addition_approved`
- `roster_registration_closed`
- `dsp_submitted`
- `dsp_confirmed`
- `dsp_correction_requested`
- `dsp_correction_approved`

Informasi audit minimal:

- Actor ID.
- Organizer ID.
- Tournament ID.
- Entity type.
- Entity ID.
- Action.
- Timestamp.
- Alasan jika diperlukan.
- Metadata perubahan yang relevan.

Audit log tidak boleh dapat diubah secara bebas oleh organizer.

## 10. Application Workflow

### 10.1 Adding Player

Alur penambahan pemain:

1. Organizer membuka pengelolaan roster tim.
2. Organizer memilih pemain.
3. Frontend melakukan validasi awal.
4. Request dikirim ke service.
5. Backend memeriksa hak akses dan tenant.
6. Database memvalidasi aturan roster secara atomik.
7. Membership dibuat atau diaktifkan.
8. Audit event dicatat.
9. UI memperbarui data roster.

### 10.2 Confirming DSP

Alur pengesahan DSP:

1. Pengguna membuka detail pertandingan.
2. Pengguna menyusun DSP.
3. Sistem memeriksa pemain dan membership.
4. Sistem memvalidasi susunan pemain.
5. Pengguna mengonfirmasi DSP.
6. Backend memeriksa ulang seluruh aturan.
7. Database membuat snapshot pemain.
8. DSP berubah menjadi confirmed.
9. Data resmi dikunci.
10. Audit event dicatat.

Jika validasi gagal, DSP tidak boleh berubah menjadi confirmed.

## 11. Consequences

### Positive Consequences

- Riwayat pemain tetap terjaga.
- DSP pertandingan resmi konsisten.
- Perubahan profil tidak merusak catatan pertandingan.
- Batas roster tidak mudah dilewati.
- Transfer pemain lebih terkontrol.
- Audit perubahan lebih mudah dilakukan.
- Sistem lebih dapat dipercaya oleh penyelenggara dan peserta.

### Trade-offs

- Implementasi database lebih kompleks.
- Membutuhkan transaksi dan validasi atomik.
- Struktur penyimpanan snapshot menambah data.
- Koreksi data resmi memerlukan workflow khusus.
- Pengujian membutuhkan skenario roster dan DSP yang lebih lengkap.

Trade-off ini diterima karena integritas data pertandingan merupakan kebutuhan inti TarkamPro.

## 12. Review Triggers

Keputusan dapat dievaluasi jika:

- Format kompetisi membutuhkan aturan registrasi berbeda.
- Organizer membutuhkan kebijakan transfer khusus.
- Diperlukan sistem persetujuan roster bertingkat.
- Ada kebutuhan revisi DSP dengan workflow yang lebih kompleks.
- Regulasi kompetisi mengharuskan perubahan aturan.
- Ditemukan kelemahan pada implementasi database locking.

Perubahan tidak boleh dilakukan hanya dengan mengubah validasi frontend.

## 13. Related Documents

- `00-PROJECT-MASTER.md`
- `05-DATABASE-DESIGN.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `10-TOURNAMENT-MANAGEMENT.md`
- `11-TEAM-AND-PLAYER-MANAGEMENT.md`
- `12-ROSTER-REGISTRATION-RULES.md`
- `14-MATCH-CENTER.md`
- `21-TESTING-AND-QUALITY.md`
- `23-CHANGELOG.md`

---

**Final Decision:** TarkamPro menggunakan riwayat membership roster, validasi database secara atomik, serta snapshot DSP yang immutable setelah dikonfirmasi. Perubahan terhadap data resmi hanya dapat dilakukan melalui prosedur koreksi yang tercatat dan diaudit.

**Status:** Accepted  
**Effective Date:** 2026-12-06
