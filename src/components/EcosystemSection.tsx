import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  X,
  PlayCircle,
  Building,
  Scissors,
  GraduationCap,
  Sparkles,
  MessageCircle,
} from 'lucide-react'
import {
  BRAND_ASSETS,
  BUSINESS_UNITS,
  CONTACT_INFO,
  ECOSYSTEM_SYNERGY,
  VERIFIED_CLIENTS,
  type BusinessUnit,
} from '../data/companyData'
import { Reveal } from './Reveal'

interface EcosystemSectionProps {
  onSelectService?: (serviceLabel: string) => void
}

export function EcosystemSection({ onSelectService }: EcosystemSectionProps) {
  const [activeVideoIdx, setActiveVideoIdx] = useState(0)
  const [modalUnit, setModalUnit] = useState<BusinessUnit | null>(null)

  const handleExploreInquire = (unit: BusinessUnit) => {
    setModalUnit(null)
    if (onSelectService) {
      onSelectService(unit.name)
    }
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="ecosystem" className="bg-[#F4F6F8] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#30366F]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#30366F]">
              Our Business Ecosystem
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#30366F] sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              One Ecosystem. Three Business Units. Endless Possibilities.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Ketiga unit bisnis Cerita Kerja membentuk siklus <em>The Scale Flywheel</em>:
              melatih talenta, menciptakan praktik bisnis nyata, dan mendampingi pertumbuhan
              perusahaan.
            </p>
          </div>
        </Reveal>

        {/* Integrated Ecosystem Synergy Strip */}
        <Reveal delay={0.08}>
          <div className="mt-12 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-[#24B8B5]" />
                <h3 className="text-base font-bold text-[#30366F]">
                  The Scale Flywheel &mdash; Satu Ekosistem Terintegrasi
                </h3>
              </div>
              <span className="text-xs font-semibold text-[#258FC3]">
                Education &rarr; Talent &rarr; Practice &rarr; Business Growth
              </span>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {ECOSYSTEM_SYNERGY.map((item, idx) => (
                <div key={item.step} className="relative flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ck-gradient text-xs font-extrabold text-white">
                        {item.step}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#258FC3]">
                        {item.unit}
                      </span>
                    </div>
                    <h4 className="mt-3 text-base font-bold text-[#30366F]">{item.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                  </div>
                  {idx < ECOSYSTEM_SYNERGY.length - 1 && (
                    <ArrowRight className="mt-4 hidden h-5 w-5 text-[#24B8B5] md:absolute md:-right-4 md:top-1 md:mt-0 md:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Three Distinct Business Units */}
        <div className="mt-12 space-y-8">
          {/* 1. CERITA ACADEMY */}
          <Reveal>
            <article className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs transition hover:shadow-md">
              <div className="grid lg:grid-cols-12">
                <div className="p-7 sm:p-10 lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#258FC3]/10">
                          <GraduationCap className="h-6 w-6 text-[#258FC3]" />
                        </div>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-[#258FC3]">
                            01 &bull; {BUSINESS_UNITS[0].positioning}
                          </span>
                          <h3 className="text-2xl font-extrabold text-[#30366F]">
                            {BUSINESS_UNITS[0].name}
                          </h3>
                        </div>
                      </div>
                      <img
                        src={BRAND_ASSETS.ckFull}
                        alt="Cerita Kerja Academy"
                        className="h-10 w-auto object-contain"
                      />
                    </div>

                    <p className="mt-5 text-base font-semibold text-[#20243A]">
                      {BUSINESS_UNITS[0].tagline}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {BUSINESS_UNITS[0].description}
                    </p>

                    <div className="mt-5 inline-flex items-center rounded-xl bg-[#258FC3]/10 px-3.5 py-2 text-xs font-bold text-[#258FC3]">
                      {BUSINESS_UNITS[0].tractionNote}
                    </div>

                    <div className="mt-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Layanan Utama
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {BUSINESS_UNITS[0].services.map((service) => (
                          <span
                            key={service}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F4F6F8] px-3 py-1.5 text-xs font-semibold text-[#30366F] ring-1 ring-slate-200/80"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#258FC3]" />
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Real Academy Photos Strip */}
                    <div className="mt-6 grid grid-cols-3 gap-2.5">
                      <img
                        src={BRAND_ASSETS.academyPhotos.graduates}
                        alt="Lulusan Cerita Academy memegang sertifikat"
                        className="aspect-[4/3] w-full rounded-xl object-cover"
                        loading="lazy"
                      />
                      <img
                        src={BRAND_ASSETS.academyPhotos.classroom}
                        alt="Sesi pembelajaran kelas offline Cerita Academy"
                        className="aspect-[4/3] w-full rounded-xl object-cover"
                        loading="lazy"
                      />
                      <img
                        src={BRAND_ASSETS.academyPhotos.handbook}
                        alt="Modul Pendidikan dan Pelatihan Cerita Kerja"
                        className="aspect-[4/3] w-full rounded-xl object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                    <span className="text-xs font-medium text-slate-500">
                      {BUSINESS_UNITS[0].ecosystemRole}
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalUnit(BUSINESS_UNITS[0])}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#258FC3] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#30366F]"
                    >
                      Explore More
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Real Training Video Switcher */}
                <div className="bg-[#20243A] p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between text-white">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black/40">
                    <video
                      key={BRAND_ASSETS.hrVideos[activeVideoIdx].src}
                      src={BRAND_ASSETS.hrVideos[activeVideoIdx].src}
                      controls
                      muted
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#65DCE6]">
                      Dokumentasi Kelas Asli ({activeVideoIdx + 1}/{BRAND_ASSETS.hrVideos.length})
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {BRAND_ASSETS.hrVideos[activeVideoIdx].title}
                    </p>
                    <p className="mt-1 text-xs text-white/70">
                      {BRAND_ASSETS.hrVideos[activeVideoIdx].caption}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {BRAND_ASSETS.hrVideos.map((vid, idx) => (
                        <button
                          key={vid.id}
                          type="button"
                          onClick={() => setActiveVideoIdx(idx)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                            idx === activeVideoIdx
                              ? 'bg-[#24B8B5] text-white'
                              : 'bg-white/10 text-white/80 hover:bg-white/20'
                          }`}
                        >
                          <PlayCircle className="h-3.5 w-3.5" />
                          Sesi {idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* 2. CK CONSULTING & 3. CERITA RAMBUT */}
          <div className="grid gap-8 lg:grid-cols-2">
            {/* CK CONSULTING */}
            <Reveal delay={0.05}>
              <article className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs transition hover:shadow-md">
                <div>
                  <div className="border-b border-slate-100 bg-gradient-to-r from-[#30366F]/5 to-[#258FC3]/10 p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#30366F]/10">
                          <Building className="h-6 w-6 text-[#30366F]" />
                        </div>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-[#30366F]">
                            02 &bull; {BUSINESS_UNITS[1].positioning}
                          </span>
                          <h3 className="text-2xl font-extrabold text-[#30366F]">
                            {BUSINESS_UNITS[1].name}
                          </h3>
                        </div>
                      </div>
                      <img
                        src={BRAND_ASSETS.ckcLogo}
                        alt="CK Consulting Logo"
                        className="h-12 w-auto object-contain"
                      />
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <p className="text-base font-semibold text-[#20243A]">
                      {BUSINESS_UNITS[1].tagline}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {BUSINESS_UNITS[1].description}
                    </p>

                    <div className="mt-4 inline-flex items-center rounded-xl bg-[#30366F]/10 px-3.5 py-1.5 text-xs font-bold text-[#30366F]">
                      {BUSINESS_UNITS[1].tractionNote}
                    </div>

                    <div className="mt-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Layanan Konsultasi &amp; Legalitas
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {BUSINESS_UNITS[1].services.map((service) => (
                          <span
                            key={service}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F4F6F8] px-3 py-1.5 text-xs font-semibold text-[#30366F] ring-1 ring-slate-200/80"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#30366F]" />
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Real Client Snapshot Strip */}
                    <div className="mt-6 rounded-2xl bg-[#F4F6F8] p-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#30366F]">
                          Dokumentasi Klien Terverifikasi
                        </span>
                        <a href="#impact" className="font-semibold text-[#258FC3] hover:underline">
                          Lihat semua ({VERIFIED_CLIENTS.length})
                        </a>
                      </div>
                      <div className="mt-3 grid grid-cols-4 gap-2">
                        {VERIFIED_CLIENTS.slice(0, 4).map((client) => (
                          <a
                            key={client.id}
                            href="#impact"
                            className="group relative aspect-[9/14] overflow-hidden rounded-xl bg-white ring-1 ring-slate-200"
                          >
                            <img
                              src={client.image}
                              alt={`${client.companyName} - ${client.location}`}
                              className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                              loading="lazy"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 px-6 py-5 sm:px-8">
                  <span className="text-xs font-medium text-slate-500">
                    {BUSINESS_UNITS[1].ecosystemRole}
                  </span>
                  <button
                    type="button"
                    onClick={() => setModalUnit(BUSINESS_UNITS[1])}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#30366F] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#258FC3]"
                  >
                    Explore More
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            </Reveal>

            {/* CERITA RAMBUT */}
            <Reveal delay={0.1}>
              <article className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs transition hover:shadow-md">
                <div>
                  <div className="bg-[#20243A] p-6 text-white sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#24B8B5]/20">
                          <Scissors className="h-6 w-6 text-[#65DCE6]" />
                        </div>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-[#65DCE6]">
                            03 &bull; {BUSINESS_UNITS[2].positioning}
                          </span>
                          <h3 className="text-2xl font-extrabold text-white">
                            {BUSINESS_UNITS[2].name}
                          </h3>
                        </div>
                      </div>
                      <img
                        src={BRAND_ASSETS.crWhite}
                        alt="Cerita Rambut Logo"
                        className="h-12 w-auto object-contain"
                      />
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <p className="text-base font-semibold text-[#20243A]">
                      {BUSINESS_UNITS[2].tagline}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {BUSINESS_UNITS[2].description}
                    </p>

                    <div className="mt-4 inline-flex items-center rounded-xl bg-[#24B8B5]/15 px-3.5 py-1.5 text-xs font-bold text-[#1B8A88]">
                      {BUSINESS_UNITS[2].tractionNote}
                    </div>

                    <div className="mt-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Layanan &amp; Pengembangan Unit Bisnis
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {BUSINESS_UNITS[2].services.map((service) => (
                          <span
                            key={service}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F4F6F8] px-3 py-1.5 text-xs font-semibold text-[#30366F] ring-1 ring-slate-200/80"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#24B8B5]" />
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Real Cerita Rambut Documentation Photos */}
                    <div className="mt-6 rounded-2xl bg-[#F4F6F8] p-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#30366F]">
                          Praktik Grooming &amp; Barber Real-World
                        </span>
                        <span className="font-semibold text-[#1B8A88]">
                          Entry Rp35K &bull; Middle Rp70K &bull; Premium Rp100–150K
                        </span>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-3">
                        <img
                          src={BRAND_ASSETS.rambutPhotos.haircut}
                          alt="Layanan potong rambut dan grooming Cerita Rambut"
                          className="aspect-[4/3] w-full rounded-xl object-cover"
                          loading="lazy"
                        />
                        <img
                          src={BRAND_ASSETS.rambutPhotos.styling}
                          alt="Hasil styling rambut pelanggan di Cerita Rambut"
                          className="aspect-[4/3] w-full rounded-xl object-cover"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 px-6 py-5 sm:px-8">
                  <span className="text-xs font-medium text-slate-500">
                    {BUSINESS_UNITS[2].ecosystemRole}
                  </span>
                  <button
                    type="button"
                    onClick={() => setModalUnit(BUSINESS_UNITS[2])}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#24B8B5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#30366F]"
                  >
                    Explore More
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Interactive Business Unit Modal */}
      {modalUnit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#20243A]/70 p-4 backdrop-blur-xs"
          onClick={() => setModalUnit(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="unit-modal-title"
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalUnit(null)}
              className="absolute right-5 top-5 rounded-full bg-slate-100 p-2 text-slate-600 transition hover:bg-slate-200"
              aria-label="Close unit details"
            >
              <X className="h-5 w-5" />
            </button>

            <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${modalUnit.badgeBg}`}>
              {modalUnit.positioning}
            </span>
            <h3 id="unit-modal-title" className="mt-3 text-2xl font-extrabold text-[#30366F]">
              {modalUnit.name}
            </h3>
            <p className="mt-2 text-sm font-medium text-[#258FC3]">{modalUnit.tagline}</p>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {modalUnit.detailedOverview}
            </p>

            <div className="mt-6 rounded-2xl bg-[#F4F6F8] p-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#30366F]">
                Ruang Lingkup &amp; Output Utama
              </h4>
              <ul className="mt-3 space-y-2">
                {modalUnit.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#24B8B5]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <a
                href={`${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
                  `Halo Cerita Kerja, saya ingin berkonsultasi mengenai layanan ${modalUnit.name}.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Tanya via WhatsApp
              </a>
              <button
                type="button"
                onClick={() => handleExploreInquire(modalUnit)}
                className="inline-flex items-center gap-2 rounded-xl bg-ck-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-105"
              >
                Form Konsultasi {modalUnit.name}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
