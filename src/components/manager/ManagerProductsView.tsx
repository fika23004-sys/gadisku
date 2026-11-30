import React, { useState } from 'react';
import { Edit3, Plus, Power, X } from 'lucide-react';
import { formatRupiah } from '../../data/initialData';
import { Product, ProductAvailability, ProductCategory } from '../../types/gadisku';
import { SafeImage } from '../SafeImage';

interface ManagerProductsViewProps {
  products: Product[];
  isPhonePreview: boolean;
  onSaveProduct: (product: Product, isNew: boolean) => void;
  onToggleActive: (productId: string) => void;
}

const CATEGORIES: ProductCategory[] = ['Pakaian', 'Tas dan Aksesori', 'Rumah', 'Paket'];
const AVAILABILITIES: ProductAvailability[] = ['Tersedia', 'Pre-Order', 'Terbatas'];

export const ManagerProductsView: React.FC<ManagerProductsViewProps> = ({
  products,
  isPhonePreview,
  onSaveProduct,
  onToggleActive,
}) => {
  const [editing, setEditing] = useState<Product | null>(null);
  const [isNew, setIsNew] = useState(false);

  const openNew = () => {
    const today = '30 November 2026';
    setIsNew(true);
    setEditing({
      id: `prod-${Date.now()}`,
      name: '',
      category: 'Tas dan Aksesori',
      price: 100000,
      availabilityStatus: 'Tersedia',
      active: true,
      image: '/src/assets/images/prod_totebag_batik_1796043934244.jpg',
      altText: 'Foto produk karya batik GADISku.',
      galleryViews: [],
      updatedAt: today,
      lastCheckedAt: today,
      size: '',
      material: '',
      care: 'Cuci lembut dengan tangan.',
      variants: ['Biru Nila'],
      story: '',
      productionTime: '3–7 hari kerja',
      orderTerms: 'Minimal 1 buah',
      howToOrder: 'Tekan Pesan Produk lalu kirim ringkasan melalui WhatsApp.',
      socialContribution:
        'Pembelian produk mendukung kegiatan usaha yang menjadi bagian dari proses pemberdayaan GADISku.',
      onlineStoreChecked: false,
      onlineStoreActive: false,
      onlineStoreUrl: '',
      needTags: ['Hadiah'],
      featured: false,
    });
  };

  const openEdit = (p: Product) => {
    setIsNew(false);
    setEditing({ ...p });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.trim()) return;
    const today = '30 November 2026';
    onSaveProduct(
      {
        ...editing,
        updatedAt: today,
        lastCheckedAt: today,
      },
      isNew
    );
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-blue-800">Sisi Pengelola — Katalog Usaha</p>
          <h1 className="font-display text-2xl font-bold text-slate-900 mt-0.5">Kelola Produk</h1>
          <p className="text-sm text-slate-600 mt-1">
            Perubahan data dan status aktif di sini langsung memperbarui tampilan Katalog Pembeli.
          </p>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="min-h-[44px] px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-xl inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Tambah Produk</span>
        </button>
      </div>

      <div className={`grid gap-4 ${isPhonePreview ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
        {products.map((product) => (
          <article
            key={product.id}
            className={`bg-white border rounded-2xl overflow-hidden flex flex-col justify-between ${
              product.active ? 'border-slate-200' : 'border-slate-300 bg-slate-50/70'
            }`}
          >
            <div className="flex flex-col sm:flex-row">
              <SafeImage
                src={product.image}
                alt={product.altText}
                className="w-full sm:w-40 aspect-[4/3] sm:aspect-auto shrink-0"
              />
              <div className="p-4 space-y-2 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-slate-600">{product.category}</span>
                  <span
                    className={`font-semibold ${
                      product.active ? 'text-emerald-800' : 'text-slate-600'
                    }`}
                  >
                    {product.active ? `Aktif · ${product.availabilityStatus}` : 'Nonaktif (Disembunyikan)'}
                  </span>
                </div>
                <h2 className="font-display font-bold text-base text-slate-900">{product.name}</h2>
                <p className="font-bold text-blue-800 tabular-nums">{formatRupiah(product.price)}</p>
                <p className="text-xs text-slate-600">
                  Ukuran: {product.size || '-'} · Bahan: {product.material || '-'}
                </p>
                <p className="text-xs text-slate-600">
                  Pemeriksaan terakhir: <strong>{product.lastCheckedAt}</strong>
                </p>
                <p className="text-xs text-slate-600">
                  Tautan toko daring:{' '}
                  {product.onlineStoreChecked && product.onlineStoreActive
                    ? 'Sudah diperiksa dan aktif'
                    : 'Belum aktif / tidak ditampilkan'}
                </p>
              </div>
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-200 flex gap-2">
              <button
                type="button"
                onClick={() => openEdit(product)}
                className="min-h-[44px] flex-1 px-3 py-2 bg-white border border-slate-300 hover:bg-slate-100 text-slate-900 font-semibold text-sm rounded-xl inline-flex items-center justify-center gap-1.5"
              >
                <Edit3 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ubah</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleActive(product.id)}
                className={`min-h-[44px] flex-1 px-3 py-2 border font-semibold text-sm rounded-xl inline-flex items-center justify-center gap-1.5 ${
                  product.active
                    ? 'bg-white border-red-300 text-red-800 hover:bg-red-50'
                    : 'bg-blue-700 border-blue-700 text-white hover:bg-blue-800'
                }`}
              >
                <Power className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{product.active ? 'Nonaktifkan' : 'Aktifkan'}</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="bg-white w-full sm:max-w-xl rounded-t-3xl sm:rounded-2xl border border-slate-200 p-6 max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 id="product-modal-title" className="font-display text-xl font-bold text-slate-900">
                {isNew ? 'Tambah Produk Baru' : 'Ubah Data Produk'}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Tutup jendela kelola produk"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label htmlFor="mp-name" className="block text-sm font-semibold text-slate-900 mb-1">
                  Nama produk *
                </label>
                <input
                  id="mp-name"
                  type="text"
                  required
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-base text-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="mp-cat" className="block text-sm font-semibold text-slate-900 mb-1">
                    Kategori
                  </label>
                  <select
                    id="mp-cat"
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({ ...editing, category: e.target.value as ProductCategory })
                    }
                    className="w-full min-h-[44px] px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="mp-price" className="block text-sm font-semibold text-slate-900 mb-1">
                    Harga (Rp)
                  </label>
                  <input
                    id="mp-price"
                    type="number"
                    min={0}
                    value={editing.price}
                    onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })}
                    className="w-full min-h-[44px] px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor="mp-avail" className="block text-sm font-semibold text-slate-900 mb-1">
                    Ketersediaan
                  </label>
                  <select
                    id="mp-avail"
                    value={editing.availabilityStatus}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        availabilityStatus: e.target.value as ProductAvailability,
                      })
                    }
                    className="w-full min-h-[44px] px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                  >
                    {AVAILABILITIES.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="mp-size" className="block text-sm font-semibold text-slate-900 mb-1">
                    Ukuran
                  </label>
                  <input
                    id="mp-size"
                    type="text"
                    value={editing.size}
                    onChange={(e) => setEditing({ ...editing, size: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="mp-mat" className="block text-sm font-semibold text-slate-900 mb-1">
                    Bahan
                  </label>
                  <input
                    id="mp-mat"
                    type="text"
                    value={editing.material}
                    onChange={(e) => setEditing({ ...editing, material: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="mp-story" className="block text-sm font-semibold text-slate-900 mb-1">
                  Cerita produk
                </label>
                <textarea
                  id="mp-story"
                  rows={2}
                  value={editing.story}
                  onChange={(e) => setEditing({ ...editing, story: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                />
              </div>

              <div>
                <label htmlFor="mp-social" className="block text-sm font-semibold text-slate-900 mb-1">
                  Informasi kontribusi sosial
                </label>
                <textarea
                  id="mp-social"
                  rows={2}
                  value={editing.socialContribution}
                  onChange={(e) => setEditing({ ...editing, socialContribution: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                />
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <label className="flex items-center gap-2.5 text-sm text-slate-800 cursor-pointer min-h-[36px]">
                  <input
                    type="checkbox"
                    checked={editing.onlineStoreChecked}
                    onChange={(e) =>
                      setEditing({ ...editing, onlineStoreChecked: e.target.checked })
                    }
                    className="w-4 h-4 accent-blue-700"
                  />
                  <span>Tautan toko daring sudah diperiksa pengelola</span>
                </label>
                <label className="flex items-center gap-2.5 text-sm text-slate-800 cursor-pointer min-h-[36px]">
                  <input
                    type="checkbox"
                    checked={editing.onlineStoreActive}
                    onChange={(e) =>
                      setEditing({ ...editing, onlineStoreActive: e.target.checked })
                    }
                    className="w-4 h-4 accent-blue-700"
                  />
                  <span>Tautan toko daring aktif</span>
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="min-h-[44px] px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] flex-1 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-xl"
                >
                  Simpan Produk
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
