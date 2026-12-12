import { useEffect, useState, type FormEvent } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Globe,
  Send,
  AlertCircle,
  MessageCircle,
  ExternalLink,
} from 'lucide-react'
import { CONTACT_INFO } from '../data/companyData'
import { Reveal } from './Reveal'

interface ContactSectionProps {
  preselectedService?: string
}

interface FormState {
  fullName: string
  email: string
  companyName: string
  serviceInterested: string
  message: string
}

interface FormErrors {
  fullName?: string
  email?: string
  serviceInterested?: string
  message?: string
}

const SERVICE_OPTIONS = [
  'CERITA ACADEMY — HR Training, Corporate & Career',
  'CK CONSULTING — HR System, KPI, SOP & Recruitment',
  'CK CONSULTING — Tax, Legal & Company Establishment',
  'CERITA RAMBUT — Barber Training & Business Expansion',
  'Corporate Partnership / Ecosystem Collaboration',
]

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    companyName: '',
    serviceInterested: SERVICE_OPTIONS[0],
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    if (!preselectedService) return
    const match = SERVICE_OPTIONS.find((opt) =>
      opt.toLowerCase().includes(preselectedService.toLowerCase())
    )
    if (match) {
      setForm((prev) => ({ ...prev, serviceInterested: match }))
    }
  }, [preselectedService])

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Mohon isi nama lengkap minimal 2 karakter.'
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(form.email.trim())) {
      next.email = 'Mohon masukkan alamat email yang valid.'
    }
    if (!form.serviceInterested) {
      next.serviceInterested = 'Pilih layanan yang diminati.'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Mohon tulis pesan atau kebutuhan Anda minimal 10 karakter.'
    }
    return next
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    const companyLine = form.companyName.trim()
      ? `\n*Perusahaan/Instansi:* ${form.companyName.trim()}`
      : ''

    const waText =
      `Halo Cerita Kerja Group, saya ingin berkonsultasi:\n\n` +
      `*Nama:* ${form.fullName.trim()}\n` +
      `*Email:* ${form.email.trim()}${companyLine}\n` +
      `*Layanan:* ${form.serviceInterested}\n` +
      `*Pesan:* ${form.message.trim()}`

    const waLink = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(waText)}`
    window.open(waLink, '_blank', 'noopener,noreferrer')
  }

  const directWaUrl = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
    'Halo Cerita Kerja Group, saya ingin bertanya mengenai layanan dan program Anda.'
  )}`

  return (
    <section id="contact" className="bg-[#F4F6F8] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#30366F]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#30366F]">
              Contact Us
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#30366F] sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              Let&apos;s Build Something Great Together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Diskusikan kebutuhan pelatihan SDM, pendirian &amp; legalitas usaha, konsultasi HR,
              atau kolaborasi ekosistem langsung bersama tim Cerita Kerja Group.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Information & Live Google Maps */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-ck-gradient p-7 text-white shadow-lg sm:p-8">
              <h3 className="text-lg font-bold">Informasi Kontak Resmi</h3>
              <p className="mt-1 text-xs text-white/80">{CONTACT_INFO.companyName}</p>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#65DCE6]" />
                  <div>
                    <p className="text-xs font-semibold text-white/70">Email Perusahaan</p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="font-medium text-white hover:underline"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#65DCE6]" />
                  <div>
                    <p className="text-xs font-semibold text-white/70">WhatsApp &amp; Telepon</p>
                    <a
                      href={directWaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-white hover:underline"
                    >
                      {CONTACT_INFO.whatsappDisplay}
                    </a>
                    <p className="text-xs text-white/75">{CONTACT_INFO.officePhoneDisplay}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#65DCE6]" />
                  <div>
                    <p className="text-xs font-semibold text-white/70">Alamat Kantor</p>
                    <p className="font-medium text-white leading-relaxed">{CONTACT_INFO.address}</p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp CTA */}
              <div className="mt-6">
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-600"
                >
                  <MessageCircle className="h-4 w-4" />
                  Tanya Langsung via WhatsApp ({CONTACT_INFO.whatsappDisplay})
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-5 flex flex-wrap gap-3 border-t border-white/20 pt-5">
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/25"
                >
                  <Instagram className="h-4 w-4" />
                  {CONTACT_INFO.instagramHandle}
                </a>
                <a
                  href={CONTACT_INFO.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-medium text-white/90 transition hover:bg-white/20"
                >
                  <Globe className="h-4 w-4" />
                  {CONTACT_INFO.websiteDisplay}
                </a>
              </div>
            </div>

            {/* Live Google Maps Embed */}
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#30366F]">
                  <MapPin className="h-4 w-4 text-[#258FC3]" />
                  Office Ceritakerja.id
                </div>
                <span className="text-[11px] font-medium text-slate-500">
                  Ngamprah, Bandung Barat
                </span>
              </div>
              <iframe
                src={CONTACT_INFO.mapsEmbedUrl}
                title="Peta Lokasi Office Ceritakerja.id"
                className="h-60 w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </Reveal>

          {/* Interactive WhatsApp Inquiry Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs sm:p-9"
            >
              <h3 className="text-lg font-bold text-[#30366F]">Send Us an Inquiry</h3>
              <p className="mt-1 text-xs text-slate-500">
                Isi detail kebutuhan Anda di bawah ini untuk langsung terhubung ke WhatsApp resmi
                Cerita Kerja Group.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-bold text-[#30366F]">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Nama lengkap Anda"
                    className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-[#20243A] outline-none transition focus:ring-2 ${
                      errors.fullName
                        ? 'border-rose-400 focus:ring-rose-200'
                        : 'border-slate-200 focus:border-[#258FC3] focus:ring-[#258FC3]/20'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-[#30366F]">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="nama@perusahaan.com"
                    className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-[#20243A] outline-none transition focus:ring-2 ${
                      errors.email
                        ? 'border-rose-400 focus:ring-rose-200'
                        : 'border-slate-200 focus:border-[#258FC3] focus:ring-[#258FC3]/20'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="companyName" className="block text-xs font-bold text-[#30366F]">
                    Company Name
                  </label>
                  <input
                    id="companyName"
                    type="text"
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    placeholder="PT / CV / Organisasi (opsional)"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#20243A] outline-none transition focus:border-[#258FC3] focus:ring-2 focus:ring-[#258FC3]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="serviceInterested"
                    className="block text-xs font-bold text-[#30366F]"
                  >
                    Service Interested <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="serviceInterested"
                    value={form.serviceInterested}
                    onChange={(e) => setForm({ ...form, serviceInterested: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#20243A] outline-none transition focus:border-[#258FC3] focus:ring-2 focus:ring-[#258FC3]/20"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="block text-xs font-bold text-[#30366F]">
                  Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Ceritakan kebutuhan pelatihan SDM, pendirian perusahaan, sistem HR, atau rencana kolaborasi Anda..."
                  className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-[#20243A] outline-none transition focus:ring-2 ${
                    errors.message
                      ? 'border-rose-400 focus:ring-rose-200'
                      : 'border-slate-200 focus:border-[#258FC3] focus:ring-[#258FC3]/20'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="text-[11px] text-slate-500">
                  Pesan otomatis diteruskan ke WhatsApp {CONTACT_INFO.whatsappDisplay}
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-ck-gradient px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-105"
                >
                  Kirim via WhatsApp
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}