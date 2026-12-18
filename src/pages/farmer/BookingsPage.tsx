import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../components/DashboardLayout';
import { StatusBadge } from '../../components/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { ROUTES } from '../../routes';

export const BookingsPage: React.FC = () => {
  const { user } = useAuth();
  const { bookings, updateBookingStatus, addReview } = useData();
  const [reviewingId, setReviewingId] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const myBookings = bookings.filter(
    (b) => b.farmer_id === user?.id || (user?.id === 'demo-farmer-1' && b.farmer_id === 'demo-farmer-1')
  );

  const handleReviewSubmit = (bookingId: string, equipmentId: string) => {
    if (!user || !comment.trim()) return;
    addReview({
      equipment_id: equipmentId,
      booking_id: bookingId,
      reviewer_id: user.id,
      reviewer_name: user.full_name,
      rating,
      comment,
    });
    setReviewingId(null);
    setComment('');
  };

  return (
    <DashboardLayout title="My Machinery Bookings">
      <div className="space-y-4">
        {myBookings.length === 0 ? (
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-10 text-center">
            <p className="text-sm font-semibold text-[#173D2B]">No bookings found</p>
            <Link
              to={ROUTES.equipment}
              className="mt-3 inline-block px-4 py-2 rounded-[10px] bg-[#173D2B] text-white text-xs font-semibold"
            >
              Browse Equipment
            </Link>
          </div>
        ) : (
          myBookings.map((b) => (
            <div
              key={b.id}
              className="bg-white border border-[#E5EAE2] rounded-2xl p-5 flex flex-col gap-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={b.equipment_image}
                    alt={b.equipment_name}
                    className="w-16 h-16 rounded-xl object-cover border border-[#E5EAE2]"
                  />
                  <div>
                    <Link
                      to={ROUTES.equipmentDetail(b.equipment_id)}
                      className="font-display font-semibold text-[#173D2B] hover:text-[#2F7650]"
                    >
                      {b.equipment_name}
                    </Link>
                    <p className="text-xs text-[#737D73]">Owner: {b.owner_name}</p>
                    <p className="text-xs font-mono text-[#535D53] mt-1">
                      {b.start_date} → {b.end_date} ({b.total_days} days)
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="text-right">
                    <p className="font-mono text-base font-bold text-[#173D2B] tabular-nums">
                      ₹{b.total_amount.toLocaleString('en-IN')}
                    </p>
                    <p className="text-[11px] text-[#737D73]">Payment: {b.payment_status}</p>
                  </div>
                  <StatusBadge status={b.status} />
                  {(b.status === 'PENDING' || b.status === 'APPROVED') && (
                    <button
                      onClick={() => updateBookingStatus(b.id, 'CANCELLED')}
                      className="px-3 py-1.5 rounded-lg border border-[#E5EAE2] text-xs font-semibold text-[#BA1A1A] hover:bg-[#FFDAD6]/40 cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                  {b.status === 'COMPLETED' && (
                    <button
                      onClick={() => setReviewingId(b.id)}
                      className="px-3 py-1.5 rounded-lg bg-[#E3F2DD] text-[#173D2B] text-xs font-semibold cursor-pointer"
                    >
                      Leave Review
                    </button>
                  )}
                </div>
              </div>

              {reviewingId === b.id && (
                <div className="pt-3 border-t border-[#E5EAE2] flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="px-3 py-1.5 rounded-lg border border-[#E5EAE2] text-xs"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r} Stars
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your experience with this equipment..."
                    className="flex-1 w-full px-3 py-1.5 rounded-lg border border-[#E5EAE2] text-xs"
                  />
                  <button
                    onClick={() => handleReviewSubmit(b.id, b.equipment_id)}
                    className="px-4 py-1.5 rounded-lg bg-[#173D2B] text-white text-xs font-semibold cursor-pointer"
                  >
                    Submit
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
};
