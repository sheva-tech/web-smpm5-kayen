import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { api } from './services/api';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BerandaPage from './pages/BerandaPage';
import ProfilPage from './pages/ProfilPage';
import LayananPage from './pages/LayananPage';
import LayananDetailPage from './pages/LayananDetailPage';
import PPDBPage from './pages/PPDBPage';
import BeritaPage from './pages/BeritaPage';
import BeritaDetailPage from './pages/BeritaDetailPage';
import GaleriPage from './pages/GaleriPage';
import KontakPage from './pages/KontakPage';
import LoginPage from './pages/LoginPage';
import DasborPage from './pages/DasborPage';

function AppContent() {
  const [profil, setProfil] = useState(null);
  const [tautan, setTautan] = useState([]);
  const location = useLocation();

  const isAdminRoute =
    location.pathname.startsWith('/akses-pengurus-smpm5') ||
    location.pathname.startsWith('/panel-smpm5');

  useEffect(() => {
    api.getProfil()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setProfil(data[0]);
      })
      .catch(console.error);

    api.getTautan().then(setTautan).catch(console.error);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {!isAdminRoute && <Navbar profil={profil} />}

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<BerandaPage profil={profil} />} />
          <Route path="/profil" element={<ProfilPage profil={profil} />} />
          <Route path="/profil/:bagian" element={<ProfilPage profil={profil} />} />
          <Route path="/layanan" element={<LayananPage />} />
          <Route path="/layanan/:slug" element={<LayananDetailPage />} />
          <Route path="/ppdb" element={<PPDBPage profil={profil} />} />
          <Route path="/ppdb/:bagian" element={<PPDBPage profil={profil} />} />
          <Route path="/berita" element={<BeritaPage />} />
          <Route path="/berita/:slug" element={<BeritaDetailPage />} />
          <Route path="/galeri" element={<GaleriPage />} />
          <Route path="/kontak" element={<KontakPage profil={profil} />} />

          {/* Rute Khusus Pengurus (Tersembunyi dari Menu Publik) */}
          <Route path="/akses-pengurus-smpm5" element={<LoginPage />} />
          <Route path="/panel-smpm5/dasbor" element={<DasborPage />} />
        </Routes>
      </main>

      {!isAdminRoute && <Footer profil={profil} tautan={tautan} />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
