from rest_framework import serializers
from .models import (
    Agenda,
    Berita,
    BeritaGambar,
    Galeri,
    Layanan,
    Pengurus,
    PesanMasuk,
    Profil,
    TautanTerkait,
)


class ProfilSerializer(serializers.ModelSerializer):
    misi_list = serializers.SerializerMethodField()

    class Meta:
        model = Profil
        fields = [
            "id",
            "nama",
            "nama_singkat",
            "jenis",
            "organisasi_induk",
            "tagline",
            "tentang",
            "sejarah",
            "visi",
            "misi",
            "misi_list",
            "alamat",
            "telepon",
            "email",
            "jam_layanan",
            "gambar_utama",
            "angka_1_label",
            "angka_1_nilai",
            "angka_2_label",
            "angka_2_nilai",
            "angka_3_label",
            "angka_3_nilai",
        ]

    def get_misi_list(self, obj) -> list[str]:
        return [line.strip() for line in obj.misi.splitlines() if line.strip()]


class PengurusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pengurus
        fields = ["id", "nama", "jabatan", "periode", "foto", "urutan"]


class LayananSerializer(serializers.ModelSerializer):
    class Meta:
        model = Layanan
        fields = ["id", "nama", "slug", "ringkasan", "deskripsi", "gambar", "urutan"]
        read_only_fields = ["slug"]


class BeritaGambarSerializer(serializers.ModelSerializer):
    class Meta:
        model = BeritaGambar
        fields = ["id", "berita", "gambar", "keterangan", "urutan"]


class BeritaSerializer(serializers.ModelSerializer):
    galeri = BeritaGambarSerializer(many=True, read_only=True)

    class Meta:
        model = Berita
        fields = [
            "id",
            "judul",
            "slug",
            "ringkasan",
            "isi",
            "gambar_sampul",
            "galeri",
            "tanggal_terbit",
            "status",
        ]
        read_only_fields = ["slug"]


class AgendaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Agenda
        fields = ["id", "nama_kegiatan", "waktu_mulai", "tempat", "keterangan"]


class PesanMasukSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanMasuk
        fields = ["id", "nama", "email", "subjek", "pesan", "waktu_kirim", "sudah_dibaca"]
        read_only_fields = ["waktu_kirim"]


class TautanTerkaitSerializer(serializers.ModelSerializer):
    class Meta:
        model = TautanTerkait
        fields = ["id", "nama", "url", "urutan"]


class GaleriSerializer(serializers.ModelSerializer):
    class Meta:
        model = Galeri
        fields = ["id", "judul", "tipe", "gambar", "url_video", "keterangan", "tanggal_upload"]
        read_only_fields = ["tanggal_upload"]
