import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { Logo } from '../../components/Logo';
import { useAuth } from '../../context/AuthContext';
import { SupportedLanguage } from '../../types';
import { ROUTES } from '../../routes';

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    mobile: '',
    password: '',
    confirm_password: '',
    preferred_language: 'en' as SupportedLanguage,
    state: 'Tamil Nadu',
    district: '',
    village: '',
    terms: false,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.full_name.trim() || !form.email.trim() || !form.mobile.trim()) {
      setError('Full name, email, and mobile number are required.');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (form.password !== form.confirm_password) {
      setError('Passwords do not match.');
      return;
    }
    if (!form.terms) {
      setError('Please accept the Terms of Service to continue.');
      return;
    }

    setLoading(true);
    const res = await register({
      full_name: form.full_name,
      email: form.email,
      mobile: form.mobile,
      password: form.password,
      preferred_language: form.preferred_language,
      state: form.state,
      district: form.district,
      village: form.village,
    });
    setLoading(false);

    if (!res.ok) {
      setError(res.error || 'Registration failed.');
      return;
    }
    navigate(res.verificationRequired ? ROUTES.verify : ROUTES.selectRole, {
      state: { email: form.email },
    });
  };

  return (
    <div className="min-h-screen bg-[#F6F8F3] py-10 px-4">
      <div className="max-w-lg w-full mx-auto bg-white border border-[#E5EAE2] rounded-2xl p-6 sm:p-8">
        <Link to={ROUTES.home}>
          <Logo showTagline />
        </Link>
        <h1 className="font-display text-2xl font-bold text-[#173D2B] mt-6">
          Create your NAYORA account
        </h1>
        <p className="text-sm text-[#737D73] mt-1">
          Join farmers, equipment owners, experts, and buyers across India.
        </p>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-[#FFDAD6] text-[#93000A] text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Full Name *</label>
              <input
                type="text"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                placeholder="Karthik Rajan"
                className="w-full px-3 py-2 rounded-[10px] border border-[#E5EAE2] text-sm focus:outline-none focus:border-[#2F7650]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Mobile Number *</label>
              <input
                type="tel"
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                placeholder="9876543210"
                className="w-full px-3 py-2 rounded-[10px] border border-[#E5EAE2] text-sm focus:outline-none focus:border-[#2F7650]"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@example.com"
                className="w-full px-3 py-2 rounded-[10px] border border-[#E5EAE2] text-sm focus:outline-none focus:border-[#2F7650]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Preferred Language</label>
              <select
                value={form.preferred_language}
                onChange={(e) =>
                  setForm({ ...form, preferred_language: e.target.value as SupportedLanguage })
                }
                className="w-full px-3 py-2 rounded-[10px] border border-[#E5EAE2] text-sm bg-white focus:outline-none focus:border-[#2F7650]"
              >
                <option value="en">English</option>
                <option value="ta">Tamil (தமிழ்)</option>
                <option value="hi">Hindi (हिन्दी)</option>
                <option value="te">Telugu (తెలుగు)</option>
                <option value="ml">Malayalam (മലയാളം)</option>
                <option value="kn">Kannada (ಕನ್ನಡ)</option>
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">State</label>
              <input
                type="text"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className="w-full px-3 py-2 rounded-[10px] border border-[#E5EAE2] text-sm focus:outline-none focus:border-[#2F7650]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">District</label>
              <input
                type="text"
                value={form.district}
                onChange={(e) => setForm({ ...form, district: e.target.value })}
                placeholder="Coimbatore"
                className="w-full px-3 py-2 rounded-[10px] border border-[#E5EAE2] text-sm focus:outline-none focus:border-[#2F7650]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Village / Town</label>
              <input
                type="text"
                value={form.village}
                onChange={(e) => setForm({ ...form, village: e.target.value })}
                placeholder="Pollachi"
                className="w-full px-3 py-2 rounded-[10px] border border-[#E5EAE2] text-sm focus:outline-none focus:border-[#2F7650]"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Password *</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Min 8 characters"
                className="w-full px-3 py-2 rounded-[10px] border border-[#E5EAE2] text-sm focus:outline-none focus:border-[#2F7650]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Confirm Password *</label>
              <input
                type="password"
                value={form.confirm_password}
                onChange={(e) => setForm({ ...form, confirm_password: e.target.value })}
                placeholder="Re-enter password"
                className="w-full px-3 py-2 rounded-[10px] border border-[#E5EAE2] text-sm focus:outline-none focus:border-[#2F7650]"
              />
            </div>
          </div>

          <label className="flex items-start gap-2 text-xs text-[#535D53] cursor-pointer">
            <input
              type="checkbox"
              checked={form.terms}
              onChange={(e) => setForm({ ...form, terms: e.target.checked })}
              className="mt-0.5 rounded border-[#E5EAE2]"
            />
            <span>
              I agree to the NAYORA Terms of Service and Privacy Policy.
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-[10px] bg-[#173D2B] text-white font-semibold text-sm hover:bg-[#2F7650] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            Create Account
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-[#535D53]">
          Already have an account?{' '}
          <Link to={ROUTES.login} className="font-semibold text-[#2F7650] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};
