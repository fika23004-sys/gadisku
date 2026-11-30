import React, { useState } from 'react';
import { Calculator } from 'lucide-react';
import { formatRupiah, IMPACT_PERIODS } from '../../data/initialData';
import { ContentConsentItem, OfficerAccess, Product } from '../../types/gadisku';

interface ManagerImpactViewProps {
  products: Product[];
  contentItems: ContentConsentItem[];
  officers: OfficerAccess[];
  isPhonePreview: boolean;
}

export const ManagerImpactView: React.FC<ManagerImpactViewProps> = ({
  products,
  contentItems,
  officers,
  isPhonePreview,
}) => {
  const [selectedPeriodId, setSelectedPeriodId] = useState(IMPACT_PERIODS[0].id);
  const period = IMPACT_PERIODS.find((p) => p.id === selectedPeriodId) || IMPACT_PERIODS[0];

  const digitalShare =
    period.totalOrders === 0
      ? 'Belum dapat dihitung'
      : `${((period.digitalOrders / period.totalOrders) * 100).toFixed(1)}%`;

  const conversionRate =
    period.inquiries === 0
      ? 'Belum dapat dihitung'
      : `${((period.convertingBuyers / period.inquiries) * 100).toFixed(1)}%`;

  const socialRatio =
    period.socialInteractions === 0
      ? 'Belum dapat dihitung'
      : `${((period.inquiries / period.socialInteractions) * 100).toFixed(1)}%`;

  const formatMetric = (value: number | null, suffix = '') =>
    value === null ? 'Data sedang dihimpun' : `${value}${suffix}`;

  const formatMoney = (value: number | null) =>
    value === null ? 'Data sedang dihimpun' : formatRupiah(value);

  // Live inclusivity metrics from prototype state
  const checkedProductsCount = products.filter((p) => p.lastCheckedAt.trim() !== '').length;
  const activeOfficers = officers.filter((o) => o.active);
  const officersWithBackup = activeOfficers.filter((o) => o.backupName.trim() !== '').length;
  const compliantContentCount = contentItems.filter((c) => {
    if (c.refusesDocumentation || c.status === 'Persetujuan Dicabut') return true;
    return c.identifiableCheckDone && c.narrativeCheckDone;
  }).length;

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-blue-800">Sisi Pengelola — Evaluasi Usaha</p>
            <h1 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
              Dasbor Dampak
            </h1>
          </div>

          <div className="w-full sm:w-auto">
            <label htmlFor="impact-period" className="block text-xs font-semibold text-slate-700 mb-1">
              Pilih Periode
            </label>
            <select
              id="impact-period"
              value={selectedPeriodId}
              onChange={(e) => setSelectedPeriodId(e.target.value)}
              className="w-full sm:w-64 min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900"
            >
              {IMPACT_PERIODS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Rumus Utama */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl space-y-1.5 text-xs sm:text-sm text-slate-800">
          <div className="flex items-center gap-2 font-semibold text-blue-900">
            <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Rumus Perhitungan Utama</span>
          </div>
          <p>
            • Porsi pesanan digital = pesanan digital ÷ seluruh pesanan × 100% ({period.digitalOrders} ÷{' '}
            {period.totalOrders} = <strong className="tabular-nums">{digitalShare}</strong>)
          </p>
          <p>
            • Konversi = calon pembeli yang memesan ÷ calon pembeli yang bertanya × 100% (
            {period.convertingBuyers} ÷ {period.inquiries} ={' '}
            <strong className="tabular-nums">{conversionRate}</strong>)
          </p>
          <p className="text-xs text-slate-600">
            Konversi dihitung dari orang dan periode yang sama. Jika pembagi nol, ditampilkan &ldquo;Belum dapat dihitung&rdquo;.
          </p>
        </div>
      </div>

      {/* 1. Bisnis dan Pemasaran */}
      <section aria-labelledby="bisnis-heading" className="space-y-3">
        <h2 id="bisnis-heading" className="font-display text-lg font-bold text-slate-900">
          Bisnis dan Pemasaran
        </h2>
        <div className={`grid gap-3 ${isPhonePreview ? 'grid-cols-1' : 'grid-cols-2 lg:grid-cols-4'}`}>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-600">Pertanyaan calon pembeli</p>
            <p className="text-xl font-bold text-slate-900 tabular-nums mt-1">
              {period.inquiries} pertanyaan
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-600">Pesanan dari kanal digital</p>
            <p className="text-xl font-bold text-slate-900 tabular-nums mt-1">
              {period.digitalOrders} dari {period.totalOrders} pesanan
            </p>
            <p className="text-xs font-semibold text-blue-800 tabular-nums mt-0.5">
              Porsi: {digitalShare}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-600">Konversi calon pembeli</p>
            <p className="text-xl font-bold text-blue-800 tabular-nums mt-1">{conversionRate}</p>
            <p className="text-xs text-slate-600 tabular-nums mt-0.5">
              {period.convertingBuyers} memesan / {period.inquiries} bertanya
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-600">Rasio tanya vs interaksi sosial</p>
            <p className="text-xl font-bold text-slate-900 tabular-nums mt-1">{socialRatio}</p>
            <p className="text-xs text-slate-600 tabular-nums mt-0.5">
              Dari {period.socialInteractions} like, komentar, follow
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-600">Omzet periode</p>
            <p className="text-lg font-bold text-emerald-800 tabular-nums mt-1">
              {formatMoney(period.revenue)}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-600">Biaya produksi & bahan</p>
            <p className="text-lg font-bold text-slate-900 tabular-nums mt-1">
              {formatMoney(period.cost)}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-600">Pembelian ulang</p>
            <p className="text-lg font-bold text-slate-900 tabular-nums mt-1">
              {formatMetric(period.repeatOrders, ' pembeli')}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Sosial */}
      <section aria-labelledby="sosial-heading" className="space-y-3">
        <h2 id="sosial-heading" className="font-display text-lg font-bold text-slate-900">
          Dampak Sosial
        </h2>
        <div className={`grid gap-3 ${isPhonePreview ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'}`}>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-600">Peserta penerima penghasilan atau royalti</p>
            <p className="text-xl font-bold text-blue-800 tabular-nums mt-1">
              {formatMetric(period.earningParticipants, ' peserta')}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-600">Peserta mencapai tujuan keterampilan</p>
            <p className="text-xl font-bold text-blue-800 tabular-nums mt-1">
              {formatMetric(period.skillGoalParticipants, ' peserta')}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-600">Seleksi, diterima, dan masih bekerja</p>
            {period.jobSelectionParticipants === null ? (
              <p className="text-lg font-bold text-slate-700 mt-1">Data sedang dihimpun</p>
            ) : (
              <p className="text-base font-bold text-slate-900 tabular-nums mt-1">
                {period.jobSelectionParticipants} seleksi · {period.jobAcceptedParticipants} diterima ·{' '}
                {period.jobRetainedParticipants} bekerja
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 3. Inklusivitas dan Keberlanjutan */}
      <section aria-labelledby="inklusivitas-heading" className="space-y-3">
        <h2 id="inklusivitas-heading" className="font-display text-lg font-bold text-slate-900">
          Inklusivitas dan Keberlanjutan
        </h2>
        <div className={`grid gap-3 ${isPhonePreview ? 'grid-cols-1' : 'grid-cols-2 lg:grid-cols-4'}`}>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-600">Kebutuhan penyesuaian terpenuhi</p>
            <p className="text-xl font-bold text-slate-900 tabular-nums mt-1">
              {period.accommodationsMet === null || period.accommodationsTotal === null
                ? 'Data sedang dihimpun'
                : `${period.accommodationsMet} / ${period.accommodationsTotal}`}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-600">Kepatuhan persetujuan konten</p>
            <p className="text-xl font-bold text-emerald-800 tabular-nums mt-1">
              {contentItems.length === 0
                ? 'Belum dapat dihitung'
                : `${compliantContentCount} / ${contentItems.length} konten`}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-600">Peran petugas memiliki cadangan</p>
            <p className="text-xl font-bold text-slate-900 tabular-nums mt-1">
              {activeOfficers.length === 0
                ? 'Belum dapat dihitung'
                : `${officersWithBackup} / ${activeOfficers.length} peran`}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-600">Produk sudah diperiksa</p>
            <p className="text-xl font-bold text-slate-900 tabular-nums mt-1">
              {products.length === 0
                ? 'Belum dapat dihitung'
                : `${checkedProductsCount} / ${products.length} produk`}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
