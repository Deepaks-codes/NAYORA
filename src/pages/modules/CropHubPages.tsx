import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Search } from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { useData } from '../../context/DataContext';
import { ROUTES } from '../../routes';

export const CropLibraryPage: React.FC = () => {
  const { crops, toggleFavoriteCrop } = useData();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Cereals', 'Vegetables', 'Cash Crops'];

  const filtered = crops.filter((c) => {
    if (category !== 'All' && c.category !== category) return false;
    if (search.trim() && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <DashboardLayout title="Crop Knowledge Hub">
      <div className="space-y-6">
        <div className="bg-white border border-[#E5EAE2] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-[#737D73] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search crops..."
              className="w-full pl-10 pr-4 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                  category === cat
                    ? 'bg-[#173D2B] text-white'
                    : 'bg-[#F6F8F3] text-[#535D53]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((crop) => (
            <div
              key={crop.id}
              className="bg-white border border-[#E5EAE2] rounded-2xl overflow-hidden flex flex-col"
            >
              <img src={crop.image_url} alt={crop.name} className="h-40 w-full object-cover" />
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={ROUTES.cropDetail(crop.id)}
                      className="font-display font-semibold text-[#173D2B] hover:text-[#2F7650]"
                    >
                      {crop.name}
                    </Link>
                    <button
                      onClick={() => toggleFavoriteCrop(crop.id)}
                      aria-label="Favorite"
                      className="cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          crop.is_favorite ? 'fill-[#BA1A1A] text-[#BA1A1A]' : 'text-[#737D73]'
                        }`}
                      />
                    </button>
                  </div>
                  <p className="text-xs text-[#737D73] mt-1">
                    {crop.category} • {crop.season}
                  </p>
                  <p className="text-xs text-[#535D53] mt-2">Duration: {crop.duration_days}</p>
                </div>
                <Link
                  to={ROUTES.cropDetail(crop.id)}
                  className="mt-4 block text-center py-2 rounded-[10px] bg-[#F6F8F3] border border-[#E5EAE2] text-xs font-semibold text-[#173D2B] hover:bg-[#E3F2DD]"
                >
                  View Cultivation Guide
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export const CropDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { crops } = useData();
  const crop = crops.find((c) => c.id === id);

  if (!crop) {
    return (
      <DashboardLayout title="Crop Not Found">
        <Link to={ROUTES.cropLibrary} className="text-sm text-[#2F7650] underline">
          Back to Crop Library
        </Link>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title={crop.name}>
      <div className="max-w-4xl space-y-6">
        <Link
          to={ROUTES.cropLibrary}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#173D2B]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Crop Library
        </Link>
        <div className="bg-white border border-[#E5EAE2] rounded-2xl overflow-hidden">
          <img src={crop.image_url} alt={crop.name} className="h-64 w-full object-cover" />
          <div className="p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#173D2B]">{crop.name}</h2>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3.5 rounded-xl bg-[#F6F8F3] border border-[#E5EAE2]">
                <p className="text-xs font-semibold text-[#737D73]">Soil Requirements</p>
                <p className="mt-1 text-[#202820]">{crop.soil_type}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F6F8F3] border border-[#E5EAE2]">
                <p className="text-xs font-semibold text-[#737D73]">Climate</p>
                <p className="mt-1 text-[#202820]">{crop.climate}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F6F8F3] border border-[#E5EAE2]">
                <p className="text-xs font-semibold text-[#737D73]">Irrigation Guidance</p>
                <p className="mt-1 text-[#202820]">{crop.irrigation}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F6F8F3] border border-[#E5EAE2]">
                <p className="text-xs font-semibold text-[#737D73]">Fertilizer & Yield</p>
                <p className="mt-1 text-[#202820]">
                  {crop.fertilizer} • Est. {crop.yield_estimate}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
