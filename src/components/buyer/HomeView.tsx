import React from 'react';
import { ArrowRight, CheckCircle2, Gift, Package, Shirt, ShoppingBag } from 'lucide-react';
import { formatRupiah, HERO_IMAGE } from '../../data/initialData';
import { NeedChoice, Product } from '../../types/gadisku';
import { SafeImage } from '../SafeImage';

interface HomeViewProps {
  products: Product[];
  isPhonePreview: boolean;
  onGoToCatalog: () => void;
  onSelectNeed: (need: NeedChoice) => void;
  onSelectProduct: (productId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  products,
  isPhonePreview,
  onGoToCatalog,
  onSelectNeed,
  onSelectProduct,
}) => {
  const featuredProducts = products.filter((p) => p.active && p.featured).slice(0, 3);

  const needs: { label: NeedChoice; subtitle: string; icon: React.ReactNode }[] = [
    {
      label: 'Seragam',
      subtitle: 'Kemeja & blus batik tim',
      icon: <Shirt className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />,
    },
    {
      label: 'Suvenir',
      subtitle: 'Totebag & sling bag acara',
      icon: <ShoppingBag className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />,
    },
    {
      label: 'Hampers',
      subtitle: 'Bingkisan instansi & mitra',
      icon: <Package className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />,
    },
    {
      label: 'Hadiah',
      subtitle: 'Karya pilihan perorangan',
      icon: <Gift className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />,
    },
  ];

  const orderSteps = [
    { step: '01', title: 'Pilih produk atau paket', desc: 'Lihat foto, ukuran, harga, dan cerita karya di katalog.' },
    { step: '02', title: 'Isi formulir singkat', desc: 'Tuliskan jumlah, motif, dan tanggal dibutuhkan.' },
    { step: '03', title: 'Periksa ringkasan', desc: 'Pastikan isi pesanan sudah sesuai sebelum dikirim.' },
    { step: '04', title: 'Kirim via WhatsApp', desc: 'Pengelola mengonfirmasi stok, harga, dan waktu pengerjaan.' },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div
          className={`grid ${
            isPhonePreview ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12 items-stretch'
          }`}
        >
          <div
            className={`p-6 sm:p-8 flex flex-col justify-center ${
              isPhonePreview ? '' : 'lg:col-span-6'
            }`}
          >
            <p className="text-sm font-semibold text-blue-800 mb-2">GADISku Go</p>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight text-balance">
              Karya Bermakna untuk Berbagai Kebutuhan
            </h1>
            <p className="mt-3 text-base text-slate-700 leading-relaxed max-w-xl">
              Temukan produk dengan ciri khas dan kenali proses pemberdayaan di baliknya.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onGoToCatalog}
                className="min-h-[44px] px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-xl inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Lihat Katalog</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className={isPhonePreview ? 'aspect-video' : 'lg:col-span-6 aspect-video lg:aspect-auto lg:min-h-[320px]'}>
            <SafeImage
              src={HERO_IMAGE}
              alt="Kain batik biru nila dan totebag kanvas karya peserta di meja kerja bengkel GADISku yang terang."
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Pilihan Kebutuhan */}
      <section aria-labelledby="pilihan-kebutuhan-heading">
        <div className="flex items-baseline justify-between mb-4">
          <h2 id="pilihan-kebutuhan-heading" className="font-display text-xl font-bold text-slate-900">
            Pilihan Kebutuhan
          </h2>
          <span className="text-sm text-slate-600">Pilih sesuai acara atau keperluan</span>
        </div>
        <div className={`grid gap-3 ${isPhonePreview ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-4'}`}>
          {needs.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onSelectNeed(item.label)}
              className="min-h-[68px] p-4 bg-white border border-slate-200 hover:border-blue-600 hover:bg-blue-50/40 rounded-2xl text-left transition-colors flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-semibold text-base text-slate-900">{item.label}</span>
                {item.icon}
              </div>
              <span className="text-xs text-slate-600 leading-snug">{item.subtitle}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Produk Pilihan */}
      <section aria-labelledby="produk-pilihan-heading">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 id="produk-pilihan-heading" className="font-display text-xl font-bold text-slate-900">
            Produk Pilihan
          </h2>
          <button
            type="button"
            onClick={onGoToCatalog}
            className="min-h-[44px] px-3 text-sm font-semibold text-blue-700 hover:text-blue-900 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>Semua Produk</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className={`grid gap-5 ${isPhonePreview ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
          {featuredProducts.map((product) => (
            <article
              key={product.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col"
            >
              <SafeImage
                src={product.image}
                alt={product.altText}
                className="aspect-[4/3] w-full"
              />
              <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-600 mb-1">
                    <span>{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-slate-800">Status: {product.availabilityStatus}</span>
                  </div>
                  <h3 className="font-display font-semibold text-base text-slate-900 leading-snug">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-base font-bold text-blue-800 tabular-nums">
                    {formatRupiah(product.price)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectProduct(product.id)}
                  className="min-h-[44px] w-full px-4 py-2 bg-slate-100 hover:bg-blue-700 hover:text-white text-slate-900 font-semibold text-sm rounded-xl transition-colors"
                >
                  Lihat Detail
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Cara Memesan */}
      <section aria-labelledby="cara-memesan-heading" className="bg-white border border-slate-200 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
          <h2 id="cara-memesan-heading" className="font-display text-xl font-bold text-slate-900">
            Cara Memesan
          </h2>
        </div>
        <div className={`grid gap-4 ${isPhonePreview ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'}`}>
          {orderSteps.map((s) => (
            <div key={s.step} className="pt-3 border-t border-slate-200">
              <p className="font-mono text-xs font-semibold text-blue-700 tabular-nums">{s.step}</p>
              <h3 className="font-display font-semibold text-base text-slate-900 mt-1">{s.title}</h3>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
