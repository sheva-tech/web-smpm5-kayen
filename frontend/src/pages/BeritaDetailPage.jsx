import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';
import { api } from '../services/api';

export default function BeritaDetailPage() {
  const { slug } = useParams();
  const [berita, setBerita] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getBeritaDetail(slug)
      .then(setBerita)
      .catch(() => setError('Berita tidak ditemukan.'));
  }, [slug]);

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-slate-600 mb-4">{error}</p>
        <Link to="/berita" className="text-sky-700 font-semibold">
          ← Kembali ke daftar berita
        </Link>
      </div>
    );
  }

  if (!berita) return <div className="max-w-3xl mx-auto px-4 py-16 text-slate-500">Memuat...</div>;

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <Link
        to="/berita"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800 mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Kembali ke Berita & Agenda
      </Link>

      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
          <Calendar className="w-4 h-4 text-sky-700" />
          {new Date(berita.tanggal_terbit).toLocaleDateString('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-4">
          {berita.judul}
        </h1>

        <p className="text-base font-medium text-slate-600 border-l-4 border-amber-500 pl-4 mb-6">
          {berita.ringkasan}
        </p>

        {/* Foto Sampul Utama */}
        {berita.gambar_sampul && (
          <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <img
              src={berita.gambar_sampul}
              alt={berita.judul}
              className="w-full max-h-[460px] object-cover block"
            />
          </div>
        )}

        {/* Isi Berita */}
        <div className="text-slate-800 leading-relaxed whitespace-pre-line">
          {berita.isi}
        </div>

        {/* Galeri Foto Tambahan (muncul otomatis jika ada lebih dari 1 foto) */}
        {Array.isArray(berita.galeri) && berita.galeri.length > 0 && (
          <div className="mt-8 pt-6 border-t border-slate-200 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-sky-700">
              Dokumentasi Lainnya
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {berita.galeri.map((foto, idx) => (
                <div
                  key={foto.id || idx}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
                >
                  <img
                    src={foto.gambar || foto}
                    alt={`${berita.judul} - Dokumentasi ${idx + 1}`}
                    className="w-full h-56 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
