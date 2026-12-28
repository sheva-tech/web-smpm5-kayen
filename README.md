# Website Profil SMP Muhammadiyah 5 Kayen

Website profil sekolah dan sistem manajemen konten (CMS) untuk **SMP Muhammadiyah 5 Kayen** menggunakan arsitektur terpisah (React + Django REST Framework + PostgreSQL).

## Identitas Mahasiswa
| Nama | NIM |
| :--- | :--- |
| Sheva Rosa Mardiyah Sriyanto Putri | L200240196 |

*(Proyek dikerjakan secara individu.)*

## Informasi PRM/AUM & Sumber Data
- **Nama:** SMP Muhammadiyah 5 Kayen
- **Jenis:** AUM Pendidikan
- **Wilayah:** Kecamatan Kayen, Kabupaten Pati, Jawa Tengah
- **Organisasi Induk:** Pimpinan Cabang Muhammadiyah (PCM) Kayen / PDM Pati

### Tabel Sumber Data
| Jenis Data | Sumber Data | Keterangan / Pengurus Pemberi Izin |
| :--- | :--- | :--- |
| Profil Sekolah, Visi, Misi, & Informasi Akademik | Informasi publik Google & data langsung dari sekolah | Diberikan langsung oleh **Bapak Arif Khoirul Jihad, S.Pd.** selaku Waka Kurikulum SMP Muhammadiyah 5 Kayen |
| Berita, Program & Ekskul, serta Dokumentasi | Media sosial resmi sekolah (Facebook dan YouTube) | Dokumentasi resmi kegiatan SMP Muhammadiyah 5 Kayen |

## Kode yang Dipakai Ulang (dari Tugas 1)
Tidak ada — seluruh kode frontend dan backend pada proyek ini dibuat baru dari nol.

## Diagram Arsitektur
```text
Browser
  │
  ├──► Frontend (React + Vite)
  │     Platform : Vercel
  │     Domain   : [https://smpmuh5kayen.my.id](https://smpmuh5kayen.my.id)
  │
  └──► Backend API (Django REST Framework)
        Platform : Railway
        Domain   : [https://api.smpmuh5kayen.my.id](https://api.smpmuh5kayen.my.id)
        │
        ├──► Database (PostgreSQL) — Platform: Neon (aws.neon.tech)
        └──► Media Storage — Local /media/ served via Django
```
## Cara Menjalankan di Laptop (Lokal)

### Backend (dengan `uv`)
```bash
cd backend
uv sync
uv run python manage.py migrate
uv run python manage.py runserver
```
### Frontend (dengan npm)
```bash
cd frontend
npm install
npm run dev
```
### Menggunakan Docker
```bash
docker compose up --build
```
### URL Produksi & Platform
| Layanan | URL Produksi | Platform | Alasan Pemilihan |
| :--- | :--- | :--- | :--- |
| **Frontend (FE)** | https://smpmuh5kayen.my.id | Vercel | Deploy otomatis dari GitHub, dukungan custom domain & SSL gratis, cocok untuk React/Vite (SPA). |
| **Backend (API)** | https://api.smpmuh5kayen.my.id | Railway | Mudah dikonfigurasi untuk Django, mendukung custom domain, SSL otomatis, dan environment variables. |
| **Swagger UI** | https://api.smpmuh5kayen.my.id/api/docs/ | Railway | Dokumentasi API interaktif bawaan `drf-spectacular`. |
| **Database** | Managed PostgreSQL | Neon | Database PostgreSQL serverless yang terpisah dari container backend sehingga data tetap persisten saat redeploy. |

## Informasi Domain & Record DNS
- **Domain:** `smpmuh5kayen.my.id`
- **Record DNS:**

| Type | Name / Host | Value / Target | TTL | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `A` | `smpmuh5kayen.my.id` | `216.198.79.1` | `3600` | Mengarahkan domain utama ke Vercel (FE) |
| `CNAME` | `www.smpmuh5kayen.my.id` | `9d3e1ac0f2b7294a.vercel-dns-017.com.` | `3600` | Mengarahkan subdomain `www` ke Vercel (FE) |
| `CNAME` | `api.smpmuh5kayen.my.id` | `kx4ir89x.up.railway.app.` | `3600` | Mengarahkan subdomain API ke Railway (BE) |
| `TXT` | `_railway-verify.api.smpmuh5kayen.my.id` | `"railway-verify=4db8f657b200a960498ea14332cfc98ae57fd98828624510252ca99a7df0a875"` | `3600` | Verifikasi kepemilikan domain di Railway |
