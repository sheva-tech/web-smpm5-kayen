import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { api } from '../services/api';

export default function LayananDetailPage() {
  const { slug } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getLayananDetail(slug)
      .then(setItem)
      .catch(() => setError('Program tidak ditemukan.'));
  }, [slug]);

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-slate-600 mb-4">{error}</p>
        <Link to="/layanan" className="text-sky-700 font-semibold">
          ← Kembali ke daftar program
        </Link>
      </div>
    );
  }

  if (!item) return <div className="max-w-3xl mx-auto px-4 py-16 text-slate-500">Memuat...</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <Link
        to="/layanan"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800 mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Kembali ke Program & Layanan
      </Link>

      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
        <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center mb-4">
          <BookOpen className="w-6 h-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">{item.nama}</h1>
        <p className="text-base font-medium text-sky-800 bg-sky-50 p-4 rounded-xl mb-6">
          {item.ringkasan}
        </p>
        <div className="text-slate-700 leading-relaxed whitespace-pre-line">{item.deskripsi}</div>
      </div>
    </div>
  );
}