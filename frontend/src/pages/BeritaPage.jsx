import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, MapPin } from 'lucide-react';
import { api } from '../services/api';

export default function BeritaPage() {
  const [berita, setBerita] = useState([]);
  const [agenda, setAgenda] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchBerita = (keyword = '') => {
    setLoading(true);
    const query = keyword ? `?search=${encodeURIComponent(keyword)}` : '';
    api.getBerita(query)
      .then((data) => setBerita(data.results || data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchBerita();
    api.getAgenda().then(setAgenda).catch(console.error);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchBerita(search);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="border-b border-slate-200 pb-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-sky-700 uppercase tracking-wider">
            Kabar Sekolah
          </p>
          <h1 className="text-3xl font-extrabold text-slate-900 mt-1">Berita & Agenda Kegiatan</h1>
        </div>

        <form onSubmit={handleSearch} className="flex gap-2 w-full sm:w-80">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari berita..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
            />
          </div>
          <button
            type="submit"
            className="bg-sky-800 hover:bg-sky-700 text-white text-sm font-semibold px-4 py-2 rounded-xl cursor-pointer"
          >
            Cari
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Daftar Berita */}
        <div className="lg:col-span-2 space-y-5">
          {loading ? (
            <p className="text-slate-500">Memuat berita...</p>
          ) : berita.length === 0 ? (
            <p className="text-slate-500 bg-white p-6 rounded-xl border border-slate-200">
              Belum ada berita yang cocok dengan pencarian.
            </p>
          ) : (
            berita.map((b) => (
              <article
                key={b.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
              >
                <p className="text-xs text-slate-400 mb-1.5">
                  {new Date(b.tanggal_terbit).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
                <Link
                  to={`/berita/${b.slug}`}
                  className="text-xl font-bold text-slate-900 hover:text-sky-700 transition-colors"
                >
                  {b.judul}
                </Link>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{b.ringkasan}</p>
                <Link
                  to={`/berita/${b.slug}`}
                  className="inline-block mt-3 text-sm font-semibold text-sky-700 hover:text-sky-800"
                >
                  Baca selengkapnya →
                </Link>
              </article>
            ))
          )}
        </div>

        {/* Daftar Agenda */}
        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-4">Agenda Sekolah</h2>
          <div className="space-y-4">
            {agenda.map((a) => (
              <div key={a.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 mb-1.5">
                  <Calendar className="w-4 h-4" />
                  {new Date(a.waktu_mulai).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </div>
                <h3 className="font-bold text-slate-900">{a.nama_kegiatan}</h3>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {a.tempat}
                </p>
                {a.keterangan && (
                  <p className="text-xs text-slate-600 mt-2 pt-2 border-t border-slate-100">
                    {a.keterangan}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}