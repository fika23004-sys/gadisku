import React from 'react';
import { MessageSquarePlus, Search, X } from 'lucide-react';
import { formatRupiah } from '../../data/initialData';
import { NeedChoice, Product, ProductCategory } from '../../types/gadisku';
import { SafeImage } from '../SafeImage';

interface CatalogViewProps {
  products: Product[];
  searchQuery: string;
  selectedCategory: ProductCategory | 'Semua';
  selectedNeedFilter: NeedChoice | null;
  isPhonePreview: boolean;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: ProductCategory | 'Semua') => void;
  onClearNeedFilter: () => void;
  onSelectProduct: (productId: string) => void;
  onContactManager: () => void;
}

const CATEGORIES: (ProductCategory | 'Semua')[] = [
  'Semua',
  'Pakaian',
  'Tas dan Aksesori',
  'Rumah',
  'Paket',
];

export const CatalogView: React.FC<CatalogViewProps> = ({
  products,
  searchQuery,
  selectedCategory,
  selectedNeedFilter,
  isPhonePreview,
  onSearchChange,
  onSelectCategory,
  onClearNeedFilter,
  onSelectProduct,
  onContactManager,
}) => {
  const activeProducts = products.filter((p) => p.active);

  const filteredProducts = activeProducts.filter((p) => {
    const matchesCategory = selectedCategory === 'Semua' || p.category === selectedCategory;
    const matchesNeed = !selectedNeedFilter || p.needTags.includes(selectedNeedFilter);
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.material.toLowerCase().includes(q) ||
      p.story.toLowerCase().includes(q);
    return matchesCategory && matchesNeed && matchesQuery;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">Katalog Produk</h1>
          <p className="text-sm text-slate-600 mt-1">
            Cari produk berdasarkan nama, bahan, atau pilih kategori yang tersedia.
          </p>
        </div>

        {/* Kolom Pencarian */}
        <div>
          <label htmlFor="catalog-search" className="block text-sm font-medium text-slate-800 mb-1.5">
            Cari produk
          </label>
          <div className="relative">
            <Search
              className="w-5 h-5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Contoh: totebag, seragam, hampers..."
              className="w-full min-h-[44px] pl-11 pr-11 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-base text-slate-900 placeholder:text-slate-500 focus:bg-white focus:border-blue-700"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Hapus kata kunci pencarian"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-900"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Kategori Filter */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-800">Kategori</p>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  aria-pressed={active}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-blue-700 border-blue-700 text-white'
                      : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {selectedNeedFilter && (
          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-200 text-sm">
            <span className="text-slate-700">
              Menampilkan kebutuhan: <strong className="text-blue-800">{selectedNeedFilter}</strong>
            </span>
            <button
              type="button"
              onClick={onClearNeedFilter}
              className="min-h-[44px] px-3 text-blue-700 hover:text-blue-900 font-medium underline"
            >
              Tampilkan Semua Kebutuhan
            </button>
          </div>
        )}
      </div>

      {/* Results or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4">
          <p className="text-base font-semibold text-slate-900">
            Produk belum ditemukan. Coba kata kunci lain atau hubungi pengelola.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {(searchQuery || selectedCategory !== 'Semua' || selectedNeedFilter) && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  onSelectCategory('Semua');
                  onClearNeedFilter();
                }}
                className="min-h-[44px] px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm rounded-xl transition-colors"
              >
                Atur Ulang Pencarian
              </button>
            )}
            <button
              type="button"
              onClick={onContactManager}
              className="min-h-[44px] px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm rounded-xl inline-flex items-center gap-2 transition-colors"
            >
              <MessageSquarePlus className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Hubungi Pengelola</span>
            </button>
          </div>
        </div>
      ) : (
        <div className={`grid gap-5 ${isPhonePreview ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
          {filteredProducts.map((product) => (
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
                    <span className="font-semibold text-slate-800">
                      Status: {product.availabilityStatus}
                    </span>
                  </div>
                  <h2 className="font-display font-semibold text-base text-slate-900 leading-snug">
                    {product.name}
                  </h2>
                  <p className="mt-1.5 text-base font-bold text-blue-800 tabular-nums">
                    {formatRupiah(product.price)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct(product.id)}
                  className="min-h-[44px] w-full px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-xl transition-colors"
                >
                  Lihat Detail
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
