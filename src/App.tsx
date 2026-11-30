import React, { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { AccessibilityToolbar } from './components/AccessibilityToolbar';
import { BottomTabBar } from './components/BottomTabBar';
import { HeaderBar } from './components/HeaderBar';
import { AboutView } from './components/buyer/AboutView';
import { CatalogView } from './components/buyer/CatalogView';
import { HomeView } from './components/buyer/HomeView';
import { OrderFormView } from './components/buyer/OrderFormView';
import { PackagesView } from './components/buyer/PackagesView';
import { ProductDetailView } from './components/buyer/ProductDetailView';
import { ManagerContentView } from './components/manager/ManagerContentView';
import { ManagerImpactView } from './components/manager/ManagerImpactView';
import { ManagerOrdersView } from './components/manager/ManagerOrdersView';
import { ManagerProductsView } from './components/manager/ManagerProductsView';
import { ManagerSettingsView } from './components/manager/ManagerSettingsView';
import {
  INITIAL_2FA_CHECKLIST,
  INITIAL_CONTENT_ITEMS,
  INITIAL_OFFICERS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
} from './data/initialData';
import {
  AppRole,
  BuyerTab,
  ContentConsentItem,
  InstitutionalPackage,
  ManagerTab,
  NeedChoice,
  OfficerAccess,
  Order,
  OrderFormDraft,
  Product,
  ProductCategory,
  TwoFactorChecklistItem,
} from './types/gadisku';

export default function App() {
  const [role, setRole] = useState<AppRole>('pembeli');
  const [buyerTab, setBuyerTab] = useState<BuyerTab>('beranda');
  const [managerTab, setManagerTab] = useState<ManagerTab>('pesanan');
  const [largeText, setLargeText] = useState(false);
  const [isPhonePreview, setIsPhonePreview] = useState(false);
  const [showManagerConfirm, setShowManagerConfirm] = useState(false);

  // Shared prototype state (sample data)
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [contentItems, setContentItems] = useState<ContentConsentItem[]>(INITIAL_CONTENT_ITEMS);
  const [officers, setOfficers] = useState<OfficerAccess[]>(INITIAL_OFFICERS);
  const [checklist, setChecklist] = useState<TwoFactorChecklistItem[]>(INITIAL_2FA_CHECKLIST);

  // Buyer navigation & filter state
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [catalogSearch, setCatalogSearch] = useState('');
  const [catalogCategory, setCatalogCategory] = useState<ProductCategory | 'Semua'>('Semua');
  const [catalogNeedFilter, setCatalogNeedFilter] = useState<NeedChoice | null>(null);

  const [orderDraft, setOrderDraft] = useState<OrderFormDraft>({
    buyerName: '',
    contact: '',
    productName: INITIAL_PRODUCTS[0].name,
    quantity: 1,
    size: '',
    variant: '',
    budgetNotes: '',
    neededDate: '',
    region: '',
    source: 'Website / Katalog',
    notes: '',
  });

  useEffect(() => {
    const root = document.documentElement;
    if (largeText) {
      root.classList.add('text-scale-large');
    } else {
      root.classList.remove('text-scale-large');
    }
  }, [largeText]);

  const handleRequestRoleChange = (nextRole: AppRole) => {
    if (nextRole === 'pengelola' && role !== 'pengelola') {
      setShowManagerConfirm(true);
    } else {
      setRole(nextRole);
      setSelectedProductId(null);
    }
  };

  const handleSelectBuyerTab = (tab: BuyerTab) => {
    setBuyerTab(tab);
    if (tab !== 'katalog') {
      setSelectedProductId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectManagerTab = (tab: ManagerTab) => {
    setManagerTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectNeed = (need: NeedChoice) => {
    if (need === 'Hampers' || need === 'Seragam') {
      setBuyerTab('paket');
    } else {
      setCatalogCategory('Semua');
      setCatalogSearch('');
      setCatalogNeedFilter(need);
      setSelectedProductId(null);
      setBuyerTab('katalog');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProductDetail = (productId: string) => {
    setSelectedProductId(productId);
    setBuyerTab('katalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderProduct = (product: Product, chosenVariant: string) => {
    setOrderDraft((prev) => ({
      ...prev,
      productName: product.name,
      variant: chosenVariant || product.variants[0] || '',
      quantity: 1,
    }));
    setSelectedProductId(null);
    setBuyerTab('pesan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestPackageQuote = (pkg: InstitutionalPackage) => {
    setOrderDraft((prev) => ({
      ...prev,
      productName: `${pkg.name} (Paket Instansi)`,
      quantity: 10,
      budgetNotes: `Permintaan penawaran ${pkg.name}`,
    }));
    setBuyerTab('pesan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitSimulatedOrder = (draft: OrderFormDraft): string => {
    const nextNum = `GDK-2026-0${44 + orders.length}`;
    const matchedProduct = products.find((p) => p.name === draft.productName);
    const estimate = matchedProduct ? matchedProduct.price * draft.quantity : 0;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: nextNum,
      buyerName: draft.buyerName.trim(),
      contact: draft.contact.trim(),
      productName: draft.productName,
      quantity: draft.quantity,
      size: draft.size || '-',
      variant: draft.variant || '-',
      budgetNotes: draft.budgetNotes || '-',
      neededDate: draft.neededDate || 'Belum ditentukan',
      region: draft.region || '-',
      source: draft.source || 'Website / Katalog',
      notes: draft.notes || '-',
      valueEstimate: estimate,
      status: 'Pesanan Baru',
      pic: 'Sari Wulandari',
      backupPic: 'Dimas Pratama',
      capacityConfirmed: false,
      specAgreed: false,
      paymentFulfilled: false,
      createdAt: '30 November 2026',
      isDigitalChannel: true,
    };

    setOrders((prev) => [newOrder, ...prev]);
    return nextNum;
  };

  const handleUpdateOrder = (updated: Order) => {
    setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
  };

  const handleSaveProduct = (product: Product, isNew: boolean) => {
    if (isNew) {
      setProducts((prev) => [product, ...prev]);
    } else {
      setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
    }
  };

  const handleToggleProductActive = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? {
              ...p,
              active: !p.active,
              availabilityStatus: !p.active ? 'Tersedia' : 'Nonaktif',
              lastCheckedAt: '30 November 2026',
            }
          : p
      )
    );
  };

  const handleSaveContentItem = (item: ContentConsentItem, isNew: boolean) => {
    if (isNew) {
      setContentItems((prev) => [item, ...prev]);
    } else {
      setContentItems((prev) => prev.map((c) => (c.id === item.id ? item : c)));
    }
  };

  const handleToggleOfficerAccess = (officerId: string) => {
    setOfficers((prev) =>
      prev.map((o) =>
        o.id === officerId
          ? { ...o, active: !o.active, lastVerified: '30 November 2026' }
          : o
      )
    );
  };

  const handleToggleChecklistItem = (itemId: string) => {
    setChecklist((prev) =>
      prev.map((c) => (c.id === itemId ? { ...c, checked: !c.checked } : c))
    );
  };

  const selectedProduct = selectedProductId
    ? products.find((p) => p.id === selectedProductId) || null
    : null;

  const renderBuyerContent = () => {
    if (buyerTab === 'katalog' && selectedProduct) {
      return (
        <ProductDetailView
          product={selectedProduct}
          isPhonePreview={isPhonePreview}
          onBack={() => setSelectedProductId(null)}
          onOrderProduct={handleOrderProduct}
        />
      );
    }

    switch (buyerTab) {
      case 'beranda':
        return (
          <HomeView
            products={products}
            isPhonePreview={isPhonePreview}
            onGoToCatalog={() => handleSelectBuyerTab('katalog')}
            onSelectNeed={handleSelectNeed}
            onSelectProduct={handleOpenProductDetail}
          />
        );
      case 'katalog':
        return (
          <CatalogView
            products={products}
            searchQuery={catalogSearch}
            selectedCategory={catalogCategory}
            selectedNeedFilter={catalogNeedFilter}
            isPhonePreview={isPhonePreview}
            onSearchChange={setCatalogSearch}
            onSelectCategory={setCatalogCategory}
            onClearNeedFilter={() => setCatalogNeedFilter(null)}
            onSelectProduct={handleOpenProductDetail}
            onContactManager={() => handleSelectBuyerTab('pesan')}
          />
        );
      case 'paket':
        return (
          <PackagesView
            isPhonePreview={isPhonePreview}
            onRequestQuote={handleRequestPackageQuote}
          />
        );
      case 'pesan':
        return (
          <OrderFormView
            products={products}
            initialDraft={orderDraft}
            onUpdateDraft={setOrderDraft}
            onSubmitSimulatedOrder={handleSubmitSimulatedOrder}
          />
        );
      case 'tentang':
        return <AboutView isPhonePreview={isPhonePreview} />;
    }
  };

  const renderManagerContent = () => {
    switch (managerTab) {
      case 'pesanan':
        return (
          <ManagerOrdersView
            orders={orders}
            isPhonePreview={isPhonePreview}
            onUpdateOrder={handleUpdateOrder}
          />
        );
      case 'produk':
        return (
          <ManagerProductsView
            products={products}
            isPhonePreview={isPhonePreview}
            onSaveProduct={handleSaveProduct}
            onToggleActive={handleToggleProductActive}
          />
        );
      case 'konten':
        return (
          <ManagerContentView
            items={contentItems}
            isPhonePreview={isPhonePreview}
            onSaveItem={handleSaveContentItem}
          />
        );
      case 'dampak':
        return (
          <ManagerImpactView
            products={products}
            contentItems={contentItems}
            officers={officers}
            isPhonePreview={isPhonePreview}
          />
        );
      case 'pengaturan':
        return (
          <ManagerSettingsView
            officers={officers}
            checklist={checklist}
            isPhonePreview={isPhonePreview}
            onToggleOfficerAccess={handleToggleOfficerAccess}
            onToggleChecklistItem={handleToggleChecklistItem}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Workspace Role & Accessibility Bar */}
      <AccessibilityToolbar
        role={role}
        onRequestRoleChange={handleRequestRoleChange}
        largeText={largeText}
        onToggleLargeText={() => setLargeText((prev) => !prev)}
        isPhonePreview={isPhonePreview}
        onTogglePhonePreview={() => setIsPhonePreview((prev) => !prev)}
      />

      {/* Responsive Frame: Full Desktop/Mobile OR 390px Phone Screen Preview */}
      <div
        className={`flex-1 flex flex-col ${
          isPhonePreview
            ? 'mx-auto w-full max-w-[390px] my-6 bg-slate-50 border border-slate-300 rounded-3xl shadow-lg overflow-hidden'
            : 'w-full'
        }`}
      >
        <HeaderBar
          role={role}
          buyerTab={buyerTab}
          managerTab={managerTab}
          onSelectBuyerTab={handleSelectBuyerTab}
          onSelectManagerTab={handleSelectManagerTab}
          isPhonePreview={isPhonePreview}
        />

        <main
          className={`flex-1 w-full mx-auto px-4 sm:px-6 py-6 ${
            isPhonePreview ? 'pb-8' : 'max-w-6xl pb-24 md:pb-12'
          }`}
        >
          {role === 'pembeli' ? renderBuyerContent() : renderManagerContent()}
        </main>

        {/* Quiet Footer */}
        <footer
          className={`border-t border-slate-200 bg-white px-4 sm:px-6 py-5 text-xs text-slate-600 ${
            isPhonePreview ? '' : 'mb-16 md:mb-0'
          }`}
        >
          <div className={`mx-auto flex flex-wrap items-center justify-between gap-2 ${isPhonePreview ? '' : 'max-w-6xl'}`}>
            <p className="font-medium text-slate-800">
              GADISku Go Inclusive Digital Market — Prototipe Pengujian Kelompok (Data Contoh)
            </p>
            <p>Bukan aplikasi resmi GADISku.</p>
          </div>
        </footer>

        <BottomTabBar
          role={role}
          buyerTab={buyerTab}
          managerTab={managerTab}
          onSelectBuyerTab={handleSelectBuyerTab}
          onSelectManagerTab={handleSelectManagerTab}
          isPhonePreview={isPhonePreview}
        />
      </div>

      {/* Authorized Officer Confirmation Modal before entering Sisi Pengelola */}
      {showManagerConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="officer-confirm-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white max-w-md w-full rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 id="officer-confirm-title" className="font-display text-lg font-bold text-slate-900">
                  Masuk ke Sisi Pengelola
                </h2>
                <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                  Sisi Pengelola hanya untuk petugas yang berwenang. Prototipe ini menggunakan data contoh tanpa menyimpan kata sandi atau kode OTP.
                </p>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowManagerConfirm(false)}
                className="min-h-[44px] flex-1 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm rounded-xl"
              >
                Kembali
              </button>
              <button
                type="button"
                onClick={() => {
                  setRole('pengelola');
                  setShowManagerConfirm(false);
                }}
                className="min-h-[44px] flex-1 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-xl"
              >
                Lanjut sebagai Petugas
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
