import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, GraduationCap, ChevronDown, ArrowRight } from 'lucide-react';

export default function Navbar({ profil }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [logoError, setLogoError] = useState(false);

  const navMenus = [
    { to: '/', label: 'Beranda' },
    {
      label: 'Profil',
      to: '/profil/sambutan',
      children: [
        { to: '/profil/sambutan', label: 'Sambutan Kepala Sekolah' },
        { to: '/profil/sejarah', label: 'Sejarah Sekolah' },
        { to: '/profil/visi-misi', label: 'Visi & Misi' },
        { to: '/profil/guru', label: 'Profil Guru' },
        { to: '/layanan', label: 'Program & Ekstrakurikuler' },
      ],
    },
    {
      label: 'SPMB / PPDB',
      to: '/ppdb/brosur',
      children: [
        { to: '/ppdb/brosur', label: 'Brosur & Info SPMB' },
        { to: '/ppdb/pendaftaran', label: 'Pendaftaran Online' },
      ],
    },
    { to: '/berita', label: 'Berita' },
    { to: '/galeri', label: 'Galeri' },
    { to: '/kontak', label: 'Kontak' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-18 py-2">
          {/* Identitas Sekolah */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            {!logoError ? (
              <img
                src="/images/logo-smpm5kayen.jpg"
                alt="Logo SMP Muhammadiyah 5 Kayen"
                onError={() => setLogoError(true)}
                className="w-10 h-10 rounded-full object-contain bg-white border border-slate-200 p-0.5 shrink-0"
              />
            ) : (
              <div className="w-10 h-10 rounded-lg bg-sky-800 text-white flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
            )}
            <div className="leading-tight">
              <p className="font-bold text-slate-900 text-sm sm:text-base whitespace-nowrap">
                {profil?.nama || 'SMP Muhammadiyah 5 Kayen'}
              </p>
              <p className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                Kabupaten Pati • Jawa Tengah
              </p>
            </div>
          </Link>

          {/* Menu Desktop — Satu Baris Rapi */}
          <nav className="hidden lg:flex items-center gap-1 h-full">
            {navMenus.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    to={item.to}
                    className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                      openDropdown === item.label
                        ? 'text-sky-800 bg-sky-50/70'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        openDropdown === item.label ? 'rotate-180 text-sky-700' : 'text-slate-400'
                      }`}
                    />
                  </Link>

                  {openDropdown === item.label && (
                    <div className="absolute left-0 top-full pt-1.5 w-60 z-50">
                      <div className="bg-white rounded-xl shadow-lg border border-slate-200/80 py-2 px-1.5">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.label}
                            to={sub.to}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-3.5 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-800 transition-colors"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-sky-800 bg-sky-50/70 font-semibold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}

            {/* Tombol CTA Utama: Daftar SPMB (Menggantikan Portal Staff) */}
            <Link
              to="/ppdb/pendaftaran"
              className="ml-3 inline-flex items-center gap-1.5 bg-sky-800 hover:bg-sky-900 text-white text-sm font-semibold px-4 py-2 rounded-lg whitespace-nowrap transition-colors"
            >
              Daftar SPMB
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </nav>

          {/* Tombol Hamburger Mobile */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            aria-label="Buka menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {menuOpen && (
        <div className="lg:hidden bg-white px-4 pt-2 pb-4 space-y-1 border-t border-slate-200 max-h-[80vh] overflow-y-auto">
          {navMenus.map((item) =>
            item.children ? (
              <div key={item.label} className="py-0.5">
                <button
                  onClick={() =>
                    setOpenDropdown(openDropdown === item.label ? null : item.label)
                  }
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-50"
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openDropdown === item.label ? 'rotate-180 text-sky-700' : 'text-slate-400'
                    }`}
                  />
                </button>
                {openDropdown === item.label && (
                  <div className="mt-1 ml-3 pl-3 border-l border-slate-200 space-y-0.5">
                    {item.children.map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.to}
                        onClick={() => {
                          setMenuOpen(false);
                          setOpenDropdown(null);
                        }}
                        className="block px-3 py-2 rounded-lg text-sm text-slate-600 hover:text-sky-800 hover:bg-sky-50"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                    isActive
                      ? 'bg-sky-50 text-sky-800 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}

          <Link
            to="/ppdb/pendaftaran"
            onClick={() => setMenuOpen(false)}
            className="block mt-3 text-center bg-sky-800 hover:bg-sky-900 text-white font-semibold text-sm px-4 py-2.5 rounded-lg"
          >
            Daftar SPMB
          </Link>
        </div>
      )}
    </header>
  );
}
