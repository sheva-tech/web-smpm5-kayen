import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, ArrowLeft } from 'lucide-react';
import { api } from '../services/api';

export default function LayananPage() {
  const [layanan, setLayanan] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getLayanan()
      .then((d) => setLayanan(d.results || d || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800 mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
      </Link>

      <div className="border-b border-slate-200 pb-6 mb-8">
        <p className="text-sm font-semibold text-sky-700 uppercase tracking-wider">
          Kurikulum &amp; Ekstrakurikuler
        </p>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1">
          Program &amp; Layanan Pendidikan
        </h1>
        <p className="text-slate-600 mt-2 max-w-2xl">
          Berbagai program pembinaan karakter Islami, kepanduan, literasi, olahraga, hingga teknologi modern di SMP Muhammadiyah 5 Kayen.
        </p>
      </div>

      {loading ? (
        <p className="text-slate-500">Memuat daftar program...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {layanan.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="h-44 bg-gradient-to-br from-sky-50 to-sky-100/70 flex items-center justify-center overflow-hidden">
                  {item.gambar ? (
                    <img
                      src={item.gambar}
                      alt={item.nama}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <BookOpen className="w-12 h-12 text-sky-700/60" />
                  )}
                </div>
                <div className="p-6">
                  <h2 className="font-bold text-lg text-slate-900 mb-2">{item.nama}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.ringkasan}</p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <Link
                  to={`/layanan/${item.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800"
                >
                  Lihat detail program <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
