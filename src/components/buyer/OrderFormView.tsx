import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Edit3, Send } from 'lucide-react';
import { INSTITUTIONAL_PACKAGES } from '../../data/initialData';
import { OrderFormDraft, Product } from '../../types/gadisku';

interface OrderFormViewProps {
  products: Product[];
  initialDraft: OrderFormDraft;
  onUpdateDraft: (draft: OrderFormDraft) => void;
  onSubmitSimulatedOrder: (draft: OrderFormDraft) => string;
}

const SOURCES = [
  'Instagram',
  'WhatsApp',
  'Website / Katalog',
  'Rekan/Instansi',
  'Pameran / Acara',
  'Lainnya',
];

export const OrderFormView: React.FC<OrderFormViewProps> = ({
  products,
  initialDraft,
  onUpdateDraft,
  onSubmitSimulatedOrder,
}) => {
  const [draft, setDraft] = useState<OrderFormDraft>(initialDraft);
  const [step, setStep] = useState<'form' | 'summary' | 'sent'>('form');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [createdOrderNum, setCreatedOrderNum] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setDraft(initialDraft);
    setStep('form');
    setErrors({});
  }, [initialDraft]);

  const productOptions = [
    ...products.filter((p) => p.active).map((p) => p.name),
    ...INSTITUTIONAL_PACKAGES.map((pkg) => `${pkg.name} (Paket Instansi)`),
    'Konsultasi Kebutuhan Khusus',
  ];

  const handleField = <K extends keyof OrderFormDraft>(key: K, value: OrderFormDraft[K]) => {
    const next = { ...draft, [key]: value };
    setDraft(next);
    onUpdateDraft(next);
    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const validateAndProceed = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!draft.buyerName.trim()) {
      nextErrors.buyerName = 'Nama atau instansi wajib diisi.';
    }
    if (!draft.contact.trim()) {
      nextErrors.contact = 'Kontak yang dapat dihubungi wajib diisi (nomor WhatsApp atau email).';
    }
    if (!draft.productName.trim()) {
      nextErrors.productName = 'Silakan pilih produk atau paket yang diinginkan.';
    }
    if (!Number.isFinite(draft.quantity) || draft.quantity < 1) {
      nextErrors.quantity = 'Jumlah pesanan minimal 1.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStep('summary');
  };

  const formatSummaryText = () => {
    const val = (v: string) => (v.trim() ? v.trim() : '-');
    return `Halo GADISku, saya ingin menanyakan pesanan.
Nama/instansi: ${val(draft.buyerName)}
Kontak: ${val(draft.contact)}
Produk: ${val(draft.productName)}
Jumlah: ${draft.quantity}
Ukuran: ${val(draft.size)}
Warna/motif: ${val(draft.variant)}
Kebutuhan dan anggaran: ${val(draft.budgetNotes)}
Tanggal dibutuhkan: ${val(draft.neededDate)}
Daerah pengiriman: ${val(draft.region)}
Mengetahui GADISku dari: ${val(draft.source)}
Catatan: ${val(draft.notes)}
Mohon informasi ketersediaan, total biaya, waktu pengerjaan, dan cara pembayaran.`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSimulatedSend = () => {
    const orderNum = onSubmitSimulatedOrder(draft);
    setCreatedOrderNum(orderNum);
    setStep('sent');
  };

  const handleStartNew = () => {
    const empty: OrderFormDraft = {
      buyerName: '',
      contact: '',
      productName: products.find((p) => p.active)?.name || '',
      quantity: 1,
      size: '',
      variant: '',
      budgetNotes: '',
      neededDate: '',
      region: '',
      source: 'Website / Katalog',
      notes: '',
    };
    setDraft(empty);
    onUpdateDraft(empty);
    setStep('form');
    setCreatedOrderNum('');
  };

  if (step === 'sent') {
    return (
      <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900">
              Simulasi Pengiriman WhatsApp Berhasil
            </h1>
            <p className="text-sm text-slate-700 mt-1 leading-relaxed">
              Pada prototipe ini, pengiriman ke WhatsApp hanya berupa simulasi. Data pesanan contoh telah dicatat ke daftar pesanan pengelola dengan nomor{' '}
              <strong className="font-mono text-blue-800">{createdOrderNum}</strong>.
            </p>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
          <p className="text-xs font-semibold text-slate-700 mb-2">Salinan pesan yang disimulasikan:</p>
          <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 leading-relaxed">
            {formatSummaryText()}
          </pre>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[44px] px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm rounded-xl inline-flex items-center gap-2 transition-colors"
          >
            <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copied ? 'Teks Tersalin' : 'Salin Pesan'}</span>
          </button>
          <button
            type="button"
            onClick={handleStartNew}
            className="min-h-[44px] px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-xl transition-colors"
          >
            Buat Pesanan Baru
          </button>
        </div>
      </div>
    );
  }

  if (step === 'summary') {
    return (
      <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div>
          <p className="text-sm font-semibold text-blue-800">Langkah 2 dari 2</p>
          <h1 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
            Ringkasan Pesanan
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Periksa kembali isi pesan berikut sebelum dikirim melalui WhatsApp (simulasi prototipe).
          </p>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
          <pre className="whitespace-pre-wrap font-sans text-base text-slate-900 leading-relaxed">
            {formatSummaryText()}
          </pre>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={() => setStep('form')}
            className="min-h-[44px] px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Edit3 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Ubah Pesanan</span>
          </button>
          <button
            type="button"
            onClick={handleSimulatedSend}
            className="min-h-[44px] flex-1 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Kirim melalui WhatsApp</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-800">Langkah 1 dari 2</p>
        <h1 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
          Formulir Pesanan & Penawaran
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Isian bertanda <span className="text-red-700 font-bold">*</span> wajib diisi agar pengelola dapat menyiapkan jawaban dengan cepat.
        </p>
      </div>

      {Object.keys(errors).length > 0 && (
        <div
          role="alert"
          className="p-4 bg-red-50 border border-red-300 rounded-xl flex items-start gap-2.5 text-sm text-red-900"
        >
          <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold">Mohon periksa isian berikut:</p>
            <ul className="list-disc pl-4 mt-1 space-y-0.5">
              {Object.values(errors).map((msg) => (
                <li key={msg}>{msg}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <form onSubmit={validateAndProceed} noValidate className="space-y-4">
        <div>
          <label htmlFor="ord-name" className="block text-sm font-semibold text-slate-900 mb-1">
            Nama atau instansi <span className="text-red-700">*</span>
          </label>
          <input
            id="ord-name"
            type="text"
            value={draft.buyerName}
            onChange={(e) => handleField('buyerName', e.target.value)}
            placeholder="Contoh: Ibu Rina atau Dinas Pendidikan Kota"
            className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-base text-slate-900 focus:bg-white focus:border-blue-700"
          />
          {errors.buyerName && (
            <p className="mt-1 text-sm text-red-700 font-medium">{errors.buyerName}</p>
          )}
        </div>

        <div>
          <label htmlFor="ord-contact" className="block text-sm font-semibold text-slate-900 mb-1">
            Kontak yang dapat dihubungi <span className="text-red-700">*</span>
          </label>
          <input
            id="ord-contact"
            type="text"
            value={draft.contact}
            onChange={(e) => handleField('contact', e.target.value)}
            placeholder="Nomor WhatsApp aktif atau alamat email"
            className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-base text-slate-900 focus:bg-white focus:border-blue-700"
          />
          {errors.contact && (
            <p className="mt-1 text-sm text-red-700 font-medium">{errors.contact}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label htmlFor="ord-product" className="block text-sm font-semibold text-slate-900 mb-1">
              Produk atau paket <span className="text-red-700">*</span>
            </label>
            <select
              id="ord-product"
              value={draft.productName}
              onChange={(e) => handleField('productName', e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-base text-slate-900 focus:bg-white focus:border-blue-700"
            >
              <option value="">Pilih produk atau paket...</option>
              {productOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.productName && (
              <p className="mt-1 text-sm text-red-700 font-medium">{errors.productName}</p>
            )}
          </div>

          <div>
            <label htmlFor="ord-qty" className="block text-sm font-semibold text-slate-900 mb-1">
              Jumlah <span className="text-red-700">*</span>
            </label>
            <input
              id="ord-qty"
              type="number"
              min={1}
              value={draft.quantity}
              onChange={(e) => handleField('quantity', Number(e.target.value))}
              className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-base text-slate-900 tabular-nums focus:bg-white focus:border-blue-700"
            />
            {errors.quantity && (
              <p className="mt-1 text-sm text-red-700 font-medium">{errors.quantity}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ord-size" className="block text-sm font-semibold text-slate-900 mb-1">
              Ukuran, jika diperlukan
            </label>
            <input
              id="ord-size"
              type="text"
              value={draft.size}
              onChange={(e) => handleField('size', e.target.value)}
              placeholder="Contoh: L (5), XL (5), atau standar"
              className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-base text-slate-900 focus:bg-white focus:border-blue-700"
            />
          </div>

          <div>
            <label htmlFor="ord-variant" className="block text-sm font-semibold text-slate-900 mb-1">
              Warna, motif, atau model
            </label>
            <input
              id="ord-variant"
              type="text"
              value={draft.variant}
              onChange={(e) => handleField('variant', e.target.value)}
              placeholder="Contoh: Biru Nila Parang"
              className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-base text-slate-900 focus:bg-white focus:border-blue-700"
            />
          </div>
        </div>

        <div>
          <label htmlFor="ord-budget" className="block text-sm font-semibold text-slate-900 mb-1">
            Kebutuhan dan anggaran
          </label>
          <input
            id="ord-budget"
            type="text"
            value={draft.budgetNotes}
            onChange={(e) => handleField('budgetNotes', e.target.value)}
            placeholder="Contoh: Suvenir seminar, kisaran Rp 100.000 per paket"
            className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-base text-slate-900 focus:bg-white focus:border-blue-700"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ord-date" className="block text-sm font-semibold text-slate-900 mb-1">
              Tanggal dibutuhkan
            </label>
            <input
              id="ord-date"
              type="date"
              value={draft.neededDate}
              onChange={(e) => handleField('neededDate', e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-base text-slate-900 focus:bg-white focus:border-blue-700"
            />
          </div>

          <div>
            <label htmlFor="ord-region" className="block text-sm font-semibold text-slate-900 mb-1">
              Daerah pengiriman
            </label>
            <input
              id="ord-region"
              type="text"
              value={draft.region}
              onChange={(e) => handleField('region', e.target.value)}
              placeholder="Kota / Kabupaten tujuan"
              className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-base text-slate-900 focus:bg-white focus:border-blue-700"
            />
          </div>
        </div>

        <div>
          <label htmlFor="ord-source" className="block text-sm font-semibold text-slate-900 mb-1">
            Mengetahui GADISku dari mana
          </label>
          <select
            id="ord-source"
            value={draft.source}
            onChange={(e) => handleField('source', e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-base text-slate-900 focus:bg-white focus:border-blue-700"
          >
            {SOURCES.map((src) => (
              <option key={src} value={src}>
                {src}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="ord-notes" className="block text-sm font-semibold text-slate-900 mb-1">
            Catatan tambahan
          </label>
          <textarea
            id="ord-notes"
            rows={3}
            value={draft.notes}
            onChange={(e) => handleField('notes', e.target.value)}
            placeholder="Permintaan khusus kemasan, kartu ucapan, atau cara komunikasi yang diinginkan"
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-base text-slate-900 focus:bg-white focus:border-blue-700"
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="min-h-[48px] w-full px-5 py-3 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-base rounded-xl transition-colors"
          >
            Lihat Ringkasan
          </button>
        </div>
      </form>
    </div>
  );
};
