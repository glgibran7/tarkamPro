# ADR-004 — PUBLIC TOURNAMENT SUBDOMAIN

**Project:** TarkamPro  
**Status:** Accepted  
**Date:** 2026-12-06  
**Decision Owner:** Project Owner  
**Version:** 1.0  
**Related Documents:** `02-TECH-STACK.md`, `03-ARCHITECTURE.md`, `09-ROUTING-AND-PUBLIC-PAGES.md`, `17-PUBLIC-TOURNAMENT-MODULE.md`, `22-DEPLOYMENT-GUIDE.md`

---

## 1. Context

TarkamPro menyediakan website publik untuk setiap turnamen yang dikelola organizer.

Website publik digunakan untuk menampilkan informasi seperti:

- Profil turnamen.
- Informasi penyelenggara.
- Daftar tim peserta.
- Daftar pemain yang boleh dipublikasikan.
- Jadwal pertandingan.
- Hasil pertandingan.
- Klasemen.
- Statistik kompetisi.

Setiap turnamen perlu memiliki alamat website yang mudah diingat dan dibagikan kepada peserta maupun penonton.

TarkamPro harus dapat menyediakan alamat publik tanpa mengharuskan organizer membeli domain sendiri atau melakukan konfigurasi teknis.

## 2. Decision

TarkamPro menggunakan pendekatan **Shared Frontend Application with Tournament-Specific Subdomains**.

Artinya:

- Satu aplikasi frontend digunakan bersama.
- Setiap turnamen dapat memiliki subdomain sendiri.
- Subdomain dipetakan ke satu turnamen yang terdaftar.
- Informasi turnamen ditampilkan berdasarkan hostname yang diakses.
- Data publik diambil melalui mekanisme akses publik yang terbatas.
- Subdomain bukan mekanisme otorisasi atau isolasi keamanan.

Contoh:

```text
tarkampro.com
cup-desa.tarkampro.com
liga-kemerdekaan.tarkampro.com
antar-dusun.tarkampro.com
```

Alamat di atas merupakan contoh struktur domain. Domain produksi dan registrar belum ditetapkan.

## 3. Domain Structure

### 3.1 Main Domain

Domain utama digunakan untuk:

- Landing page TarkamPro.
- Informasi produk.
- Halaman login.
- Informasi layanan.
- Halaman administratif sesuai route yang ditentukan.

Contoh struktur:

```text
tarkampro.com
tarkampro.com/login
tarkampro.com/admin
tarkampro.com/admin/organizers
```

### 3.2 Tournament Subdomain

Subdomain digunakan khusus untuk website publik turnamen.

Contoh:

```text
cup-desa.tarkampro.com
liga-kemerdekaan.tarkampro.com
antar-dusun.tarkampro.com
```

Route publik:

```text
cup-desa.tarkampro.com/
cup-desa.tarkampro.com/about
cup-desa.tarkampro.com/teams
cup-desa.tarkampro.com/players
cup-desa.tarkampro.com/competition
cup-desa.tarkampro.com/standings
cup-desa.tarkampro.com/matches
cup-desa.tarkampro.com/statistics
```

### 3.3 One Primary Subdomain

Untuk MVP:

- Satu turnamen memiliki satu subdomain utama.
- Subdomain harus unik secara global.
- Subdomain tidak boleh digunakan oleh dua turnamen.
- Perubahan subdomain harus melalui proses validasi.
- Subdomain yang sudah digunakan tidak dapat langsung diberikan kepada turnamen lain tanpa kebijakan pelepasan yang jelas.

Dukungan custom domain milik organizer tidak termasuk MVP.

## 4. Subdomain Mapping

TarkamPro menggunakan tabel konseptual:

`tournament_domains`

Fungsi tabel:

- Menyimpan subdomain turnamen.
- Menghubungkan hostname dengan tournament.
- Menjaga keunikan subdomain.
- Menyimpan status domain.
- Mendukung proses perubahan atau penonaktifan domain.

### 4.1 Proposed Fields

| Field           | Fungsi               |
| --------------- | -------------------- |
| `id`            | UUID domain          |
| `tournament_id` | Referensi turnamen   |
| `subdomain`     | Nama subdomain       |
| `is_primary`    | Penanda domain utama |
| `status`        | Status domain        |
| `created_at`    | Waktu pembuatan      |
| `updated_at`    | Waktu perubahan      |

Struktur ini merupakan keputusan desain yang perlu diselaraskan dengan migration sebelum implementasi.

### 4.2 Domain Status

Status domain yang disarankan:

| Status     | Keterangan        |
| ---------- | ----------------- |
| `pending`  | Menunggu aktivasi |
| `active`   | Dapat digunakan   |
| `disabled` | Dinonaktifkan     |
| `reserved` | Dicadangkan       |

Domain hanya boleh digunakan untuk menampilkan website jika statusnya `active` dan turnamen memenuhi syarat publikasi.

### 4.3 Uniqueness

Subdomain harus memiliki unique constraint.

Validasi dilakukan di database, bukan hanya pada frontend.

Pengecekan juga harus memperhatikan nama subdomain yang dicadangkan.

Contoh nama yang tidak boleh digunakan:

- `www`
- `admin`
- `api`
- `app`
- `dashboard`
- `login`
- `support`
- `mail`
- `status`

Daftar reserved subdomain harus dikelola sebagai konfigurasi sistem.

## 5. Hostname Resolution

Aplikasi harus dapat menentukan turnamen berdasarkan hostname.

Alur:

1. Pengunjung membuka alamat subdomain.
2. Browser mengirim request ke frontend TarkamPro.
3. Aplikasi membaca hostname.
4. Sistem menormalisasi hostname.
5. Sistem memeriksa apakah hostname merupakan subdomain turnamen yang valid.
6. Sistem mencari pemetaan domain.
7. Sistem memeriksa status domain.
8. Sistem memeriksa status publikasi turnamen.
9. Sistem mengambil data publik turnamen.
10. Aplikasi menampilkan website turnamen.

Jika hostname tidak dikenali, tampilkan halaman domain tidak ditemukan.

Jika domain nonaktif atau turnamen belum dipublikasikan, tampilkan halaman yang sesuai tanpa membocorkan data internal.

## 6. Public Data Access

Website publik hanya boleh menampilkan informasi yang memang ditujukan untuk umum.

Data yang dapat ditampilkan, jika telah dipublikasikan:

- Nama turnamen.
- Logo dan banner.
- Deskripsi.
- Lokasi pertandingan.
- Jadwal.
- Hasil pertandingan yang sudah dikonfirmasi.
- Klasemen.
- Informasi tim.
- Informasi pemain yang diizinkan untuk publik.

Data yang tidak boleh terbuka:

- Email login organizer.
- Nomor telepon pribadi yang tidak dipublikasikan.
- Informasi akun internal.
- Data administrasi sewa.
- Data membership internal.
- DSP draft.
- Catatan internal organizer.
- Audit log.
- Informasi sensitif lainnya.

Public query harus menggunakan view atau mekanisme akses terbatas yang sesuai.

Jangan memberikan akses SELECT publik ke seluruh tabel internal.

## 7. Publication Rules

Subdomain aktif tidak otomatis berarti turnamen dapat ditampilkan.

Sistem harus memeriksa status publikasi turnamen secara terpisah.

Aturan:

- Turnamen harus memenuhi persyaratan publikasi.
- Organizer harus memiliki hak akses yang valid untuk mengelola publikasi.
- Data yang ditampilkan harus sesuai dengan kebijakan publik.
- Turnamen yang belum dipublikasikan tidak dapat diakses melalui website publik.
- Status lifecycle turnamen dan status publikasi merupakan dua hal berbeda.

Jika masa sewa organizer berakhir, akses administratif organizer dapat dihentikan sesuai kebijakan subscription.

Namun, website publik yang sudah dipublikasikan tidak harus otomatis dihapus atau dinonaktifkan.

Perilaku website publik mengikuti kebijakan publikasi dan subscription dalam `18-SUBSCRIPTION-MANAGEMENT.md`.

## 8. Frontend Architecture

Satu frontend React + Vite digunakan untuk domain utama dan seluruh subdomain turnamen.

Aplikasi memiliki dua konteks utama:

### 8.1 Main Application Context

Digunakan untuk:

- Landing page.
- Login.
- Super Admin.
- Organizer Dashboard.

### 8.2 Public Tournament Context

Digunakan untuk:

- Home.
- About.
- Teams.
- Players.
- Competition.
- Standings.
- Matches.
- Statistics.

Hostname resolver menentukan konteks aplikasi yang harus dijalankan.

Komponen dan halaman publik harus dipisahkan dari dashboard administratif.

Jangan membuat satu komponen besar yang menangani seluruh jenis halaman berdasarkan banyak kondisi hostname.

Gunakan pemisahan berdasarkan feature dan tanggung jawab.

## 9. DNS and Hosting Requirements

Implementasi subdomain membutuhkan konfigurasi infrastruktur.

### 9.1 Wildcard DNS

DNS harus mendukung wildcard subdomain.

Contoh konseptual:

```text
A      @       <HOSTING_IP>
CNAME  www     <MAIN_DOMAIN_TARGET>
CNAME  *       <HOSTING_WILDCARD_TARGET>
```

Record di atas hanya ilustrasi.

Record sebenarnya mengikuti instruksi provider hosting dan DNS yang dipilih.

### 9.2 Hosting

Provider hosting harus mendukung:

- Custom domain.
- Wildcard subdomain.
- Routing hostname.
- SPA fallback untuk React Router.
- HTTPS.
- Sertifikat SSL/TLS yang mencakup wildcard subdomain.

Wildcard DNS saja tidak cukup.

Hosting harus dikonfigurasi untuk menerima seluruh hostname yang digunakan.

### 9.3 SSL/TLS

Seluruh domain publik wajib menggunakan HTTPS.

Sertifikat harus mencakup domain utama dan wildcard subdomain yang dibutuhkan.

Jangan mengasumsikan sertifikat domain utama otomatis mencakup seluruh subdomain.

### 9.4 Provider Decision

Provider berikut belum ditetapkan:

| Komponen          | Status |
| ----------------- | ------ |
| Domain Registrar  | TBD    |
| DNS Provider      | TBD    |
| Frontend Hosting  | TBD    |
| SSL/TLS Provider  | TBD    |
| Production Domain | TBD    |

Supabase tidak harus menggunakan custom domain hanya karena website turnamen memakai subdomain TarkamPro.

## 10. Local Development

Pengembangan lokal harus tetap mendukung pengujian hostname.

Contoh alternatif:

```text
localhost:5173
cup-desa.localhost:5173
```

Jika hostname wildcard lokal tidak didukung oleh lingkungan pengembangan, gunakan konfigurasi development khusus atau pemetaan hostname melalui mekanisme lokal.

Jangan membuat konfigurasi development yang mengubah perilaku keamanan produksi.

## 11. Security Requirements

- Hostname tidak dianggap sebagai bukti hak akses.
- `tournament_id` hasil pemetaan tetap harus divalidasi.
- Public visitor hanya memperoleh data yang dipublikasikan.
- Organizer tidak boleh mengakses dashboard hanya karena mengetahui subdomain.
- Subdomain tidak boleh dipakai untuk melewati RLS.
- Validasi hostname harus menolak domain yang tidak termasuk domain resmi.
- Jangan membangun query database menggunakan hostname tanpa validasi.
- Jangan mengungkapkan informasi internal ketika domain tidak ditemukan.
- Perubahan domain harus tercatat dalam audit log.

## 12. Performance and Caching

Website publik berpotensi menerima pengunjung dalam jumlah besar saat pertandingan berlangsung.

Karena itu:

- Data publik harus diambil secara efisien.
- Gunakan index pada kolom yang sering digunakan untuk pencarian domain.
- Hindari query yang memuat data internal.
- Terapkan caching hanya jika konsistensi data tetap terjaga.
- Hasil pertandingan dan klasemen harus mengikuti data yang sudah dikonfirmasi.
- Perubahan domain atau publikasi harus memperhatikan invalidasi cache.
- Realtime digunakan sesuai kebutuhan, bukan untuk seluruh data tanpa seleksi.

## 13. Consequences

### Positive Consequences

- Setiap turnamen memiliki alamat publik sendiri.
- Organizer tidak harus membeli domain.
- Branding turnamen lebih profesional.
- Satu frontend dapat melayani banyak website turnamen.
- Pengelolaan domain lebih terpusat.
- Tautan turnamen mudah dibagikan kepada peserta dan penonton.

### Trade-offs

- Memerlukan wildcard DNS.
- Memerlukan hosting yang mendukung wildcard subdomain.
- Resolver hostname perlu diuji dengan baik.
- Cache dan publikasi harus memperhatikan pemetaan domain.
- SEO perlu dievaluasi karena frontend menggunakan React + Vite.

## 14. Review Triggers

Keputusan ini dapat dievaluasi jika:

- Organizer membutuhkan custom domain.
- Volume website publik meningkat secara signifikan.
- SEO membutuhkan SSR atau prerendering.
- Hosting yang dipilih tidak mendukung wildcard subdomain.
- Diperlukan pemisahan infrastruktur website publik dan dashboard.
- Dibutuhkan dukungan beberapa domain untuk satu turnamen.

Setiap perubahan harus melalui evaluasi teknis dan persetujuan Project Owner.

## 15. Related Documents

- `00-PROJECT-MASTER.md`
- `02-TECH-STACK.md`
- `03-ARCHITECTURE.md`
- `05-DATABASE-DESIGN.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `09-ROUTING-AND-PUBLIC-PAGES.md`
- `17-PUBLIC-TOURNAMENT-MODULE.md`
- `18-SUBSCRIPTION-MANAGEMENT.md`
- `19-REALTIME-SYSTEM.md`
- `22-DEPLOYMENT-GUIDE.md`
- `23-CHANGELOG.md`

---

**Final Decision:** TarkamPro menggunakan satu aplikasi frontend bersama dengan subdomain unik untuk setiap turnamen. Resolusi hostname menentukan turnamen yang ditampilkan, sedangkan keamanan dan akses data tetap dikendalikan melalui validasi backend dan PostgreSQL RLS.

**Status:** Accepted  
**Effective Date:** 2026-12-06
