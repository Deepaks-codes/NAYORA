import React, { useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Search } from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { useData } from '../../context/DataContext';

export const MarketPricesPage: React.FC = () => {
  const { marketPrices } = useData();
  const [search, setSearch] = useState('');

  const filtered = marketPrices.filter(
    (m) =>
      m.crop_name.toLowerCase().includes(search.toLowerCase()) ||
      m.market_name.toLowerCase().includes(search.toLowerCase()) ||
      m.state.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout title="Market Intelligence">
      <div className="space-y-6">
        <div className="p-3.5 rounded-xl bg-[#FDF0D5] border border-[#E8D2A0] text-xs text-[#5C3D04]">
          <strong>Demonstration Data:</strong> Prices shown below are sample mandi records for
          demonstration. Connect an official AGMARKNET / eNAM API for live market rates.
        </div>

        <div className="bg-white border border-[#E5EAE2] rounded-2xl p-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#737D73] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search crop, mandi, or state..."
              className="w-full pl-10 pr-4 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
            />
          </div>
        </div>

        <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
          <h3 className="font-display text-base font-semibold text-[#173D2B] mb-4">
            Modal Price Comparison (₹ / Quintal)
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={filtered}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5EAE2" />
                <XAxis dataKey="crop_name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="modal_price" fill="#2F7650" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-[#E5EAE2] rounded-2xl overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F6F8F3] border-b border-[#E5EAE2] text-xs text-[#737D73] uppercase">
              <tr>
                <th className="px-4 py-3">Crop</th>
                <th className="px-4 py-3">Market</th>
                <th className="px-4 py-3">Min (₹)</th>
                <th className="px-4 py-3">Max (₹)</th>
                <th className="px-4 py-3">Modal (₹)</th>
                <th className="px-4 py-3">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAE2]">
              {filtered.map((m) => (
                <tr key={m.id} className="hover:bg-[#F6F8F3]/60">
                  <td className="px-4 py-3 font-semibold text-[#173D2B]">{m.crop_name}</td>
                  <td className="px-4 py-3 text-[#535D53]">
                    {m.market_name}, {m.state}
                  </td>
                  <td className="px-4 py-3 font-mono tabular-nums">{m.min_price}</td>
                  <td className="px-4 py-3 font-mono tabular-nums">{m.max_price}</td>
                  <td className="px-4 py-3 font-mono font-bold text-[#2F7650] tabular-nums">
                    {m.modal_price}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#737D73]">{m.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};
