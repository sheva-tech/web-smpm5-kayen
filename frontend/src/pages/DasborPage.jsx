import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LogOut,
  Mail,
  Newspaper,
  Plus,
  Trash2,
  CheckCircle,
  ImagePlus,
  Pencil,
  Send,
  Users,
  Images,
  LayoutDashboard,
  X,
  Upload,
  Video,
  Globe,
  BookOpen
} from 'lucide-react';
import { api } from '../services/api'; 


export default function DasborPage() {
  const navigate = useNavigate();
  const username = localStorage.getItem('auth_user') || 'Admin';

  // Tab aktif: 'pesan' | 'berita' | 'guru' | 'galeri'
  const [activeTab, setActiveTab] = useState('berita');
  const [notif, setNotif] = useState(null);

  // Data utama
  const [pesanList, setPesanList] = useState([]);
  const [beritaList, setBeritaList] = useState([]);
  const [guruList, setGuruList] = useState([]);
  const [galeriList, setGaleriList] = useState([]);

  // Filter pesan
  const [filterPesan, setFilterPesan] = useState('semua');

  // State Berita
  const sampulInputRef = useRef(null);
  const galeriBeritaInputRef = useRef(null);
  const [editBerita, setEditBerita] = useState(null);
  const [formBerita, setFormBerita] = useState({
    judul: '',
    ringkasan: '',
    isi: '',
    status: 'terbit',
  });
  const [sampulFile, setSampulFile] = useState(null);
  const [galeriBeritaFiles, setGaleriBeritaFiles] = useState([]);
  const [savingBerita, setSavingBerita] = useState(false);

  // State Guru / Pengurus
  const guruFotoRef = useRef(null);
  const [editGuru, setEditGuru] = useState(null);
  const [formGuru, setFormGuru] = useState({
    nama: '',
    jabatan: '',
    periode: '2026/2027',
    urutan: 1,
  });
  const [guruFotoFile, setGuruFotoFile] = useState(null);
  const [savingGuru, setSavingGuru] = useState(false);

  // State Galeri Foto & Video
  const galeriFileRef = useRef(null);
  const [editGaleri, setEditGaleri] = useState(null);
  const [formGaleri, setFormGaleri] = useState({
    judul: '',
    tipe: 'foto',
    url_video: '',
    keterangan: '',
  });
  const [galeriFile, setGaleriFile] = useState(null);
  const [savingGaleri, setSavingGaleri] = useState(false);

  const showNotif = (pesan, tipe = 'sukses') => {
    setNotif({ pesan, tipe });
    setTimeout(() => setNotif(null), 3500);
  };

  const loadData = () => {
    api.getPesanMasuk().then((d) => setPesanList(d.results || d)).catch(console.error);
    api.getBerita('?page_size=50').then((d) => setBeritaList(d.results || d)).catch(console.error);
    api.getPengurus().then((d) => setGuruList(d.results || d)).catch(console.error);
    api.getGaleri().then((d) => setGaleriList(d.results || d)).catch(console.error);
    api.getLayanan().then((d) => setLayananList(d.results || d)).catch(console.error);
  };

  useEffect(() => {
    if (!localStorage.getItem('auth_token')) {
      navigate('/akses-pengurus-smpm5');
      return;
    }
    loadData();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await api.logout();
    } catch {
      // Abaikan jika token sudah kedaluwarsa
    }
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    navigate('/akses-pengurus-smpm5');
  };

  // ================= PESAN MASUK =================
  const handleToggleDibaca = async (pesan) => {
    try {
      await api.tandaiPesanDibaca(pesan.id, !pesan.sudah_dibaca);
      loadData();
    } catch (err) {
      showNotif(err.message, 'error');
    }
  };

  const handleHapusPesan = async (id) => {
    if (!window.confirm('Yakin ingin menghapus pesan ini?')) return;
    try {
      await api.hapusPesan(id);
      showNotif('Pesan berhasil dihapus.');
      loadData();
    } catch (err) {
      showNotif(err.message, 'error');
    }
  };

  // ================= BERITA =================
  const resetFormBerita = () => {
    setEditBerita(null);
    setFormBerita({ judul: '', ringkasan: '', isi: '', status: 'terbit' });
    setSampulFile(null);
    setGaleriBeritaFiles([]);
    if (sampulInputRef.current) sampulInputRef.current.value = '';
    if (galeriBeritaInputRef.current) galeriBeritaInputRef.current.value = '';
  };

  const handleMulaiEditBerita = (b) => {
    setEditBerita(b);
    setFormBerita({
      judul: b.judul || '',
      ringkasan: b.ringkasan || '',
      isi: b.isi || '',
      status: b.status || 'draf',
    });
    setSampulFile(null);
    setGaleriBeritaFiles([]);
    if (sampulInputRef.current) sampulInputRef.current.value = '';
    if (galeriBeritaInputRef.current) galeriBeritaInputRef.current.value = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSimpanBerita = async (e) => {
    e.preventDefault();
    setSavingBerita(true);
    try {
      const formData = new FormData();
      formData.append('judul', formBerita.judul);
      formData.append('ringkasan', formBerita.ringkasan);
      formData.append('isi', formBerita.isi);
      formData.append('status', formBerita.status);

      if (!editBerita) {
        formData.append('tanggal_terbit', new Date().toISOString());
      }
      if (sampulFile) {
        formData.append('gambar_sampul', sampulFile);
      }

      let savedBerita;
      if (editBerita) {
        savedBerita = await api.updateBerita(editBerita.slug, formData);
      } else {
        savedBerita = await api.tambahBerita(formData);
      }

      // Upload banyak foto detail berita jika ada
      if (galeriBeritaFiles.length > 0 && savedBerita?.id) {
        for (let i = 0; i < galeriBeritaFiles.length; i++) {
          const gf = new FormData();
          gf.append('berita', savedBerita.id);
          gf.append('gambar', galeriBeritaFiles[i]);
          gf.append('urutan', i + 1);
          await api.tambahBeritaGambar(gf);
        }
      }

      showNotif(
        editBerita ? 'Berita berhasil diperbarui.' : 'Berita baru berhasil disimpan.'
      );
      resetFormBerita();
      loadData();
    } catch (err) {
      showNotif(err.message, 'error');
    } finally {
      setSavingBerita(false);
    }
  };

  const handleTerbitkanCepat = async (b) => {
    try {
      await api.updateBerita(b.slug, { status: 'terbit' });
      showNotif('Berita berhasil diterbitkan!');
      loadData();
    } catch (err) {
      showNotif(err.message, 'error');
    }
  };

  const handleHapusBerita = async (slug) => {
    if (!window.confirm('Yakin ingin menghapus berita ini?')) return;
    try {
      await api.hapusBerita(slug);
      if (editBerita?.slug === slug) resetFormBerita();
      showNotif('Berita berhasil dihapus.');
      loadData();
    } catch (err) {
      showNotif(err.message, 'error');
    }
  };

  const handleHapusFotoGaleriBerita = async (gambarId) => {
    if (!window.confirm('Hapus foto dokumentasi ini?')) return;
    try {
      await api.hapusBeritaGambar(gambarId);
      setEditBerita((prev) =>
        prev
          ? { ...prev, galeri: (prev.galeri || []).filter((g) => g.id !== gambarId) }
          : null
      );
      showNotif('Foto dokumentasi dihapus.');
      loadData();
    } catch (err) {
      showNotif(err.message, 'error');
    }
  };

  // ================= GURU / PENGURUS =================
  const resetFormGuru = () => {
    setEditGuru(null);
    setFormGuru({ nama: '', jabatan: '', periode: '2026/2027', urutan: guruList.length + 1 });
    setGuruFotoFile(null);
    if (guruFotoRef.current) guruFotoRef.current.value = '';
  };

  const handleMulaiEditGuru = (g) => {
    setEditGuru(g);
    setFormGuru({
      nama: g.nama || '',
      jabatan: g.jabatan || '',
      periode: g.periode || '2026/2027',
      urutan: g.urutan || 1,
    });
    setGuruFotoFile(null);
    if (guruFotoRef.current) guruFotoRef.current.value = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSimpanGuru = async (e) => {
    e.preventDefault();
    setSavingGuru(true);
    try {
      const formData = new FormData();
      formData.append('nama', formGuru.nama);
      formData.append('jabatan', formGuru.jabatan);
      formData.append('periode', formGuru.periode);
      formData.append('urutan', formGuru.urutan);
      if (guruFotoFile) {
        formData.append('foto', guruFotoFile);
      }

      if (editGuru) {
        await api.updatePengurus(editGuru.id, formData);
        showNotif('Data guru berhasil diperbarui.');
      } else {
        await api.tambahPengurus(formData);
        showNotif('Data guru berhasil ditambahkan.');
      }
      resetFormGuru();
      loadData();
    } catch (err) {
      showNotif(err.message, 'error');
    } finally {
      setSavingGuru(false);
    }
  };

  const handleHapusGuru = async (id) => {
    if (!window.confirm('Yakin ingin menghapus data guru ini?')) return;
    try {
      await api.hapusPengurus(id);
      if (editGuru?.id === id) resetFormGuru();
      showNotif('Data guru berhasil dihapus.');
      loadData();
    } catch (err) {
      showNotif(err.message, 'error');
    }
  };

  // ================= GALERI FOTO & VIDEO =================
  const resetFormGaleri = () => {
    setEditGaleri(null);
    setFormGaleri({ judul: '', tipe: 'foto', url_video: '', keterangan: '' });
    setGaleriFile(null);
    if (galeriFileRef.current) galeriFileRef.current.value = '';
  };

  const handleMulaiEditGaleri = (item) => {
    setEditGaleri(item);
    setFormGaleri({
      judul: item.judul || '',
      tipe: item.tipe || 'foto',
      url_video: item.url_video || '',
      keterangan: item.keterangan || '',
    });
    setGaleriFile(null);
    if (galeriFileRef.current) galeriFileRef.current.value = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSimpanGaleri = async (e) => {
    e.preventDefault();
    setSavingGaleri(true);
    try {
      const formData = new FormData();
      formData.append('judul', formGaleri.judul);
      formData.append('tipe', formGaleri.tipe);
      formData.append('keterangan', formGaleri.keterangan);
      if (formGaleri.tipe === 'video') {
        formData.append('url_video', formGaleri.url_video);
      } else if (galeriFile) {
        formData.append('gambar', galeriFile);
      }

      if (editGaleri) {
        await api.updateGaleri(editGaleri.id, formData);
        showNotif('Item galeri berhasil diperbarui.');
      } else {
        await api.tambahGaleri(formData);
        showNotif('Item galeri berhasil ditambahkan.');
      }
      resetFormGaleri();
      loadData();
    } catch (err) {
      showNotif(err.message, 'error');
    } finally {
      setSavingGaleri(false);
    }
  };

  const handleHapusGaleri = async (id) => {
    if (!window.confirm('Yakin ingin menghapus item galeri ini?')) return;
    try {
      await api.hapusGaleri(id);
      if (editGaleri?.id === id) resetFormGaleri();
      showNotif('Item galeri berhasil dihapus.');
      loadData();
    } catch (err) {
      showNotif(err.message, 'error');
    }
  };

const resetFormLayanan = () => {
  setEditLayanan(null);
  setFormLayanan({ nama: '', ringkasan: '', deskripsi: '', urutan: layananList.length + 1 });
  setLayananFotoFile(null);
  if (layananFotoRef.current) layananFotoRef.current.value = '';
};

const handleMulaiEditLayanan = (item) => {
  setEditLayanan(item);
  setFormLayanan({
    nama: item.nama || '',
    ringkasan: item.ringkasan || '',
    deskripsi: item.deskripsi || '',
    urutan: item.urutan || 1,
  });
  setLayananFotoFile(null);
  if (layananFotoRef.current) layananFotoRef.current.value = '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const handleSimpanLayanan = async (e) => {
  e.preventDefault();
  setSavingLayanan(true);
  try {
    const formData = new FormData();
    formData.append('nama', formLayanan.nama);
    formData.append('ringkasan', formLayanan.ringkasan);
    formData.append('deskripsi', formLayanan.deskripsi);
    formData.append('urutan', formLayanan.urutan);
    if (layananFotoFile) {
      formData.append('gambar', layananFotoFile);
    }

    if (editLayanan) {
      await api.updateLayanan(editLayanan.slug, formData);
      showNotif('Program berhasil diperbarui.');
    } else {
      await api.tambahLayanan(formData);
      showNotif('Program baru berhasil ditambahkan.');
    }
    resetFormLayanan();
    loadData();
  } catch (err) {
    showNotif(err.message, 'error');
  } finally {
    setSavingLayanan(false);
  }
};

const handleHapusLayanan = async (slug) => {
  if (!window.confirm('Yakin ingin menghapus program ini?')) return;
  try {
    await api.hapusLayanan(slug);
    if (editLayanan?.slug === slug) resetFormLayanan();
    showNotif('Program berhasil dihapus.');
    loadData();
  } catch (err) {
    showNotif(err.message, 'error');
  }
};

  // layanan program 
const [layananList, setLayananList] = useState([]);
const layananFotoRef = useRef(null);
const [editLayanan, setEditLayanan] = useState(null);
const [formLayanan, setFormLayanan] = useState({
  nama: '',
  ringkasan: '',
  deskripsi: '',
  urutan: 1,
});
const [layananFotoFile, setLayananFotoFile] = useState(null);
const [savingLayanan, setSavingLayanan] = useState(false);


  // Hitungan statistik
  const jmlTerbit = beritaList.filter((b) => b.status === 'terbit').length;
  const jmlDraf = beritaList.filter((b) => b.status === 'draf').length;
  const jmlBelumDibaca = pesanList.filter((p) => !p.sudah_dibaca).length;

  const pesanTampil =
    filterPesan === 'belum'
      ? pesanList.filter((p) => !p.sudah_dibaca)
      : pesanList;

  const tabs = [
    { id: 'berita', label: 'Berita & Draf', icon: Newspaper, badge: beritaList.length },
    {
      id: 'pesan',
      label: 'Pesan Masuk',
      icon: Mail,
      badge: jmlBelumDibaca > 0 ? jmlBelumDibaca : pesanList.length,
      alert: jmlBelumDibaca > 0,
    },
    { id: 'guru', label: 'Profil Guru', icon: Users, badge: guruList.length },
    { id: 'galeri', label: 'Galeri Foto & Video', icon: Images, badge: galeriList.length },
    { id: 'layanan', label: 'Program & Ekskul', icon: BookOpen, badge: layananList.length },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Notifikasi Toast */}
      {notif && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-semibold flex items-center gap-2 border ${
            notif.tipe === 'error'
              ? 'bg-red-50 text-red-700 border-red-200'
              : 'bg-sky-900 text-white border-sky-700'
          }`}
        >
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>{notif.pesan}</span>
        </div>
      )}

      {/* Header Dasbor */}
      <div className="bg-gradient-to-r from-sky-950 to-sky-800 text-white rounded-3xl p-6 sm:p-7 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
            <LayoutDashboard className="w-6 h-6 text-sky-100" />
          </div>
          <div>
            <p className="text-xs font-semibold text-sky-200 uppercase tracking-wider">
              Panel Administrasi Sekolah
            </p>
            <h1 className="text-2xl font-extrabold">Selamat Datang, {username}</h1>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 bg-white/10 hover:bg-red-500/90 text-white font-semibold text-sm px-4 py-2.5 rounded-xl border border-white/20 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Keluar
        </button>
      </div>

      {/* Kartu Statistik Ringkas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Berita Terbit</p>
          <p className="text-2xl font-extrabold text-sky-800 mt-1">{jmlTerbit}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Berita Draf</p>
          <p className="text-2xl font-extrabold text-amber-600 mt-1">{jmlDraf}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Pesan Belum Dibaca</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{jmlBelumDibaca}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Guru &amp; Item Galeri</p>
          <p className="text-2xl font-extrabold text-sky-700 mt-1">
            {guruList.length} / {galeriList.length}
          </p>
        </div>
      </div>

      {/* Navigasi Tab */}
      <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                active
                  ? 'bg-sky-800 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-sky-50 hover:text-sky-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                  active
                    ? 'bg-white/20 text-white'
                    : tab.alert
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* ================= TAB 1: KELOLA BERITA ================= */}
      {activeTab === 'berita' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Form Tambah / Edit Berita */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                {editBerita ? (
                  <Pencil className="w-5 h-5 text-amber-600" />
                ) : (
                  <Plus className="w-5 h-5 text-sky-700" />
                )}
                <h2 className="text-lg font-bold text-slate-900">
                  {editBerita ? 'Edit Berita' : 'Terbitkan Berita Baru'}
                </h2>
              </div>
              {editBerita && (
                <button
                  type="button"
                  onClick={resetFormBerita}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" /> Batal Edit
                </button>
              )}
            </div>

            <form onSubmit={handleSimpanBerita} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Judul Berita
                </label>
                <input
                  type="text"
                  required
                  value={formBerita.judul}
                  onChange={(e) => setFormBerita({ ...formBerita, judul: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Ringkasan
                </label>
                <input
                  type="text"
                  required
                  value={formBerita.ringkasan}
                  onChange={(e) => setFormBerita({ ...formBerita, ringkasan: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Isi Lengkap
                </label>
                <textarea
                  rows={5}
                  required
                  value={formBerita.isi}
                  onChange={(e) => setFormBerita({ ...formBerita, isi: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
                />
              </div>

              {/* Foto Sampul Utama (1 file) */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Foto Sampul Utama (1 Foto — tampil di Beranda &amp; Detail)
                </label>
                <div className="flex items-center gap-2 border border-slate-300 rounded-xl px-3 py-2 bg-slate-50">
                  <ImagePlus className="w-4 h-4 text-slate-500 shrink-0" />
                  <input
                    ref={sampulInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => setSampulFile(e.target.files?.[0] || null)}
                    className="text-xs text-slate-600 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-sky-100 file:text-sky-800 hover:file:bg-sky-200 cursor-pointer"
                  />
                </div>
                {editBerita?.gambar_sampul && !sampulFile && (
                  <img
                    src={editBerita.gambar_sampul}
                    alt="Sampul saat ini"
                    className="mt-2 h-20 w-32 object-cover rounded-lg border border-slate-200"
                  />
                )}
              </div>

              {/* Multi-Foto Galeri Detail Berita */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Foto Dokumentasi Tambahan (Bisa lebih dari 1 — khusus Detail Berita)
                </label>
                <div className="flex items-center gap-2 border border-dashed border-sky-300 rounded-xl px-3 py-2.5 bg-sky-50/40">
                  <Upload className="w-4 h-4 text-sky-700 shrink-0" />
                  <input
                    ref={galeriBeritaInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => setGaleriBeritaFiles(Array.from(e.target.files || []))}
                    className="text-xs text-slate-600 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-sky-800 file:text-white hover:file:bg-sky-700 cursor-pointer"
                  />
                </div>
                {galeriBeritaFiles.length > 0 && (
                  <p className="text-xs text-sky-700 font-medium mt-1">
                    {galeriBeritaFiles.length} foto tambahan siap diunggah.
                  </p>
                )}

                {/* Foto Galeri yang sudah tersimpan (saat edit) */}
                {Array.isArray(editBerita?.galeri) && editBerita.galeri.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 mt-2.5">
                    {editBerita.galeri.map((foto) => (
                      <div key={foto.id} className="relative group">
                        <img
                          src={foto.gambar}
                          alt="Dokumentasi"
                          className="w-full h-16 object-cover rounded-lg border border-slate-200"
                        />
                        <button
                          type="button"
                          onClick={() => handleHapusFotoGaleriBerita(foto.id)}
                          className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-0.5 opacity-90 hover:opacity-100 cursor-pointer"
                          title="Hapus foto ini"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                <select
                  value={formBerita.status}
                  onChange={(e) => setFormBerita({ ...formBerita, status: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl bg-white"
                >
                  <option value="terbit">Terbit (Tampil di Publik)</option>
                  <option value="draf">Draf (Simpan Sementara)</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={savingBerita}
                className="w-full bg-sky-800 hover:bg-sky-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl cursor-pointer transition-colors"
              >
                {savingBerita
                  ? 'Menyimpan...'
                  : editBerita
                  ? 'Simpan Perubahan'
                  : 'Simpan Berita'}
              </button>
            </form>
          </div>

          {/* Daftar Berita */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                Daftar Berita ({beritaList.length})
              </h2>
            </div>

            {beritaList.length === 0 ? (
              <p className="text-sm text-slate-500">Belum ada berita tersimpan.</p>
            ) : (
              <div className="space-y-3">
                {beritaList.map((b) => (
                  <div
                    key={b.id}
                    className={`p-4 rounded-2xl border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      editBerita?.id === b.id
                        ? 'border-sky-500 bg-sky-50/40'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {b.gambar_sampul ? (
                        <img
                          src={b.gambar_sampul}
                          alt={b.judul}
                          className="w-16 h-16 rounded-xl object-cover shrink-0 border border-slate-200"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-xl bg-sky-50 text-sky-400 flex items-center justify-center shrink-0 border border-sky-100">
                          <Newspaper className="w-6 h-6" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span
                            className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                              b.status === 'terbit'
                                ? 'bg-sky-100 text-sky-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {b.status.toUpperCase()}
                          </span>
                          {Array.isArray(b.galeri) && b.galeri.length > 0 && (
                            <span className="text-[11px] text-slate-500 font-medium">
                              +{b.galeri.length} foto detail
                            </span>
                          )}
                        </div>
                        <h3 className="font-bold text-sm text-slate-900 line-clamp-2">
                          {b.judul}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {b.status === 'draf' && (
                        <button
                          onClick={() => handleTerbitkanCepat(b)}
                          className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-sky-800 hover:bg-sky-700 text-white cursor-pointer"
                          title="Terbitkan draf sekarang"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          Terbitkan
                        </button>
                      )}
                      <button
                        onClick={() => handleMulaiEditBerita(b)}
                        className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-sky-100 text-slate-700 hover:text-sky-800 cursor-pointer"
                        title="Edit berita"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleHapusBerita(b.slug)}
                        className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg cursor-pointer"
                        title="Hapus berita"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ================= TAB 2: PESAN MASUK ================= */}
      {activeTab === 'pesan' && (
        <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-slate-900">
              Pesan Masuk ({pesanTampil.length})
            </h2>
            <div className="flex gap-1.5">
              <button
                onClick={() => setFilterPesan('semua')}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer ${
                  filterPesan === 'semua'
                    ? 'bg-sky-800 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-sky-50'
                }`}
              >
                Semua ({pesanList.length})
              </button>
              <button
                onClick={() => setFilterPesan('belum')}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer ${
                  filterPesan === 'belum'
                    ? 'bg-sky-800 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-sky-50'
                }`}
              >
                Belum Dibaca ({jmlBelumDibaca})
              </button>
            </div>
          </div>

          {pesanTampil.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              Tidak ada pesan masuk pada filter ini.
            </p>
          ) : (
            <div className="space-y-3">
              {pesanTampil.map((p) => (
                <div
                  key={p.id}
                  className={`p-4 rounded-2xl border ${
                    p.sudah_dibaca
                      ? 'bg-slate-50 border-slate-200'
                      : 'bg-sky-50/70 border-sky-200'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">{p.subjek}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Dari: <strong>{p.nama}</strong> ({p.email}) •{' '}
                        {new Date(p.waktu_kirim).toLocaleString('id-ID')}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${p.email}?subject=${encodeURIComponent(
                          `Re: ${p.subjek}`
                        )}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-sky-100 hover:bg-sky-200 text-sky-900"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Balas Email
                      </a>
                      <button
                        onClick={() => handleToggleDibaca(p)}
                        className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer ${
                          p.sudah_dibaca
                            ? 'bg-slate-200 text-slate-700'
                            : 'bg-sky-800 text-white'
                        }`}
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        {p.sudah_dibaca ? 'Sudah Dibaca' : 'Tandai Dibaca'}
                      </button>
                      <button
                        onClick={() => handleHapusPesan(p.id)}
                        className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg cursor-pointer"
                        title="Hapus pesan"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 mt-3 whitespace-pre-line">{p.pesan}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ================= TAB 3: PROFIL GURU ================= */}
      {activeTab === 'guru' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">
                {editGuru ? 'Edit Data Guru' : 'Tambah Guru / Pengurus'}
              </h2>
              {editGuru && (
                <button
                  type="button"
                  onClick={resetFormGuru}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Batal
                </button>
              )}
            </div>

            <form onSubmit={handleSimpanGuru} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={formGuru.nama}
                  onChange={(e) => setFormGuru({ ...formGuru, nama: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Jabatan
                </label>
                <input
                  type="text"
                  required
                  value={formGuru.jabatan}
                  onChange={(e) => setFormGuru({ ...formGuru, jabatan: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Periode
                  </label>
                  <input
                    type="text"
                    required
                    value={formGuru.periode}
                    onChange={(e) => setFormGuru({ ...formGuru, periode: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Urutan
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={formGuru.urutan}
                    onChange={(e) => setFormGuru({ ...formGuru, urutan: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Foto Guru
                </label>
                <div className="flex items-center gap-2 border border-slate-300 rounded-xl px-3 py-2 bg-slate-50">
                  <ImagePlus className="w-4 h-4 text-slate-500 shrink-0" />
                  <input
                    ref={guruFotoRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => setGuruFotoFile(e.target.files?.[0] || null)}
                    className="text-xs text-slate-600 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-sky-100 file:text-sky-800 cursor-pointer"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={savingGuru}
                className="w-full bg-sky-800 hover:bg-sky-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl cursor-pointer"
              >
                {savingGuru ? 'Menyimpan...' : editGuru ? 'Simpan Perubahan' : 'Tambah Guru'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-4">
              Daftar Guru &amp; Pengurus ({guruList.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {guruList.map((g) => (
                <div
                  key={g.id}
                  className="p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {g.foto ? (
                      <img
                        src={g.foto}
                        alt={g.nama}
                        className="w-12 h-12 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold shrink-0">
                        {g.nama?.[0] || 'G'}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="font-bold text-sm text-slate-900 truncate">{g.nama}</h3>
                      <p className="text-xs text-slate-500 truncate">{g.jabatan}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleMulaiEditGuru(g)}
                      className="p-1.5 text-slate-500 hover:text-sky-800 hover:bg-sky-50 rounded-lg cursor-pointer"
                      title="Edit"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleHapusGuru(g.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                      title="Hapus"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= TAB 4: GALERI FOTO & VIDEO ================= */}
      {activeTab === 'galeri' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">
                {editGaleri ? 'Edit Item Galeri' : 'Tambah Foto / Video'}
              </h2>
              {editGaleri && (
                <button
                  type="button"
                  onClick={resetFormGaleri}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Batal
                </button>
              )}
            </div>

            <form onSubmit={handleSimpanGaleri} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Judul / Nama Dokumentasi
                </label>
                <input
                  type="text"
                  required
                  value={formGaleri.judul}
                  onChange={(e) => setFormGaleri({ ...formGaleri, judul: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Tipe</label>
                <select
                  value={formGaleri.tipe}
                  onChange={(e) => setFormGaleri({ ...formGaleri, tipe: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl bg-white"
                >
                  <option value="foto">Foto</option>
                  <option value="video">Video (YouTube)</option>
                </select>
              </div>

              {formGaleri.tipe === 'foto' ? (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Upload Foto
                  </label>
                  <div className="flex items-center gap-2 border border-slate-300 rounded-xl px-3 py-2 bg-slate-50">
                    <ImagePlus className="w-4 h-4 text-slate-500 shrink-0" />
                    <input
                      ref={galeriFileRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => setGaleriFile(e.target.files?.[0] || null)}
                      className="text-xs text-slate-600 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-sky-100 file:text-sky-800 cursor-pointer"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Link Video YouTube
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={formGaleri.url_video}
                    onChange={(e) => setFormGaleri({ ...formGaleri, url_video: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Keterangan (Opsional)
                </label>
                <textarea
                  rows={2}
                  value={formGaleri.keterangan}
                  onChange={(e) => setFormGaleri({ ...formGaleri, keterangan: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
                />
              </div>

              <button
                type="submit"
                disabled={savingGaleri}
                className="w-full bg-sky-800 hover:bg-sky-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl cursor-pointer"
              >
                {savingGaleri
                  ? 'Menyimpan...'
                  : editGaleri
                  ? 'Simpan Perubahan'
                  : 'Tambahkan ke Galeri'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-4">
              Isi Galeri ({galeriList.length})
            </h2>
            {galeriList.length === 0 ? (
              <p className="text-sm text-slate-500">Belum ada foto atau video di galeri.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {galeriList.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50 flex flex-col"
                  >
                    {item.tipe === 'foto' && item.gambar ? (
                      <img
                        src={item.gambar}
                        alt={item.judul}
                        className="w-full h-36 object-cover"
                      />
                    ) : (
                      <div className="w-full h-36 bg-sky-950 text-sky-200 flex flex-col items-center justify-center gap-1">
                        <Video className="w-8 h-8" />
                        <span className="text-[11px] font-semibold">VIDEO</span>
                      </div>
                    )}
                    <div className="p-3 flex-1 flex flex-col justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-sky-100 text-sky-800">
                          {item.tipe}
                        </span>
                        <h3 className="font-bold text-xs text-slate-900 mt-1 line-clamp-2">
                          {item.judul}
                        </h3>
                      </div>
                      <div className="flex items-center justify-end gap-1 pt-2 border-t border-slate-200/70">
                        <button
                          onClick={() => handleMulaiEditGaleri(item)}
                          className="p-1.5 text-slate-500 hover:text-sky-800 hover:bg-sky-50 rounded-lg cursor-pointer"
                          title="Edit"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleHapusGaleri(item.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                          title="Hapus"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
      
         {/* ================= TAB 5: PROGRAM & EKSTRAKURIKULER ================= */}
   {activeTab === 'layanan' && (
     <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
       <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
         <div className="flex items-center justify-between mb-4">
           <h2 className="text-lg font-bold text-slate-900">
             {editLayanan ? 'Edit Program' : 'Tambah Program / Ekskul'}
           </h2>
           {editLayanan && (
             <button
               type="button"
               onClick={resetFormLayanan}
               className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
             >
               Batal
             </button>
           )}
         </div>

         <form onSubmit={handleSimpanLayanan} className="space-y-3.5">
           <div>
             <label className="block text-xs font-semibold text-slate-700 mb-1">
               Nama Program
             </label>
             <input
               type="text"
               required
               value={formLayanan.nama}
               onChange={(e) => setFormLayanan({ ...formLayanan, nama: e.target.value })}
               className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
             />
           </div>

           <div>
             <label className="block text-xs font-semibold text-slate-700 mb-1">
               Ringkasan Singkat
             </label>
             <textarea
               rows={2}
               required
               value={formLayanan.ringkasan}
               onChange={(e) => setFormLayanan({ ...formLayanan, ringkasan: e.target.value })}
               className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
             />
           </div>

           <div>
             <label className="block text-xs font-semibold text-slate-700 mb-1">
               Deskripsi Lengkap
             </label>
             <textarea
               rows={4}
               required
               value={formLayanan.deskripsi}
               onChange={(e) => setFormLayanan({ ...formLayanan, deskripsi: e.target.value })}
               className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
             />
           </div>

           <div>
             <label className="block text-xs font-semibold text-slate-700 mb-1">Urutan</label>
             <input
               type="number"
               min="1"
               required
               value={formLayanan.urutan}
               onChange={(e) => setFormLayanan({ ...formLayanan, urutan: e.target.value })}
               className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl"
             />
           </div>

           <div>
             <label className="block text-xs font-semibold text-slate-700 mb-1">
               Foto Program / Ekskul
             </label>
             <div className="flex items-center gap-2 border border-slate-300 rounded-xl px-3 py-2 bg-slate-50">
               <ImagePlus className="w-4 h-4 text-slate-500 shrink-0" />
               <input
                 ref={layananFotoRef}
                 type="file"
                 accept="image/*"
                 onChange={(e) => setLayananFotoFile(e.target.files?.[0] || null)}
                 className="text-xs text-slate-600 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-sky-100 file:text-sky-800 cursor-pointer"
               />
             </div>
           </div>

           <button
             type="submit"
             disabled={savingLayanan}
             className="w-full bg-sky-800 hover:bg-sky-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl cursor-pointer"
           >
             {savingLayanan
               ? 'Menyimpan...'
               : editLayanan
               ? 'Simpan Perubahan'
               : 'Tambah Program'}
           </button>
         </form>
       </div>

       <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
         <h2 className="text-lg font-bold text-slate-900 mb-4">
           Daftar Program &amp; Ekskul ({layananList.length})
         </h2>
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
           {layananList.map((item) => (
             <div
               key={item.id}
               className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-3"
             >
               <div className="flex items-center gap-3 min-w-0">
                 {item.gambar ? (
                   <img
                     src={item.gambar}
                     alt={item.nama}
                     className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0"
                   />
                 ) : (
                   <div className="w-14 h-14 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 border border-sky-100">
                     <BookOpen className="w-6 h-6" />
                   </div>
                 )}
                 <div className="min-w-0">
                   <h3 className="font-bold text-sm text-slate-900 truncate">{item.nama}</h3>
                   <p className="text-xs text-slate-500 line-clamp-1">{item.ringkasan}</p>
                 </div>
               </div>
               <div className="flex items-center gap-1 shrink-0">
                 <button
                   onClick={() => handleMulaiEditLayanan(item)}
                   className="p-1.5 text-slate-500 hover:text-sky-800 hover:bg-sky-50 rounded-lg cursor-pointer"
                   title="Edit"
                 >
                   <Pencil className="w-4 h-4" />
                 </button>
                 <button
                   onClick={() => handleHapusLayanan(item.slug)}
                   className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                   title="Hapus"
                 >
                   <Trash2 className="w-4 h-4" />
                 </button>
               </div>
             </div>
           ))}
         </div>
       </div>
     </section>
   )} 
    </div>
  );
}
