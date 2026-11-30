import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, FilePlus2, ShieldAlert, ShieldCheck, X } from 'lucide-react';
import { ConsentScopes, ContentConsentItem } from '../../types/gadisku';

interface ManagerContentViewProps {
  items: ContentConsentItem[];
  isPhonePreview: boolean;
  onSaveItem: (item: ContentConsentItem, isNew: boolean) => void;
}

const SCOPE_LABELS: { key: keyof ConsentScopes; label: string }[] = [
  { key: 'wajah', label: 'Wajah' },
  { key: 'suara', label: 'Suara' },
  { key: 'nama', label: 'Nama' },
  { key: 'cerita', label: 'Cerita' },
  { key: 'kegiatan', label: 'Kegiatan' },
  { key: 'karya', label: 'Karya yang dapat mengidentifikasi peserta' },
];

export const ManagerContentView: React.FC<ManagerContentViewProps> = ({
  items,
  isPhonePreview,
  onSaveItem,
}) => {
  const [editing, setEditing] = useState<ContentConsentItem | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [feedbackError, setFeedbackError] = useState('');

  const openNewDraft = () => {
    setIsNew(true);
    setFeedbackError('');
    setEditing({
      id: `cnt-${Date.now()}`,
      title: '',
      channel: 'Instagram & Katalog Web',
      schedule: '2 Desember 2026',
      pic: 'Rina Puspita',
      status: 'Draf',
      identifiableCheckDone: false,
      narrativeCheckDone: false,
      refusesDocumentation: false,
      consentScopes: {
        wajah: false,
        suara: false,
        nama: false,
        cerita: false,
        kegiatan: false,
        karya: true,
      },
      explanationMethod: '',
      consentGiver: '',
      validUntil: '31 Desember 2026',
      narrativeSummary: '',
      mediaTranscript: '',
    });
  };

  const openEdit = (item: ContentConsentItem) => {
    setIsNew(false);
    setFeedbackError('');
    setEditing({ ...item, consentScopes: { ...item.consentScopes } });
  };

  const handleToggleRefuse = (refuse: boolean) => {
    if (!editing) return;
    setFeedbackError('');
    if (refuse) {
      setEditing({
        ...editing,
        refusesDocumentation: true,
        status: 'Menolak Dokumentasi',
        consentScopes: {
          wajah: false,
          suara: false,
          nama: false,
          cerita: false,
          kegiatan: false,
          karya: false,
        },
      });
    } else {
      setEditing({
        ...editing,
        refusesDocumentation: false,
        status: 'Draf',
      });
    }
  };

  const handleSaveDraft = () => {
    if (!editing) return;
    if (!editing.title.trim()) {
      setFeedbackError('Judul konten wajib diisi sebelum disimpan.');
      return;
    }
    const nextStatus = editing.refusesDocumentation
      ? 'Menolak Dokumentasi'
      : editing.status === 'Persetujuan Dicabut'
      ? 'Persetujuan Dicabut'
      : editing.identifiableCheckDone && editing.narrativeCheckDone
      ? editing.status === 'Diterbitkan'
        ? 'Diterbitkan'
        : 'Siap Terbit'
      : 'Draf';

    onSaveItem({ ...editing, status: nextStatus }, isNew);
    setEditing(null);
  };

  const handlePublish = () => {
    if (!editing) return;
    if (!editing.title.trim()) {
      setFeedbackError('Judul konten wajib diisi.');
      return;
    }
    if (editing.refusesDocumentation) {
      setFeedbackError(
        'Konten tidak boleh diterbitkan karena peserta memilih "Tidak bersedia didokumentasikan".'
      );
      return;
    }
    if (editing.status === 'Persetujuan Dicabut') {
      setFeedbackError(
        'Persetujuan konten ini telah dicabut. Konten tidak dapat diterbitkan.'
      );
      return;
    }
    if (!editing.identifiableCheckDone) {
      setFeedbackError(
        'Periksa terlebih dahulu apakah ada peserta yang dapat dikenali sebelum menerbitkan.'
      );
      return;
    }
    const hasAnyScope = Object.values(editing.consentScopes).some(Boolean);
    if (!hasAnyScope || !editing.consentGiver.trim()) {
      setFeedbackError(
        'Minimal satu cakupan izin dan nama pemberi persetujuan harus tercatat sebelum terbit.'
      );
      return;
    }
    if (!editing.narrativeCheckDone) {
      setFeedbackError(
        'Centang pemeriksaan wajib bahwa konten menonjolkan karya, bukan rasa kasihan.'
      );
      return;
    }

    onSaveItem({ ...editing, status: 'Diterbitkan' }, isNew);
    setEditing(null);
  };

  const handleRevokeConsent = () => {
    if (!editing) return;
    const revoked: ContentConsentItem = {
      ...editing,
      status: 'Persetujuan Dicabut',
      consentScopes: {
        wajah: false,
        suara: false,
        nama: false,
        cerita: false,
        kegiatan: false,
        karya: false,
      },
    };
    onSaveItem(revoked, isNew);
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-blue-800">Sisi Pengelola — Privasi Peserta</p>
            <h1 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
              Konten dan Persetujuan Dokumentasi
            </h1>
          </div>
          <button
            type="button"
            onClick={openNewDraft}
            className="min-h-[44px] px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-xl inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <FilePlus2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Buat Draf Konten</span>
          </button>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">
          Alur: Buat Draf → Periksa Peserta yang Dapat Dikenali → Cek Persetujuan → Periksa Narasi → Terbitkan. Penolakan atau pencabutan persetujuan menghentikan penerbitan.
        </p>
      </div>

      <div className={`grid gap-4 ${isPhonePreview ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
        {items.map((item) => {
          const activeScopes = SCOPE_LABELS.filter((s) => item.consentScopes[s.key]).map(
            (s) => s.label
          );
          const blocked =
            item.refusesDocumentation || item.status === 'Persetujuan Dicabut';

          return (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 text-xs">
                  <span className="text-slate-600">
                    {item.channel} · {item.schedule}
                  </span>
                  <span
                    className={`font-bold inline-flex items-center gap-1 ${
                      blocked
                        ? 'text-red-800'
                        : item.status === 'Diterbitkan'
                        ? 'text-emerald-800'
                        : 'text-blue-800'
                    }`}
                  >
                    {blocked ? (
                      <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>Status: {item.status}</span>
                  </span>
                </div>

                <h2 className="font-display font-bold text-lg text-slate-900">{item.title}</h2>
                <p className="text-sm text-slate-700 leading-relaxed">{item.narrativeSummary}</p>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 space-y-1.5">
                  <p>
                    <strong>Penanggung jawab:</strong> {item.pic}
                  </p>
                  <p>
                    <strong>Pemberi persetujuan:</strong> {item.consentGiver || 'Belum diisi'}
                  </p>
                  <p>
                    <strong>Masa berlaku:</strong> {item.validUntil || '-'}
                  </p>
                  <p>
                    <strong>Cakupan izin:</strong>{' '}
                    {item.refusesDocumentation
                      ? 'Tidak bersedia didokumentasikan'
                      : activeScopes.length > 0
                      ? activeScopes.join(', ')
                      : 'Belum ada izin aktif'}
                  </p>
                  <p>
                    <strong>Pemeriksaan narasi (menonjolkan karya, bukan rasa kasihan):</strong>{' '}
                    {item.narrativeCheckDone ? 'Sudah diperiksa' : 'Belum diperiksa'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openEdit(item)}
                className="min-h-[44px] w-full px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-xl transition-colors"
              >
                Periksa & Kelola Izin
              </button>
            </article>
          );
        })}
      </div>

      {/* Modal Kelola Konten & Izin */}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="consent-modal-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="bg-white w-full sm:max-w-2xl rounded-t-3xl sm:rounded-2xl border border-slate-200 p-6 max-h-[92vh] overflow-y-auto space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-blue-800">Alur Persetujuan Konten</p>
                <h2 id="consent-modal-title" className="font-display text-xl font-bold text-slate-900">
                  {isNew ? 'Buat Draf Konten Baru' : 'Pemeriksaan Konten & Persetujuan'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Tutup jendela persetujuan konten"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {feedbackError && (
              <div
                role="alert"
                className="p-3.5 bg-red-50 border border-red-300 rounded-xl flex items-start gap-2 text-sm text-red-900"
              >
                <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-medium">{feedbackError}</p>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label htmlFor="cnt-title" className="block text-sm font-semibold text-slate-900 mb-1">
                  Judul konten *
                </label>
                <input
                  id="cnt-title"
                  type="text"
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-base text-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="cnt-channel" className="block text-sm font-semibold text-slate-900 mb-1">
                    Kanal
                  </label>
                  <input
                    id="cnt-channel"
                    type="text"
                    value={editing.channel}
                    onChange={(e) => setEditing({ ...editing, channel: e.target.value })}
                    className="w-full min-h-[44px] px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="cnt-schedule" className="block text-sm font-semibold text-slate-900 mb-1">
                    Jadwal
                  </label>
                  <input
                    id="cnt-schedule"
                    type="text"
                    value={editing.schedule}
                    onChange={(e) => setEditing({ ...editing, schedule: e.target.value })}
                    className="w-full min-h-[44px] px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="cnt-pic" className="block text-sm font-semibold text-slate-900 mb-1">
                    Penanggung jawab
                  </label>
                  <input
                    id="cnt-pic"
                    type="text"
                    value={editing.pic}
                    onChange={(e) => setEditing({ ...editing, pic: e.target.value })}
                    className="w-full min-h-[44px] px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                  />
                </div>
              </div>

              {/* Pilihan Menolak Dokumentasi */}
              <div className="p-3.5 bg-red-50/70 border border-red-200 rounded-xl">
                <label className="flex items-center gap-3 min-h-[44px] text-sm font-semibold text-red-900 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.refusesDocumentation}
                    onChange={(e) => handleToggleRefuse(e.target.checked)}
                    className="w-5 h-5 accent-red-700"
                  />
                  <span>Tidak bersedia didokumentasikan (penolakan peserta wajib dihormati)</span>
                </label>
              </div>

              {/* Pilihan Izin Terpisah */}
              <fieldset
                disabled={editing.refusesDocumentation}
                className={`p-4 border border-slate-200 rounded-xl space-y-2 ${
                  editing.refusesDocumentation ? 'bg-slate-100 opacity-60' : 'bg-slate-50'
                }`}
              >
                <legend className="text-sm font-semibold text-slate-900 px-1">
                  Pilihan Izin Terpisah (Cakupan Persetujuan)
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {SCOPE_LABELS.map((scope) => (
                    <label
                      key={scope.key}
                      className="flex items-center gap-2.5 min-h-[40px] text-sm text-slate-800 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={editing.consentScopes[scope.key]}
                        onChange={(e) =>
                          setEditing({
                            ...editing,
                            consentScopes: {
                              ...editing.consentScopes,
                              [scope.key]: e.target.checked,
                            },
                          })
                        }
                        className="w-4 h-4 accent-blue-700"
                      />
                      <span>{scope.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cnt-giver" className="block text-sm font-semibold text-slate-900 mb-1">
                    Pemberi persetujuan
                  </label>
                  <input
                    id="cnt-giver"
                    type="text"
                    value={editing.consentGiver}
                    onChange={(e) => setEditing({ ...editing, consentGiver: e.target.value })}
                    placeholder="Nama peserta / pendamping sesuai dukungan"
                    className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="cnt-valid" className="block text-sm font-semibold text-slate-900 mb-1">
                    Masa berlaku izin
                  </label>
                  <input
                    id="cnt-valid"
                    type="text"
                    value={editing.validUntil}
                    onChange={(e) => setEditing({ ...editing, validUntil: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cnt-method" className="block text-sm font-semibold text-slate-900 mb-1">
                  Cara penjelasan persetujuan
                </label>
                <input
                  id="cnt-method"
                  type="text"
                  value={editing.explanationMethod}
                  onChange={(e) => setEditing({ ...editing, explanationMethod: e.target.value })}
                  placeholder="Contoh: Kartu bantu bergambar dan penjelasan lisan sederhana"
                  className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                />
              </div>

              <div>
                <label htmlFor="cnt-narrative" className="block text-sm font-semibold text-slate-900 mb-1">
                  Ringkasan narasi & teks media (caption/subtitle)
                </label>
                <textarea
                  id="cnt-narrative"
                  rows={2}
                  value={editing.narrativeSummary}
                  onChange={(e) => setEditing({ ...editing, narrativeSummary: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                />
              </div>

              {/* Wajib Pemeriksaan */}
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl space-y-2">
                <p className="text-sm font-semibold text-slate-900">Daftar Periksa Wajib Sebelum Terbit</p>
                <label className="flex items-center gap-2.5 min-h-[40px] text-sm text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.identifiableCheckDone}
                    onChange={(e) =>
                      setEditing({ ...editing, identifiableCheckDone: e.target.checked })
                    }
                    className="w-4 h-4 accent-blue-700"
                  />
                  <span>Sudah memeriksa peserta yang dapat dikenali di foto/video/teks</span>
                </label>
                <label className="flex items-center gap-2.5 min-h-[40px] text-sm text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.narrativeCheckDone}
                    onChange={(e) =>
                      setEditing({ ...editing, narrativeCheckDone: e.target.checked })
                    }
                    className="w-4 h-4 accent-blue-700"
                  />
                  <span>Konten menonjolkan karya dan keterampilan, bukan rasa kasihan</span>
                </label>
              </div>

              {/* Action Buttons: Simpan, Terbitkan, Cabut Persetujuan */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="min-h-[44px] px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm rounded-xl"
                >
                  Simpan
                </button>
                <button
                  type="button"
                  onClick={handlePublish}
                  className="min-h-[44px] flex-1 px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm rounded-xl inline-flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Terbitkan</span>
                </button>
                {!isNew && (
                  <button
                    type="button"
                    onClick={handleRevokeConsent}
                    className="min-h-[44px] px-4 py-2.5 bg-white border border-red-400 hover:bg-red-50 text-red-800 font-semibold text-sm rounded-xl"
                  >
                    Cabut Persetujuan
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
