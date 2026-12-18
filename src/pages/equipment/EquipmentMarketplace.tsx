import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MapPin, Search, Star } from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { ProductImage } from '../../components/ProductImage';
import { useData } from '../../context/DataContext';
import { EquipmentCategory } from '../../types';
import { ROUTES } from '../../routes';

const CATEGORIES: Array<'All' | EquipmentCategory> = [
  'All',
  'Tractor',
  'Rotavator',
  'Cultivator',
  'Seed drill',
  'Harvester',
  'Sprayer',
  'Thresher',
  'Irrigation equipment',
  'Other agricultural machinery',
];

export const EquipmentMarketplace: React.FC = () => {
  const { equipment } = useData();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | EquipmentCategory>('All');
  const [stateFilter, setStateFilter] = useState('All');
  const [onlyAvailable, setOnlyAvailable] = useState(true);
  const [maxPrice, setMaxPrice] = useState<number>(10000);

  const states = useMemo(
    () => ['All', ...Array.from(new Set(equipment.map((e) => e.location_state)))],
    [equipment]
  );

  const filtered = useMemo(() => {
    return equipment.filter((e) => {
      if (onlyAvailable && !e.available) return false;
      if (category !== 'All' && e.category !== category) return false;
      if (stateFilter !== 'All' && e.location_state !== stateFilter) return false;
      if (e.price_per_day > maxPrice) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          e.name.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          e.location_district.toLowerCase().includes(q) ||
          e.location_village.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [equipment, search, category, stateFilter, onlyAvailable, maxPrice]);

  return (
    <DashboardLayout title="Machinery Rental Marketplace">
      <div className="space-y-6">
        {/* Search & Filters */}
        <div className="bg-white border border-[#E5EAE2] rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative sm:col-span-2">
              <Search className="w-4 h-4 text-[#737D73] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tractors, harvesters, district, or village..."
                className="w-full pl-10 pr-4 py-2.5 rounded-[10px] border border-[#E5EAE2] text-sm focus:outline-none focus:border-[#2F7650]"
              />
            </div>

            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="px-3.5 py-2.5 rounded-[10px] border border-[#E5EAE2] text-sm bg-white focus:outline-none focus:border-[#2F7650]"
            >
              {states.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All States' : s}
                </option>
              ))}
            </select>

            <div className="flex items-center justify-between px-3.5 py-2 rounded-[10px] border border-[#E5EAE2] bg-[#F6F8F3]">
              <span className="text-xs font-medium text-[#535D53]">Max ₹{maxPrice}/day</span>
              <input
                type="range"
                min={500}
                max={10000}
                step={250}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-24 accent-[#2F7650]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    category === cat
                      ? 'bg-[#173D2B] text-white'
                      : 'bg-[#F6F8F3] text-[#535D53] hover:bg-[#E3F2DD]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-2 text-xs font-medium text-[#535D53] cursor-pointer">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                className="rounded border-[#E5EAE2] accent-[#2F7650]"
              />
              Available only
            </label>
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-10 text-center">
            <p className="text-sm font-semibold text-[#173D2B]">No machinery matched your filters</p>
            <p className="text-xs text-[#737D73] mt-1">
              Try clearing your search or increasing the maximum daily rate.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item) => (
              <Link
                key={item.id}
                to={ROUTES.equipmentDetail(item.id)}
                className="group bg-white border border-[#E5EAE2] rounded-2xl overflow-hidden hover:border-[#2F7650] transition-all flex flex-col"
              >
                <div className="relative h-48 bg-[#EEF2EA]">
                  <ProductImage
                    src={item.image_url}
                    alt={`${item.name} - ${item.category}`}
                    productName={item.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#173D2B] text-[11px] font-semibold border border-[#E5EAE2]">
                    {item.category}
                  </span>
                  {item.verified && (
                    <span className="absolute top-3 right-3 px-2 py-1 rounded-full bg-[#DCF2E4] text-[#1F6E43] text-[11px] font-semibold inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display font-semibold text-[#173D2B] group-hover:text-[#2F7650]">
                        {item.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#8C5E08] shrink-0">
                        <Star className="w-3.5 h-3.5 fill-[#D6AE62] text-[#D6AE62]" />
                        {item.rating > 0 ? item.rating.toFixed(1) : 'New'}
                      </span>
                    </div>
                    <p className="text-xs text-[#737D73] mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location_village}, {item.location_district}, {item.location_state}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E5EAE2] flex items-center justify-between">
                    <div>
                      <span className="font-mono text-lg font-bold text-[#173D2B] tabular-nums">
                        ₹{item.price_per_day.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-[#737D73]"> / {item.price_unit}</span>
                    </div>
                    <span className="px-3 py-1.5 rounded-[10px] bg-[#173D2B] text-white text-xs font-semibold group-hover:bg-[#2F7650]">
                      View & Book
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
