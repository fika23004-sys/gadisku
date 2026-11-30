import React, { useState } from 'react';
import { ArrowLeft, ExternalLink, HeartHandshake, ShoppingBag } from 'lucide-react';
import { formatRupiah } from '../../data/initialData';
import { Product } from '../../types/gadisku';
import { SafeImage } from '../SafeImage';

interface ProductDetailViewProps {
  product: Product;
  isPhonePreview: boolean;
  onBack: () => void;
  onOrderProduct: (product: Product, chosenVariant: string) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  isPhonePreview,
  onBack,
  onOrderProduct,
}) => {
  const [viewIndex, setViewIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0] || '');
  const [storeNotice, setStoreNotice] = useState(false);

  const views = product.galleryViews.length > 0
    ? product.galleryViews
    : [
        {
          label: 'Depan' as const,
          image: product.image,
          alt: product.altText,
          caption: product.altText,
          zoomHint: 'normal' as const,
        },
      ];

  const activeView = views[viewIndex] || views[0];

  return (
    <div className="space-y-6">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-3 -ml-3 text-sm font-semibold text-blue-800 hover:text-blue-950 inline-flex items-center gap-2 rounded-xl"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Kembali ke Katalog</span>
        </button>
      </div>

      <div
        className={`grid gap-6 ${
          isPhonePreview ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12 items-start'
        }`}
      >
        {/* Left: Multi-angle gallery */}
        <div className={`space-y-3 ${isPhonePreview ? '' : 'lg:col-span-6'}`}>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <SafeImage
              src={activeView.image}
              alt={activeView.alt}
              zoomHint={activeView.zoomHint}
              className="aspect-[4/3] w-full"
            />
            <p className="px-4 py-3 text-sm text-slate-700 border-t border-slate-200 bg-slate-50">
              {activeView.caption}
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Sudut foto produk">
            {views.map((view, idx) => {
              const active = idx === viewIndex;
              return (
                <button
                  key={view.label}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewIndex(idx)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${
                    active
                      ? 'bg-blue-700 border-blue-700 text-white'
                      : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  Foto {view.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Contiguous Purchase & Specification Module */}
        <div className={`space-y-5 ${isPhonePreview ? '' : 'lg:col-span-6'}`}>
          <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-1.5">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-slate-900">
                  Ketersediaan: {product.availabilityStatus}
                </span>
                <span aria-hidden="true">·</span>
                <span>Diperbarui {product.updatedAt}</span>
              </div>
              <h1 className="font-display text-2xl font-bold text-slate-900 leading-tight">
                {product.name}
              </h1>
              <p className="mt-2 text-2xl font-bold text-blue-800 tabular-nums">
                {formatRupiah(product.price)}
              </p>
            </div>

            {/* Pilihan warna atau motif */}
            {product.variants.length > 0 && (
              <div className="pt-2 border-t border-slate-200 space-y-2">
                <p className="text-sm font-semibold text-slate-900">Pilihan warna atau motif</p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const active = selectedVariant === variant;
                    return (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors ${
                          active
                            ? 'bg-blue-50 border-blue-700 text-blue-900 font-semibold'
                            : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        {variant}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Primary Order CTA (Green for order action) */}
            <div className="pt-2 space-y-2.5">
              <button
                type="button"
                onClick={() => onOrderProduct(product, selectedVariant)}
                className="min-h-[48px] w-full px-5 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-base rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Pesan Produk</span>
              </button>

              {/* Tautan toko daring hanya ditampilkan jika sudah diperiksa dan aktif */}
              {product.onlineStoreChecked && product.onlineStoreActive && product.onlineStoreUrl && (
                <div>
                  <button
                    type="button"
                    onClick={() => setStoreNotice((prev) => !prev)}
                    className="min-h-[44px] w-full px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 font-medium text-sm rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Tautan Toko Daring (Sudah Diperiksa & Aktif)</span>
                  </button>
                  {storeNotice && (
                    <p className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-slate-800">
                      Simulasi tautan toko daring terverifikasi:{' '}
                      <span className="font-mono break-all">{product.onlineStoreUrl}</span>
                    </p>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Spesifikasi & Cerita Produk */}
          <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 text-sm text-slate-700">
            <dl className="space-y-3">
              <div className="pb-3 border-b border-slate-200">
                <dt className="font-semibold text-slate-900">Ukuran</dt>
                <dd className="mt-0.5 leading-relaxed">{product.size}</dd>
              </div>
              <div className="pb-3 border-b border-slate-200">
                <dt className="font-semibold text-slate-900">Bahan</dt>
                <dd className="mt-0.5 leading-relaxed">{product.material}</dd>
              </div>
              <div className="pb-3 border-b border-slate-200">
                <dt className="font-semibold text-slate-900">Cara Perawatan</dt>
                <dd className="mt-0.5 leading-relaxed">{product.care}</dd>
              </div>
              <div className="pb-3 border-b border-slate-200">
                <dt className="font-semibold text-slate-900">Cerita Produk</dt>
                <dd className="mt-0.5 leading-relaxed">{product.story}</dd>
              </div>
              <div className="pb-3 border-b border-slate-200">
                <dt className="font-semibold text-slate-900">Waktu Produksi dan Ketentuan Pemesanan</dt>
                <dd className="mt-0.5 leading-relaxed">
                  {product.productionTime} {product.orderTerms}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900">Cara Memesan</dt>
                <dd className="mt-0.5 leading-relaxed">{product.howToOrder}</dd>
              </div>
            </dl>
          </section>

          {/* Informasi Kontribusi Sosial */}
          <section className="bg-blue-50 border border-blue-200 rounded-2xl p-5 flex items-start gap-3">
            <HeartHandshake className="w-6 h-6 text-blue-800 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-display font-semibold text-base text-slate-900">
                Informasi Kontribusi Sosial
              </h2>
              <p className="mt-1 text-sm text-slate-800 leading-relaxed">
                {product.socialContribution}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
