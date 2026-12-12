import { useMemo, useState } from 'react'
import { MapPin, Maximize2, X, Building2, Video, CheckCircle2 } from 'lucide-react'
import {
  BRAND_ASSETS,
  COMPANY_PROFILE_CLIENTS,
  VERIFIED_CLIENTS,
  type ClientDocumentation,
} from '../data/companyData'
import { Reveal } from './Reveal'

const REGION_FILTERS = ['All', 'Jawa Barat', 'Jakarta & Bali', 'Jawa Timur & Luar Jawa'] as const

export function ImpactSection() {
  const [regionFilter, setRegionFilter] = useState<(typeof REGION_FILTERS)[number]>('All')
  const [lightboxClient, setLightboxClient] = useState<ClientDocumentation | null>(null)

  const filteredClients = useMemo(() => {
    if (regionFilter === 'All') return VERIFIED_CLIENTS
    if (regionFilter === 'Jawa Barat') {
      return VERIFIED_CLIENTS.filter((c) => c.province === 'Jawa Barat')
    }
    if (regionFilter === 'Jakarta & Bali') {
      return VERIFIED_CLIENTS.filter(
        (c) => c.province === 'DKI Jakarta' || c.province === 'Bali'
      )
    }
    return VERIFIED_CLIENTS.filter(
      (c) =>
        c.province !== 'Jawa Barat' &&
        c.province !== 'DKI Jakarta' &&
        c.province !== 'Bali'
    )
  }, [regionFilter])

  return (
    <section id="impact" className="bg-[#F4F6F8] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#258FC3]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#258FC3]">
                Our Impact &amp; Clients
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-[#30366F] sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
                Growing Together, Creating Real Impact.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Lebih dari 1,500 pelanggan konsultasi dan 1,300 peserta pelatihan telah bergabung.
                Berikut dokumentasi nyata legalitas klien dari Bandung hingga Jayapura serta
                rekaman pelatihan HR Cerita Academy.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {REGION_FILTERS.map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setRegionFilter(region)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    regionFilter === region
                      ? 'bg-[#30366F] text-white shadow-xs'
                      : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-[#30366F]'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Verified Client Documentation Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredClients.map((client, idx) => (
            <Reveal key={client.id} delay={Math.min(idx * 0.03, 0.25)}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-md">
                <button
                  type="button"
                  onClick={() => setLightboxClient(client)}
                  className="relative aspect-[9/14] w-full overflow-hidden bg-slate-100 text-left"
                  aria-label={`Lihat dokumentasi ${client.companyName}`}
                >
                  <img
                    src={client.image}
                    alt={`${client.companyName} - ${client.location}, ${client.province}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#20243A]/75 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#30366F] opacity-0 shadow-sm transition group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <span className="inline-block rounded-md bg-[#258FC3]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#258FC3]">
                      {client.serviceTag}
                    </span>
                    <h3 className="mt-2 text-sm font-bold text-[#30366F] leading-snug">
                      {client.companyName}
                    </h3>
                  </div>
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#24B8B5]" />
                    <span>
                      {client.location}, {client.province}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Verified Company Profile Client Directory (22 Companies from Compro PDF) */}
        <Reveal delay={0.08}>
          <div className="mt-14 rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5 text-[#30366F]">
                <Building2 className="h-5 w-5 text-[#258FC3]" />
                <h3 className="text-lg font-bold">Daftar Klien Korporasi &amp; UMKM</h3>
              </div>
              <span className="text-xs font-semibold text-[#258FC3]">
                Terdaftar pada Company Profile Resmi
              </span>
            </div>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {COMPANY_PROFILE_CLIENTS.map((name) => (
                <div
                  key={name}
                  className="flex items-center gap-2 rounded-xl bg-[#F4F6F8] px-3.5 py-2.5 text-xs font-semibold text-[#30366F] ring-1 ring-slate-200/70"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#24B8B5]" />
                  <span className="truncate">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Real HR Activity Documentation Videos */}
        <Reveal delay={0.1}>
          <div className="mt-8 rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <Video className="h-5 w-5 text-[#258FC3]" />
                <h3 className="text-lg font-bold text-[#30366F]">
                  Dokumentasi Kegiatan Pelatihan SDM (Cerita Academy)
                </h3>
              </div>
              <span className="text-xs font-medium text-slate-500">
                Rekaman langsung sesi kelas &amp; praktik HR
              </span>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {BRAND_ASSETS.hrVideos.map((vid) => (
                <div
                  key={vid.id}
                  className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F4F6F8]"
                >
                  <div className="aspect-video bg-[#20243A]">
                    <video
                      src={vid.src}
                      controls
                      muted
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#258FC3]">
                      {vid.unit}
                    </span>
                    <h4 className="mt-1 text-sm font-bold text-[#30366F]">{vid.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{vid.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Lightbox Modal */}
      {lightboxClient && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#20243A]/85 p-4 backdrop-blur-xs"
          onClick={() => setLightboxClient(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-lg w-full overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxClient(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-[#30366F] shadow-md hover:bg-white"
              aria-label="Close documentation preview"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxClient.image}
              alt={lightboxClient.companyName}
              className="max-h-[72vh] w-full object-contain bg-slate-900"
            />
            <div className="p-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#258FC3]">
                {lightboxClient.serviceTag}
              </span>
              <h4 className="mt-1 text-lg font-extrabold text-[#30366F]">
                {lightboxClient.companyName}
              </h4>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                <MapPin className="h-4 w-4 text-[#24B8B5]" />
                {lightboxClient.location}, {lightboxClient.province}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
