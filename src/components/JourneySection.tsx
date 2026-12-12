import { Calendar, CheckCircle2 } from 'lucide-react'
import { JOURNEY_MILESTONES } from '../data/companyData'
import { Reveal } from './Reveal'

export function JourneySection() {
  return (
    <section id="journey" className="bg-[#30366F] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#65DCE6]">
                <Calendar className="h-3.5 w-3.5" />
                Our Journey (2020 – 2026)
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
                From a Simple Idea to an Integrated Business Ecosystem.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/75">
              Dari satu program Bootcamp HR di tahun 2020 hingga ekosistem tiga business engine
              yang tervalidasi di tahun 2026.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-14">
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-0.5 bg-gradient-to-r from-[#65DCE6]/30 via-[#24B8B5] to-[#65DCE6]/30 lg:block" />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {JOURNEY_MILESTONES.map((milestone, idx) => (
              <Reveal key={milestone.period} delay={idx * 0.06}>
                <div className="relative flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm transition hover:border-[#65DCE6]/50 hover:bg-white/[0.1]">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#24B8B5] px-3 py-1 text-xs font-extrabold text-white shadow-sm">
                        {milestone.period}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#65DCE6]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Milestone
                      </span>
                    </div>

                    <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#65DCE6]">
                      {milestone.phase}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-white leading-snug">
                      {milestone.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/80">
                      {milestone.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                    {milestone.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
