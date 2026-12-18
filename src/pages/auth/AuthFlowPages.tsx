import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, GraduationCap, Loader2, ShoppingBag, Sprout, Tractor } from 'lucide-react';
import { Logo } from '../../components/Logo';
import { getRoleHomeRoute, useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { ROUTES } from '../../routes';

export const ForgotPasswordPage: React.FC = () => {
  const { requestPasswordReset } = useAuth();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setError('');
    setLoading(true);
    const result = await requestPasswordReset(email);
    setLoading(false);
    if (!result.ok) {
      setError(result.error || 'Could not request a password reset.');
      return;
    }
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#F6F8F3] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white border border-[#E5EAE2] rounded-2xl p-6 sm:p-8">
        <Link to={ROUTES.home}>
          <Logo />
        </Link>
        <h1 className="font-display text-2xl font-bold text-[#173D2B] mt-6">Reset Password</h1>
        {sent ? (
          <div className="mt-4 p-4 rounded-xl bg-[#DCF2E4] text-[#124529] text-sm">
            If an account exists for <strong>{email}</strong>, password reset instructions have
            been sent.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <p className="text-sm text-[#535D53]">
              Enter your registered email address to receive a password reset link.
            </p>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#E5EAE2] text-sm"
            />
            {error && <p className="text-xs font-medium text-[#BA1A1A]">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-[10px] bg-[#173D2B] text-white font-semibold text-sm hover:bg-[#2F7650] cursor-pointer"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>
        )}
        <Link to={ROUTES.login} className="block mt-5 text-center text-xs font-semibold text-[#2F7650]">
          Back to Sign In
        </Link>
      </div>
    </div>
  );
};

export const VerifyPage: React.FC = () => {
  const location = useLocation();
  const { verifyRegistration } = useAuth();
  const [email, setEmail] = useState(location.state?.email || '');
  const [otp, setOtp] = useState('');
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await verifyRegistration(email, otp);
    setLoading(false);
    if (!result.ok) {
      setError(result.error || 'Could not verify this code.');
      return;
    }
    setVerified(true);
  };

  return (
    <div className="min-h-screen bg-[#F6F8F3] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white border border-[#E5EAE2] rounded-2xl p-6 sm:p-8">
        <Logo />
        <h1 className="font-display text-2xl font-bold text-[#173D2B] mt-6">
          Verify your account
        </h1>
        <p className="text-sm text-[#535D53] mt-1">
          Enter the 6-digit verification code sent to your email.
        </p>
        {verified ? (
          <div className="mt-5 p-4 rounded-xl bg-[#DCF2E4] text-[#124529] text-sm flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            Verification complete.{' '}
            <Link to={ROUTES.selectRole} className="underline font-semibold">
              Continue
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#E5EAE2] text-sm"
            />
            <input
              type="text"
              maxLength={6}
              minLength={6}
              inputMode="numeric"
              pattern="[0-9]{6}"
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit OTP"
              className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#E5EAE2] text-center font-mono text-lg tracking-widest"
            />
            {error && <p className="text-xs font-medium text-[#BA1A1A]">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-[10px] bg-[#173D2B] text-white font-semibold text-sm hover:bg-[#2F7650] cursor-pointer"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin inline mr-2" />}
              {loading ? 'Verifying...' : 'Verify Code'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const UpdatePasswordPage: React.FC = () => {
  const { updatePassword } = useAuth();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [updated, setUpdated] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    const result = await updatePassword(password);
    setLoading(false);
    if (!result.ok) {
      setError(result.error || 'Could not update your password.');
      return;
    }
    setUpdated(true);
  };

  return (
    <div className="min-h-screen bg-[#F6F8F3] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white border border-[#E5EAE2] rounded-2xl p-6 sm:p-8">
        <Link to={ROUTES.home}>
          <Logo />
        </Link>
        <h1 className="font-display text-2xl font-bold text-[#173D2B] mt-6">
          Set a new password
        </h1>
        {updated ? (
          <div className="mt-4 p-4 rounded-xl bg-[#DCF2E4] text-[#124529] text-sm">
            Password updated successfully.{' '}
            <Link to={ROUTES.login} className="font-semibold underline">
              Sign in
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="New password"
              className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#E5EAE2] text-sm"
            />
            <input
              type="password"
              required
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#E5EAE2] text-sm"
            />
            {error && <p className="text-xs font-medium text-[#BA1A1A]">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-[10px] bg-[#173D2B] text-white font-semibold text-sm hover:bg-[#2F7650] cursor-pointer"
            >
              {loading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const SelectRolePage: React.FC = () => {
  const { selectRole } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<UserRole>('farmer');
  const [error, setError] = useState('');

  const roles: Array<{
    id: UserRole;
    title: string;
    desc: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'farmer',
      title: 'Farmer',
      desc: 'Rent machinery, track crops, use AI advisory, and check market prices.',
      icon: <Sprout className="w-5 h-5 text-[#2F7650]" />,
    },
    {
      id: 'equipment_owner',
      title: 'Equipment Owner',
      desc: 'List tractors & harvesters, manage bookings, and track rental earnings.',
      icon: <Tractor className="w-5 h-5 text-[#2F7650]" />,
    },
    {
      id: 'expert',
      title: 'Agricultural Expert',
      desc: 'Review crop disease scans and guide farmers with consultations.',
      icon: <GraduationCap className="w-5 h-5 text-[#2F7650]" />,
    },
    {
      id: 'buyer',
      title: 'Buyer',
      desc: 'Browse farm produce listings and send direct procurement enquiries.',
      icon: <ShoppingBag className="w-5 h-5 text-[#2F7650]" />,
    },
  ];

  const handleContinue = async () => {
    const res = await selectRole(selected);
    if (!res.ok) {
      setError(res.error || 'Could not set role.');
      return;
    }
    navigate(getRoleHomeRoute(selected));
  };

  return (
    <div className="min-h-screen bg-[#F6F8F3] flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white border border-[#E5EAE2] rounded-2xl p-6 sm:p-8">
        <Logo />
        <h1 className="font-display text-2xl font-bold text-[#173D2B] mt-6">
          Choose your NAYORA role
        </h1>
        <p className="text-sm text-[#535D53] mt-1">
          Select how you will use the platform. Administrator roles are provisioned separately.
        </p>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-[#FFDAD6] text-[#93000A] text-xs font-medium">
            {error}
          </div>
        )}

        <div className="mt-6 grid sm:grid-cols-2 gap-4">
          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelected(r.id)}
              className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                selected === r.id
                  ? 'border-[#173D2B] bg-[#E3F2DD]/50'
                  : 'border-[#E5EAE2] bg-white hover:border-[#78A96B]'
              }`}
            >
              <div className="w-9 h-9 rounded-xl bg-[#E3F2DD] flex items-center justify-center mb-3">
                {r.icon}
              </div>
              <p className="font-display font-semibold text-[#173D2B]">{r.title}</p>
              <p className="text-xs text-[#535D53] mt-1">{r.desc}</p>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleContinue}
          className="mt-6 w-full py-2.5 rounded-[10px] bg-[#173D2B] text-white font-semibold text-sm hover:bg-[#2F7650] cursor-pointer"
        >
          Continue to Dashboard
        </button>
      </div>
    </div>
  );
};
