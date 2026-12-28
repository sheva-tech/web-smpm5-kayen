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
        <div className="max-w-2xl bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-center">
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Pendaftaran Online Belum Dibuka
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            Saat ini informasi resmi mengenai pendaftaran murid baru (SPMB) secara online
            di {profil?.nama || 'SMP Muhammadiyah 5 Kayen'} belum tersedia. Silakan hubungi
            kantor tata usaha atau kirim pesan melalui halaman Kontak untuk informasi lebih lanjut.
          </p>
          <a
            href="/kontak"
            className="inline-flex items-center gap-2 bg-sky-800 hover:bg-sky-700 text-white font-semibold text-sm px-6 py-3 rounded-xl transition"
          >
            Hubungi Sekolah
          </a>
        </div>
      )}
    </div> 
  );
}
