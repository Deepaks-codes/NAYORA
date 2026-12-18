import React from 'react';
import { BookingStatus } from '../types';

const STATUS_STYLES: Record<string, string> = {
  PENDING: 'bg-[#FDF0D5] text-[#8C5E08] border-[#E8D2A0]',
  APPROVED: 'bg-[#DCF2E4] text-[#1F6E43] border-[#B4DFC4]',
  ACTIVE: 'bg-[#E3F2DD] text-[#2F7650] border-[#B9D9B0]',
  COMPLETED: 'bg-[#EEF2EA] text-[#173D2B] border-[#DCE2D8]',
  REJECTED: 'bg-[#FFDAD6] text-[#BA1A1A] border-[#F2B8B5]',
  CANCELLED: 'bg-[#F3F4F2] text-[#737D73] border-[#E5EAE2]',
};

export const StatusBadge: React.FC<{ status: BookingStatus | string }> = ({ status }) => {
  const style =
    STATUS_STYLES[status] || 'bg-[#EEF2EA] text-[#202820] border-[#E5EAE2]';
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide ${style}`}
    >
      {status}
    </span>
  );
};
