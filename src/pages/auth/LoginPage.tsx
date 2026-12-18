import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { Logo } from '../../components/Logo';
import { getRoleHomeRoute, useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../routes';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!identifier.trim() || !password) {
      setError('Please enter your email/mobile and password.');
      return;
    }
    setLoading(true);
    const res = await login(identifier, password);
    setLoading(false);
    if (!res.ok) {
      setError(res.error || 'Login failed.');
      return;
    }
    const from = location.state?.from;
    const intendedPath =
      typeof from?.pathname === 'string'
        ? `${from.pathname}${from.search || ''}${from.hash || ''}`
        : '';
    navigate(
      typeof intendedPath === 'string' &&
        intendedPath.startsWith('/') &&
        !intendedPath.startsWith('//')
        ? intendedPath
        : getRoleHomeRoute(res.role || 'farmer'),
      { replace: true }
    );
  };

  const fillDemo = (email: string) => {
    setIdentifier(email);
    setPassword('Password123!');
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#F6F8F3] flex flex-col justify-center py-10 px-4">
      <div className="max-w-md w-full mx-auto bg-white border border-[#E5EAE2] rounded-2xl p-6 sm:p-8">
        <div className="mb-6">
          <Link to={ROUTES.home}>
            <Logo showTagline />
          </Link>
          <h1 className="font-display text-2xl font-bold text-[#173D2B] mt-6">
            Welcome back
          </h1>
          <p className="text-sm text-[#737D73] mt-1">
            Sign in to access your NAYORA workspace.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-[#FFDAD6] text-[#93000A] text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#202820] mb-1.5">
              Email or Mobile Number
            </label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="farmer@nayora.in or 9876543210"
              className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#E5EAE2] bg-white text-sm focus:outline-none focus:border-[#2F7650]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-[#202820]">Password</label>
              <Link
                to={ROUTES.forgotPassword}
                className="text-xs font-medium text-[#2F7650] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-3.5 py-2.5 pr-10 rounded-[10px] border border-[#E5EAE2] bg-white text-sm focus:outline-none focus:border-[#2F7650]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737D73] hover:text-[#202820]"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-[#535D53] cursor-pointer">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="rounded border-[#E5EAE2] text-[#2F7650]"
            />
            Remember my session
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-[10px] bg-[#173D2B] text-white font-semibold text-sm hover:bg-[#2F7650] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            Sign In
          </button>
        </form>

        {/* Demo Quick Fill */}
        <div className="mt-6 pt-5 border-t border-[#E5EAE2]">
          <p className="text-[11px] font-semibold text-[#737D73] uppercase tracking-wider mb-2.5">
            Demo Accounts (Password: Password123!)
          </p>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'Farmer', email: 'farmer@nayora.in' },
              { label: 'Owner', email: 'owner@nayora.in' },
              { label: 'Expert', email: 'expert@nayora.in' },
              { label: 'Buyer', email: 'buyer@nayora.in' },
              { label: 'Admin', email: 'admin@nayora.in' },
            ].map((d) => (
              <button
                key={d.email}
                type="button"
                onClick={() => fillDemo(d.email)}
                className="px-2.5 py-1 rounded-lg bg-[#F6F8F3] border border-[#E5EAE2] text-xs font-medium text-[#173D2B] hover:bg-[#E3F2DD] cursor-pointer"
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[#535D53]">
          New to NAYORA?{' '}
          <Link to={ROUTES.register} className="font-semibold text-[#2F7650] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};
