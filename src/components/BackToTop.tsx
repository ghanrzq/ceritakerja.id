import { useEffect, useState } from 'react'
import { ArrowUp, MessageCircle } from 'lucide-react'
import { CONTACT_INFO } from '../data/companyData'

export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const waUrl = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
    'Halo Cerita Kerja Group, saya ingin bertanya mengenai layanan Anda.'
  )}`

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {visible && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-ck-gradient text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
      <a
        href={waUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Tanya via WhatsApp"
        className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-xs font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-xl"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">Tanya via WA</span>
      </a>
    </div>
  )
}