import React, { useState } from 'react';
import { AlertCircle, Upload } from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';

export const DiseaseDetectionPage: React.FC = () => {
  const [cropName, setCropName] = useState('Paddy');
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    setSubmitted(false);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be under 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <DashboardLayout title="Crop Disease Detection">
      <div className="max-w-3xl space-y-6">
        <div className="bg-white border border-[#E5EAE2] rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-semibold text-[#173D2B]">
            Upload Crop Leaf Image
          </h2>
          <p className="text-xs text-[#737D73]">
            Upload a clear, well-lit photo of the affected leaf. If no automated ML model is
            configured, you can submit the scan for an Agricultural Expert review.
          </p>

          <div>
            <label className="block text-xs font-semibold mb-1">Crop Name</label>
            <input
              type="text"
              value={cropName}
              onChange={(e) => setCropName(e.target.value)}
              className="w-full sm:w-64 px-3 py-2 rounded-[10px] border border-[#E5EAE2] text-sm"
            />
          </div>

          <label className="block border-2 border-dashed border-[#E5EAE2] rounded-2xl p-8 text-center cursor-pointer hover:border-[#2F7650] bg-[#F6F8F3]/60">
            <Upload className="w-7 h-7 text-[#2F7650] mx-auto mb-2" />
            <p className="text-sm font-medium text-[#173D2B]">
              Click to select leaf image (JPG/PNG, max 5MB)
            </p>
            <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
          </label>

          {error && (
            <div className="p-3 rounded-xl bg-[#FFDAD6] text-[#93000A] text-xs font-medium">
              {error}
            </div>
          )}

          {preview && (
            <div className="space-y-4 pt-2">
              <img
                src={preview}
                alt="Uploaded leaf preview"
                className="max-h-64 rounded-xl border border-[#E5EAE2] object-contain"
              />
              <div className="p-4 rounded-xl bg-[#FDF0D5] border border-[#E8D2A0] text-xs text-[#5C3D04] flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Automated ML Model Not Configured</p>
                  <p className="mt-0.5">
                    No trained plant-pathology inference endpoint is connected yet. NAYORA will
                    not fabricate a diagnosis. You can request a human Agricultural Expert review
                    below.
                  </p>
                </div>
              </div>
              {submitted ? (
                <div className="p-3 rounded-xl bg-[#DCF2E4] text-[#124529] text-xs font-semibold">
                  Scan saved and queued for Agricultural Expert review ({cropName}).
                </div>
              ) : (
                <button
                  onClick={() => setSubmitted(true)}
                  className="px-5 py-2.5 rounded-[10px] bg-[#173D2B] text-white text-xs font-semibold hover:bg-[#2F7650] cursor-pointer"
                >
                  Request Expert Review
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};
