from datetime import timedelta
from django.core.management.base import BaseCommand
from django.utils import timezone

from sekolah.models import (
    Agenda,
    Berita,
    Layanan,
    Pengurus,
    Profil,
    TautanTerkait,
)


class Command(BaseCommand):
    help = "Mengisi data awal SMP Muhammadiyah 5 Kayen ke database"

    def handle(self, *args, **options):
        self.stdout.write("Memulai pengisian data SMP Muhammadiyah 5 Kayen...")

        Profil.objects.update_or_create(
            id=1,
            defaults={
                "nama": "SMP Muhammadiyah 5 Kayen",
                "nama_singkat": "SMPM 5 Kayen",
                "jenis": "AUM pendidikan",
                "organisasi_induk": "PCM Kayen / PDM Kabupaten Pati",
                "tagline": "Mewujudkan Pembelajaran Mendalam yang Berkesadaran, Bermakna, dan Menggembirakan",
                "tentang": (
                    "Pada transformasi tahun 2025, SMP Muhammadiyah 5 Kayen mengadopsi pendekatan "
                    "Pembelajaran Mendalam (Deep Learning) sebagai fondasi utama dalam meningkatkan mutu "
                    "pendidikan. Pendekatan ini menempatkan peserta didik sebagai pembelajar aktif dalam "
                    "suasana yang berkesadaran, bermakna, dan menggembirakan, didukung 9 ruang kelas "
                    "fleksibel, pojok baca literasi, serta taman edukatif."
                ),
                "sejarah": (
                    "SMP Muhammadiyah 5 Kayen berdiri berdasarkan SK Pendirian Nomor 1951/I.03-4/M "
                    "tertanggal 21 Juli 1979 dan mulai beroperasi pada tahun 1980 di Jl. Perhutani No. 1, "
                    "Kecamatan Kayen, Kabupaten Pati. Sejak awal berdirinya, sekolah berkomitmen "
                    "menghadirkan layanan pendidikan menengah pertama berbasis nilai-nilai Islami yang holistik."
                ),
                "visi": "Terwujudnya Anak Didik yang Religius, Berakhlak Mulia dan Berilmu Pengetahuan Tinggi",
                "misi": "\n".join([
                    "Meningkatkan keimanan dan ketakwaan terhadap Tuhan Yang Maha Esa.",
                    "Memberikan bekal pemahaman dasar-dasar ilmu keislaman.",
                    "Menanamkan sikap dan budi pekerti yang luhur.",
                    "Melaksanakan pembelajaran dan bimbingan secara efektif dan efisien.",
                    "Meningkatkan penguasaan ilmu pengetahuan dan teknologi yang berwawasan lingkungan.",
                    "Melaksanakan kegiatan ekstrakurikuler yang menitikberatkan pada norma keagamaan.",
                ]),
                "alamat": "Jl. Perhutani No. 1, Kec. Kayen, Kab. Pati, Jawa Tengah 59171",
                "telepon": "082310803410",
                "email": "Smpmuhammadiyah_kayen@yahoo.com",
                "jam_layanan": "Senin – Sabtu, 07.00 – 14.00 WIB",
                "angka_1_label": "Tahun Berdiri",
                "angka_1_nilai": "1979",
                "angka_2_label": "Pendidik & Tendik",
                "angka_2_nilai": "21",
                "angka_3_label": "Ruang Kelas",
                "angka_3_nilai": "9",
            },
        )

        pengurus_list = [
            {"nama": "Drs. Muh. Rofiq Afton", "jabatan": "Kepala Sekolah", "periode": "2026–2027", "urutan": 1},
            {"nama": "Arif Khoirul Jihad, S.Pd.", "jabatan": "Wakil Kepala Sekolah Bidang Kurikulum", "periode": "2026–2027", "urutan": 2},
            {"nama": "Handoyo, S.E.", "jabatan": "Bendahara", "periode": "2026–2027", "urutan": 3},
            {"nama": "Aris Wicaksana, S.I.Pust.", "jabatan": "Kepala Tata Usaha / Operator", "periode": "2026–2027", "urutan": 4},
        ]
        for p in pengurus_list:
            Pengurus.objects.update_or_create(
                nama=p["nama"],
                defaults=p,
            )

        layanan_list = [
            {
                "nama": "Kepanduan Hizbul Wathan (Ekstrakurikuler Wajib)",
                "ringkasan": "Pendidikan kepanduan khas Muhammadiyah untuk seluruh siswa kelas VII–IX guna membentuk jiwa kepemimpinan dan kemandirian.",
                "deskripsi": (
                    "Ekstrakurikuler wajib Hizbul Wathan (HW) diikuti oleh seluruh peserta didik kelas VII, VIII, dan IX "
                    "dengan alokasi 2 jam pelajaran setiap pekan sebagai suplemen pencapaian 8 Dimensi Profil Lulusan."
                ),
                "urutan": 1,
            },
            {
                "nama": "Tahfidz & Baca Tulis Al-Qur'an (BTQ)",
                "ringkasan": "Program pembinaan literasi Al-Qur'an dan hafalan untuk menumbuhkan karakter religius dan berakhlak mulia.",
                "deskripsi": (
                    "Program Tahfidz Al-Qur'an dan BTQ membimbing peserta didik kelas VII–IX agar mampu membaca Al-Qur'an "
                    "dengan tartil, menghafal surah pilihan, serta siap berprestasi dalam ajang musabaqah keagamaan."
                ),
                "urutan": 2,
            },
            {
                "nama": "Koding & Kecerdasan Artifisial (KKA) & Klub Koding",
                "ringkasan": "Pembelajaran pilihan berbasis teknologi modern (berpikir komputasional, Scratch, dan pengenalan dasar AI).",
                "deskripsi": (
                    "Merujuk Permendikdasmen Nomor 13 Tahun 2025, SMP Muhammadiyah 5 Kayen menyelenggarakan mata pelajaran "
                    "pilihan Koding dan Kecerdasan Artifisial (KKA) bagi kelas VII serta Klub Koding Ceria berbasis Scratch."
                ),
                "urutan": 3,
            },
            {
                "nama": "Seni Bela Diri Tapak Suci Putera Muhammadiyah",
                "ringkasan": "Ekstrakurikuler seni bela diri untuk melatih ketangkasan fisik, sportivitas, dan kepercayaan diri siswa.",
                "deskripsi": (
                    "Latihan rutin seni bela diri Tapak Suci bagi peserta didik kelas VII dan VIII untuk mengasah kebugaran, "
                    "kedisiplinan, serta mempersiapkan atlet pelajar menuju kejuaraan tingkat daerah."
                ),
                "urutan": 4,
            },
            {
                "nama": "Seni & Budaya Islami (Rebana, Paduan Suara, & Seni Tari)",
                "ringkasan": "Wadah pengembangan bakat seni musik, vokal, dan tari tradisional/Islami menuju ajang festival seni pelajar.",
                "deskripsi": (
                    "Meliputi ekstrakurikuler Rebana, Seni Musik & Paduan Suara, serta Seni Tari yang dibina oleh guru "
                    "pendamping berkompeten untuk menyalurkan kreativitas dan kerja sama tim peserta didik."
                ),
                "urutan": 5,
            },
            {
                "nama": "Olahraga & Literasi Media (Bola Voli & Majalah Sekolah)",
                "ringkasan": "Pengembangan minat bakat olahraga beregu bola voli serta jurnalistik kreatif melalui majalah sekolah.",
                "deskripsi": (
                    "Memberikan ruang bagi siswa kelas VII dan VIII untuk mengembangkan bakat olahraga bola voli maupun "
                    "keterampilan menulis, fotografi, dan pengelolaan majalah dinding/sekolah."
                ),
                "urutan": 6,
            },
        ]
        for l in layanan_list:
            Layanan.objects.update_or_create(
                nama=l["nama"],
                defaults=l,
            )

        tautan_list = [
            {"nama": "Pimpinan Pusat Muhammadiyah", "url": "https://muhammadiyah.or.id/", "urutan": 1},
            {"nama": "PWM Jawa Tengah", "url": "https://pwmjateng.com/", "urutan": 2},
            {"nama": "PDM Kabupaten Pati", "url": "https://pdmpati.or.id/", "urutan": 3},
        ]
        for t in tautan_list:
            TautanTerkait.objects.update_or_create(
                nama=t["nama"],
                defaults=t,
            )

        now = timezone.now()
        # Data awal contoh berbasis program resmi KSP (silakan perbarui dengan berita/agenda riil dari sekolah)
        berita_awal = [
            {
                "judul": "Implementasi Kurikulum Pembelajaran Mendalam Tahun Ajaran 2026/2027",
                "ringkasan": "SMP Muhammadiyah 5 Kayen menerapkan kerangka Pembelajaran Mendalam yang berkesadaran, bermakna, dan menggembirakan.",
                "isi": (
                    "Memasuki tahun ajaran 2026/2027, SMP Muhammadiyah 5 Kayen memperkuat transformasi mutu pembelajaran "
                    "melalui pendekatan Pembelajaran Mendalam (Deep Learning) serta mata pelajaran pilihan Koding dan "
                    "Kecerdasan Artifisial (KKA) bagi peserta didik kelas VII."
                ),
                "tanggal_terbit": now - timedelta(days=10),
                "status": Berita.STATUS_TERBIT,
            },
            {
                "judul": "Latihan Rutin Kepanduan Hizbul Wathan Bentuk Karakter Kepemimpinan Siswa",
                "ringkasan": "Seluruh siswa kelas VII hingga IX mengikuti kegiatan kepanduan wajib Hizbul Wathan setiap pekan.",
                "isi": (
                    "Kegiatan kepanduan Hizbul Wathan di SMP Muhammadiyah 5 Kayen dilaksanakan secara rutin sebagai wadah "
                    "pembinaan kedisiplinan, kemandirian, tanggung jawab, dan semangat gotong royong bagi seluruh siswa."
                ),
                "tanggal_terbit": now - timedelta(days=5),
                "status": Berita.STATUS_TERBIT,
            },
        ]
        for b in berita_awal:
            Berita.objects.update_or_create(
                judul=b["judul"],
                defaults=b,
            )

        agenda_awal = [
            {
                "nama_kegiatan": "Latihan Rutin Kepanduan Hizbul Wathan & Ekstrakurikuler",
                "waktu_mulai": now + timedelta(days=3),
                "tempat": "Halaman SMP Muhammadiyah 5 Kayen",
                "keterangan": "Kegiatan pembinaan karakter dan minat bakat bagi seluruh peserta didik kelas VII–IX.",
            },
            {
                "nama_kegiatan": "Penerimaan Peserta Didik Baru (PPDB) Tahun Pelajaran 2027/2028",
                "waktu_mulai": now + timedelta(days=30),
                "tempat": "Kantor Tata Usaha SMP Muhammadiyah 5 Kayen",
                "keterangan": "Informasi pendaftaran peserta didik baru jalur reguler dan prestasi.",
            },
        ]
        for a in agenda_awal:
            Agenda.objects.update_or_create(
                nama_kegiatan=a["nama_kegiatan"],
                defaults=a,
            )

        self.stdout.write(self.style.SUCCESS("Data awal SMP Muhammadiyah 5 Kayen berhasil diisi!")) 