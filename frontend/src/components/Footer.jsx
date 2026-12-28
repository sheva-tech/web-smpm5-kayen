import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  GraduationCap,
} from 'lucide-react';

const FacebookIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export default function Footer({ profil, tautan = [] }) {
  const sosmedLinks = [
    {
      name: 'Facebook SMP Muhammadiyah 5 Kayen',
      href: 'https://web.facebook.com/p/SMP-Muhammadiyah-05-Kayen-100067298811525/',
      icon: FacebookIcon,
    },
    {
      name: 'YouTube SMP Muhammadiyah 5 Kayen',
      href: 'https://youtu.be/i4FswAKYUUM',
      icon: YoutubeIcon,
    },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 mt-20 border-t-4 border-amber-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <img
              src="/images/logo-smpm5kayen.jpg"
              alt="Logo SMP Muhammadiyah 5 Kayen"
              className="w-10 h-10 rounded-full object-contain bg-white p-0.5 shrink-0"
            /> 

            <h3 className="text-white font-bold text-base leading-snug">
              {profil?.nama || 'SMP Muhammadiyah 5 Kayen'}
            </h3>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed mb-4">
            {profil?.tagline ||
              'Mewujudkan Pembelajaran Mendalam yang Berkesadaran, Bermakna, dan Menggembirakan.'}
          </p>
          <div className="flex items-center gap-2.5">
            {sosmedLinks.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-emerald-700 text-slate-200 hover:text-white flex items-center justify-center transition-colors"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
            Menu Utama
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/profil/sambutan" className="hover:text-amber-400">Profil & Sejarah</Link></li>
            <li><Link to="/layanan" className="hover:text-amber-400">Program & Ekstrakurikuler</Link></li>
            <li><Link to="/ppdb/brosur" className="hover:text-amber-400">Informasi SPMB / PPDB</Link></li>
            <li><Link to="/berita" className="hover:text-amber-400">Berita & Agenda</Link></li>
            <li><Link to="/galeri" className="hover:text-amber-400">Galeri Foto & Video</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
            Kontak Sekolah
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{profil?.alamat || 'Jl. Perhutani No. 1, Kec. Kayen, Kab. Pati'}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{profil?.telepon || '082310803410'}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="break-all">{profil?.email || 'Smpmuhammadiyah_kayen@yahoo.com'}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{profil?.jam_layanan || 'Senin – Sabtu, 07.00 – 14.00 WIB'}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
            Tautan Pendidikan
          </h4>
          {tautan.length > 0 ? (
            <ul className="space-y-2 text-sm">
              {tautan.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-amber-400 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {item.nama}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-400">Memuat tautan...</p>
          )}
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
  <p>
    © {new Date().getFullYear()} {profil?.nama || 'SMP Muhammadiyah 5 Kayen'}. Seluruh Hak Cipta Dilindungi.
  </p>
  <p className="mt-1 opacity-80">
    Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework, bukan website resmi SMP Muhammadiyah 5 Kayen.
  </p>
</div>


    </footer>
  );
} 