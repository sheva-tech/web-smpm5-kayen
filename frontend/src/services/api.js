const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

function getAuthHeaders(isFormData = false) {
  const token = localStorage.getItem('auth_token');
  const headers = token ? { Authorization: `Token ${token}` } : {};
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }
  return headers;
}

async function request(endpoint, options = {}) {
  const isFormData = options.body instanceof FormData;
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...getAuthHeaders(isFormData),
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || `Terjadi kesalahan (${response.status})`);
  }

  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  // Endpoint Publik
  getProfil: () => request('/profil/'),
  getPengurus: () => request('/pengurus/'),
  getLayanan: () => request('/layanan/'),
  getLayananDetail: (slug) => request(`/layanan/${slug}/`),
  getBerita: (params = '') => request(`/berita/${params}`),
  getBeritaDetail: (slug) => request(`/berita/${slug}/`),
  getAgenda: () => request('/agenda/'),
  getTautan: () => request('/tautan/'),
  getGaleri: () => request('/galeri/'),
  kirimPesan: (data) =>
    request('/pesan/', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Autentikasi
  login: (credentials) =>
    request('/auth/login/', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),
  logout: () => request('/auth/logout/', { method: 'POST' }),

  // Pesan Masuk
  getPesanMasuk: () => request('/pesan/'),
  tandaiPesanDibaca: (id, sudah_dibaca) =>
    request(`/pesan/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify({ sudah_dibaca }),
    }),
  hapusPesan: (id) =>
    request(`/pesan/${id}/`, {
      method: 'DELETE',
    }),

  // Kelola Berita (Terbit & Draf)
  tambahBerita: (formData) =>
    request('/berita/', {
      method: 'POST',
      body: formData,
    }),
  updateBerita: (slug, data) =>
    request(`/berita/${slug}/`, {
      method: 'PATCH',
      body: data instanceof FormData ? data : JSON.stringify(data),
    }),
  hapusBerita: (slug) =>
    request(`/berita/${slug}/`, {
      method: 'DELETE',
    }),

  // Kelola Multi-Foto Detail Berita
  tambahBeritaGambar: (formData) =>
    request('/berita-gambar/', {
      method: 'POST',
      body: formData,
    }),
  hapusBeritaGambar: (id) =>
    request(`/berita-gambar/${id}/`, {
      method: 'DELETE',
    }),

  // Kelola Profil Guru / Pengurus
  tambahPengurus: (formData) =>
    request('/pengurus/', {
      method: 'POST',
      body: formData,
    }),
  updatePengurus: (id, formData) =>
    request(`/pengurus/${id}/`, {
      method: 'PATCH',
      body: formData instanceof FormData ? formData : JSON.stringify(formData),
    }),
  hapusPengurus: (id) =>
    request(`/pengurus/${id}/`, {
      method: 'DELETE',
    }),

  // Kelola Galeri (Foto & Video)
  tambahGaleri: (formData) =>
    request('/galeri/', {
      method: 'POST',
      body: formData,
    }),
  updateGaleri: (id, formData) =>
    request(`/galeri/${id}/`, {
      method: 'PATCH',
      body: formData instanceof FormData ? formData : JSON.stringify(formData),
    }),
  hapusGaleri: (id) =>
    request(`/galeri/${id}/`, {
      method: 'DELETE',
    }),

  // Kelola Program & Ekstrakurikuler (Layanan)
  tambahLayanan: (formData) =>
    request('/layanan/', {
      method: 'POST',
      body: formData,
    }),
  updateLayanan: (slug, formData) =>
    request(`/layanan/${slug}/`, {
      method: 'PATCH',
      body: formData instanceof FormData ? formData : JSON.stringify(formData),
    }),
  hapusLayanan: (slug) =>
    request(`/layanan/${slug}/`, {
      method: 'DELETE',
    }),
};
