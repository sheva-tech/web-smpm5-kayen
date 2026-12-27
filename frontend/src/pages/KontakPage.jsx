import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { api } from '../services/api';

export default function KontakPage({ profil }) {
  const [form, setForm] = useState({ nama: '', email: '', subjek: '', pesan: '' });
  const [loading, setLoading] = useState(false);
  const [sukses, setSukses] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSukses(false);
    try {
      await api.kirimPesan(form);
      setSukses(true);
      setForm({ nama: '', email: '', subjek: '', pesan: '' });
    } catch (err) {
      setError(err.message || 'Gagal mengirim pesan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="border-b border-slate-200 pb-6 mb-8">
        <p className="text-sm font-semibold text-sky-700 uppercase tracking-wider">
          Layanan Informasi & PPDB
        </p>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1">Hubungi Kami</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Info Kontak */}
        <div className="lg:col-span-2 bg-sky-900 text-white rounded-2xl p-7 space-y-6"> 
          <div>
            <h2 className="text-xl font-bold mb-2">
              {profil?.nama || 'SMP Muhammadiyah 5 Kayen'}
            </h2>
            <p className="text-sm text-sky-200"> 
              Silakan hubungi kantor tata usaha atau kirimkan pesan melalui formulir di samping.
            </p>
          </div>

          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <span>{profil?.alamat || 'Jl. Perhutani No. 1, Kec. Kayen, Kab. Pati'}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-amber-400 shrink-0" />
              <span>{profil?.telepon || '082310803410'}</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-amber-400 shrink-0" />
              <span>{profil?.email || 'Smpmuhammadiyah_kayen@yahoo.com'}</span>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-amber-400 shrink-0" />
              <span>{profil?.jam_layanan || 'Senin – Sabtu, 07.00 – 14.00 WIB'}</span>
            </li>
          </ul>
          <div className="pt-4 border-t border-sky-800">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
              Media Sosial Resmi
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://web.facebook.com/p/SMP-Muhammadiyah-05-Kayen-100067298811525/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors"
              >
                Facebook Resmi
              </a>
              <a
                href="https://youtu.be/i4FswAKYUUM"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors"
              >
                Channel YouTube Resmi 
              </a>
            </div>
          </div> 
        </div>

        {/* Formulir Kirim Pesan */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-7 border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Kirim Pesan / Pertanyaan</h2>

          {sukses && (
            <div className="mb-5 p-4 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-sm flex items-center gap-2.5">
              <CheckCircle className="w-5 h-5 text-sky-600 shrink-0" />
              <span>Terima kasih! Pesan Anda telah terkirim ke pengurus sekolah.</span>
            </div>
          )}

          {error && (
            <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={form.nama}
                  onChange={(e) => setForm({ ...form, nama: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
                  placeholder="Nama Anda"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Alamat Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
                  placeholder="nama@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Subjek</label>
              <input
                type="text"
                required
                value={form.subjek}
                onChange={(e) => setForm({ ...form, subjek: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
                placeholder="Contoh: Informasi Pendaftaran Siswa Baru"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Isi Pesan</label>
              <textarea
                rows={4}
                required
                value={form.pesan}
                onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
                placeholder="Tuliskan pesan atau pertanyaan Anda..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 bg-sky-800 hover:bg-sky-700 disabled:opacity-50 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {loading ? 'Mengirim...' : 'Kirim Pesan'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}