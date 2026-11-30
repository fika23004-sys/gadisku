import React from 'react';
import { Check, FileText, Info } from 'lucide-react';
import { INSTITUTIONAL_PACKAGES } from '../../data/initialData';
import { InstitutionalPackage } from '../../types/gadisku';
import { SafeImage } from '../SafeImage';

interface PackagesViewProps {
  isPhonePreview: boolean;
  onRequestQuote: (pkg: InstitutionalPackage) => void;
}

export const PackagesView: React.FC<PackagesViewProps> = ({
  isPhonePreview,
  onRequestQuote,
}) => {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
        <h1 className="font-display text-2xl font-bold text-slate-900">Paket Instansi</h1>
        <p className="text-base text-slate-700 leading-relaxed">
          Pilihan paket suvenir, apresiasi, hampers, dan seragam batik untuk kebutuhan instansi, komunitas, atau acara resmi.
        </p>
        <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl flex items-start gap-2.5 text-sm text-slate-800">
          <Info className="w-5 h-5 text-blue-800 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="font-medium">
            Paket merupakan usulan. Isi, harga, dan ketersediaan dikonfirmasi pengelola.
          </p>
        </div>
      </div>

      <div className={`grid gap-5 ${isPhonePreview ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
        {INSTITUTIONAL_PACKAGES.map((pkg) => (
          <article
            key={pkg.id}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col"
          >
            <SafeImage
              src={pkg.image}
              alt={pkg.altText}
              className="aspect-[4/3] w-full"
            />
            <div className="p-5 flex flex-col flex-1 justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <span>{pkg.minOrder}</span>
                  <span aria-hidden="true">·</span>
                  <span>Estimasi {pkg.leadTime}</span>
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">{pkg.name}</h2>
                  <p className="text-sm text-slate-600 mt-1">{pkg.subtitle}</p>
                </div>

                <div className="pt-2 border-t border-slate-200">
                  <p className="text-xs font-semibold text-slate-800 mb-2">Isi paket usulan:</p>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {pkg.contents.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onRequestQuote(pkg)}
                className="min-h-[44px] w-full px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Minta Penawaran</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
