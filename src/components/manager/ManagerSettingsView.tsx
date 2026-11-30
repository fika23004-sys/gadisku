import React from 'react';
import { Lock, ShieldCheck, UserMinus, UserPlus } from 'lucide-react';
import { OfficerAccess, TwoFactorChecklistItem } from '../../types/gadisku';

interface ManagerSettingsViewProps {
  officers: OfficerAccess[];
  checklist: TwoFactorChecklistItem[];
  isPhonePreview: boolean;
  onToggleOfficerAccess: (officerId: string) => void;
  onToggleChecklistItem: (itemId: string) => void;
}

export const ManagerSettingsView: React.FC<ManagerSettingsViewProps> = ({
  officers,
  checklist,
  isPhonePreview,
  onToggleOfficerAccess,
  onToggleChecklistItem,
}) => {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
        <p className="text-sm font-semibold text-blue-800">Sisi Pengelola — Tata Kelola</p>
        <h1 className="font-display text-2xl font-bold text-slate-900">
          Pengaturan Peran, Akses, dan Keamanan
        </h1>
        <p className="text-sm text-slate-600">
          Membagi beban kerja pengelola dengan penanggung jawab cadangan serta memastikan pencabutan akses bagi petugas yang sudah selesai bertugas.
        </p>
      </div>

      {/* Pembagian Peran, Cadangan, dan Hak Akses */}
      <section aria-labelledby="hak-akses-heading" className="space-y-3">
        <h2 id="hak-akses-heading" className="font-display text-lg font-bold text-slate-900">
          Pembagian Peran, Cadangan, dan Hak Akses Petugas
        </h2>
        <div className={`grid gap-4 ${isPhonePreview ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
          {officers.map((off) => (
            <article
              key={off.id}
              className={`bg-white border rounded-2xl p-5 flex flex-col justify-between gap-4 ${
                off.active ? 'border-slate-200' : 'border-slate-300 bg-slate-50/70'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 text-xs">
                  <span className="text-slate-600">Diperiksa: {off.lastVerified}</span>
                  <span
                    className={`font-bold ${
                      off.active ? 'text-emerald-800' : 'text-red-800'
                    }`}
                  >
                    Status: {off.active ? 'Akses Aktif' : 'Akses Dicabut'}
                  </span>
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">{off.name}</h3>
                <p className="text-sm font-medium text-blue-800">{off.roleTitle}</p>
                <p className="text-xs text-slate-700">
                  <strong>Petugas cadangan:</strong> {off.backupName}
                </p>
                <p className="text-xs text-slate-700">
                  <strong>Hak akses layar:</strong> {off.permissions.join(', ')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onToggleOfficerAccess(off.id)}
                className={`min-h-[44px] w-full px-4 py-2 rounded-xl text-sm font-semibold border inline-flex items-center justify-center gap-2 transition-colors ${
                  off.active
                    ? 'bg-white border-red-300 text-red-800 hover:bg-red-50'
                    : 'bg-blue-700 border-blue-700 text-white hover:bg-blue-800'
                }`}
              >
                {off.active ? (
                  <>
                    <UserMinus className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Cabut Akses Petugas</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Aktifkan Kembali Akses</span>
                  </>
                )}
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Daftar Periksa Verifikasi Dua Langkah */}
      <section
        aria-labelledby="verifikasi-heading"
        className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
      >
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
          <h2 id="verifikasi-heading" className="font-display text-lg font-bold text-slate-900">
            Daftar Periksa Verifikasi Dua Langkah
          </h2>
        </div>

        <div className="space-y-2">
          {checklist.map((item) => (
            <label
              key={item.id}
              className="flex items-start gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer min-h-[44px]"
            >
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => onToggleChecklistItem(item.id)}
                className="w-5 h-5 mt-0.5 accent-blue-700 shrink-0"
              />
              <span className="text-sm text-slate-800 leading-relaxed">{item.label}</span>
            </label>
          ))}
        </div>
      </section>

      {/* Catatan Keamanan & Batasan Prototipe */}
      <section className="bg-blue-50 border border-blue-200 rounded-2xl p-5 flex items-start gap-3 text-sm text-slate-800">
        <Lock className="w-5 h-5 text-blue-800 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1.5">
          <p className="font-semibold text-slate-900">Prinsip Keamanan Data</p>
          <p className="leading-relaxed">
            Kata sandi dan OTP tidak disimpan di dalam catatan prototipe. Sebelum memakai data asli, sistem memerlukan login terverifikasi, pembatasan akses per peran, penyimpanan yang aman, dan pencadangan data berkala.
          </p>
        </div>
      </section>
    </div>
  );
};
