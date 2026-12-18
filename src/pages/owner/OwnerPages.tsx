import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Plus, Trash2, Edit3 } from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { StatusBadge } from '../../components/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { EquipmentCategory } from '../../types';
import { ROUTES } from '../../routes';

export const OwnerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { equipment, bookings } = useData();

  const myEq = equipment.filter((e) => e.owner_id === user?.id);
  const myBookings = bookings.filter((b) => b.owner_id === user?.id);
  const pending = myBookings.filter((b) => b.status === 'PENDING');
  const approved = myBookings.filter((b) => b.status === 'APPROVED' || b.status === 'ACTIVE');
  const earnings = myBookings
    .filter((b) => b.status === 'COMPLETED' || b.status === 'APPROVED')
    .reduce((acc, b) => acc + b.total_amount, 0);

  return (
    <DashboardLayout title="Equipment Owner Dashboard">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#173D2B]">
              Welcome, {user?.full_name}
            </h2>
            <p className="text-sm text-[#737D73]">
              Manage your machinery fleet, booking requests, and rental earnings.
            </p>
          </div>
          <Link
            to={ROUTES.ownerEquipmentAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#173D2B] text-white text-xs font-semibold hover:bg-[#2F7650]"
          >
            <Plus className="w-4 h-4" /> Add Equipment
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <p className="text-xs font-semibold text-[#737D73]">Total Equipment</p>
            <p className="font-display text-2xl font-bold text-[#173D2B] mt-2 tabular-nums">
              {myEq.length}
            </p>
          </div>
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <p className="text-xs font-semibold text-[#737D73]">Pending Requests</p>
            <p className="font-display text-2xl font-bold text-[#8C5E08] mt-2 tabular-nums">
              {pending.length}
            </p>
          </div>
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <p className="text-xs font-semibold text-[#737D73]">Approved / Active</p>
            <p className="font-display text-2xl font-bold text-[#2F7650] mt-2 tabular-nums">
              {approved.length}
            </p>
          </div>
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <p className="text-xs font-semibold text-[#737D73]">Projected Earnings</p>
            <p className="font-mono text-2xl font-bold text-[#173D2B] mt-2 tabular-nums">
              ₹{earnings.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-base font-semibold text-[#173D2B]">
              Recent Booking Requests
            </h3>
            <Link to={ROUTES.ownerBookings} className="text-xs font-semibold text-[#2F7650] hover:underline">
              Manage all
            </Link>
          </div>
          {myBookings.length === 0 ? (
            <p className="text-sm text-[#737D73] py-6 text-center">No booking requests yet.</p>
          ) : (
            <div className="space-y-3">
              {myBookings.slice(0, 5).map((b) => (
                <div
                  key={b.id}
                  className="p-3.5 rounded-xl border border-[#E5EAE2] flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#173D2B]">{b.equipment_name}</p>
                    <p className="text-xs text-[#737D73]">
                      Farmer: {b.farmer_name} • {b.start_date} → {b.end_date}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-[#173D2B]">
                      ₹{b.total_amount.toLocaleString('en-IN')}
                    </span>
                    <StatusBadge status={b.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export const OwnerEquipmentList: React.FC = () => {
  const { user } = useAuth();
  const { equipment, deleteEquipment, updateEquipment } = useData();
  const myEq = equipment.filter((e) => e.owner_id === user?.id);

  return (
    <DashboardLayout title="My Equipment Listings">
      <div className="space-y-4">
        <div className="flex justify-end">
          <Link
            to={ROUTES.ownerEquipmentAdd}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-[#173D2B] text-white text-xs font-semibold"
          >
            <Plus className="w-4 h-4" /> Add Equipment
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {myEq.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#E5EAE2] rounded-2xl overflow-hidden flex flex-col"
            >
              <img src={item.image_url} alt={item.name} className="h-44 w-full object-cover" />
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-semibold text-[#173D2B]">{item.name}</h3>
                  <p className="text-xs text-[#737D73] mt-1">
                    {item.category} • ₹{item.price_per_day}/{item.price_unit}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E5EAE2] flex items-center justify-between gap-2">
                  <button
                    onClick={() => updateEquipment(item.id, { available: !item.available })}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                      item.available
                        ? 'bg-[#DCF2E4] text-[#1F6E43]'
                        : 'bg-[#F3F4F2] text-[#737D73]'
                    }`}
                  >
                    {item.available ? 'Available' : 'Paused'}
                  </button>
                  <div className="flex items-center gap-2">
                    <Link
                      to={ROUTES.ownerEquipmentEdit(item.id)}
                      className="p-1.5 rounded-lg border border-[#E5EAE2] hover:bg-[#F6F8F3]"
                      aria-label="Edit"
                    >
                      <Edit3 className="w-4 h-4 text-[#173D2B]" />
                    </Link>
                    <button
                      onClick={() => deleteEquipment(item.id)}
                      className="p-1.5 rounded-lg border border-[#E5EAE2] hover:bg-[#FFDAD6]/40 cursor-pointer"
                      aria-label="Delete"
                    >
                      <Trash2 className="w-4 h-4 text-[#BA1A1A]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export const OwnerEquipmentForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { equipment, addEquipment, updateEquipment } = useData();

  const existing = id ? equipment.find((e) => e.id === id) : undefined;

  const [name, setName] = useState(existing?.name || '');
  const [category, setCategory] = useState<EquipmentCategory>(existing?.category || 'Tractor');
  const [price, setPrice] = useState(existing?.price_per_day || 2000);
  const [description, setDescription] = useState(existing?.description || '');
  const [state, setState] = useState(existing?.location_state || user?.state || 'Tamil Nadu');
  const [district, setDistrict] = useState(existing?.location_district || user?.district || '');
  const [village, setVillage] = useState(existing?.location_village || user?.village || '');
  const [imageUrl, setImageUrl] = useState(
    existing?.image_url ||
      'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=900&q=80'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (existing) {
      updateEquipment(existing.id, {
        name,
        category,
        price_per_day: Number(price),
        description,
        location_state: state,
        location_district: district,
        location_village: village,
        image_url: imageUrl,
      });
    } else {
      addEquipment({
        owner_id: user.id,
        owner_name: user.full_name,
        name,
        category,
        price_per_day: Number(price),
        price_unit: 'day',
        description,
        location_state: state,
        location_district: district,
        location_village: village,
        available: true,
        image_url: imageUrl,
        specs: { Added: 'Owner Listing' },
      });
    }
    navigate(ROUTES.ownerEquipment);
  };

  return (
    <DashboardLayout title={existing ? 'Edit Equipment' : 'Add New Equipment'}>
      <form
        onSubmit={handleSubmit}
        className="max-w-2xl bg-white border border-[#E5EAE2] rounded-2xl p-6 space-y-4"
      >
        <div>
          <label className="block text-xs font-semibold mb-1">Equipment Name *</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Mahindra Arjun Novo 605"
            className="w-full px-3.5 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as EquipmentCategory)}
              className="w-full px-3.5 py-2 rounded-[10px] border border-[#E5EAE2] text-sm bg-white"
            >
              {[
                'Tractor',
                'Rotavator',
                'Cultivator',
                'Seed drill',
                'Harvester',
                'Sprayer',
                'Thresher',
                'Irrigation equipment',
                'Other agricultural machinery',
              ].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Daily Rate (₹) *</label>
            <input
              type="number"
              required
              min={100}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full px-3.5 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
            />
          </div>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold mb-1">State *</label>
            <input
              required
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full px-3 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">District *</label>
            <input
              required
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full px-3 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Village *</label>
            <input
              required
              value={village}
              onChange={(e) => setVillage(e.target.value)}
              className="w-full px-3 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Image URL</label>
          <input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full px-3.5 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Description *</label>
          <textarea
            required
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3.5 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
          />
        </div>
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-[10px] bg-[#173D2B] text-white text-sm font-semibold hover:bg-[#2F7650] cursor-pointer"
          >
            {existing ? 'Save Changes' : 'Publish Listing'}
          </button>
          <button
            type="button"
            onClick={() => navigate(ROUTES.ownerEquipment)}
            className="px-5 py-2.5 rounded-[10px] border border-[#E5EAE2] text-sm font-semibold"
          >
            Cancel
          </button>
        </div>
      </form>
    </DashboardLayout>
  );
};

export const OwnerBookingsPage: React.FC = () => {
  const { user } = useAuth();
  const { bookings, updateBookingStatus } = useData();
  const myBookings = bookings.filter((b) => b.owner_id === user?.id);

  return (
    <DashboardLayout title="Owner Booking Requests">
      <div className="space-y-4">
        {myBookings.length === 0 ? (
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-8 text-center text-sm text-[#737D73]">
            No booking requests received yet.
          </div>
        ) : (
          myBookings.map((b) => (
            <div
              key={b.id}
              className="bg-white border border-[#E5EAE2] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4"
            >
              <div>
                <p className="font-display font-semibold text-[#173D2B]">{b.equipment_name}</p>
                <p className="text-xs text-[#737D73]">
                  Requested by {b.farmer_name} • {b.start_date} → {b.end_date} ({b.total_days}d)
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-sm font-bold text-[#173D2B] mr-2">
                  ₹{b.total_amount.toLocaleString('en-IN')}
                </span>
                <StatusBadge status={b.status} />
                {b.status === 'PENDING' && (
                  <>
                    <button
                      onClick={() => updateBookingStatus(b.id, 'APPROVED')}
                      className="px-3 py-1.5 rounded-lg bg-[#2F7650] text-white text-xs font-semibold cursor-pointer"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => updateBookingStatus(b.id, 'REJECTED')}
                      className="px-3 py-1.5 rounded-lg border border-[#E5EAE2] text-[#BA1A1A] text-xs font-semibold cursor-pointer"
                    >
                      Reject
                    </button>
                  </>
                )}
                {b.status === 'APPROVED' && (
                  <button
                    onClick={() => updateBookingStatus(b.id, 'ACTIVE')}
                    className="px-3 py-1.5 rounded-lg bg-[#173D2B] text-white text-xs font-semibold cursor-pointer"
                  >
                    Mark Active
                  </button>
                )}
                {b.status === 'ACTIVE' && (
                  <button
                    onClick={() => updateBookingStatus(b.id, 'COMPLETED')}
                    className="px-3 py-1.5 rounded-lg bg-[#173D2B] text-white text-xs font-semibold cursor-pointer"
                  >
                    Mark Completed
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
};
