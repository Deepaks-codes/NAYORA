import React, { useState } from 'react';
import { ExternalLink, FileCheck2 } from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

export const SchemesPage: React.FC = () => {
  const { user } = useAuth();
  const { schemes, schemeApplications, applyToScheme } = useData();
  const [category, setCategory] = useState('All');

  const filtered = schemes.filter((s) => category === 'All' || s.category === category);

  return (
    <DashboardLayout title="Government Schemes & Subsidies">
      <div className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {['All', 'Credit', 'Machinery', 'Insurance', 'Subsidy'].map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                category === c ? 'bg-[#173D2B] text-white' : 'bg-white border border-[#E5EAE2] text-[#535D53]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((s) => {
            const applied = schemeApplications.some(
              (a) => a.scheme_id === s.id && a.user_id === (user?.id || 'demo-farmer-1')
            );
            return (
              <div
                key={s.id}
                className="bg-white border border-[#E5EAE2] rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E3F2DD] text-[#173D2B] text-[11px] font-semibold">
                      {s.category}
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#2F7650]">
                      {s.max_benefit}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#173D2B] mt-3">
                    {s.title}
                  </h3>
                  <p className="text-xs text-[#737D73] mt-0.5">{s.department}</p>
                  <p className="text-sm text-[#535D53] mt-3 leading-relaxed">{s.summary}</p>
                  <div className="mt-4 pt-3 border-t border-[#E5EAE2]">
                    <p className="text-[11px] font-semibold text-[#737D73] uppercase mb-1">
                      Required Documents
                    </p>
                    <p className="text-xs text-[#202820]">{s.required_documents.join(', ')}</p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2">
                  <a
                    href={s.official_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2F7650] hover:underline"
                  >
                    Official Portal <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    disabled={applied}
                    onClick={() => applyToScheme(s, user?.id || 'demo-farmer-1')}
                    className="px-3.5 py-2 rounded-[10px] bg-[#173D2B] text-white text-xs font-semibold disabled:bg-[#DCF2E4] disabled:text-[#1F6E43] cursor-pointer"
                  >
                    {applied ? 'Tracked' : 'Track Application'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {schemeApplications.length > 0 && (
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <h3 className="font-display text-base font-semibold text-[#173D2B] mb-3 flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-[#2F7650]" /> My Tracked Applications
            </h3>
            <div className="space-y-2">
              {schemeApplications.map((a) => (
                <div
                  key={a.id}
                  className="p-3 rounded-xl bg-[#F6F8F3] border border-[#E5EAE2] flex justify-between text-xs"
                >
                  <span className="font-semibold text-[#173D2B]">{a.scheme_title}</span>
                  <span className="font-mono text-[#2F7650]">{a.status} ({a.applied_date})</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
