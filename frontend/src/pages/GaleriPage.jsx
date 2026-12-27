import { useEffect, useState } from 'react';
import { PlayCircle, Image as ImageIcon } from 'lucide-react';
import { api } from '../services/api';

// Helper untuk mengubah berbagai format link YouTube menjadi URL embed
function getYouTubeEmbedUrl(url = '') {
  if (!url) return null;
  if (url.includes('/embed/')) return url;

  const regExp =
    /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/i;
  const match = url.match(regExp);
  return match && match[1] ? `https://www.youtube.com/embed/${match[1]}` : url;
}

export default function GaleriPage() {
  const [galeriList, setGaleriList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('semua'); // 'semua' | 'foto' | 'video'

  useEffect(() => {
    api
      .getGaleri()
      .then((data) => {
        setGaleriList(data.results || data || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const videoList = galeriList.filter((item) => item.tipe === 'video' && item.url_video);
  const fotoList = galeriList.filter((item) => item.tipe === 'foto' && item.gambar);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* Header & Filter */}
      <div className="border-b border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-sky-700 uppercase tracking-wider">
            Dokumentasi Sekolah
          </p>
          <h1 className="text-3xl font-extrabold text-slate-900 mt-1">
            Galeri Foto &amp; Video
          </h1>
        </div>

        <div className="flex gap-2">
          {[
            { id: 'semua', label: 'Semua' },
            { id: 'foto', label: `Foto (${fotoList.length})` },
            { id: 'video', label: `Video (${videoList.length})` },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                filter === btn.id
                  ? 'bg-sky-800 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-sky-50 hover:text-sky-800'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-500 text-sm">Memuat galeri...</div>
      ) : (
        <>
          {/* Bagian Video */}
          {(filter === 'semua' || filter === 'video') && (
            <section className="space-y-6">
              <div className="flex items-center gap-2 text-sky-800 font-bold text-xl">
                <PlayCircle className="w-5 h-5" />
                <h2>Video Dokumentasi &amp; Kegiatan</h2>
              </div>

              {videoList.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {videoList.map((video) => (
                    <div
                      key={video.id}
                      className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-3"
                    >
                      <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
                        <iframe
                          className="w-full h-full border-0"
                          src={getYouTubeEmbedUrl(video.url_video)}
                          title={video.judul}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                      <div className="px-1">
                        <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                          {video.judul}
                        </h3>
                        {video.keterangan && (
                          <p className="text-xs sm:text-sm text-slate-600 mt-1">
                            {video.keterangan}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Video profil default jika belum ada video yang diinput dari dashboard admin */
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-4">
                    Video Profil SMP Muhammadiyah 5 Kayen
                  </h3>
                  <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
                    <iframe
                      className="w-full h-full border-0"
                      src="https://www.youtube.com/embed/i4FswAKYUUM"
                      title="Video Profil SMP Muhammadiyah 5 Kayen"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Bagian Foto */}
          {(filter === 'semua' || filter === 'foto') && (
            <section className="space-y-6">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-xl">
                <ImageIcon className="w-5 h-5 text-sky-700" />
                <h2>Dokumentasi Kegiatan Siswa</h2>
              </div>

              {fotoList.length === 0 ? (
                <div className="bg-white rounded-2xl p-10 border border-slate-200 text-center text-sm text-slate-500">
                  Belum ada foto dokumentasi yang ditambahkan. Silakan tambahkan melalui{' '}
                  <strong>Dashboard Admin → Tab Galeri Foto &amp; Video</strong>.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {fotoList.map((foto) => (
                    <div
                      key={foto.id}
                      className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm group"
                    >
                      <div className="aspect-video bg-slate-100 overflow-hidden flex items-center justify-center">
                        <img
                          src={foto.gambar}
                          alt={foto.judul}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                          Foto Kegiatan
                        </span>
                        <h3 className="font-bold text-slate-900 text-sm mt-0.5">
                          {foto.judul}
                        </h3>
                        {foto.keterangan && (
                          <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                            {foto.keterangan}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
}
