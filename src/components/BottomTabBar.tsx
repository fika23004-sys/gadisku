import React from 'react';
import {
  BarChart3,
  ClipboardList,
  Home,
  Info,
  MessageSquarePlus,
  Package,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Tag,
} from 'lucide-react';
import { AppRole, BuyerTab, ManagerTab } from '../types/gadisku';

interface BottomTabBarProps {
  role: AppRole;
  buyerTab: BuyerTab;
  managerTab: ManagerTab;
  onSelectBuyerTab: (tab: BuyerTab) => void;
  onSelectManagerTab: (tab: ManagerTab) => void;
  isPhonePreview: boolean;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  role,
  buyerTab,
  managerTab,
  onSelectBuyerTab,
  onSelectManagerTab,
  isPhonePreview,
}) => {
  const buyerTabs: { id: BuyerTab; label: string; icon: React.ReactNode }[] = [
    { id: 'beranda', label: 'Beranda', icon: <Home className="w-5 h-5" aria-hidden="true" /> },
    { id: 'katalog', label: 'Katalog', icon: <ShoppingBag className="w-5 h-5" aria-hidden="true" /> },
    { id: 'paket', label: 'Paket', icon: <Package className="w-5 h-5" aria-hidden="true" /> },
    { id: 'pesan', label: 'Pesan', icon: <MessageSquarePlus className="w-5 h-5" aria-hidden="true" /> },
    { id: 'tentang', label: 'Tentang', icon: <Info className="w-5 h-5" aria-hidden="true" /> },
  ];

  const managerTabs: { id: ManagerTab; label: string; icon: React.ReactNode }[] = [
    { id: 'pesanan', label: 'Pesanan', icon: <ClipboardList className="w-5 h-5" aria-hidden="true" /> },
    { id: 'produk', label: 'Produk', icon: <Tag className="w-5 h-5" aria-hidden="true" /> },
    { id: 'konten', label: 'Konten', icon: <ShieldCheck className="w-5 h-5" aria-hidden="true" /> },
    { id: 'dampak', label: 'Dampak', icon: <BarChart3 className="w-5 h-5" aria-hidden="true" /> },
    { id: 'pengaturan', label: 'Pengaturan', icon: <Settings className="w-5 h-5" aria-hidden="true" /> },
  ];

  return (
    <nav
      aria-label="Navigasi bawah layar ponsel"
      className={`${
        isPhonePreview ? 'sticky bottom-0' : 'fixed bottom-0 left-0 right-0 md:hidden'
      } z-40 bg-white/95 backdrop-blur-md border-t border-slate-200`}
    >
      <div className="grid grid-cols-5 items-center h-16 px-1">
        {role === 'pembeli'
          ? buyerTabs.map((item) => {
              const active = buyerTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectBuyerTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[44px] flex flex-col items-center justify-center rounded-lg px-1 transition-colors ${
                    active
                      ? item.id === 'pesan'
                        ? 'text-emerald-700 font-semibold'
                        : 'text-blue-700 font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.icon}
                  <span className="text-[11px] leading-tight mt-1 whitespace-nowrap truncate max-w-full">
                    {item.label}
                  </span>
                </button>
              );
            })
          : managerTabs.map((item) => {
              const active = managerTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectManagerTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[44px] flex flex-col items-center justify-center rounded-lg px-1 transition-colors ${
                    active ? 'text-blue-700 font-semibold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.icon}
                  <span className="text-[11px] leading-tight mt-1 whitespace-nowrap truncate max-w-full">
                    {item.label}
                  </span>
                </button>
              );
            })}
      </div>
    </nav>
  );
};
