# 04 — CODING STANDARDS

**Project:** TarkamPro  
**Document:** Coding Standards  
**Version:** 1.0  
**Status:** Approved  
**Last Updated:** 2026-12-05

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan standar penulisan kode untuk seluruh pengembangan TarkamPro.

Tujuan utamanya:

1. Menjaga konsistensi penulisan kode.
2. Memastikan struktur folder mudah dipahami.
3. Menghindari file yang terlalu panjang dan kompleks.
4. Mengurangi duplikasi kode.
5. Memisahkan UI, business logic, validasi, dan akses database.
6. Memudahkan pemeliharaan serta pengembangan fitur baru.
7. Membantu AI coding agent bekerja secara terarah tanpa harus membaca seluruh proyek setiap kali melakukan perubahan.

Dokumen ini wajib diikuti oleh developer maupun AI coding agent.

## 2. Prinsip Utama Penulisan Kode

Semua kode TarkamPro harus mengikuti prinsip berikut:

| Prinsip                | Ketentuan                                                                 |
| ---------------------- | ------------------------------------------------------------------------- |
| Single Responsibility  | Satu file memiliki satu tanggung jawab utama                              |
| Reusability            | Kode yang digunakan berulang dibuat menjadi komponen atau fungsi reusable |
| Consistency            | Mengikuti pola penamaan dan struktur yang telah ditetapkan                |
| Separation of Concerns | UI, business logic, service, dan validasi dipisahkan                      |
| Maintainability        | Kode mudah dibaca, diperbaiki, dan dikembangkan                           |
| Security First         | Validasi dan otorisasi penting tidak hanya mengandalkan frontend          |
| Minimal Complexity     | Hindari abstraksi berlebihan dan solusi yang terlalu rumit                |

Jangan membuat satu file yang menangani seluruh proses sebuah fitur.

## 3. Sumber Acuan dan Konsistensi Dokumentasi

Dokumen `00-PROJECT-MASTER.md` merupakan sumber utama keputusan proyek.

Urutan acuan:

1. `00-PROJECT-MASTER.md`
2. Dokumen arsitektur dan teknologi.
3. Dokumen modul yang sedang dikerjakan.
4. Dokumen keputusan teknis (ADR).
5. Implementasi kode yang sudah disetujui.

Jika terdapat perbedaan informasi, jangan langsung membuat keputusan sendiri. Periksa dokumen acuan dan tandai bagian yang membutuhkan klarifikasi.

### 3.1 Prosedur Membaca Dokumentasi

AI agent tidak perlu membaca seluruh dokumentasi dan source code setiap kali mengerjakan tugas.

Gunakan prosedur berikut:

1. Baca `00-PROJECT-MASTER.md`.
2. Baca dokumen modul yang sedang dikerjakan.
3. Baca dokumen teknis yang secara langsung berkaitan.
4. Periksa source code yang akan diubah.
5. Periksa file yang mengimpor atau diimpor oleh file tersebut jika relevan.
6. Periksa aturan database, keamanan, dan business logic yang terkait.

Jangan memeriksa seluruh folder proyek apabila tugas hanya menyangkut satu fitur kecil.

### 3.2 Perubahan Keputusan

Jika implementasi membutuhkan perubahan terhadap keputusan yang sudah disetujui:

- Jangan diam-diam mengubah standar.
- Jelaskan alasan perubahan.
- Identifikasi dokumen yang terdampak.
- Perbarui dokumen terkait setelah perubahan disetujui.
- Catat perubahan penting di `23-CHANGELOG.md`.
- Buat atau perbarui ADR apabila perubahan menyangkut keputusan arsitektur penting.

## 4. Struktur Folder Frontend

Struktur utama frontend mengikuti pendekatan feature-based architecture.

```text
src/
├── app/
│   ├── router/
│   ├── providers/
│   └── layouts/
│
├── components/
│   ├── ui/
│   ├── forms/
│   └── shared/
│
├── features/
│   ├── auth/
│   ├── super-admin/
│   ├── organizers/
│   ├── tournaments/
│   ├── teams/
│   ├── players/
│   ├── roster/
│   ├── competitions/
│   ├── matches/
│   ├── standings/
│   └── public-tournament/
│
├── hooks/
├── lib/
├── services/
├── utils/
├── constants/
└── styles/
```

### 4.1 Tanggung Jawab Folder

| Folder               | Tanggung Jawab                                            |
| -------------------- | --------------------------------------------------------- |
| `app/`               | Konfigurasi aplikasi, routing, provider, dan layout utama |
| `components/ui/`     | Komponen UI dasar yang reusable                           |
| `components/forms/`  | Komponen form yang dapat digunakan ulang                  |
| `components/shared/` | Komponen bersama lintas fitur                             |
| `features/`          | Implementasi masing-masing modul bisnis                   |
| `hooks/`             | Custom hooks yang digunakan lintas fitur                  |
| `lib/`               | Inisialisasi library dan konfigurasi client               |
| `services/`          | Service umum yang tidak khusus satu fitur                 |
| `utils/`             | Fungsi helper umum                                        |
| `constants/`         | Konstanta aplikasi                                        |
| `styles/`            | Global styles dan konfigurasi styling tambahan            |

### 4.2 Struktur Internal Feature

Setiap feature menggunakan struktur modular sesuai kebutuhan.

Contoh:

```text
features/
└── tournaments/
    ├── components/
    │   ├── TournamentCard.jsx
    │   ├── TournamentForm.jsx
    │   └── TournamentStatusBadge.jsx
    │
    ├── hooks/
    │   ├── useTournaments.js
    │   └── useTournamentForm.js
    │
    ├── pages/
    │   ├── TournamentsPage.jsx
    │   ├── CreateTournamentPage.jsx
    │   └── TournamentDetailPage.jsx
    │
    ├── services/
    │   └── tournamentService.js
    │
    ├── schemas/
    │   └── tournamentSchema.js
    │
    └── utils/
        └── tournamentUtils.js
```

Tidak semua feature wajib memiliki seluruh folder tersebut. Buat folder ketika memang dibutuhkan.

Hindari membuat file kosong hanya untuk menyamakan struktur.

## 5. Standar Penamaan

Gunakan standar berikut secara konsisten.

### 5.1 File dan Folder

| Jenis             | Format               | Contoh                     |
| ----------------- | -------------------- | -------------------------- |
| React Component   | PascalCase           | `TournamentCard.jsx`       |
| Page              | PascalCase + Page    | `TournamentDetailPage.jsx` |
| Custom Hook       | camelCase dengan use | `useTournaments.js`        |
| Service           | camelCase + Service  | `tournamentService.js`     |
| Validation Schema | camelCase + Schema   | `tournamentSchema.js`      |
| Utility           | camelCase + Utils    | `tournamentUtils.js`       |
| Constants         | camelCase            | `tournamentConstants.js`   |
| Folder            | kebab-case           | `public-tournament/`       |

### 5.2 Variabel dan Fungsi

Gunakan `camelCase`.

```javascript
const tournamentName = "Tarkam Cup";

function createTournament() {
  // Implementation
}
```

### 5.3 React Component

Gunakan `PascalCase`.

```jsx
function TournamentCard({ tournament }) {
  return (
    <div>
      <h3>{tournament.name}</h3>
    </div>
  );
}

export default TournamentCard;
```

### 5.4 Constants

Gunakan `UPPER_SNAKE_CASE` untuk nilai konstanta yang bersifat tetap.

```javascript
export const TOURNAMENT_STATUS = {
  DRAFT: "draft",
  REGISTRATION: "registration",
  ONGOING: "ongoing",
  COMPLETED: "completed",
  ARCHIVED: "archived",
};
```

### 5.5 Boolean

Gunakan awalan yang menjelaskan kondisi:

- `is`
- `has`
- `can`
- `should`

Contoh:

```javascript
const isActive = true;
const hasPermission = false;
const canEdit = true;
const shouldLockRoster = false;
```

## 6. Batas Panjang File

**Setiap file harus tetap kecil, fokus, dan mudah diperiksa.**

Target panjang file:

| Jenis File        |     Target Baris |
| ----------------- | ---------------: |
| React Component   |          100–200 |
| Custom Hook       |           50–150 |
| Service/API       |           50–150 |
| Utility/Helper    |           30–100 |
| Validation Schema |           50–150 |
| Page Component    |          100–200 |
| Configuration     | Sesuai kebutuhan |

Batas tersebut merupakan pedoman, bukan aturan pemotongan kode secara paksa.

### 6.1 Jika File Terlalu Panjang

Jika file mulai melebihi target:

1. Identifikasi tanggung jawab yang berbeda.
2. Pisahkan komponen UI.
3. Pindahkan business logic ke custom hook atau service.
4. Pindahkan validasi ke schema.
5. Pindahkan helper ke utility.
6. Pastikan pemisahan tidak membuat abstraksi yang tidak diperlukan.

Jangan memecah satu fungsi sederhana menjadi banyak file tanpa alasan yang jelas.

### 6.2 Larangan

Hindari:

- Satu page berisi seluruh komponen fitur.
- Satu service berisi semua operasi database.
- Satu hook mengelola banyak proses yang tidak berkaitan.
- Duplikasi fungsi yang sebenarnya dapat digunakan bersama.
- File dengan ratusan baris yang tidak memiliki pemisahan tanggung jawab.

## 7. Standar React Component

Komponen React hanya bertanggung jawab terhadap tampilan dan interaksi UI yang relevan.

Contoh:

```jsx
function TournamentStatusBadge({ status }) {
  const statusStyles = {
    draft: "bg-gray-500/20 text-gray-300",
    registration: "bg-blue-500/20 text-blue-300",
    ongoing: "bg-green-500/20 text-green-300",
    completed: "bg-purple-500/20 text-purple-300",
  };

  return (
    <span className={statusStyles[status] || statusStyles.draft}>{status}</span>
  );
}

export default TournamentStatusBadge;
```

Ketentuan:

- Gunakan function component.
- Gunakan props untuk menerima data.
- Hindari query database langsung di komponen.
- Hindari menempatkan business logic kompleks di komponen.
- Gunakan komponen reusable untuk UI yang digunakan berulang.
- Gunakan Lucide React untuk ikon.
- Gunakan Tailwind CSS sesuai standar desain proyek.

## 8. Standar Custom Hooks

Custom hook digunakan untuk mengelola state dan logic interaksi yang berkaitan dengan React.

Contoh:

```javascript
import { useEffect, useState } from "react";
import { getTournaments } from "../services/tournamentService";

export function useTournaments() {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadTournaments() {
      try {
        setLoading(true);
        const data = await getTournaments();
        setTournaments(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    loadTournaments();
  }, []);

  return { tournaments, loading, error };
}
```

Ketentuan:

- Nama hook harus diawali `use`.
- Jangan mengakses database langsung jika operasi tersebut merupakan tanggung jawab service.
- Pisahkan hook berdasarkan kebutuhan fitur.
- Hindari satu hook yang mengelola seluruh aplikasi.
- Pastikan cleanup dilakukan untuk subscription atau listener yang digunakan.

## 9. Standar Service Layer

Service bertanggung jawab terhadap komunikasi dengan Supabase dan operasi data.

Contoh:

```javascript
import { supabase } from "../../../lib/supabase";

export async function getTournaments() {
  const { data, error } = await supabase
    .from("tournaments")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data;
}
```

Ketentuan:

- Query Supabase ditempatkan dalam service.
- Service harus memiliki tanggung jawab yang jelas.
- Jangan menempatkan JSX dalam service.
- Jangan menempatkan navigasi UI dalam service.
- Gunakan error handling secara konsisten.
- Hindari query database yang sama ditulis berulang di banyak komponen.

Service khusus feature ditempatkan di dalam folder feature terkait. Service lintas fitur dapat ditempatkan di `src/services/`.

### 9.1 Supabase Client

Supabase client harus dibuat satu kali sebagai singleton.

Lokasi:

```text
src/lib/supabase.js
```

Jangan membuat instance Supabase baru di setiap komponen atau service.

### 9.2 Database dan Business Logic

Frontend tidak boleh menjadi satu-satunya tempat penegakan aturan bisnis penting.

Aturan yang membutuhkan integritas data harus dijamin di backend/database, termasuk:

- Isolasi data antarorganizer.
- Batas jumlah pemain dalam roster.
- Pencegahan registrasi ganda.
- Validasi jadwal dan status pertandingan.
- Penguncian DSP resmi.
- Pencegahan perubahan riwayat pertandingan.
- Validasi perpindahan pemain.
- Validasi masa aktif akun organizer.

Untuk operasi yang melibatkan beberapa perubahan data sekaligus, gunakan transaksi atau mekanisme database atomik yang sesuai.

## 10. Standar Form dan Validasi

Gunakan:

- React Hook Form
- Zod
- `@hookform/resolvers`

Validasi harus dibuat dalam schema terpisah.

Contoh:

```javascript
import { z } from "zod";

export const tournamentSchema = z.object({
  name: z.string().min(3, "Nama turnamen minimal 3 karakter"),
  location: z.string().min(3, "Lokasi wajib diisi"),
  startDate: z.string().min(1, "Tanggal mulai wajib diisi"),
});
```

Ketentuan:

1. Validasi frontend untuk pengalaman pengguna.
2. Validasi backend/database untuk keamanan dan integritas.
3. Pesan error harus jelas.
4. Tampilkan indikator loading ketika form diproses.
5. Cegah pengiriman form berulang selama proses berjalan.
6. Jangan mengandalkan validasi frontend untuk aturan kritis.

## 11. Standar State dan Data Fetching

Gunakan state lokal React untuk kebutuhan UI sederhana.

Contoh:

- Modal terbuka atau tertutup.
- Tab aktif.
- Filter tabel.
- Nilai input sementara.

Untuk data dari Supabase:

- Gunakan custom hook.
- Gunakan service sebagai lapisan akses data.
- Jangan menggandakan state yang sebenarnya dapat diturunkan dari data lain.
- Hindari request berulang yang tidak diperlukan.

Untuk MVP, jangan menambahkan library state management baru tanpa kebutuhan yang jelas.

## 12. Standar Loading, Error, dan Empty State

Setiap halaman yang mengambil data harus mempertimbangkan minimal empat kondisi:

| Kondisi | Tampilan                                              |
| ------- | ----------------------------------------------------- |
| Loading | Skeleton atau loading indicator                       |
| Success | Data ditampilkan                                      |
| Empty   | Pesan bahwa data belum tersedia                       |
| Error   | Pesan kesalahan dan opsi mencoba kembali jika relevan |

Jangan menampilkan halaman kosong ketika request gagal.

Pesan kepada pengguna harus mudah dipahami. Detail teknis dapat dicatat untuk debugging, tetapi jangan menampilkan informasi sensitif seperti struktur database, token, atau detail internal sistem.

## 13. Standar Keamanan

Semua fitur harus mengikuti dokumen:

- `06-AUTHENTICATION-AUTHORIZATION.md`
- `07-MULTI-TENANCY-SECURITY.md`

Ketentuan wajib:

1. Jangan menyimpan Supabase Service Role Key di frontend.
2. Gunakan Row Level Security (RLS) pada tabel yang membutuhkan perlindungan akses.
3. Jangan mempercayai `organizer_id` yang dikirim dari frontend tanpa verifikasi.
4. Pastikan setiap operasi memeriksa hak akses pengguna.
5. Jangan mengandalkan penyembunyian tombol sebagai mekanisme keamanan.
6. Jangan menampilkan data organizer lain.
7. Jangan menyimpan password dalam bentuk teks biasa.
8. Jangan memasukkan secret ke Git.
9. Gunakan environment variables untuk konfigurasi sensitif.
10. Batasi akses halaman berdasarkan role dan status akun.

## 14. Standar Database Migration

Setiap perubahan struktur database harus dapat dilacak.

Gunakan Supabase CLI migrations sebagai standar perubahan schema.

Struktur:

```text
supabase/
├── migrations/
│   ├── 202612050001_create_profiles.sql
│   ├── 202612050002_create_organizers.sql
│   └── 202612050003_create_tournaments.sql
│
└── seed.sql
```

Ketentuan:

- Perubahan schema dibuat melalui migration.
- Migration harus masuk version control.
- Jangan hanya mengubah schema melalui Supabase Dashboard tanpa migration yang dapat direproduksi.
- Perubahan RLS, function, trigger, dan index juga harus didokumentasikan melalui migration.
- Jangan mengubah migration lama yang sudah diterapkan pada lingkungan bersama tanpa prosedur koreksi yang disepakati.
- Gunakan migration baru untuk perubahan berikutnya.

Supabase Dashboard boleh digunakan untuk inspeksi, monitoring, dan pengujian, tetapi bukan satu-satunya catatan perubahan database.

## 15. Standar Error Handling dan Logging

Gunakan `try/catch` untuk operasi asynchronous yang membutuhkan penanganan error.

Contoh:

```javascript
try {
  await createTournament(formData);
} catch (error) {
  console.error("Failed to create tournament:", error);
  throw error;
}
```

Ketentuan:

- Jangan mengabaikan error.
- Jangan menggunakan `catch` kosong.
- Hindari menampilkan pesan teknis mentah kepada pengguna.
- Jangan mencatat password, access token, atau secret.
- Gunakan pesan error yang konsisten.
- Jangan menyembunyikan kegagalan operasi penting.

## 16. Standar Import

Urutan import yang disarankan:

1. React dan library eksternal.
2. Library internal.
3. Komponen.
4. Hooks.
5. Services.
6. Utils dan constants.
7. Styles.

Contoh:

```javascript
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import TournamentCard from "../components/TournamentCard";
import { useTournaments } from "../hooks/useTournaments";
import { formatDate } from "../../../utils/dateUtils";
```

Hindari import yang tidak digunakan dan perhatikan circular dependency.

## 17. Standar Komentar Kode

Komentar digunakan untuk menjelaskan alasan atau aturan yang tidak langsung terlihat dari kode.

Contoh:

```javascript
// DSP resmi menggunakan snapshot agar riwayat tidak berubah
// ketika data pemain diperbarui.
```

Hindari komentar yang hanya mengulang kode.

Jangan menambahkan komentar berlebihan pada setiap baris.

## 18. Standar Testing

Setiap fitur wajib diuji sebelum dianggap selesai.

Jenis pengujian:

| Jenis              | Tujuan                                |
| ------------------ | ------------------------------------- |
| Unit Test          | Menguji fungsi dan utility            |
| Component Test     | Menguji perilaku komponen             |
| Integration Test   | Menguji hubungan service dan database |
| Security Test      | Menguji akses dan isolasi data        |
| Business Rule Test | Menguji aturan bisnis penting         |
| Manual Test        | Memastikan alur pengguna berjalan     |

Aturan bisnis kritis TarkamPro wajib memiliki pengujian, terutama:

- Isolasi data antarorganizer.
- Batas minimum dan maksimum roster.
- Penambahan pemain berdasarkan periode pendaftaran.
- Larangan perpindahan pemain dari tim yang sudah tereliminasi.
- Penguncian DSP resmi.
- Konsistensi snapshot pemain pada riwayat pertandingan.
- Pencegahan perubahan data setelah pertandingan resmi dikonfirmasi.

## 19. Standar Git

Gunakan Git untuk mengelola perubahan kode.

Format commit yang disarankan:

```text
feat: add tournament management
fix: correct roster validation
refactor: split tournament service
docs: update coding standards
test: add roster rule tests
chore: update dependencies
```

Ketentuan:

- Satu commit sebaiknya memiliki satu tujuan yang jelas.
- Jangan memasukkan file environment yang berisi secret.
- Jangan memasukkan dependency hasil build yang tidak diperlukan.
- Jangan menggabungkan perubahan besar yang tidak berkaitan dalam satu commit.

## 20. Standar Dependency

Sebelum menambahkan package baru:

1. Periksa apakah fitur dapat dibuat menggunakan dependency yang sudah tersedia.
2. Pastikan package kompatibel dengan stack proyek.
3. Pastikan package masih dipelihara.
4. Evaluasi ukuran dan kompleksitas tambahan.
5. Tambahkan hanya jika manfaatnya jelas.

Jangan menambahkan library hanya karena sedang populer.

Semua dependency tambahan harus memiliki alasan teknis.

## 21. Workflow AI Coding Agent

Bagian ini wajib diikuti setiap kali AI agent mengerjakan kode TarkamPro.

### Tahap 1 — Memahami Tugas

- Pahami tujuan perubahan.
- Tentukan modul yang terdampak.
- Identifikasi aturan bisnis terkait.
- Periksa apakah perubahan sesuai dengan dokumentasi.

### Tahap 2 — Pemeriksaan Terarah

Jangan membaca seluruh source code.

Periksa hanya:

- File utama yang akan diubah.
- File yang berhubungan langsung.
- Service yang digunakan.
- Hook yang digunakan.
- Schema validasi terkait.
- Komponen yang menggunakan hasil perubahan.

Perluas pemeriksaan hanya jika ditemukan dependency tambahan.

### Tahap 3 — Menentukan Rencana

Sebelum mengubah kode:

- Tentukan file yang akan dibuat.
- Tentukan file yang akan diubah.
- Jelaskan tanggung jawab setiap file.
- Identifikasi potensi dampak terhadap fitur lain.

Untuk perubahan kecil, rencana cukup singkat.

### Tahap 4 — Implementasi

- Ikuti struktur folder.
- Ikuti standar penamaan.
- Pertahankan ukuran file.
- Hindari duplikasi.
- Jangan mengubah fitur yang tidak terkait.
- Jangan mengubah keputusan proyek tanpa persetujuan.

### Tahap 5 — Testing

- Periksa syntax dan build.
- Jalankan pengujian yang relevan.
- Uji alur utama.
- Uji kondisi error.
- Uji permission jika berkaitan dengan akses data.
- Uji aturan bisnis jika berkaitan dengan kompetisi atau roster.

### Tahap 6 — Dokumentasi

Setelah perubahan selesai:

- Perbarui dokumentasi modul jika ada perubahan perilaku.
- Perbarui database design jika schema berubah.
- Perbarui ADR jika keputusan arsitektur berubah.
- Perbarui changelog untuk perubahan penting.

### Tahap 7 — Laporan

AI agent harus melaporkan:

1. Apa yang telah dibuat atau diubah.
2. File yang dibuat.
3. File yang diubah.
4. Pengujian yang dilakukan.
5. Hasil pengujian.
6. Hal yang belum selesai atau membutuhkan keputusan.

Jangan mengklaim pengujian berhasil jika belum benar-benar dijalankan.

## 22. Definition of Done

Sebuah tugas dinyatakan selesai apabila:

- [ ] Implementasi sesuai dokumentasi proyek.
- [ ] Struktur folder sesuai standar.
- [ ] Penamaan file dan fungsi konsisten.
- [ ] Tidak ada file besar yang tidak perlu.
- [ ] Tidak ada duplikasi logic yang tidak perlu.
- [ ] Tidak ada error syntax atau import.
- [ ] Loading, error, dan empty state ditangani jika relevan.
- [ ] Keamanan dan permission diperiksa jika relevan.
- [ ] Business rules diuji jika relevan.
- [ ] Build atau pengujian terkait berhasil.
- [ ] Dokumentasi diperbarui jika diperlukan.
- [ ] Tidak ada perubahan fitur lain tanpa alasan.

## 23. Aturan Final

Standar ini berlaku untuk seluruh modul TarkamPro.

Jika terdapat kebutuhan khusus yang tidak dapat mengikuti standar ini:

1. Jelaskan alasan teknisnya.
2. Batasi pengecualian hanya pada bagian yang diperlukan.
3. Pastikan tidak merusak konsistensi proyek.
4. Dokumentasikan pengecualian jika berdampak jangka panjang.

**Prinsip utama: TarkamPro harus dikembangkan dengan kode yang modular, ringkas, konsisten, aman, dan mudah dipelihara.**
