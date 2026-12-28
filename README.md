# Website Profil & Manajemen SMP Muhammadiyah 5 Kayen

Aplikasi web sekolah berbasis **Django REST Framework** (backend), **React** (frontend), dan **PostgreSQL 17** yang dijalankan menggunakan **Docker Compose**.

## Menjalankan Proyek dengan Docker Compose

1. Salin file environment contoh (opsional untuk konfigurasi lokal):
   ```powershell
   copy backend\.env.example backend\.env
   copy frontend\.env.example frontend\.env
   ```

2. Build dan jalankan seluruh layanan (`db`, `api`, `web`):
   ```powershell
   docker compose up --build -d
   ```

3. Cek status container (pastikan `db` berstatus `healthy`):
   ```powershell
   docker compose ps
   ```

4. Isi data awal (jika database masih kosong):
   ```powershell
   docker compose exec api uv run python manage.py seed_data
   ```
   Atau *restore* dari file backup:
   ```powershell
   Get-Content backup_smpm5.sql | docker exec -i smpm5_db psql -U smpm5_user -d smpm5_db
   ```

5. Buat akun superuser (jika belum ada):
   ```powershell
   docker compose exec api uv run python manage.py createsuperuser
   ```

## Alamat Penting
- **Frontend (Publik):** `http://localhost:3000`
- **Panel Kelola Pengurus (React):** `http://localhost:3000/panel-smpm5/dasbor`
- **API Root (DRF):** `http://localhost:8000/api/`
- **Dokumentasi API (Swagger UI):** `http://localhost:8000/api/docs/`
- **OpenAPI Schema:** `http://localhost:8000/api/schema/`
- **Django Admin:** `http://localhost:8000/admin/`

## Menjalankan Unit Test
```powershell
docker compose exec api uv run python manage.py test
```

## Catatan Keamanan Penyimpanan Token
- **Mekanisme:** Autentikasi dasbor pengurus menggunakan **DRF Token Authentication** yang diperoleh dari endpoint `/api/auth/login/` atau `/api/auth/token/` dan dikirimkan pada header `Authorization: Token <token>`.
- **Penyimpanan:** Token disimpan di sisi klien (`localStorage` / `sessionStorage`) selama sesi login aktif.
- **Risiko:** Penyimpanan token di `localStorage` memiliki risiko pencurian token apabila terjadi celah **XSS (Cross-Site Scripting)**. Untuk lingkungan produksi berskala besar, direkomendasikan menggunakan *cookie* dengan atribut `HttpOnly`, `Secure`, dan `SameSite`.
- **Saat Logout / Token Tidak Valid:** Ketika pengguna menekan **Keluar**, frontend memanggil `/api/auth/logout/` untuk menghapus token di database server sekaligus menghapus token dari penyimpanan browser. Jika token sudah dihapus/tidak valid dan API mengembalikan status `401 Unauthorized`, pengguna diarahkan kembali ke halaman login.
