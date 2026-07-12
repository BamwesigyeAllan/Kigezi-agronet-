'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    username: '',
    password: '',
    remember: false,
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: form.username,
          password: form.password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        const userData = {
          id: data.user.id,
          name: data.user.name,
          role: data.user.role,
        };

        localStorage.setItem('token', data.access_token);
        localStorage.setItem('currentUser', JSON.stringify(userData));

        showToast('Login successful!', 'success');

       setTimeout(() => {
          if (data.user.role === 'admin') {
            router.push('/admin');
          } else if (data.user.role === "area_admin") {
            router.push('/area_admin');
          } else if (data.user.role === 'buyer') {
            router.push('/farmers');
          } else if (data.user.role === 'farmer') {
            router.push('/farmer-profile');
          } else if (data.user.role === 'logistics') {
            router.push('/logistics-profile');
          } else {
            router.push('/home');
          } 
        }, 800);

      } else {
        const msg = data.detail || 'Invalid username or password';
        setError(msg);
        showToast(msg, 'error');
      }

    } catch (error) {
      const msg = 'Server error. Please try again later.';
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-300 via-blue-200 to-blue-300 p-4">

      {/* Toast */}
      {toast && (
        <div className={`fixed top-5 right-5 px-4 py-3 rounded-lg text-white shadow-xl border border-white/20 ${
          toast.type === 'success'
            ? 'bg-green-900'
            : toast.type === 'error'
            ? 'bg-red-800'
            : 'bg-gray-900'
        }`}>
          {toast.message}
        </div>
      )}

      {/* Card */}
      <div className="bg-white border border-gray-200 p-8 rounded-2xl shadow-2xl w-full max-w-md">

        <h2 className="text-3xl font-bold text-center mb-6 text-gray-900">
          Welcome Back
        </h2>

        {/* Error */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">

          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Username or Email"
            className="w-full p-3 border-2 border-gray-300 text-gray-900 placeholder-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
            required
          />

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full p-3 border-2 border-gray-300 text-gray-900 placeholder-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-500 hover:text-green-800"
            >
              {showPassword ? '🙈' : '👁️'}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-900 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

        </form>

        <p className="text-center text-sm mt-4 text-gray-700">
          Don’t have an account?{' '}
          <Link href="/register" className="text-green-800 hover:text-green-900 font-semibold">
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}