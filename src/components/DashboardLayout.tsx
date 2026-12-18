import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  BookOpen,
  Bot,
  CalendarCheck,
  ChevronDown,
  CloudSun,
  FileCheck2,
  LayoutDashboard,
  LogOut,
  Menu,
  ScanLine,
  Settings,
  ShieldCheck,
  Sprout,
  Store,
  Tractor,
  TrendingUp,
  User,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { Logo } from './Logo';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { SupportedLanguage, UserRole } from '../types';

interface NavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
}

function getNavItems(role: UserRole): NavItem[] {
  switch (role) {
    case 'equipment_owner':
      return [
        { label: 'Owner Dashboard', to: '/owner/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
        { label: 'My Equipment', to: '/owner/equipment', icon: <Tractor className="w-4 h-4" /> },
        { label: 'Add Equipment', to: '/owner/equipment/add', icon: <Store className="w-4 h-4" /> },
        { label: 'Booking Requests', to: '/owner/bookings', icon: <CalendarCheck className="w-4 h-4" /> },
        { label: 'Availability', to: '/owner/availability', icon: <CalendarCheck className="w-4 h-4" /> },
        { label: 'Earnings', to: '/owner/earnings', icon: <Wallet className="w-4 h-4" /> },
        { label: 'Reviews', to: '/owner/reviews', icon: <FileCheck2 className="w-4 h-4" /> },
      ];
    case 'expert':
      return [
        { label: 'Expert Dashboard', to: '/expert/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
        { label: 'Consultations', to: '/expert/consultations', icon: <Users className="w-4 h-4" /> },
        { label: 'Disease Reviews', to: '/expert/disease-reviews', icon: <ScanLine className="w-4 h-4" /> },
        { label: 'Profile', to: '/expert/profile', icon: <User className="w-4 h-4" /> },
      ];
    case 'buyer':
      return [
        { label: 'Buyer Dashboard', to: '/buyer/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
        { label: 'Browse Produce', to: '/buyer/produce', icon: <Sprout className="w-4 h-4" /> },
        { label: 'My Enquiries', to: '/buyer/enquiries', icon: <Store className="w-4 h-4" /> },
        { label: 'Profile', to: '/buyer/profile', icon: <User className="w-4 h-4" /> },
      ];
    case 'agri_admin':
    case 'platform_admin':
      return [
        { label: 'Admin Overview', to: '/admin', icon: <ShieldCheck className="w-4 h-4" /> },
        { label: 'Users', to: '/admin/users', icon: <Users className="w-4 h-4" /> },
        { label: 'Equipment', to: '/admin/equipment', icon: <Tractor className="w-4 h-4" /> },
        { label: 'Bookings', to: '/admin/bookings', icon: <CalendarCheck className="w-4 h-4" /> },
        { label: 'Markets', to: '/admin/markets', icon: <TrendingUp className="w-4 h-4" /> },
        { label: 'Schemes', to: '/admin/schemes', icon: <FileCheck2 className="w-4 h-4" /> },
        { label: 'Settings', to: '/admin/settings', icon: <Settings className="w-4 h-4" /> },
      ];
    case 'farmer':
    default:
      return [
        { label: 'Dashboard', to: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
        { label: 'Machinery Rental', to: '/equipment', icon: <Tractor className="w-4 h-4" /> },
        { label: 'My Bookings', to: '/bookings', icon: <CalendarCheck className="w-4 h-4" /> },
        { label: 'NAYORA AI', to: '/ai-assistant', icon: <Bot className="w-4 h-4" /> },
        { label: 'Crop Library', to: '/crop-library', icon: <BookOpen className="w-4 h-4" /> },
        { label: 'Disease Detection', to: '/disease-detection', icon: <ScanLine className="w-4 h-4" /> },
        { label: 'Market Prices', to: '/markets', icon: <TrendingUp className="w-4 h-4" /> },
        { label: 'Smart Farming', to: '/weather', icon: <CloudSun className="w-4 h-4" /> },
        { label: 'My Farm', to: '/farm', icon: <Sprout className="w-4 h-4" /> },
        { label: 'Govt Schemes', to: '/schemes', icon: <FileCheck2 className="w-4 h-4" /> },
      ];
  }
}

const LANGUAGES: Array<{ code: SupportedLanguage; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'ta', label: 'தமிழ் (Tamil)' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
  { code: 'te', label: 'తెలుగు (Telugu)' },
  { code: 'ml', label: 'മലയാളം (Malayalam)' },
  { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
];

export const DashboardLayout: React.FC<{ children: React.ReactNode; title?: string }> = ({
  children,
  title,
}) => {
  const { user, logout, updateProfile } = useAuth();
  const { notifications, markNotificationRead } = useData();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navItems = getNavItems(user?.role || 'farmer');
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#F6F8F3] text-[#202820] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-[#E5EAE2] z-30">
        <div className="h-16 px-5 flex items-center border-b border-[#E5EAE2]">
          <Link to="/" className="focus:outline-none">
            <Logo />
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const active =
              location.pathname === item.to ||
              (item.to !== '/dashboard' &&
                item.to !== '/admin' &&
                location.pathname.startsWith(item.to + '/'));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#173D2B] text-white'
                    : 'text-[#535D53] hover:bg-[#EEF2EA] hover:text-[#173D2B]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[#E5EAE2] space-y-1">
          <Link
            to="/profile"
            className="flex items-center gap-3 px-3 py-2 rounded-[10px] text-sm font-medium text-[#535D53] hover:bg-[#EEF2EA]"
          >
            <User className="w-4 h-4" />
            <span>Profile & Settings</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-[10px] text-sm font-medium text-[#BA1A1A] hover:bg-[#FFDAD6]/40 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full flex flex-col border-r border-[#E5EAE2] z-10">
            <div className="h-14 px-4 flex items-center justify-between border-b border-[#E5EAE2]">
              <Logo />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg hover:bg-[#EEF2EA]"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-1">
              {navItems.map((item) => {
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-sm font-medium ${
                      active
                        ? 'bg-[#173D2B] text-white'
                        : 'text-[#535D53] hover:bg-[#EEF2EA]'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-[#E5EAE2] sticky top-0 z-20 px-4 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#E5EAE2] hover:bg-[#EEF2EA]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5 text-[#173D2B]" />
            </button>
            <h1 className="font-display text-lg font-semibold text-[#173D2B] truncate">
              {title || 'NAYORA'}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <select
              aria-label="Select Language"
              value={user?.preferred_language || 'en'}
              onChange={(e) =>
                updateProfile({ preferred_language: e.target.value as SupportedLanguage })
              }
              className="hidden sm:block text-xs font-medium bg-[#F6F8F3] border border-[#E5EAE2] rounded-lg px-2.5 py-1.5 text-[#202820] focus:outline-none focus:border-[#2F7650]"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen(!notifOpen);
                  setProfileOpen(false);
                }}
                className="relative p-2 rounded-lg border border-[#E5EAE2] bg-white hover:bg-[#F6F8F3] transition-colors cursor-pointer"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4 text-[#202820]" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#2F7650] text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-[#E5EAE2] rounded-2xl shadow-lg p-3 z-40">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E5EAE2]">
                    <span className="text-sm font-semibold text-[#173D2B]">Notifications</span>
                    <Link
                      to="/notifications"
                      onClick={() => setNotifOpen(false)}
                      className="text-xs font-medium text-[#2F7650] hover:underline"
                    >
                      View all
                    </Link>
                  </div>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {notifications.slice(0, 4).map((n) => (
                      <div
                        key={n.id}
                        onClick={() => markNotificationRead(n.id)}
                        className={`p-2.5 rounded-xl text-xs cursor-pointer transition-colors ${
                          n.read ? 'bg-[#F6F8F3]' : 'bg-[#E3F2DD]/60'
                        }`}
                      >
                        <p className="font-semibold text-[#202820]">{n.title}</p>
                        <p className="text-[#535D53] mt-0.5">{n.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-xl border border-[#E5EAE2] bg-white hover:bg-[#F6F8F3] cursor-pointer"
              >
                <div className="w-7 h-7 rounded-full bg-[#173D2B] text-white text-xs font-bold flex items-center justify-center">
                  {user?.full_name?.charAt(0).toUpperCase() || 'N'}
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-xs font-semibold text-[#202820] leading-tight">
                    {user?.full_name || 'Guest'}
                  </p>
                  <p className="text-[10px] text-[#737D73] capitalize">
                    {user?.role?.replace('_', ' ') || 'farmer'}
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#737D73]" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-[#E5EAE2] rounded-2xl shadow-lg p-1.5 z-40">
                  <Link
                    to="/profile"
                    onClick={() => setProfileOpen(false)}
                    className="block px-3 py-2 text-sm rounded-xl hover:bg-[#F6F8F3]"
                  >
                    My Profile
                  </Link>
                  <Link
                    to="/settings"
                    onClick={() => setProfileOpen(false)}
                    className="block px-3 py-2 text-sm rounded-xl hover:bg-[#F6F8F3]"
                  >
                    Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 text-sm rounded-xl text-[#BA1A1A] hover:bg-[#FFDAD6]/40 cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>

        {/* Mobile Bottom Navigation for Farmer */}
        {(!user || user.role === 'farmer') && (
          <nav className="lg:hidden fixed bottom-0 inset-x-0 h-16 bg-white border-t border-[#E5EAE2] flex items-center justify-around px-2 z-30">
            <Link
              to="/dashboard"
              className={`flex flex-col items-center gap-0.5 text-[11px] font-medium ${
                location.pathname === '/dashboard' ? 'text-[#173D2B]' : 'text-[#737D73]'
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Home</span>
            </Link>
            <Link
              to="/equipment"
              className={`flex flex-col items-center gap-0.5 text-[11px] font-medium ${
                location.pathname.startsWith('/equipment') ? 'text-[#173D2B]' : 'text-[#737D73]'
              }`}
            >
              <Tractor className="w-5 h-5" />
              <span>Rentals</span>
            </Link>
            <Link
              to="/ai-assistant"
              className={`flex flex-col items-center gap-0.5 text-[11px] font-medium ${
                location.pathname === '/ai-assistant' ? 'text-[#173D2B]' : 'text-[#737D73]'
              }`}
            >
              <Bot className="w-5 h-5" />
              <span>AI</span>
            </Link>
            <Link
              to="/markets"
              className={`flex flex-col items-center gap-0.5 text-[11px] font-medium ${
                location.pathname.startsWith('/markets') ? 'text-[#173D2B]' : 'text-[#737D73]'
              }`}
            >
              <TrendingUp className="w-5 h-5" />
              <span>Markets</span>
            </Link>
          </nav>
        )}
      </div>
    </div>
  );
};
