import React from 'react';
import { AppRole, BuyerTab, ManagerTab } from '../types/gadisku';

interface HeaderBarProps {
  role: AppRole;
  buyerTab: BuyerTab;
  managerTab: ManagerTab;
  onSelectBuyerTab: (tab: BuyerTab) => void;
  onSelectManagerTab: (tab: ManagerTab) => void;
  isPhonePreview: boolean;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  role,
  buyerTab,
  managerTab,
  onSelectBuyerTab,
  onSelectManagerTab,
  isPhonePreview,
}) => {
  const buyerLinks: { id: BuyerTab; label: string }[] = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'katalog', label: 'Katalog' },
    { id: 'paket', label: 'Paket Instansi' },
    { id: 'tentang', label: 'Tentang' },
  ];

  const managerLinks: { id: ManagerTab; label: string }[] = [
    { id: 'pesanan', label: 'Pesanan' },
    { id: 'produk', label: 'Produk' },
    { id: 'konten', label: 'Konten & Izin' },
    { id: 'pengaturan', label: 'Pengaturan' },
  ];

  const mobileTitle =
    role === 'pembeli'
      ? {
          beranda: 'GADISku Go',
          katalog: 'Katalog Produk',
          paket: 'Paket Instansi',
          pesan: 'Formulir Pesanan',
          tentang: 'Tentang & Dampak',
        }[buyerTab]
      : {
          pesanan: 'Kelola Pesanan',
          produk: 'Kelola Produk',
          konten: 'Konten & Izin',
          dampak: 'Dasbor Dampak',
          pengaturan: 'Pengaturan Petugas',
        }[managerTab];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div
        className={`mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 ${
          isPhonePreview ? 'h-13' : 'max-w-6xl h-14 lg:h-16'
        }`}
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => (role === 'pembeli' ? onSelectBuyerTab('beranda') : onSelectManagerTab('pesanan'))}
          className="text-left font-display text-lg font-bold tracking-tight text-blue-800 whitespace-nowrap shrink-0 min-h-[44px] flex items-center hover:text-blue-900 transition-colors"
        >
          {isPhonePreview ? mobileTitle : 'GADISku Go'}
        </button>

        {/* Zone 2: Concise single-line nav links (desktop when not in phone preview) */}
        {!isPhonePreview && (
          <nav
            aria-label={role === 'pembeli' ? 'Menu pembeli' : 'Menu pengelola'}
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {role === 'pembeli'
              ? buyerLinks.map((link) => {
                  const active = buyerTab === link.id;
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => onSelectBuyerTab(link.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`min-h-[44px] px-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                        active
                          ? 'border-blue-700 text-blue-800 font-semibold'
                          : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })
              : managerLinks.map((link) => {
                  const active = managerTab === link.id;
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => onSelectManagerTab(link.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`min-h-[44px] px-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                        active
                          ? 'border-blue-700 text-blue-800 font-semibold'
                          : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
          </nav>
        )}

        {/* Zone 3: 1 Primary CTA Action */}
        <div className="flex items-center shrink-0">
          {role === 'pembeli' ? (
            <button
              type="button"
              onClick={() => onSelectBuyerTab('pesan')}
              className="min-h-[44px] px-4 py-2 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              Pesan
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onSelectManagerTab('dampak')}
              className={`min-h-[44px] px-4 py-2 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                managerTab === 'dampak'
                  ? 'bg-blue-900 text-white'
                  : 'bg-blue-700 hover:bg-blue-800 text-white'
              }`}
            >
              Dampak
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
