import { Building2, Compass, Target, Users, Quote } from 'lucide-react'
import { ABOUT_DATA } from '../data/companyData'
import { Reveal } from './Reveal'

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#258FC3]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#258FC3]">
              About Cerita Kerja
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#30366F] sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              {ABOUT_DATA.headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {ABOUT_DATA.overview}
            </p>
          </div>
        </Reveal>

        {/* Founder + Narrative Composition */}
        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Founder Editorial Frame with Real Portrait */}
          <Reveal className="lg:col-span-5 flex">
            <div className="flex w-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-[#F4F6F8] p-6 sm:p-8">
              <div>
                <div className="relative aspect-[4/4.4] overflow-hidden rounded-2xl bg-gradient-to-b from-slate-100 to-slate-200 shadow-xs ring-1 ring-slate-200/80">
                  <img
                    src={ABOUT_DATA.founder.photo}
                    alt={ABOUT_DATA.founder.name}
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#20243A]/85 via-[#20243A]/35 to-transparent p-5 text-white">
                    <p className="text-base font-extrabold leading-tight">
                      {ABOUT_DATA.founder.name}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#65DCE6]">
                      CEO &amp; Founder &bull; Cerita Kerja Group
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-xs leading-relaxed text-slate-600">
                  {ABOUT_DATA.founder.bio}
                </p>
              </div>

              <blockquote className="mt-5 flex items-start gap-2.5 border-l-4 border-[#24B8B5] pl-4 text-sm italic leading-relaxed text-slate-700">
                <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#24B8B5]" />
                <span>&ldquo;{ABOUT_DATA.founder.quote}&rdquo;</span>
              </blockquote>
            </div>
          </Reveal>

          {/* Company Story, History, Vision, Mission & Target Market */}
          <Reveal delay={0.1} className="lg:col-span-7 flex flex-col gap-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
                <div className="flex items-center gap-2.5 text-[#30366F]">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#30366F]/10">
                    <Building2 className="h-4 w-4 text-[#30366F]" />
                  </div>
                  <h3 className="text-base font-bold">Sejarah Berdiri (2020)</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {ABOUT_DATA.history}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
                <div className="flex items-center gap-2.5 text-[#258FC3]">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#258FC3]/10">
                    <Users className="h-4 w-4 text-[#258FC3]" />
                  </div>
                  <h3 className="text-base font-bold text-[#30366F]">Mengapa Kami Hadir</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {ABOUT_DATA.background}
                </p>
              </div>
            </div>

            {/* Vision & Mission */}
            <div className="rounded-3xl bg-ck-gradient-soft p-6 sm:p-8 ring-1 ring-[#258FC3]/15">
              <div className="grid gap-6 md:grid-cols-5">
                <div className="md:col-span-2">
                  <div className="flex items-center gap-2 text-[#30366F]">
                    <Compass className="h-5 w-5 text-[#258FC3]" />
                    <h3 className="text-base font-bold">Visi Perusahaan</h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                    {ABOUT_DATA.vision}
                  </p>
                </div>

                <div className="md:col-span-3 md:border-l md:border-slate-200/80 md:pl-6">
                  <div className="flex items-center gap-2 text-[#30366F]">
                    <Target className="h-5 w-5 text-[#24B8B5]" />
                    <h3 className="text-base font-bold">Misi Perusahaan</h3>
                  </div>
                  <ul className="mt-2.5 space-y-2">
                    {ABOUT_DATA.mission.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#24B8B5]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Our Market (from Company Profile PDF) */}
            <div>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#30366F]">
                Segmen Mitra &amp; Pasar Kami (Our Market)
              </h3>
              <div className="grid gap-3.5 sm:grid-cols-2">
                {ABOUT_DATA.targetMarkets.map((market) => (
                  <div
                    key={market.title}
                    className="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 transition hover:border-[#24B8B5]/60 hover:shadow-xs"
                  >
                    <h4 className="text-sm font-bold text-[#30366F]">{market.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {market.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
