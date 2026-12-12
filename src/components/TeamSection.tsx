import { UserRound, Briefcase } from 'lucide-react'
import { TEAM_MEMBERS } from '../data/companyData'
import { Reveal } from './Reveal'

export function TeamSection() {
  return (
    <section id="team" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-[#30366F]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#30366F]">
              Our Team
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#30366F] sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              The People Behind Cerita Kerja.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Struktur kepemimpinan lintas unit bisnis. Data nama, jabatan, dan foto tim inti siap
              dilengkapi langsung dari dokumen Company Profile PDF tanpa nama fiktif.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member, idx) => (
            <Reveal key={member.id} delay={idx * 0.06}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-[#F4F6F8]/70 p-6 transition hover:border-[#258FC3]/40 hover:bg-white hover:shadow-sm">
                <div>
                  <div className="relative aspect-square overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-gradient-to-br from-white to-slate-100 flex flex-col items-center justify-center p-4 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-xs ring-1 ring-slate-200">
                      <UserRound className="h-8 w-8 text-[#30366F]/55" />
                    </div>
                    <span className="mt-3 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#258FC3] ring-1 ring-slate-200">
                      {member.isFounder ? 'Founder Photo Slot' : 'Team Photo Slot'}
                    </span>
                  </div>

                  <div className="mt-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#24B8B5]">
                      {member.unit}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-[#30366F] leading-snug">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#258FC3]">{member.role}</p>
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-200/70 pt-3">
                  <p className="flex items-start gap-1.5 text-xs leading-relaxed text-slate-600">
                    <Briefcase className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span>{member.expertise}</span>
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
