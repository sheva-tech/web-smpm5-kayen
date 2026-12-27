import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, LogIn } from 'lucide-react';
import { api } from '../services/api';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await api.login({ username, password });
      localStorage.setItem('auth_token', data.token);
      localStorage.setItem('auth_user', data.username);
      navigate('/panel-smpm5/dasbor');
    } catch {
      setError('Username atau kata sandi salah.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
        <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center mx-auto mb-4">
          <div className="w-16 h-16 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center mx-auto mb-4 p-1.5">
  <img
    src="/images/logo-smpm5kayen.jpg"
    alt="Logo SMP Muhammadiyah 5 Kayen"
    className="w-full h-full object-contain"
  />
</div>

        </div>
        <h1 className="text-2xl font-extrabold text-center text-slate-900">Login Pengurus</h1>
        <p className="text-sm text-center text-slate-500 mt-1 mb-6">
          Masuk untuk mengelola berita dan membaca pesan masuk sekolah.
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
              placeholder="Masukkan username admin"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-sky-800 hover:bg-sky-700 disabled:opacity-50 text-white font-semibold text-sm py-3 rounded-xl transition-colors cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            {loading ? 'Memproses...' : 'Masuk ke Dasbor'}
          </button>
        </form>
      </div>
    </div>
  );
}