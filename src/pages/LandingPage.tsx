import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  CloudSun,
  FileCheck2,
  ScanLine,
  ShieldCheck,
  Sprout,
  Tractor,
  TrendingUp,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { ROUTES } from '../routes';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F6F8F3] text-[#202820]">
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E5EAE2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to={ROUTES.home}>
            <Logo />
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#535D53]">
            <a href="#features" className="hover:text-[#173D2B]">
              Platform
            </a>
            <Link to={ROUTES.equipment} className="hover:text-[#173D2B]">
              Machinery Rental
            </Link>
            <Link to={ROUTES.about} className="hover:text-[#173D2B]">
              About
            </Link>
            <Link to={ROUTES.schemes} className="hover:text-[#173D2B]">
              Govt Schemes
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to={ROUTES.login}
              className="px-4 py-2 text-sm font-semibold text-[#173D2B] hover:bg-[#EEF2EA] rounded-[10px] transition-colors"
            >
              Sign In
            </Link>
            <Link
              to={ROUTES.register}
              className="px-4 py-2 text-sm font-semibold bg-[#2F7650] text-white hover:bg-[#173D2B] rounded-[10px] transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E3F2DD] text-[#173D2B] text-xs font-semibold mb-5">
            <Sprout className="w-3.5 h-3.5 text-[#2F7650]" />
            AI-Powered Agricultural Ecosystem
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#173D2B] tracking-tight leading-[1.12]">
            Smart Farming. <br />
            <span className="text-[#2F7650]">Equal Opportunities.</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#535D53] leading-relaxed max-w-xl">
            NAYORA connects farmers, equipment owners, agricultural experts, and buyers on one
            unified platform—making modern machinery, AI advisory, market intelligence, and
            government schemes accessible to every farm.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={ROUTES.register}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-[#173D2B] text-white font-semibold text-sm hover:bg-[#2F7650] transition-colors"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={ROUTES.equipment}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-white border border-[#E5EAE2] text-[#173D2B] font-semibold text-sm hover:bg-[#EEF2EA] transition-colors"
            >
              Explore Platform
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6 text-xs font-medium text-[#535D53]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#2F7650]" /> Verified Machinery Owners
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#2F7650]" /> 6 Regional Languages
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#2F7650]" /> Transparent Pricing
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-2xl overflow-hidden border border-[#E5EAE2] bg-white shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80"
              alt="Modern agriculture tractor in green field"
              className="w-full h-[360px] sm:h-[420px] object-cover"
            />
          </div>
          <div className="hidden sm:block absolute -bottom-5 -left-5 bg-white border border-[#E5EAE2] rounded-2xl p-4 shadow-sm max-w-[240px]">
            <p className="text-xs font-semibold text-[#737D73]">MACHINERY MARKETPLACE</p>
            <p className="font-display text-lg font-bold text-[#173D2B] mt-0.5">
              Tractors & Harvesters
            </p>
            <p className="text-xs text-[#2F7650] font-medium mt-1">
              Book by day, hour, or acre
            </p>
          </div>
        </div>
      </section>

      {/* Core Modules Preview */}
      <section id="features" className="bg-white border-y border-[#E5EAE2] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[#173D2B]">
              Everything a modern farm needs
            </h2>
            <p className="mt-2 text-[#535D53]">
              Six integrated modules designed for clarity in the field and reliability at scale.
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Tractor className="w-5 h-5 text-[#2F7650]" />,
                title: 'Machinery Rental Marketplace',
                desc: 'Search tractors, rotavators, harvesters, and sprayers nearby with conflict-free date booking.',
                to: ROUTES.equipment,
              },
              {
                icon: <Bot className="w-5 h-5 text-[#2F7650]" />,
                title: 'NAYORA AI Assistant',
                desc: 'Multilingual advisory in Tamil, English, Hindi, Telugu, Malayalam, and Kannada.',
                to: ROUTES.aiAssistant,
              },
              {
                icon: <ScanLine className="w-5 h-5 text-[#2F7650]" />,
                title: 'Crop Disease Detection',
                desc: 'Upload leaf photos for structured diagnostics and request agricultural expert reviews.',
                to: ROUTES.diseaseDetection,
              },
              {
                icon: <TrendingUp className="w-5 h-5 text-[#2F7650]" />,
                title: 'Market Intelligence',
                desc: 'Compare mandi prices, track historical trends, and connect directly with verified buyers.',
                to: ROUTES.markets,
              },
              {
                icon: <CloudSun className="w-5 h-5 text-[#2F7650]" />,
                title: 'Smart Farming & Soil Health',
                desc: 'Manage farm plots, crop stages, irrigation schedules, and soil nutrient reports.',
                to: ROUTES.weather,
              },
              {
                icon: <FileCheck2 className="w-5 h-5 text-[#2F7650]" />,
                title: 'Government Schemes',
                desc: 'Check eligibility for PM-KISAN, SMAM subsidies, and crop insurance in minutes.',
                to: ROUTES.schemes,
              },
            ].map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group p-6 rounded-2xl border border-[#E5EAE2] bg-[#F6F8F3]/60 hover:bg-white hover:border-[#2F7650] transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E3F2DD] flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-display text-lg font-semibold text-[#173D2B] group-hover:text-[#2F7650]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#535D53] leading-relaxed">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How NAYORA Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-3xl font-bold text-[#173D2B] text-center">
          How NAYORA Works
        </h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Create Your Profile',
              desc: 'Register as a Farmer, Equipment Owner, Agricultural Expert, or Buyer in your preferred language.',
            },
            {
              step: '02',
              title: 'Discover & Connect',
              desc: 'Browse nearby machinery, check crop guides, or consult AI & agricultural experts.',
            },
            {
              step: '03',
              title: 'Grow With Confidence',
              desc: 'Track bookings, monitor farm activities, and access government subsidies seamlessly.',
            },
          ].map((s) => (
            <div key={s.step} className="bg-white border border-[#E5EAE2] rounded-2xl p-6">
              <span className="font-mono text-sm font-bold text-[#D6AE62]">{s.step}</span>
              <h3 className="font-display text-lg font-semibold text-[#173D2B] mt-2">{s.title}</h3>
              <p className="mt-2 text-sm text-[#535D53]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#173D2B] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Logo variant="light" showTagline />
            <p className="mt-4 text-xs text-[#DCE2D8] leading-relaxed">
              An integrated AI-powered agricultural ecosystem connecting farmers, equipment owners,
              experts, and buyers.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Platform</h4>
            <ul className="space-y-2 text-xs text-[#DCE2D8]">
              <li><Link to={ROUTES.equipment} className="hover:text-white">Machinery Rental</Link></li>
              <li><Link to={ROUTES.aiAssistant} className="hover:text-white">NAYORA AI</Link></li>
              <li><Link to={ROUTES.cropLibrary} className="hover:text-white">Crop Library</Link></li>
              <li><Link to={ROUTES.markets} className="hover:text-white">Market Prices</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Company</h4>
            <ul className="space-y-2 text-xs text-[#DCE2D8]">
              <li><Link to={ROUTES.about} className="hover:text-white">About NAYORA</Link></li>
              <li><Link to={ROUTES.schemes} className="hover:text-white">Government Schemes</Link></li>
              <li><Link to={ROUTES.login} className="hover:text-white">Sign In</Link></li>
              <li><Link to={ROUTES.register} className="hover:text-white">Register</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Trust & Security</h4>
            <p className="text-xs text-[#DCE2D8] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#8ED6A9]" />
              Role-based access & verified listings
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/15 text-xs text-[#DCE2D8] flex flex-wrap justify-between gap-2">
          <span>© 2026 NAYORA. All rights reserved.</span>
          <span>Smart Farming. Equal Opportunities.</span>
        </div>
      </footer>
    </div>
  );
};
