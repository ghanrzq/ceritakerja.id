import { Rocket, CheckCircle2, ArrowUpRight } from 'lucide-react'
import { FUTURE_ROADMAP } from '../data/companyData'
import { Reveal } from './Reveal'

const CATEGORY_STYLE = {
  'Proven 2026': 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  '5-Year Expansion Target': 'bg-[#258FC3]/10 text-[#258FC3] ring-1 ring-[#258FC3]/25',
  'Technology & Ecosystem': 'bg-[#30366F]/10 text-[#30366F] ring-1 ring-[#30366F]/25',
}

export function FutureSection() {
  return (
    <section id="future" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#24B8B5]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1B8A88]">
                <Rocket className="h-3.5 w-3.5" />
                Our Future &amp; Vision (Growth Plan 2026–2031)
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-[#30366F] sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
                Building the Future of People &amp; Business Growth.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Dari bisnis lokal Bandung menjadi ekosistem nasional:{' '}
                <strong className="text-[#30366F]">
                  2026 Proven &rarr; 2027–2028 Scale &rarr; 2029–2030 Expand &rarr; 2031 Ecosystem
                </strong>
                .
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-[#F4F6F8] px-5 py-3 text-sm font-bold text-[#30366F] shadow-xs ring-1 ring-slate-200 transition hover:bg-[#30366F] hover:text-white lg:self-auto"
            >
              Partner &amp; Investment Inquiry
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {FUTURE_ROADMAP.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-[#F4F6F8]/60 p-7 shadow-xs transition hover:border-[#24B8B5]/50 hover:bg-white hover:shadow-md">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#30366F]">
                      {item.pillar}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                        CATEGORY_STYLE[item.category]
                      }`}
                    >
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-[#30366F]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-slate-200/70 pt-4">
                  {item.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#24B8B5]" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
