import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  BookOpen,
  Sparkles,
  MapPin,
  Award,
  Users,
  UserCheck,
  Image as ImageIcon,
  PlayCircle,
  PhoneCall,
} from 'lucide-react';
import { api } from '../services/api';
import AnimatedCounter from '../components/AnimatedCounter';

export default function BerandaPage({ profil }) {
  const [layanan, setLayanan] = useState([]);
  const [berita, setBerita] = useState([]);
  const [agenda, setAgenda] = useState([]);
  const [kepsek, setKepsek] = useState(null);
  const [galeri, setGaleri] = useState([]);
  const [loading, setLoading] = useState(true);
  const [playVideo, setPlayVideo] = useState(false);


    useEffect(() => {
    Promise.all([
      api.getLayanan(),
      api.getBerita(),
      api.getAgenda(),
      api.getPengurus(),
      api.getGaleri(),
    ])
      .then(([layananData, beritaData, agendaData, pengurusData, galeriData]) => {
        setLayanan(layananData.slice(0, 3));
        setBerita((beritaData.results || beritaData).slice(0, 3));
        setAgenda(agendaData.slice(0, 3));
        if (Array.isArray(pengurusData) && pengurusData.length > 0) {
          setKepsek(pengurusData[0]);
        }
        const semuaGaleri = galeriData.results || galeriData || [];
        const fotoSaja = semuaGaleri.filter((item) => item.tipe === 'foto' && item.gambar);
        setGaleri(fotoSaja.slice(0, 4));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);


  const quickCards = [
    {
      title: 'SPMB / PPDB 2026',
      desc: 'Informasi pendaftaran murid baru tahun pelajaran 2026/2027.',
      to: '/ppdb',
      icon: Award,
      accent: 'bg-amber-500 text-slate-950',
    },
    {
      title: 'Program Unggulan',
      desc: 'Kurikulum Pembelajaran Mendalam & pembinaan karakter Islami.',
      to: '/layanan',
      icon: BookOpen,
      accent: 'bg-sky-700 text-white',
    },
    {
      title: 'Galeri Sekolah',
      desc: 'Dokumentasi foto & video kegiatan belajar dan ekstrakurikuler.',
      to: '/galeri',
      icon: ImageIcon,
      accent: 'bg-teal-700 text-white',
    },
    {
      title: 'Layanan Informasi',
      desc: 'Hubungi tata usaha atau kirim pertanyaan langsung secara online.',
      to: '/kontak',
      icon: PhoneCall,
      accent: 'bg-slate-800 text-white',
    },
  ];

  return (
    <div>

      {/* 1. HERO BANNER (2 Kolom: Teks Utama + Video Profil YouTube) */}
<section className="relative bg-sky-950 text-white overflow-hidden">
  {/* Latar foto gedung sekolah */}
  <div
    className="absolute inset-0 bg-cover bg-[center_18%] opacity-40"
    style={{ backgroundImage: "url('/images/smpm5kayen_depan.png')" }}
  />
  {/* Overlay gradasi biru gelap (meredam teks di dinding gedung agar judul tajam) */}
  <div className="absolute inset-0 bg-gradient-to-r from-sky-950/95 via-sky-950/75 to-sky-950/35" />

  <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
    <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      
      {/* Kolom Kiri: Teks Ringkas & CTA */}
      <div className="lg:col-span-7 space-y-5">
        <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-tight tracking-tight">
          Mencetak Generasi <br className="hidden sm:block" />
          Religius &amp; Berprestasi
        </h1>

        <p className="text-sm sm:text-base text-sky-100/90 max-w-lg leading-relaxed">
          Pembelajaran mendalam yang bermakna, berkesadaran, dan menggembirakan
          di {profil?.nama || 'SMP Muhammadiyah 5 Kayen'}.
        </p>

                <div className="flex flex-wrap gap-3 pt-2">

          <Link

            to="/ppdb/pendaftaran"

            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-900 font-semibold text-sm px-5 py-3 rounded-xl shadow-sm transition-colors"

          >

            <span>Daftar SPMB</span>

            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">

              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />

            </svg>

          </Link>

 

          <Link

            to="/profil/sambutan"

            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm px-5 py-3 rounded-xl backdrop-blur-sm transition-colors"

          >

            Profil Lengkap Sekolah

          </Link>

        </div>

      </div>



      {/* Kolom Kanan: Video Profil YouTube (tanpa caption di bawah) */}
      <div className="lg:col-span-5">
        <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-sky-950">
          <div className="relative aspect-video w-full">
            {playVideo ? (
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/i4FswAKYUUM?autoplay=1"
                title="Video Profil SMP Muhammadiyah 5 Kayen"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlayVideo(true)}
                className="group relative w-full h-full block text-left cursor-pointer"
                aria-label="Putar Video Profil SMP Muhammadiyah 5 Kayen"
              >
                <img
                  src="https://img.youtube.com/vi/i4FswAKYUUM/maxresdefault.jpg"
                  onError={(e) => {
                    e.currentTarget.src = '/images/smpm5kayen_depan.png';
                  }}
                  alt="Video Profil SMP Muhammadiyah 5 Kayen"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay tipis + tombol play kaca putih transparan */}
                <div className="absolute inset-0 bg-sky-950/25 group-hover:bg-sky-950/35 transition-colors flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/25 backdrop-blur-md border border-white/50 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <svg className="w-7 h-7 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
 

      {/* 2. Kartu Akses Cepat (Overlapping Hero) */}
     <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-12 relative z-10">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {quickCards.map((card) => {
      const Icon = card.icon;
      return (
        <Link
          key={card.title}
          to={card.to}
          className="group flex items-start gap-3.5 bg-white rounded-2xl p-5 shadow-md border border-slate-200/80 hover:-translate-y-1 transition-all duration-200"
        >
          {/* Ikon di Kiri */}
          <div className={`w-11 h-11 shrink-0 rounded-xl ${card.accent} flex items-center justify-center`}>
            <Icon className="w-5 h-5" />
          </div>

          {/* Teks di Kanan Ikon */}
          <div className="min-w-0">
            <h2 className="font-bold text-slate-900 group-hover:text-sky-700 transition-colors leading-snug">
              {card.title}
            </h2>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              {card.desc}
            </p>
          </div>
        </Link>
      );
    })}
  </div>
</section>

      {/* 3. Sambutan Kepala Sekolah */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 flex flex-col items-center text-center">
            <div className="w-44 h-44 rounded-2xl overflow-hidden bg-sky-50 border-4 border-sky-100 shadow-sm flex items-center justify-center">
              <img
                src={kepsek?.foto || '/images/kepsek.jpg'}
                alt={kepsek?.nama || 'Kepala Sekolah'}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextSibling.style.display = 'flex';
                }}
                className="w-full h-full object-cover"
              />
              <div className="hidden w-full h-full items-center justify-center text-sky-700">
                <UserCheck className="w-16 h-16" />
              </div>
            </div>
            <h3 className="font-extrabold text-slate-900 text-lg mt-4">
              {kepsek?.nama || 'Drs. Muh. Rofiq Afton'}
            </h3>
            <p className="text-xs font-semibold text-sky-700">
              {kepsek?.jabatan || 'Kepala Sekolah'}
            </p>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
              Sambutan Kepala Sekolah
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Mencetak Generasi Religius, Cerdas, dan Berakhlak Mulia
            </h2>
            <p className="text-slate-600 leading-relaxed">
              {profil?.tentang ||
                'SMP Muhammadiyah 5 Kayen berkomitmen menghadirkan pendidikan berkualitas melalui pendekatan Pembelajaran Mendalam (Deep Learning) yang menumbuhkan karakter Islami, nalar kritis, dan kreativitas peserta didik.'}
            </p>
          </div>
        </div>
      </section> 

    {/* 4. STATISTIK SEKOLAH (Terpisah di antara Sambutan & Program) */}
<section className="bg-white border-y border-slate-200/80">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-200/80">
      {[
        { label: profil?.angka_1_label || 'Tahun Berdiri', nilai: profil?.angka_1_nilai || '1979', suffix: '', useSeparator: false },
        { label: 'Jumlah Murid', nilai: '200', suffix: '+', useSeparator: true },
        { label: profil?.angka_2_label || 'Pendidik & Tendik', nilai: profil?.angka_2_nilai || '21', suffix: '', useSeparator: true },
        { label: profil?.angka_3_label || 'Ruang Kelas', nilai: profil?.angka_3_nilai || '9', suffix: '', useSeparator: true },
      ].map((stat, i) => (
        <div key={i} className={`text-center ${i >= 2 ? 'pt-6 md:pt-0' : ''} md:px-4`}>
          <p className="font-heading text-3xl sm:text-4xl font-extrabold text-sky-800">
            <AnimatedCounter
              target={stat.nilai}
              suffix={stat.suffix}
              useSeparator={stat.useSeparator}
            />
          </p>
          <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1.5">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  </div>
</section> 

      {/* 5. Program & Ekstrakurikuler */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
              Layanan Pendidikan
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Program & Ekstrakurikuler
            </h2>
          </div>
          <Link
            to="/layanan"
            className="text-sm font-bold text-sky-700 hover:text-sky-800 inline-flex items-center gap-1"
          >
            Semua program <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <p className="text-sm text-slate-500">Memuat program...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {layanan.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="h-40 bg-gradient-to-br from-sky-100 to-teal-50 flex items-center justify-center overflow-hidden">
                    {item.gambar ? (
                      <img src={item.gambar} alt={item.nama} className="w-full h-full object-cover" />
                    ) : (
                      <BookOpen className="w-12 h-12 text-sky-700/60" />
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-lg text-slate-900 mb-2">{item.nama}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.ringkasan}</p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    to={`/layanan/${item.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-sky-700 hover:text-sky-800"
                  >
                    Detail program <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 6. Berita Terbaru & Agenda */}
      {/* BERITA TERBARU (Kiri) + AGENDA SEKOLAH (Kanan) */}
<section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
    {/* KOLOM KIRI: Berita & Informasi Terbaru (8 kolom) */}
    <div className="lg:col-span-8">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-bold tracking-wider uppercase text-amber-500">
            UPDATE
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Berita & Informasi Terbaru
          </h2>
        </div>
        <Link
          to="/berita"
          className="text-sm font-semibold text-sky-800 hover:text-sky-950 whitespace-nowrap"
        >
          Semua berita →
        </Link>
      </div>

      <div className="space-y-4">
        {(berita || []).slice(0, 3).map((item) => (
          <Link
            key={item.id || item.slug}
            to={`/berita/${item.slug}`}
            className="group flex flex-col sm:flex-row gap-4 bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-200"
          >
            {/* Thumbnail Foto di Kiri */}
            <div className="sm:w-44 h-36 sm:h-28 shrink-0 rounded-xl bg-slate-100 overflow-hidden">
              {item.gambar_sampul ? (
                <img
                  src={item.gambar_sampul} 
                  alt={item.judul}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-sky-50 text-sky-700/70 text-xs font-medium">
                  Foto Berita
                </div>
              )}
            </div>

            {/* Teks di Kanan */}
            <div className="flex-1 flex flex-col justify-center min-w-0">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="bg-amber-100 text-amber-800 text-[11px] font-bold px-2 py-0.5 rounded-md">
                  {item.kategori || 'Artikel'}
                </span>
                <span className="text-xs text-slate-500">
                  {item.tanggal_formatted || item.tanggal || ''}
                </span>
              </div>
              <h3 className="font-heading font-bold text-slate-900 text-base leading-snug group-hover:text-sky-800 transition-colors line-clamp-2">
                {item.judul}
              </h3>
              <p className="text-sm text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                {item.ringkasan || item.isi}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>

        {/* KOLOM KANAN: Agenda Sekolah (4 kolom) */}
    <div className="lg:col-span-4">
      <div className="mb-6">
        <p className="text-xs font-bold tracking-wider uppercase text-sky-700">
          JADWAL
        </p>
        <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          Agenda Sekolah
        </h2>
      </div>

      <div className="space-y-3.5">
        {(agenda || []).slice(0, 4).map((item, idx) => {
          const tanggalObj = item.waktu_mulai ? new Date(item.waktu_mulai) : null;
          const hari = tanggalObj ? tanggalObj.getDate() : '•';
          const bulan = tanggalObj
            ? tanggalObj.toLocaleDateString('id-ID', { month: 'short' }).toUpperCase()
            : '';

          return (
            <div
              key={item.id || idx}
              className="flex items-start gap-3.5 bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm"
            >
              {/* Kotak Tanggal Menonjol */}
              <div className="w-14 h-14 shrink-0 rounded-xl bg-sky-50 border border-sky-100 flex flex-col items-center justify-center text-sky-900">
                <span className="font-heading text-lg font-extrabold leading-none">
                  {hari}
                </span>
                <span className="text-[10px] font-bold tracking-wider mt-0.5 text-sky-700">
                  {bulan}
                </span>
              </div>

              <div className="min-w-0">
                <h3 className="font-heading font-bold text-slate-900 text-sm leading-snug">
                  {item.nama_kegiatan}
                </h3>
                {item.tempat && (
                  <p className="text-xs text-slate-500 mt-1 truncate">
                    {item.tempat}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
    
  </div>
</section> 

            {/* 7. Cuplikan Galeri Foto */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-extrabold text-slate-900">Galeri Kegiatan</h2>
          <Link to="/galeri" className="text-sm font-bold text-sky-700 hover:text-sky-800">
            Buka galeri penuh →
          </Link>
        </div>

        {galeri.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center text-sm text-slate-500">
            Belum ada foto galeri. Tambahkan foto melalui Dashboard Admin → Galeri Foto &amp; Video.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galeri.map((g) => (
              <Link
                key={g.id}
                to="/galeri"
                className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-200 border border-slate-200 block"
              >
                <img
                  src={g.gambar}
                  alt={g.judul}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end p-3.5">
                  <p className="text-xs font-semibold text-white leading-snug line-clamp-2">
                    {g.judul}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section> 
    </div>
  );
} 