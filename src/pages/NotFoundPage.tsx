import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Tractor } from 'lucide-react';
import { Logo } from '../components/Logo';
import { ROUTES } from '../routes';

export const NotFoundPage: React.FC = () => (
  <main className="min-h-screen bg-[#F6F8F3] text-[#202820] flex flex-col">
    <header className="h-16 px-4 sm:px-8 flex items-center bg-white border-b border-[#E5EAE2]">
      <Link to={ROUTES.home} aria-label="NAYORA home">
        <Logo />
      </Link>
    </header>
    <section className="flex-1 flex items-center justify-center p-6">
      <div className="max-w-lg w-full text-center bg-white border border-[#E5EAE2] rounded-2xl p-8 sm:p-10">
        <p className="text-sm font-bold tracking-widest text-[#2F7650]">404</p>
        <h1 className="font-display text-3xl font-bold text-[#173D2B] mt-2">
          Page not found
        </h1>
        <p className="text-sm text-[#535D53] mt-3">
          This page may have moved, or the address may be incorrect.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to={ROUTES.home}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#173D2B] text-white text-sm font-semibold hover:bg-[#2F7650]"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <Link
            to={ROUTES.equipment}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] border border-[#E5EAE2] text-[#173D2B] text-sm font-semibold hover:bg-[#EEF2EA]"
          >
            <Tractor className="w-4 h-4" /> Explore Equipment
          </Link>
        </div>
      </div>
    </section>
  </main>
);
