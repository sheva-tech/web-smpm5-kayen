import { useEffect, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { CheckCircle2, UserCheck, Building2 } from 'lucide-react';
import { api } from '../services/api';

export default function ProfilPage({ profil }) {
  const { bagian } = useParams();
  const [pengurus, setPengurus] = useState([]);

  useEffect(() => {
    api.getPengurus().then(setPengurus).catch(console.error);
  }, []);

  if (!bagian) {
    return <Navigate to="/profil/sambutan" replace />;
  }

  const subMenus = [
    { slug: 'sambutan', label: 'Sambutan Kepala Sekolah' },
    { slug: 'sejarah', label: 'Sejarah Sekolah' },
    { slug: 'visi-misi', label: 'Visi & Misi' },
    { slug: 'guru', label: 'Profil Guru' },
  ];

  const kepsek = pengurus[0];
  const activeTitle = subMenus.find((m) => m.slug === bagian)?.label || 'Profile Sekolah';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      {/* Header Halaman */}
      <div className="border-b border-slate-200 pb-6">
        <p className="text-sm font-semibold text-sky-700 uppercase tracking-wider">
          Profile Sekolah
        </p>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1">{activeTitle}</h1>
      </div>

            {/* Konten Halaman Sesuai Sub-Menu yang Dibuka */}
        {bagian === 'sambutan' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* KOLOM KIRI: Kotak Foto Saja */}
          <div className="lg:col-span-4">
            <div className="bg-white p-2 rounded-2xl border border-slate-200/80 shadow-sm">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-sky-50 flex items-center justify-center">
                <img
                  src={kepsek?.foto || '/images/kepsek.jpg'}
                  alt={kepsek?.nama || 'Kepala Sekolah'}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextSibling.style.display = 'flex';
                  }}
                  className="w-full h-full object-cover object-top"
                />
                <div className="hidden w-full h-full items-center justify-center text-sky-800">
                  <UserCheck className="w-16 h-16" />
                </div>
              </div>
            </div>
          </div>

          {/* KOLOM KANAN: Teks Sambutan di Luar Kotak */}
          <div className="lg:col-span-8 pt-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Assalamu’alaikum Warahmatullahi Wabarakatuh
            </h2>

            {/* Aksen Kutipan & Garis */}
            <div className="flex items-center gap-3 my-4">
              <span className="text-3xl font-serif leading-none text-sky-700 select-none">
                “
              </span>
              <span className="h-[1.5px] w-12 bg-sky-700/60" />
            </div>

            {/* Isi Sambutan dari Backend */}
            <p className="text-slate-700 text-[15px] sm:text-base leading-relaxed whitespace-pre-line max-w-2xl">
              {profil?.tentang || 'Memuat sambutan kepala sekolah...'}
            </p>

            {/* Penutup & Tanda Tangan */}
            <div className="mt-6">
              <p className="text-slate-800 text-[15px]">
                Wassalamu’alaikum Warahmatullahi Wabarakatuh,
              </p>
              <p className="font-bold text-slate-900 text-base mt-1.5">
                {kepsek?.nama || 'Drs. Muh. Rofiq Afton'}
              </p>
              <p className="text-sm text-slate-500">
                {kepsek?.jabatan || 'Kepala SMP Muhammadiyah 5 Kayen'}
              </p>
            </div>
          </div>
        </div>
      )} 

            {bagian === 'sejarah' && (
        <div className="space-y-8">
          {/* KOTAK 1: Sejarah Sekolah */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">
              Perjalanan {profil?.nama || 'SMP Muhammadiyah 5 Kayen'} Sejak {profil?.angka_1_nilai || '1979'}
            </h2>
            <p className="text-slate-600 leading-relaxed whitespace-pre-line">
              {profil?.sejarah || 'Memuat sejarah sekolah...'}
            </p>
          </div>

          {/* KOTAK 2: Lokasi & Google Maps */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-xs font-bold tracking-wider uppercase text-sky-700">
                  LOKASI SEKOLAH
                </p>
                <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">
                  Alamat &amp; Peta {profil?.nama || 'SMP Muhammadiyah 5 Kayen'}
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Jl. Perhutani No. 1, Kec. Kayen, Kab. Pati, Jawa Tengah 59171
                </p>
              </div>

              <a
                href="https://share.google/Ao670Pr8h8zTeDbI4"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors shrink-0"
              >
                <span>Buka di Google Maps</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <iframe
                title="Peta Lokasi SMP Muhammadiyah 5 Kayen"
                src="https://maps.google.com/maps?q=SMP%20Muhammadiyah%205%20Kayen%20Pati&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      )}



      {bagian === 'visi-misi' && (
        <div className="bg-sky-900 text-white rounded-3xl p-8 sm:p-10 space-y-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-white-400">
              Visi Sekolah
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2 leading-snug">
              “{profil?.visi || 'Terwujudnya Anak Didik yang Religius, Berakhlak Mulia dan Berilmu Pengetahuan Tinggi'}”
            </h2>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-white-400">
              Misi Sekolah
            </span>
            <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {(profil?.misi_list || []).map((misi, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 p-4 sm:p-5 rounded-2xl bg-white/10 border border-white/15 hover:bg-white/15 transition-colors"
                >
                  <CheckCircle2 className="text-white text-sm sm:text-[15px] leading-relaxed" />
                  <span>{misi}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {bagian === 'guru' && (
        <div>
          <p className="text-sm text-slate-500 mb-6">
            Jajaran Pimpinan, Pendidik, dan Tata Usaha Periode 2026–2027
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pengurus.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm text-center"
              >
                <div className="w-20 h-20 mx-auto rounded-full bg-sky-100 text-sky-800 flex items-center justify-center mb-3 overflow-hidden">
                  {item.foto ? (
                    <img src={item.foto} alt={item.nama} className="w-full h-full object-cover" />
                  ) : (
                    <UserCheck className="w-9 h-9" />
                  )}
                </div>
                <h3 className="font-bold text-slate-900 text-base">{item.nama}</h3>
                <p className="text-xs font-semibold text-sky-700 mt-1">{item.jabatan}</p>
                <p className="text-xs text-slate-400 mt-1">{item.periode}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
} 