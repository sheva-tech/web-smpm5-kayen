from datetime import timedelta
from django.contrib.auth.models import User
from django.utils import timezone
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.test import APITestCase

from .models import Agenda, Berita, Layanan, Pengurus, PesanMasuk, Profil, TautanTerkait


class SekolahAPITests(APITestCase):
    def setUp(self):
        # User staf (admin)
        self.staff_user = User.objects.create_user(
            username="admin_test", password="password123", is_staff=True
        )
        self.staff_token = Token.objects.create(user=self.staff_user)

        # User non-staf (biasa)
        self.normal_user = User.objects.create_user(
            username="siswa_test", password="password123", is_staff=False
        )
        self.normal_token = Token.objects.create(user=self.normal_user)

        self.profil = Profil.objects.create(
            nama="SMP Muhammadiyah 5 Kayen",
            nama_singkat="SMPM 5 Kayen",
            jenis="AUM pendidikan",
            organisasi_induk="PCM Kayen",
            tagline="Mewujudkan Pembelajaran Mendalam",
            tentang="Tentang sekolah",
            sejarah="Sejarah sekolah",
            visi="Visi sekolah",
            misi="Misi pertama\nMisi kedua",
            alamat="Jl. Perhutani No. 1 Kayen",
            telepon="082310803410",
            email="smpm5kayen@example.com",
            angka_1_label="Tahun Berdiri",
            angka_1_nilai="1979",
            angka_2_label="Guru & Tendik",
            angka_2_nilai="21",
            angka_3_label="Ruang Kelas",
            angka_3_nilai="9",
        )

        self.pengurus = Pengurus.objects.create(
            nama="Drs. Muh. Rofiq Afton",
            jabatan="Kepala Sekolah",
            periode="2026–2027",
            urutan=1,
        )

        self.layanan = Layanan.objects.create(
            nama="Kepanduan Hizbul Wathan",
            ringkasan="Ekstrakurikuler wajib kepanduan",
            deskripsi="Deskripsi lengkap Hizbul Wathan",
            urutan=1,
        )

        self.agenda = Agenda.objects.create(
            nama_kegiatan="Rapat Wali Murid",
            waktu_mulai=timezone.now() + timedelta(days=7),
            tempat="Aula Sekolah",
            keterangan="Pembahasan semester genap",
        )

        self.tautan = TautanTerkait.objects.create(
            nama="PP Muhammadiyah",
            url="https://muhammadiyah.or.id",
            urutan=1,
        )

        now = timezone.now()
        self.berita_terbit = Berita.objects.create(
            judul="Berita Terbit Sekolah",
            ringkasan="Ringkasan terbit",
            isi="Isi berita terbit",
            tanggal_terbit=now - timedelta(days=1),
            status=Berita.STATUS_TERBIT,
        )
        self.berita_draf = Berita.objects.create(
            judul="Berita Draf Sekolah",
            ringkasan="Ringkasan draf",
            isi="Isi berita draf",
            tanggal_terbit=now,
            status=Berita.STATUS_DRAF,
        )
        self.berita_masa_depan = Berita.objects.create(
            judul="Berita Masa Depan",
            ringkasan="Ringkasan masa depan",
            isi="Isi berita masa depan",
            tanggal_terbit=now + timedelta(days=5),
            status=Berita.STATUS_TERBIT,
        )

    # 1. Semua endpoint publik merespons 200
    def test_semua_endpoint_publik_200(self):
        endpoints = [
            "/api/profil/",
            "/api/pengurus/",
            "/api/layanan/",
            "/api/berita/",
            "/api/agenda/",
            "/api/tautan/",
        ]
        for url in endpoints:
            res = self.client.get(url)
            self.assertEqual(res.status_code, status.HTTP_200_OK, f"Gagal di {url}")

    # 2. Berita draf / masa depan tidak muncul di list dan detailnya 404
    def test_berita_draf_dan_masa_depan_disembunyikan(self):
        res_list = self.client.get("/api/berita/")
        self.assertEqual(res_list.status_code, status.HTTP_200_OK)
        self.assertEqual(res_list.data["count"], 1)
        self.assertEqual(res_list.data["results"][0]["judul"], "Berita Terbit Sekolah")

        res_draf = self.client.get(f"/api/berita/{self.berita_draf.slug}/")
        self.assertEqual(res_draf.status_code, status.HTTP_404_NOT_FOUND)

        res_future = self.client.get(f"/api/berita/{self.berita_masa_depan.slug}/")
        self.assertEqual(res_future.status_code, status.HTTP_404_NOT_FOUND)

    # 3. POST /api/pesan/ valid -> 201 dan tersimpan
    def test_post_pesan_valid_201(self):
        payload = {
            "nama": "Wali Murid",
            "email": "wali@example.com",
            "subjek": "Tanya PPDB",
            "pesan": "Assalamualaikum, kapan pendaftaran siswa baru dibuka?",
        }
        res = self.client.post("/api/pesan/", payload, format="json")
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(PesanMasuk.objects.count(), 1)

    # 4. POST /api/pesan/ tidak valid -> 400
    def test_post_pesan_tidak_valid_400(self):
        payload = {
            "nama": "",
            "email": "bukan-email",
            "subjek": "",
            "pesan": "pendek",
        }
        res = self.client.post("/api/pesan/", payload, format="json")
        self.assertEqual(res.status_code, status.HTTP_400_BAD_REQUEST)

    # 5. /api/kelola/berita/ tanpa token -> 401
    def test_kelola_berita_tanpa_token_401(self):
        res = self.client.get("/api/kelola/berita/")
        self.assertEqual(res.status_code, status.HTTP_401_UNAUTHORIZED)

    # 6. Staf dengan token bisa buat berita -> 201, non-staf -> 403
    def test_staf_buat_berita_201_dan_non_staf_403(self):
        payload = {
            "judul": "Berita Baru dari Staf",
            "ringkasan": "Ringkasan berita baru",
            "isi": "Isi lengkap berita baru dari pengujian otomatis.",
            "tanggal_terbit": timezone.now().isoformat(),
            "status": Berita.STATUS_TERBIT,
        }

        # Non-staf -> 403
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {self.normal_token.key}")
        res_non_staff = self.client.post("/api/kelola/berita/", payload, format="json")
        self.assertEqual(res_non_staff.status_code, status.HTTP_403_FORBIDDEN)

        # Staf -> 201
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {self.staff_token.key}")
        res_staff = self.client.post("/api/kelola/berita/", payload, format="json")
        self.assertEqual(res_staff.status_code, status.HTTP_201_CREATED)
