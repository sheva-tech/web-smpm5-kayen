from django.db import models
from django.utils import timezone
from django.utils.text import slugify


def generate_unique_slug(instance, value, slug_field_name="slug"):
    slug = slugify(value) or "item"
    ModelClass = instance.__class__
    unique_slug = slug
    counter = 2
    qs = ModelClass.objects.all()
    if instance.pk:
        qs = qs.exclude(pk=instance.pk)
    while qs.filter(**{slug_field_name: unique_slug}).exists():
        unique_slug = f"{slug}-{counter}"
        counter += 1
    return unique_slug


class Profil(models.Model):
    JENIS_CHOICES = [
        ("PRM", "PRM"),
        ("AUM pendidikan", "AUM pendidikan"),
        ("AUM kesehatan", "AUM kesehatan"),
        ("AUM sosial", "AUM sosial"),
        ("AUM ekonomi", "AUM ekonomi"),
        ("AUM lainnya", "AUM lainnya"),
    ]

    nama = models.CharField(max_length=200)
    nama_singkat = models.CharField(max_length=100)
    jenis = models.CharField(max_length=50, choices=JENIS_CHOICES, default="AUM pendidikan")
    organisasi_induk = models.CharField(max_length=200)
    tagline = models.CharField(max_length=255)
    tentang = models.TextField()
    sejarah = models.TextField()
    visi = models.TextField()
    misi = models.TextField(help_text="Tulis satu misi per baris")
    alamat = models.TextField()
    telepon = models.CharField(max_length=50)
    email = models.EmailField()
    jam_layanan = models.CharField(max_length=200, blank=True, default="")
    gambar_utama = models.ImageField(upload_to="profil/", blank=True, null=True)

    angka_1_label = models.CharField(max_length=100)
    angka_1_nilai = models.CharField(max_length=50)
    angka_2_label = models.CharField(max_length=100)
    angka_2_nilai = models.CharField(max_length=50)
    angka_3_label = models.CharField(max_length=100)
    angka_3_nilai = models.CharField(max_length=50)

    class Meta:
        verbose_name = "Profil Organisasi"
        verbose_name_plural = "Profil Organisasi"

    def __str__(self):
        return self.nama


class Pengurus(models.Model):
    nama = models.CharField(max_length=150)
    jabatan = models.CharField(max_length=150)
    periode = models.CharField(max_length=50)
    foto = models.ImageField(upload_to="pengurus/", blank=True, null=True)
    urutan = models.PositiveIntegerField(default=1)

    class Meta:
        ordering = ["urutan", "id"]
        verbose_name = "Pengurus"
        verbose_name_plural = "Daftar Pengurus"

    def __str__(self):
        return f"{self.nama} - {self.jabatan}"


class Layanan(models.Model):
    nama = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    ringkasan = models.TextField()
    deskripsi = models.TextField()
    gambar = models.ImageField(upload_to="layanan/", blank=True, null=True)
    urutan = models.PositiveIntegerField(default=1)

    class Meta:
        ordering = ["urutan", "id"]
        verbose_name = "Layanan / Program"
        verbose_name_plural = "Daftar Layanan / Program"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(self, self.nama)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nama


class BeritaQuerySet(models.QuerySet):
    def terbit(self):
        return self.filter(
            status=Berita.STATUS_TERBIT,
            tanggal_terbit__lte=timezone.now(),
        )


class BeritaManager(models.Manager):
    def get_queryset(self):
        return BeritaQuerySet(self.model, using=self._db)

    def terbit(self):
        return self.get_queryset().terbit()


class Berita(models.Model):
    STATUS_DRAF = "draf"
    STATUS_TERBIT = "terbit"
    STATUS_CHOICES = [
        (STATUS_DRAF, "Draf"),
        (STATUS_TERBIT, "Terbit"),
    ]

    judul = models.CharField(max_length=250)
    slug = models.SlugField(max_length=270, unique=True, blank=True)
    ringkasan = models.TextField()
    isi = models.TextField()
    gambar_sampul = models.ImageField(upload_to="berita/", blank=True, null=True)
    tanggal_terbit = models.DateTimeField(default=timezone.now)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default=STATUS_DRAF)

    objects = BeritaManager()

    class Meta:
        ordering = ["-tanggal_terbit", "-id"]
        verbose_name = "Berita"
        verbose_name_plural = "Daftar Berita"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(self, self.judul)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.judul

class BeritaGambar(models.Model):
    berita = models.ForeignKey(
        Berita,
        on_delete=models.CASCADE,
        related_name="galeri",
    )
    gambar = models.ImageField(upload_to="berita/galeri/")
    keterangan = models.CharField(max_length=200, blank=True, default="")
    urutan = models.PositiveIntegerField(default=1)

    class Meta:
        ordering = ["urutan", "id"]
        verbose_name = "Gambar Galeri Berita"
        verbose_name_plural = "Gambar Galeri Berita"

    def __str__(self):
        return f"Gambar - {self.berita.judul}"


class Agenda(models.Model):
    nama_kegiatan = models.CharField(max_length=250)
    waktu_mulai = models.DateTimeField()
    tempat = models.CharField(max_length=200)
    keterangan = models.TextField(blank=True, default="")

    class Meta:
        ordering = ["waktu_mulai"]
        verbose_name = "Agenda"
        verbose_name_plural = "Daftar Agenda"

    def __str__(self):
        return self.nama_kegiatan


class PesanMasuk(models.Model):
    nama = models.CharField(max_length=150)
    email = models.EmailField()
    subjek = models.CharField(max_length=200)
    pesan = models.TextField()
    waktu_kirim = models.DateTimeField(auto_now_add=True)
    sudah_dibaca = models.BooleanField(default=False)

    class Meta:
        ordering = ["-waktu_kirim", "-id"]
        verbose_name = "Pesan Masuk"
        verbose_name_plural = "Pesan Masuk"

    def __str__(self):
        return f"{self.subjek} ({self.nama})"


class TautanTerkait(models.Model):
    nama = models.CharField(max_length=150)
    url = models.URLField()
    urutan = models.PositiveIntegerField(default=1)

    class Meta:
        ordering = ["urutan", "id"]
        verbose_name = "Tautan Terkait"
        verbose_name_plural = "Tautan Terkait"

    def __str__(self):
        return self.nama

class Galeri(models.Model):
    TIPE_FOTO = "foto"
    TIPE_VIDEO = "video"
    TIPE_CHOICES = [
        (TIPE_FOTO, "Foto"),
        (TIPE_VIDEO, "Video"),
    ]

    judul = models.CharField(max_length=200)
    tipe = models.CharField(max_length=10, choices=TIPE_CHOICES, default=TIPE_FOTO)
    gambar = models.ImageField(upload_to="galeri/", blank=True, null=True)
    url_video = models.URLField(blank=True, default="", help_text="Link YouTube jika tipe Video")
    keterangan = models.TextField(blank=True, default="")
    tanggal_upload = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-tanggal_upload", "-id"]
        verbose_name = "Galeri"
        verbose_name_plural = "Galeri Foto & Video"

    def __str__(self):
        return f"[{self.tipe.upper()}] {self.judul}"
