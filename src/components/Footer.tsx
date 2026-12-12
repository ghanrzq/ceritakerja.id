import { Instagram, Linkedin } from 'lucide-react'
import { BRAND_ASSETS, CONTACT_INFO } from '../data/companyData'

export function Footer() {
  return (
    <footer className="bg-[#20243A] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1.5">
                <img
                  src={BRAND_ASSETS.ckMark}
                  alt="Cerita Kerja Mark"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <span className="block text-lg font-extrabold tracking-tight text-white">
                  CERITA<span className="text-[#65DCE6]">KERJA.ID</span>
                </span>
                <span className="block text-xs text-white/70">
                  PT Yuzar Technology &amp; Innovation
                </span>
              </div>
            </a>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
              Ekosistem bisnis terintegrasi yang memberdayakan individu, mengembangkan talenta
              siap kerja, dan mendampingi pertumbuhan perusahaan melalui Cerita Academy, CK
              Consulting, dan Cerita Rambut.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#65DCE6]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a href="#home" className="hover:text-white">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white">About Us</a>
              </li>
              <li>
                <a href="#journey" className="hover:text-white">Our Journey</a>
              </li>
              <li>
                <a href="#impact" className="hover:text-white">Our Impact</a>
              </li>
              <li>
                <a href="#insights" className="hover:text-white">Insights</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">Contact</a>
              </li>
            </ul>
          </div>

          {/* Business Units */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#65DCE6]">
              Business Units
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a href="#ecosystem" className="hover:text-white">
                  Cerita Academy &mdash; People Development
                </a>
              </li>
              <li>
                <a href="#ecosystem" className="hover:text-white">
                  CK Consulting &mdash; HR, Tax &amp; Legal
                </a>
              </li>
              <li>
                <a href="#ecosystem" className="hover:text-white">
                  Cerita Rambut &mdash; Grooming &amp; Barber
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#65DCE6]">
              Connect
            </h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/80">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Instagram className="h-4 w-4 text-[#65DCE6]" />
                {CONTACT_INFO.instagramHandle}
              </a>
              <span className="inline-flex items-center gap-2 text-white/60">
                <Linkedin className="h-4 w-4 text-[#65DCE6]" />
                LinkedIn (Placeholder)
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Cerita Kerja Group &mdash; PT Yuzar Technology &amp;
            Innovation. All rights reserved.
          </p>
          <p>People Grow. Businesses Thrive.</p>
        </div>
      </div>
    </footer>
  )
}
