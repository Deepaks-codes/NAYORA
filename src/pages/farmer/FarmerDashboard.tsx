import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  CloudSun,
  FileCheck2,
  ScanLine,
  Sprout,
  Tractor,
  TrendingUp,
} from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { StatusBadge } from '../../components/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { ROUTES } from '../../routes';

export const FarmerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { farmCrops, bookings, marketPrices, schemes, notifications } = useData();

  const myBookings = bookings.filter((b) => b.farmer_id === user?.id || b.farmer_id === 'demo-farmer-1');
  const upcomingBookings = myBookings.filter((b) => b.status === 'PENDING' || b.status === 'APPROVED' || b.status === 'ACTIVE');

  return (
    <DashboardLayout title="Farmer Dashboard">
      <div className="space-y-6">
        {/* Greeting Banner */}
        <div className="bg-[#173D2B] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#8ED6A9] uppercase tracking-wider">
              {user?.village ? `${user.village}, ${user.district}` : 'Welcome to NAYORA'}
            </p>
            <h2 className="font-display text-2xl font-bold mt-1">
              Good day, {user?.full_name || 'Farmer'}
            </h2>
            <p className="text-sm text-[#DCE2D8] mt-1">
              Manage your crops, machinery rentals, market prices, and government schemes.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              to={ROUTES.equipment}
              className="px-4 py-2.5 rounded-[10px] bg-[#2F7650] hover:bg-[#78A96B] text-white text-xs font-semibold transition-colors"
            >
              Rent Machinery
            </Link>
            <Link
              to={ROUTES.aiAssistant}
              className="px-4 py-2.5 rounded-[10px] bg-white text-[#173D2B] hover:bg-[#F6F8F3] text-xs font-semibold transition-colors"
            >
              Ask NAYORA AI
            </Link>
          </div>
        </div>

        {/* KPI Grid (max 4 per row) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <div className="flex items-center justify-between text-[#737D73]">
              <span className="text-xs font-semibold">Registered Crops</span>
              <Sprout className="w-4 h-4 text-[#2F7650]" />
            </div>
            <p className="font-display text-2xl font-bold text-[#173D2B] mt-2 tabular-nums">
              {farmCrops.length}
            </p>
            <Link to={ROUTES.farmCrops} className="text-xs text-[#2F7650] font-medium mt-2 inline-block hover:underline">
              View farm crops →
            </Link>
          </div>

          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <div className="flex items-center justify-between text-[#737D73]">
              <span className="text-xs font-semibold">Upcoming Rentals</span>
              <CalendarCheck className="w-4 h-4 text-[#2F7650]" />
            </div>
            <p className="font-display text-2xl font-bold text-[#173D2B] mt-2 tabular-nums">
              {upcomingBookings.length}
            </p>
            <Link to={ROUTES.bookings} className="text-xs text-[#2F7650] font-medium mt-2 inline-block hover:underline">
              Manage bookings →
            </Link>
          </div>

          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <div className="flex items-center justify-between text-[#737D73]">
              <span className="text-xs font-semibold">Weather Status</span>
              <CloudSun className="w-4 h-4 text-[#D6AE62]" />
            </div>
            <p className="font-display text-lg font-bold text-[#173D2B] mt-2">
              Setup Required
            </p>
            <Link to={ROUTES.weather} className="text-xs text-[#2F7650] font-medium mt-2 inline-block hover:underline">
              Configure weather →
            </Link>
          </div>

          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <div className="flex items-center justify-between text-[#737D73]">
              <span className="text-xs font-semibold">Eligible Schemes</span>
              <FileCheck2 className="w-4 h-4 text-[#2F7650]" />
            </div>
            <p className="font-display text-2xl font-bold text-[#173D2B] mt-2 tabular-nums">
              {schemes.length}
            </p>
            <Link to={ROUTES.schemes} className="text-xs text-[#2F7650] font-medium mt-2 inline-block hover:underline">
              Check eligibility →
            </Link>
          </div>
        </div>

        {/* Main 2-column content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Upcoming Equipment Rentals */}
          <div className="lg:col-span-2 bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-base font-semibold text-[#173D2B]">
                Upcoming Equipment Rentals
              </h3>
              <Link to={ROUTES.bookings} className="text-xs font-semibold text-[#2F7650] hover:underline">
                View all
              </Link>
            </div>
            {myBookings.length === 0 ? (
              <div className="py-8 text-center text-sm text-[#737D73]">
                No machinery bookings yet.{' '}
                <Link to={ROUTES.equipment} className="text-[#2F7650] font-semibold underline">
                  Browse equipment
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {myBookings.slice(0, 4).map((b) => (
                  <div
                    key={b.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-[#E5EAE2] bg-[#F6F8F3]/60"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={b.equipment_image}
                        alt={b.equipment_name}
                        className="w-12 h-12 rounded-lg object-cover border border-[#E5EAE2]"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#173D2B]">{b.equipment_name}</p>
                        <p className="text-xs text-[#737D73] font-mono">
                          {b.start_date} → {b.end_date} ({b.total_days}d)
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-semibold text-[#173D2B] tabular-nums">
                        ₹{b.total_amount.toLocaleString('en-IN')}
                      </span>
                      <StatusBadge status={b.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions & Notifications */}
          <div className="space-y-6">
            <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
              <h3 className="font-display text-base font-semibold text-[#173D2B] mb-3">
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  to={ROUTES.equipment}
                  className="p-3 rounded-xl border border-[#E5EAE2] hover:border-[#2F7650] bg-[#F6F8F3] text-xs font-semibold text-[#173D2B] flex items-center gap-2"
                >
                  <Tractor className="w-4 h-4 text-[#2F7650]" /> Rent Machine
                </Link>
                <Link
                  to={ROUTES.aiAssistant}
                  className="p-3 rounded-xl border border-[#E5EAE2] hover:border-[#2F7650] bg-[#F6F8F3] text-xs font-semibold text-[#173D2B] flex items-center gap-2"
                >
                  <Bot className="w-4 h-4 text-[#2F7650]" /> AI Assistant
                </Link>
                <Link
                  to={ROUTES.diseaseDetection}
                  className="p-3 rounded-xl border border-[#E5EAE2] hover:border-[#2F7650] bg-[#F6F8F3] text-xs font-semibold text-[#173D2B] flex items-center gap-2"
                >
                  <ScanLine className="w-4 h-4 text-[#2F7650]" /> Scan Leaf
                </Link>
                <Link
                  to={ROUTES.markets}
                  className="p-3 rounded-xl border border-[#E5EAE2] hover:border-[#2F7650] bg-[#F6F8F3] text-xs font-semibold text-[#173D2B] flex items-center gap-2"
                >
                  <TrendingUp className="w-4 h-4 text-[#2F7650]" /> Mandi Rates
                </Link>
              </div>
            </div>

            <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-base font-semibold text-[#173D2B]">
                  Recent Alerts
                </h3>
                <Link to={ROUTES.notifications} className="text-xs text-[#2F7650] font-semibold">
                  All
                </Link>
              </div>
              <div className="space-y-2.5">
                {notifications.slice(0, 3).map((n) => (
                  <div key={n.id} className="p-3 rounded-xl bg-[#F6F8F3] border border-[#E5EAE2]">
                    <p className="text-xs font-semibold text-[#173D2B]">{n.title}</p>
                    <p className="text-xs text-[#535D53] mt-0.5">{n.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Latest Market Prices (Demo Labelled) */}
        <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="font-display text-base font-semibold text-[#173D2B]">
                Market Intelligence Snapshot
              </h3>
              <p className="text-xs text-[#737D73]">
                Demonstration dataset — connect an official mandi API for live rates.
              </p>
            </div>
            <Link
              to={ROUTES.markets}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2F7650] hover:underline"
            >
              Explore Markets <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {marketPrices.map((m) => (
              <div key={m.id} className="p-3.5 rounded-xl border border-[#E5EAE2] bg-[#F6F8F3]/50">
                <p className="text-xs font-semibold text-[#173D2B]">{m.crop_name}</p>
                <p className="text-[11px] text-[#737D73]">{m.market_name}</p>
                <p className="font-mono text-base font-bold text-[#2F7650] mt-2 tabular-nums">
                  ₹{m.modal_price.toLocaleString('en-IN')}{' '}
                  <span className="text-[11px] font-normal text-[#737D73]">/{m.unit}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
