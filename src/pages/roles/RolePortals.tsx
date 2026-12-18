import React, { useState } from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { ProductImage } from '../../components/ProductImage';
import { StatusBadge } from '../../components/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { DEMO_PRODUCE_LISTINGS } from '../../data/demoData';

export const ExpertDashboard: React.FC = () => {
  const { user } = useAuth();
  return (
    <DashboardLayout title="Agricultural Expert Portal">
      <div className="space-y-6">
        <div className="bg-white border border-[#E5EAE2] rounded-2xl p-6">
          <h2 className="font-display text-xl font-bold text-[#173D2B]">
            Welcome, {user?.full_name}
          </h2>
          <p className="text-sm text-[#535D53] mt-1">
            Review farmer disease scan requests and provide agronomic consultations.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <p className="text-xs font-semibold text-[#737D73]">Open Consultations</p>
            <p className="font-display text-2xl font-bold text-[#173D2B] mt-2">3</p>
          </div>
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <p className="text-xs font-semibold text-[#737D73]">Pending Disease Reviews</p>
            <p className="font-display text-2xl font-bold text-[#8C5E08] mt-2">2</p>
          </div>
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <p className="text-xs font-semibold text-[#737D73]">Resolved This Month</p>
            <p className="font-display text-2xl font-bold text-[#2F7650] mt-2">18</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export const BuyerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [enquired, setEnquired] = useState<string[]>([]);

  const filtered = DEMO_PRODUCE_LISTINGS.filter(
    (p) =>
      p.crop_name.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout title="Buyer Procurement Portal">
      <div className="space-y-6">
        <div className="bg-white border border-[#E5EAE2] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#173D2B]">
              Welcome, {user?.full_name || 'Buyer'}
            </h2>
            <p className="text-sm text-[#535D53] mt-1">
              Browse verified farm produce listings and send direct procurement enquiries.
            </p>
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search produce or location..."
            className="w-full sm:w-64 px-3.5 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((item) => {
            const isSent = enquired.includes(item.id);
            return (
              <div
                key={item.id}
                className="bg-white border border-[#E5EAE2] rounded-2xl overflow-hidden flex flex-col"
              >
                <ProductImage
                  src={item.image_url}
                  alt={`${item.crop_name} from ${item.location}`}
                  productName={item.crop_name}
                  className="h-44 w-full object-cover"
                />
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-semibold text-[#173D2B]">{item.crop_name}</h3>
                    <p className="text-xs text-[#737D73] mt-0.5">{item.location}</p>
                    <p className="text-xs text-[#535D53] mt-2">
                      Available: <span className="font-mono font-semibold">{item.quantity_kg} kg</span>
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E5EAE2] flex items-center justify-between">
                    <span className="font-mono text-base font-bold text-[#2F7650]">
                      ₹{item.price_per_kg}/kg
                    </span>
                    <button
                      disabled={isSent}
                      onClick={() => setEnquired((prev) => [...prev, item.id])}
                      className="px-3 py-1.5 rounded-[10px] bg-[#173D2B] text-white text-xs font-semibold disabled:bg-[#DCF2E4] disabled:text-[#1F6E43] cursor-pointer"
                    >
                      {isSent ? 'Enquiry Sent' : 'Send Enquiry'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export const AdminDashboard: React.FC = () => {
  const { equipment, bookings, updateEquipment } = useData();

  return (
    <DashboardLayout title="Platform Administration">
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <p className="text-xs font-semibold text-[#737D73]">Active Equipment</p>
            <p className="font-display text-2xl font-bold text-[#173D2B] mt-2 tabular-nums">
              {equipment.length}
            </p>
          </div>
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <p className="text-xs font-semibold text-[#737D73]">Total Bookings</p>
            <p className="font-display text-2xl font-bold text-[#2F7650] mt-2 tabular-nums">
              {bookings.length}
            </p>
          </div>
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <p className="text-xs font-semibold text-[#737D73]">Verified Listings</p>
            <p className="font-display text-2xl font-bold text-[#173D2B] mt-2 tabular-nums">
              {equipment.filter((e) => e.verified).length}
            </p>
          </div>
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <p className="text-xs font-semibold text-[#737D73]">Pending Verification</p>
            <p className="font-display text-2xl font-bold text-[#8C5E08] mt-2 tabular-nums">
              {equipment.filter((e) => !e.verified).length}
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
          <h3 className="font-display text-base font-semibold text-[#173D2B] mb-4">
            Equipment Verification Queue
          </h3>
          <div className="space-y-3">
            {equipment.map((eq) => (
              <div
                key={eq.id}
                className="p-3.5 rounded-xl border border-[#E5EAE2] flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-semibold text-[#173D2B]">{eq.name}</p>
                  <p className="text-xs text-[#737D73]">
                    Owner: {eq.owner_name} • {eq.location_district}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={eq.verified ? 'APPROVED' : 'PENDING'} />
                  <button
                    onClick={() => updateEquipment(eq.id, { verified: !eq.verified })}
                    className="px-3 py-1.5 rounded-lg bg-[#173D2B] text-white text-xs font-semibold cursor-pointer"
                  >
                    {eq.verified ? 'Revoke' : 'Verify'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export const ProfilePage: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.full_name || '');
  const [district, setDistrict] = useState(user?.district || '');
  const [village, setVillage] = useState(user?.village || '');
  const [saved, setSaved] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({ full_name: name, district, village });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <DashboardLayout title="Profile & Settings">
      <form
        onSubmit={handleSave}
        className="max-w-xl bg-white border border-[#E5EAE2] rounded-2xl p-6 space-y-4"
      >
        <div>
          <label className="block text-xs font-semibold mb-1">Full Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">District</label>
            <input
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full px-3.5 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Village / Town</label>
            <input
              value={village}
              onChange={(e) => setVillage(e.target.value)}
              className="w-full px-3.5 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
            />
          </div>
        </div>
        {saved && (
          <p className="text-xs font-semibold text-[#1F6E43]">Profile updated successfully.</p>
        )}
        <button
          type="submit"
          className="px-5 py-2.5 rounded-[10px] bg-[#173D2B] text-white text-sm font-semibold cursor-pointer"
        >
          Save Profile
        </button>
      </form>
    </DashboardLayout>
  );
};

export const NotificationsPage: React.FC = () => {
  const { notifications, markNotificationRead } = useData();
  return (
    <DashboardLayout title="Notifications">
      <div className="max-w-2xl space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            onClick={() => markNotificationRead(n.id)}
            className={`p-4 rounded-2xl border border-[#E5EAE2] cursor-pointer ${
              n.read ? 'bg-white' : 'bg-[#E3F2DD]/50'
            }`}
          >
            <p className="text-sm font-semibold text-[#173D2B]">{n.title}</p>
            <p className="text-xs text-[#535D53] mt-1">{n.message}</p>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};
