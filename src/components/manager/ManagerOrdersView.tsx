import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, ClipboardEdit, X } from 'lucide-react';
import { formatRupiah, ORDER_STATUS_FLOW } from '../../data/initialData';
import { Order, OrderStatus } from '../../types/gadisku';

interface ManagerOrdersViewProps {
  orders: Order[];
  isPhonePreview: boolean;
  onUpdateOrder: (updated: Order) => void;
}

const ALL_STATUSES: OrderStatus[] = [...ORDER_STATUS_FLOW, 'Dibatalkan'];
const STAFF_NAMES = ['Sari Wulandari', 'Dimas Pratama', 'Rina Puspita'];

export const ManagerOrdersView: React.FC<ManagerOrdersViewProps> = ({
  orders,
  isPhonePreview,
  onUpdateOrder,
}) => {
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [nextStatus, setNextStatus] = useState<OrderStatus>('Pesanan Baru');
  const [specAgreed, setSpecAgreed] = useState(false);
  const [capacityConfirmed, setCapacityConfirmed] = useState(false);
  const [paymentFulfilled, setPaymentFulfilled] = useState(false);
  const [pic, setPic] = useState('');
  const [backupPic, setBackupPic] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('Semua');

  const openEditor = (order: Order) => {
    setEditingOrder(order);
    setNextStatus(order.status);
    setSpecAgreed(order.specAgreed);
    setCapacityConfirmed(order.capacityConfirmed);
    setPaymentFulfilled(order.paymentFulfilled);
    setPic(order.pic);
    setBackupPic(order.backupPic);
    setErrorMsg('');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOrder) return;

    const requiresProductionChecks =
      nextStatus === 'Diproduksi' || nextStatus === 'Diserahkan' || nextStatus === 'Selesai';

    if (requiresProductionChecks && (!specAgreed || !capacityConfirmed || !paymentFulfilled)) {
      setErrorMsg(
        'Produksi hanya dapat dimulai setelah spesifikasi disepakati, kapasitas dikonfirmasi, dan syarat pembayaran terpenuhi.'
      );
      return;
    }

    onUpdateOrder({
      ...editingOrder,
      status: nextStatus,
      specAgreed,
      capacityConfirmed,
      paymentFulfilled,
      pic: pic || editingOrder.pic,
      backupPic: backupPic || editingOrder.backupPic,
    });
    setEditingOrder(null);
  };

  const filteredOrders =
    statusFilter === 'Semua' ? orders : orders.filter((o) => o.status === statusFilter);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-blue-800">Sisi Pengelola — Petugas Berwenang</p>
            <h1 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
              Daftar dan Status Pesanan
            </h1>
          </div>
          <span className="text-sm font-medium text-slate-700 tabular-nums">
            Total: {orders.length} pesanan
          </span>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">
          Alur: Pesanan Baru → Cek Kapasitas → Kirim Penawaran → Disepakati → Pembayaran Dicek → Diproduksi → Diserahkan → Selesai (atau Dibatalkan).
        </p>

        <div className="flex flex-wrap gap-2">
          {['Semua', 'Pesanan Baru', 'Cek Kapasitas', 'Disepakati', 'Diproduksi', 'Selesai', 'Dibatalkan'].map(
            (st) => {
              const active = statusFilter === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-blue-700 border-blue-700 text-white'
                      : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {st}
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* Orders List */}
      <div className={`grid gap-4 ${isPhonePreview ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
        {filteredOrders.map((order) => (
          <article
            key={order.id}
            className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                <span className="font-mono text-sm font-bold text-blue-800 tabular-nums">
                  {order.orderNumber}
                </span>
                <span
                  className={`text-sm font-semibold ${
                    order.status === 'Dibatalkan'
                      ? 'text-red-700'
                      : order.status === 'Selesai'
                      ? 'text-emerald-800'
                      : 'text-slate-900'
                  }`}
                >
                  Status: {order.status}
                </span>
              </div>

              <div>
                <h2 className="font-display font-bold text-lg text-slate-900">{order.buyerName}</h2>
                <p className="text-sm text-slate-700 mt-0.5">
                  {order.productName} ({order.quantity} unit)
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-700 pt-1">
                <div>
                  <dt className="text-slate-500">Perkiraan nilai</dt>
                  <dd className="font-semibold text-slate-900 tabular-nums">
                    {order.valueEstimate > 0 ? formatRupiah(order.valueEstimate) : 'Menunggu penawaran'}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Tenggat dibutuhkan</dt>
                  <dd className="font-semibold text-slate-900 tabular-nums">
                    {order.neededDate || 'Belum ditentukan'}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Asal pesanan</dt>
                  <dd className="font-medium text-slate-900">{order.source}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">PJ / Cadangan</dt>
                  <dd className="font-medium text-slate-900">
                    {order.pic} / {order.backupPic}
                  </dd>
                </div>
              </dl>

              <div className="pt-2 border-t border-slate-200 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-700">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${order.specAgreed ? 'text-emerald-700' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                  Spesifikasi: {order.specAgreed ? 'Disepakati' : 'Belum'}
                </span>
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${order.capacityConfirmed ? 'text-emerald-700' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                  Kapasitas: {order.capacityConfirmed ? 'Tersedia' : 'Belum dicek'}
                </span>
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${order.paymentFulfilled ? 'text-emerald-700' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                  Pembayaran: {order.paymentFulfilled ? 'Terpenuhi' : 'Belum'}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openEditor(order)}
              className="min-h-[44px] w-full px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
            >
              <ClipboardEdit className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Perbarui Status</span>
            </button>
          </article>
        ))}
      </div>

      {/* Modal / Sheet Perbarui Status */}
      {editingOrder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="update-order-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl border border-slate-200 p-6 max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-bold text-blue-800">{editingOrder.orderNumber}</p>
                <h2 id="update-order-title" className="font-display text-xl font-bold text-slate-900">
                  Perbarui Status Pesanan
                </h2>
                <p className="text-sm text-slate-600">{editingOrder.buyerName}</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingOrder(null)}
                aria-label="Tutup jendela pembaruan status"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-3.5 bg-red-50 border border-red-300 rounded-xl flex items-start gap-2 text-sm text-red-900"
              >
                <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-medium">{errorMsg}</p>
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label htmlFor="edit-order-status" className="block text-sm font-semibold text-slate-900 mb-1">
                  Status pesanan
                </label>
                <select
                  id="edit-order-status"
                  value={nextStatus}
                  onChange={(e) => {
                    setNextStatus(e.target.value as OrderStatus);
                    setErrorMsg('');
                  }}
                  className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-base text-slate-900"
                >
                  {ALL_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
                <legend className="text-sm font-semibold text-slate-900 px-1">
                  Syarat Sebelum Produksi Dimulai
                </legend>
                <label className="flex items-center gap-3 min-h-[44px] text-sm text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={specAgreed}
                    onChange={(e) => setSpecAgreed(e.target.checked)}
                    className="w-5 h-5 accent-blue-700"
                  />
                  <span>Spesifikasi pesanan dan harga sudah disepakati pembeli</span>
                </label>
                <label className="flex items-center gap-3 min-h-[44px] text-sm text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={capacityConfirmed}
                    onChange={(e) => setCapacityConfirmed(e.target.checked)}
                    className="w-5 h-5 accent-blue-700"
                  />
                  <span>Kapasitas produksi dan bahan sudah dikonfirmasi</span>
                </label>
                <label className="flex items-center gap-3 min-h-[44px] text-sm text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={paymentFulfilled}
                    onChange={(e) => setPaymentFulfilled(e.target.checked)}
                    className="w-5 h-5 accent-blue-700"
                  />
                  <span>Syarat pembayaran / uang muka sudah terpenuhi</span>
                </label>
              </fieldset>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="edit-pic" className="block text-sm font-semibold text-slate-900 mb-1">
                    Penanggung jawab
                  </label>
                  <select
                    id="edit-pic"
                    value={pic}
                    onChange={(e) => setPic(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                  >
                    {STAFF_NAMES.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="edit-backup" className="block text-sm font-semibold text-slate-900 mb-1">
                    Cadangan
                  </label>
                  <select
                    id="edit-backup"
                    value={backupPic}
                    onChange={(e) => setBackupPic(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                  >
                    {STAFF_NAMES.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingOrder(null)}
                  className="min-h-[44px] px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] flex-1 px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-xl"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
