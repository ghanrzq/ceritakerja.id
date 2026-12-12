import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { BRAND_ASSETS } from '../data/companyData'

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Ecosystem', href: '#ecosystem' },
  { label: 'Our Impact', href: '#impact' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isSolid = scrolled || mobileOpen

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isSolid
          ? 'bg-white/95 backdrop-blur-md shadow-[0_6px_30px_rgba(32,36,58,0.08)] border-b border-slate-200/70'
          : 'bg-gradient-to-b from-[#20243A]/35 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3 group" aria-label="Cerita Kerja Group Home">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
              isSolid ? 'bg-slate-50 ring-1 ring-slate-200/80' : 'bg-white/95 shadow-sm'
            }`}
          >
            <img
              src={BRAND_ASSETS.ckMark}
              alt="Cerita Kerja Logo"
              className="h-7 w-7 object-contain"
            />
          </div>
          <div className="leading-tight">
            <span
              className={`block text-base font-extrabold tracking-tight transition-colors ${
                isSolid ? 'text-[#30366F]' : 'text-white'
              }`}
            >
              CERITA<span className={isSolid ? 'text-[#258FC3]' : 'text-[#65DCE6]'}>KERJA.ID</span>
            </span>
            <span
              className={`block text-[11px] font-medium transition-colors ${
                isSolid ? 'text-slate-500' : 'text-white/80'
              }`}
            >
              PT Yuzar Technology &amp; Innovation
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isSolid
                  ? 'text-[#20243A]/80 hover:bg-slate-100 hover:text-[#30366F]'
                  : 'text-white/90 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#contact"
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
              isSolid
                ? 'bg-ck-gradient text-white shadow-sm hover:shadow-md hover:brightness-105'
                : 'bg-white text-[#30366F] shadow-sm hover:bg-[#65DCE6]/20 hover:text-white hover:ring-1 hover:ring-white/60'
            }`}
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex items-center justify-center rounded-xl p-2 lg:hidden transition-colors ${
            isSolid
              ? 'text-[#30366F] hover:bg-slate-100'
              : 'text-white hover:bg-white/15'
          }`}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-[#20243A] hover:bg-[#F4F6F8] hover:text-[#258FC3]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-ck-gradient px-4 py-3 text-sm font-semibold text-white shadow-sm"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
