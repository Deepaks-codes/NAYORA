import React, { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2, MapPin, ShieldCheck, Star, User } from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { ROUTES } from '../../routes';

export const EquipmentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { equipment, bookings, reviews, createBooking } = useData();

  const item = equipment.find((e) => e.id === id);

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const itemReviews = useMemo(
    () => reviews.filter((r) => r.equipment_id === id),
    [reviews, id]
  );

  const activeBookings = useMemo(
    () =>
      bookings.filter(
        (b) =>
          b.equipment_id === id &&
          b.status !== 'REJECTED' &&
          b.status !== 'CANCELLED' &&
          b.status !== 'COMPLETED'
      ),
    [bookings, id]
  );

  const estimatedCost = useMemo(() => {
    if (!item || !startDate || !endDate) return null;
    const s = new Date(startDate);
    const e = new Date(endDate);
    if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime()) || e < s) return null;
    const days = Math.floor((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    return { days, total: days * item.price_per_day };
  }, [item, startDate, endDate]);

  if (!item) {
    return (
      <DashboardLayout title="Equipment Not Found">
        <div className="bg-white border border-[#E5EAE2] rounded-2xl p-8 text-center">
          <p className="text-sm font-semibold text-[#173D2B]">Equipment not found.</p>
          <Link to={ROUTES.equipment} className="text-xs text-[#2F7650] underline mt-2 inline-block">
            Back to Marketplace
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!user) {
      navigate(ROUTES.login, { state: { from: location } });
      return;
    }
    if (user.role !== 'farmer') {
      setError('Only farmer accounts can book equipment.');
      return;
    }
    if (submitting) return;
    setSubmitting(true);
    const res = createBooking({
      equipment_id: item.id,
      farmer_id: user.id,
      farmer_name: user.full_name,
      start_date: startDate,
      end_date: endDate,
      notes,
    });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error || 'Could not submit booking.');
      return;
    }
    navigate(ROUTES.bookings);
  };

  return (
    <DashboardLayout title={item.name}>
      <div className="space-y-6">
        <Link
          to={ROUTES.equipment}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#173D2B] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Machinery Marketplace
        </Link>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: Details & Specs */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-[#E5EAE2] rounded-2xl overflow-hidden">
              <img
                src={item.image_url}
                alt={item.name}
                className="w-full h-72 sm:h-80 object-cover"
              />
              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#E3F2DD] text-[#173D2B] text-xs font-semibold">
                    {item.category}
                  </span>
                  {item.verified && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F6E43]">
                      <CheckCircle2 className="w-4 h-4" /> Verified Listing
                    </span>
                  )}
                </div>

                <h2 className="font-display text-2xl font-bold text-[#173D2B] mt-3">
                  {item.name}
                </h2>
                <p className="text-sm text-[#737D73] mt-1 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  {item.location_village}, {item.location_district}, {item.location_state}
                </p>

                <p className="mt-4 text-sm text-[#202820] leading-relaxed">{item.description}</p>

                {/* Specifications */}
                <div className="mt-6 pt-5 border-t border-[#E5EAE2]">
                  <h3 className="font-display text-sm font-semibold text-[#173D2B] mb-3">
                    Technical Specifications
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {Object.entries(item.specs).map(([k, v]) => (
                      <div
                        key={k}
                        className="p-3 rounded-xl bg-[#F6F8F3] border border-[#E5EAE2] flex justify-between text-xs"
                      >
                        <span className="text-[#737D73] font-medium">{k}</span>
                        <span className="text-[#173D2B] font-semibold">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Owner & Reviews */}
            <div className="bg-white border border-[#E5EAE2] rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#173D2B] text-white flex items-center justify-center">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#173D2B]">{item.owner_name}</p>
                    <p className="text-xs text-[#737D73]">Equipment Owner</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm font-semibold text-[#8C5E08]">
                  <Star className="w-4 h-4 fill-[#D6AE62] text-[#D6AE62]" />
                  {item.rating > 0 ? item.rating.toFixed(1) : 'New'} ({item.review_count})
                </div>
              </div>

              {itemReviews.length > 0 && (
                <div className="pt-4 border-t border-[#E5EAE2] space-y-3">
                  <h4 className="text-xs font-semibold text-[#737D73] uppercase">Recent Reviews</h4>
                  {itemReviews.map((rev) => (
                    <div key={rev.id} className="p-3 rounded-xl bg-[#F6F8F3] text-xs">
                      <div className="flex justify-between font-semibold text-[#173D2B]">
                        <span>{rev.reviewer_name}</span>
                        <span>{rev.rating}/5 ★</span>
                      </div>
                      <p className="text-[#535D53] mt-1">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Booking Card */}
          <div className="space-y-4">
            <div className="bg-white border border-[#E5EAE2] rounded-2xl p-6 sticky top-24">
              <div className="flex items-baseline justify-between pb-4 border-b border-[#E5EAE2]">
                <div>
                  <span className="font-mono text-2xl font-bold text-[#173D2B] tabular-nums">
                    ₹{item.price_per_day.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-[#737D73]"> / {item.price_unit}</span>
                </div>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    item.available
                      ? 'bg-[#DCF2E4] text-[#1F6E43]'
                      : 'bg-[#FFDAD6] text-[#93000A]'
                  }`}
                >
                  {item.available ? 'Available' : 'Unavailable'}
                </span>
              </div>

              {error && (
                <div className="mt-4 p-3 rounded-xl bg-[#FFDAD6] text-[#93000A] text-xs font-medium">
                  {error}
                </div>
              )}

              <form onSubmit={handleBook} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Start Date *</label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">End Date *</label>
                  <input
                    type="date"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Notes for Owner</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Field size, crop type, or delivery instructions..."
                    className="w-full px-3 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
                  />
                </div>

                {estimatedCost && (
                  <div className="p-3.5 rounded-xl bg-[#F6F8F3] border border-[#E5EAE2] space-y-1.5 text-xs">
                    <div className="flex justify-between text-[#535D53]">
                      <span>Duration</span>
                      <span className="font-mono font-semibold">{estimatedCost.days} day(s)</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-[#173D2B] pt-1 border-t border-[#E5EAE2]">
                      <span>Estimated Total</span>
                      <span className="font-mono tabular-nums">
                        ₹{estimatedCost.total.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!item.available || submitting}
                  className="w-full py-2.5 rounded-[10px] bg-[#173D2B] text-white font-semibold text-sm hover:bg-[#2F7650] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  Request Booking
                </button>
              </form>

              <p className="mt-3 text-[11px] text-[#737D73] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#2F7650] shrink-0" />
                Booking is confirmed only after owner approval. No online payment charged now.
              </p>

              {activeBookings.length > 0 && (
                <div className="mt-5 pt-4 border-t border-[#E5EAE2]">
                  <p className="text-xs font-semibold text-[#173D2B] flex items-center gap-1.5 mb-2">
                    <Calendar className="w-3.5 h-3.5" /> Reserved Dates
                  </p>
                  <div className="space-y-1">
                    {activeBookings.map((b) => (
                      <div key={b.id} className="text-[11px] font-mono text-[#737D73]">
                        {b.start_date} → {b.end_date} ({b.status})
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
