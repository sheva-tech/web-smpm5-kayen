import { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Send, CheckCircle } from 'lucide-react';
import { api } from '../services/api';

export default function PPDBPage({ profil }) {
  const { bagian } = useParams();
  const [form, setForm] = useState({
    namaCalon: '',
    asalSekolah: '',
    noWa: '',
    namaOrtu: '',
  });
  const [loading, setLoading] = useState(false);
  const [sukses, setSukses] = useState(false);

  if (!bagian) {
    return <Navigate to="/ppdb/brosur" replace />;
  }

  const handleDaftarOnline = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSukses(false);
    try {
      await api.kirimPesan({
        nama: `${form.namaCalon} (Wali: ${form.namaOrtu})`,
        email: 'ppdb-online@smpm5kayen.sch.id',
        subjek: `Pendaftaran SPMB Online - ${form.namaCalon}`,
        pesan: `Calon Murid: ${form.namaCalon}\nAsal SD/MI: ${form.asalSekolah}\nNama Orang Tua/Wali: ${form.namaOrtu}\nNo. WhatsApp: ${form.noWa}`,
      });
      setSukses(true);
      setForm({ namaCalon: '', asalSekolah: '', noWa: '', namaOrtu: '' });
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-sm font-semibold text-sky-700 uppercase tracking-wider">
          Penerimaan Siswa Baru 2026 / 2027
        </p>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-1">
          {bagian === 'pendaftaran' ? 'Pendaftaran Online SPMB' : 'Brosur & Informasi SPMB'}
        </h1>
      </div>

      {bagian === 'brosur' ? (
        /* Halaman Brosur: Hanya Menampilkan Gambar Poster */
        <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-sm">
          <div className="max-w-3xl mx-auto overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
            <img
              src="/images/brosur.png"
              alt={`Brosur SPMB ${profil?.nama || 'SMP Muhammadiyah 5 Kayen'}`}
              className="w-full h-auto object-contain block"
            />
          </div>
        </div>
      ) : (
        /* Halaman Formulir Pendaftaran Online SPMB */
        <div className="max-w-2xl bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Formulir Pendaftaran Calon Murid Baru
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            Data pendaftaran akan langsung diterima oleh panitia SPMB {profil?.nama || 'SMP Muhammadiyah 5 Kayen'}.
          </p>

          {sukses && (
            <div className="mb-5 p-4 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-sm flex items-center gap-2.5">
              <CheckCircle className="w-5 h-5 text-sky-600 shrink-0" />
              <span>Pendaftaran berhasil dikirim! Panitia SPMB akan segera menghubungi nomor WhatsApp Anda.</span>
            </div>
          )}

          <form onSubmit={handleDaftarOnline} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Nama Lengkap Calon Siswa
              </label>
              <input
                type="text"
                required
                value={form.namaCalon}
                onChange={(e) => setForm({ ...form, namaCalon: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Asal Sekolah (SD / MI)
              </label>
              <input
                type="text"
                required
                value={form.asalSekolah}
                onChange={(e) => setForm({ ...form, asalSekolah: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Nama Orang Tua / Wali
              </label>
              <input
                type="text"
                required
                value={form.namaOrtu}
                onChange={(e) => setForm({ ...form, namaOrtu: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Nomor WhatsApp Aktif
              </label>
              <input
                type="tel"
                required
                value={form.noWa}
                onChange={(e) => setForm({ ...form, noWa: e.target.value })}
                placeholder="Contoh: 081234567890"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 bg-sky-800 hover:bg-sky-700 text-white font-semibold text-sm px-6 py-3 rounded-xl cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {loading ? 'Mengirim Pendaftaran...' : 'Kirim Formulir Pendaftaran'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
