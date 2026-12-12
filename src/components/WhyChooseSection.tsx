import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { Layers, TrendingUp, BookOpenCheck, BriefcaseBusiness, Handshake } from 'lucide-react'
import { ADVANTAGES, WHY_CHOOSE_METRICS, type StatMetric } from '../data/companyData'
import { Reveal } from './Reveal'

const ADVANTAGE_ICONS = [Layers, TrendingUp, BookOpenCheck, BriefcaseBusiness, Handshake]

function CountUpMetric({ metric }: { metric: StatMetric }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [displayVal, setDisplayVal] = useState(
    metric.numericTarget ? `0${metric.suffix ?? ''}` : metric.value
  )

  useEffect(() => {
    if (!inView || !metric.numericTarget) return
    const target = metric.numericTarget
    const duration = 950
    const start = performance.now()
    let raf = 0

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(eased * target)
      const formatted = current.toLocaleString('en-US')
      setDisplayVal(`${metric.prefix ?? ''}${formatted}${metric.suffix ?? ''}`)
      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, metric.numericTarget, metric.prefix, metric.suffix])

  return (
    <div
      ref={ref}
      className="rounded-2xl bg-white p-6 shadow-xs ring-1 ring-slate-200/80 transition hover:shadow-sm"
    >
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-display text-3xl font-extrabold text-ck-gradient sm:text-4xl">
          {metric.numericTarget ? displayVal : metric.value}
        </span>
        <span className="rounded-full bg-[#24B8B5]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1B8A88]">
          Traction
        </span>
      </div>
      <h3 className="mt-3 text-sm font-bold text-[#30366F]">{metric.label}</h3>
      <p className="mt-1 text-xs leading-relaxed text-slate-600">{metric.sublabel}</p>
    </div>
  )
}

export function WhyChooseSection() {
  return (
    <section id="why-us" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-flex items-center rounded-full bg-[#24B8B5]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1B8A88]">
                Why Choose Us &amp; Proven Traction
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-[#30366F] sm:text-4xl lg:text-[40px] lg:leading-[1.15]">
                Why Grow With Cerita Kerja?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Pasar telah membuktikan bahwa ekosistem kami bekerja — dari pelatihan SDM,
                layanan konsultasi bisnis, hingga bisnis grooming nyata dengan pertumbuhan
                pendapatan 2× dalam satu tahun.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {WHY_CHOOSE_METRICS.map((metric) => (
                <CountUpMetric key={metric.label} metric={metric} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {ADVANTAGES.map((adv, idx) => {
              const Icon = ADVANTAGE_ICONS[idx % ADVANTAGE_ICONS.length]
              return (
                <Reveal key={adv.title} delay={idx * 0.05}>
                  <div className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-[#F4F6F8]/60 p-5 transition hover:border-[#258FC3]/40 hover:bg-white hover:shadow-sm sm:p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#258FC3] shadow-xs ring-1 ring-slate-200/70 transition group-hover:bg-ck-gradient group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#30366F]">{adv.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {adv.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
