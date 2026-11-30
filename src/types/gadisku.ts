export type AppRole = 'pembeli' | 'pengelola';

export type BuyerTab = 'beranda' | 'katalog' | 'paket' | 'pesan' | 'tentang';
export type ManagerTab = 'pesanan' | 'produk' | 'konten' | 'dampak' | 'pengaturan';

export type ProductCategory = 'Pakaian' | 'Tas dan Aksesori' | 'Rumah' | 'Paket';
export type NeedChoice = 'Seragam' | 'Suvenir' | 'Hampers' | 'Hadiah';
export type ProductAvailability = 'Tersedia' | 'Pre-Order' | 'Terbatas' | 'Nonaktif';

export interface ProductGalleryView {
  label: 'Depan' | 'Belakang' | 'Detail';
  image: string;
  alt: string;
  caption: string;
  zoomHint?: 'normal' | 'back' | 'detail';
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  availabilityStatus: ProductAvailability;
  active: boolean;
  image: string;
  altText: string;
  galleryViews: ProductGalleryView[];
  updatedAt: string;
  lastCheckedAt: string;
  size: string;
  material: string;
  care: string;
  variants: string[];
  story: string;
  productionTime: string;
  orderTerms: string;
  howToOrder: string;
  socialContribution: string;
  onlineStoreChecked: boolean;
  onlineStoreActive: boolean;
  onlineStoreUrl: string;
  needTags: NeedChoice[];
  featured?: boolean;
}

export interface InstitutionalPackage {
  id: string;
  name: string;
  subtitle: string;
  contents: string[];
  minOrder: string;
  leadTime: string;
  needTag: NeedChoice;
  image: string;
  altText: string;
}

export type OrderStatus =
  | 'Pesanan Baru'
  | 'Cek Kapasitas'
  | 'Kirim Penawaran'
  | 'Disepakati'
  | 'Pembayaran Dicek'
  | 'Diproduksi'
  | 'Diserahkan'
  | 'Selesai'
  | 'Dibatalkan';

export interface Order {
  id: string;
  orderNumber: string;
  buyerName: string;
  contact: string;
  productName: string;
  quantity: number;
  size: string;
  variant: string;
  budgetNotes: string;
  neededDate: string;
  region: string;
  source: string;
  notes: string;
  valueEstimate: number;
  status: OrderStatus;
  pic: string;
  backupPic: string;
  capacityConfirmed: boolean;
  specAgreed: boolean;
  paymentFulfilled: boolean;
  createdAt: string;
  isDigitalChannel: boolean;
}

export interface OrderFormDraft {
  buyerName: string;
  contact: string;
  productName: string;
  quantity: number;
  size: string;
  variant: string;
  budgetNotes: string;
  neededDate: string;
  region: string;
  source: string;
  notes: string;
}

export type ContentStatus =
  | 'Draf'
  | 'Perlu Pemeriksaan'
  | 'Siap Terbit'
  | 'Diterbitkan'
  | 'Persetujuan Dicabut'
  | 'Menolak Dokumentasi';

export interface ConsentScopes {
  wajah: boolean;
  suara: boolean;
  nama: boolean;
  cerita: boolean;
  kegiatan: boolean;
  karya: boolean;
}

export interface ContentConsentItem {
  id: string;
  title: string;
  channel: string;
  schedule: string;
  pic: string;
  status: ContentStatus;
  identifiableCheckDone: boolean;
  narrativeCheckDone: boolean;
  refusesDocumentation: boolean;
  consentScopes: ConsentScopes;
  explanationMethod: string;
  consentGiver: string;
  validUntil: string;
  narrativeSummary: string;
  mediaTranscript: string;
}

export interface ImpactPeriodData {
  id: string;
  label: string;
  // Bisnis dan pemasaran
  inquiries: number;
  digitalOrders: number;
  totalOrders: number;
  convertingBuyers: number;
  socialInteractions: number;
  revenue: number | null;
  cost: number | null;
  repeatOrders: number | null;
  // Sosial
  earningParticipants: number | null;
  skillGoalParticipants: number | null;
  jobSelectionParticipants: number | null;
  jobAcceptedParticipants: number | null;
  jobRetainedParticipants: number | null;
  // Inklusivitas dan keberlanjutan
  accommodationsMet: number | null;
  accommodationsTotal: number | null;
}

export interface OfficerAccess {
  id: string;
  name: string;
  roleTitle: string;
  backupName: string;
  permissions: string[];
  active: boolean;
  lastVerified: string;
}

export interface TwoFactorChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}
