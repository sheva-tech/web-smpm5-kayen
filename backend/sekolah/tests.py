from datetime import timedelta
from django.contrib.auth.models import User
from django.urls import reverse
from django.utils import timezone
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.test import APITestCase

from .models import Berita, Layanan, Pengurus, PesanMasuk, Profil


class SekolahAPITests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(username="admin_test", password="password123", is_staff=True)
        self.token = Token.objects.create(user=self.user)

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

    def test_publik_bisa_akses_profil_dan_misi_list(self):
        response = self.client.get("/api/profil/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["misi_list"], ["Misi pertama", "Misi kedua"])

    def test_publik_hanya_melihat_berita_terbit(self):
        response = self.client.get("/api/berita/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(response.data["results"][0]["judul"], "Berita Terbit Sekolah")

    def test_publik_bisa_kirim_pesan_tapi_tidak_bisa_lihat_daftar_pesan(self):
        payload = {
            "nama": "Wali Murid",
            "email": "wali@example.com",
            "subjek": "Tanya PPDB",
            "pesan": "Kapan pendaftaran dibuka?",
        }
        res_post = self.client.post("/api/pesan/", payload, format="json")
        self.assertEqual(res_post.status_code, status.HTTP_201_CREATED)

        res_get = self.client.get("/api/pesan/")
        self.assertEqual(res_get.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_admin_login_bisa_lihat_draf_dan_pesan_masuk(self):
        PesanMasuk.objects.create(
            nama="Pengirim",
            email="pengirim@example.com",
            subjek="Halo",
            pesan="Isi pesan",
        )
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {self.token.key}")

        res_berita = self.client.get("/api/berita/")
        self.assertEqual(res_berita.status_code, status.HTTP_200_OK)
        self.assertEqual(res_berita.data["count"], 2)

        res_pesan = self.client.get("/api/pesan/")
        self.assertEqual(res_pesan.status_code, status.HTTP_200_OK)
        self.assertEqual(len(res_pesan.data), 1)
