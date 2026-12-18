import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Sprout, Users } from 'lucide-react';
import { Logo } from '../components/Logo';
import { ROUTES } from '../routes';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F6F8F3] text-[#202820]">
      <header className="bg-white border-b border-[#E5EAE2] h-16 px-4 sm:px-8 flex items-center justify-between">
        <Link to={ROUTES.home}>
          <Logo />
        </Link>
        <Link
          to={ROUTES.home}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#173D2B] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </header>
      <main className="max-w-4xl mx-auto px-4 py-12 space-y-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#173D2B]">About NAYORA</h1>
          <p className="mt-3 text-[#535D53] leading-relaxed">
            NAYORA ("Smart Farming. Equal Opportunities.") is built to bridge the technology and
            mechanization gap for small and medium-holder farmers. By uniting machinery rentals,
            multilingual AI advisory, crop disease diagnostics, market intelligence, and government
            schemes, NAYORA empowers every stakeholder in the agricultural value chain.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-5">
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <Sprout className="w-6 h-6 text-[#2F7650] mb-3" />
            <h2 className="font-semibold text-[#173D2B]">Farmer-First Design</h2>
            <p className="text-sm text-[#535D53] mt-1">
              High-contrast, low-clutter interfaces built for outdoor readability.
            </p>
          </div>
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <Users className="w-6 h-6 text-[#2F7650] mb-3" />
            <h2 className="font-semibold text-[#173D2B]">Shared Economy</h2>
            <p className="text-sm text-[#535D53] mt-1">
              Equipment owners earn steady income while farmers access modern machinery.
            </p>
          </div>
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <ShieldCheck className="w-6 h-6 text-[#2F7650] mb-3" />
            <h2 className="font-semibold text-[#173D2B]">Transparent & Secure</h2>
            <p className="text-sm text-[#535D53] mt-1">
              Honest data sources, conflict-free bookings, and role-based permissions.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};
