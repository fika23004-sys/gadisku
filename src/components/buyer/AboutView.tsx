import React from 'react';
import { ArrowRight, Building2, Ear, MapPin, Shield } from 'lucide-react';

interface AboutViewProps {
  isPhonePreview: boolean;
}

export const AboutView: React.FC<AboutViewProps> = ({ isPhonePreview }) => {
  const pathway = [
    {
      step: 'Tahap 1',
      title: 'Kemandirian Dasar',
      desc: 'Pendampingan kebiasaan sehari-hari, komunikasi, dan kesiapan beraktivitas bersama kelompok.',
    },
    {
      step: 'Tahap 2',
      title: 'Keterampilan',
      desc: 'Latihan terarah membatik, menjahit tas dan busana, serta pengemasan produk sesuai standar mutu.',
    },
    {
      step: 'Tahap 3',
      title: 'Penyaluran Kerja',
      desc: 'Persiapan portofolio karya, uji kesiapan kerja, dan pendampingan seleksi mitra kerja inklusif.',
    },
    {
      step: 'Tahap 4',
      title: 'Bekerja atau Usaha Mandiri',
      desc: 'Peserta berkarya di unit usaha GADISku, mitra kerja, atau menerima royalti karya secara mandiri.',
    },
  ];

  const businessUnits = [
    'Unit Batik Cap & Pewarnaan Alami/Nila',
    'Unit Jahit Tas, Totebag, dan Aksesori Kain',
    'Unit Jahit Seragam & Busana Kerja',
    'Unit Pengemasan Hampers & Kartu Cerita',
  ];

  const verifiedImpact = [
    {
      label: 'Peserta penerima penghasilan atau royalti (Triwulan IV, data contoh)',
      value: '14 peserta',
    },
    {
      label: 'Peserta mencapai tujuan keterampilan (Triwulan IV, data contoh)',
      value: '16 peserta',
    },
    {
      label: 'Penyaluran kerja tahun berjalan yang masih diverifikasi ulang',
      value: 'Data sedang dihimpun',
    },
    {
      label: 'Survei kepuasan pembeli pasca-pengiriman',
      value: 'Data sedang dihimpun',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Profil dan Alamat */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <p className="text-sm font-semibold text-blue-800">Tentang dan Dampak</p>
            <h1 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
              Mengenal GADISku Go
            </h1>
          </div>
        </div>

        <p className="text-base text-slate-700 leading-relaxed">
          GADISku adalah ruang pembinaan dan unit usaha kreatif yang mendampingi peserta disabilitas mengembangkan keterampilan batik, jahit, serta kerajinan fungsional bernilai guna.
        </p>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3 text-sm text-slate-800">
          <MapPin className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold text-slate-900">Alamat Bengkel & Ruang Karya (Contoh)</p>
            <p className="mt-0.5">Jl. Karya Inklusi No. 18, Surabaya, Jawa Timur</p>
          </div>
        </div>

        <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-start gap-3 text-sm text-slate-800">
          <Shield className="w-5 h-5 text-blue-800 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong>Catatan Prototipe:</strong> Rancangan prototipe GADISku Go Inclusive Digital Market ini merupakan usulan kelompok untuk pengujian alur pengguna, bukan aplikasi resmi GADISku.
          </p>
        </div>
      </section>

      {/* Unit Usaha dan Pelatihan */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
          <h2 className="font-display text-xl font-bold text-slate-900">Unit Usaha dan Pelatihan</h2>
        </div>
        <div className={`grid gap-3 ${isPhonePreview ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
          {businessUnits.map((unit) => (
            <div
              key={unit}
              className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900"
            >
              {unit}
            </div>
          ))}
        </div>
      </section>

      {/* Jalur Pembinaan */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900">Jalur Pembinaan</h2>
        <div className={`grid gap-4 ${isPhonePreview ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'}`}>
          {pathway.map((item, idx) => (
            <div key={item.step} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-blue-800">
                <span>{item.step}</span>
                {idx < pathway.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-slate-500 hidden lg:block" aria-hidden="true" />
                )}
              </div>
              <h3 className="font-display font-semibold text-base text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dampak yang Sudah Diverifikasi */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Dampak yang Sudah Diverifikasi
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Angka dampak hanya ditampilkan setelah diperiksa pengelola. Indikator yang masih dikumpulkan ditulis secara terbuka.
          </p>
        </div>

        <div className={`grid gap-3 ${isPhonePreview ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
          {verifiedImpact.map((item) => (
            <div key={item.label} className="p-4 border border-slate-200 rounded-xl space-y-1">
              <p className="text-xs text-slate-600 leading-snug">{item.label}</p>
              <p
                className={`text-lg font-bold tabular-nums ${
                  item.value === 'Data sedang dihimpun' ? 'text-slate-700' : 'text-blue-800'
                }`}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Informasi Komunikasi yang Inklusif */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
        <div className="flex items-center gap-2">
          <Ear className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
          <h2 className="font-display text-xl font-bold text-slate-900">
            Komunikasi yang Inklusif
          </h2>
        </div>
        <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
          <li>
            Pemesanan dan pertanyaan dilayani dengan bahasa tertulis yang singkat dan jelas melalui WhatsApp atau formulir web.
          </li>
          <li>
            Peserta tidak diwajibkan mengoperasikan prototipe ini secara langsung; pilihan persetujuan dokumentasi disampaikan melalui pendampingan atau kartu bantu visual sesuai kebutuhan.
          </li>
          <li>
            Tersedia tombol <strong>Teks Besar</strong> di bagian atas halaman, serta teks alternatif pada setiap foto produk penting.
          </li>
        </ul>
      </section>
    </div>
  );
};
