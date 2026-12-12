import { useMemo, useState } from 'react'
import { ArrowRight, BookOpen, X, Clock } from 'lucide-react'
import {
  INSIGHT_ARTICLES,
  INSIGHT_CATEGORIES,
  type InsightArticle,
  type InsightCategory,
} from '../data/companyData'
import { Reveal } from './Reveal'

export function InsightsSection() {
  const [selectedCategory, setSelectedCategory] = useState<InsightCategory>('All')
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null)

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return INSIGHT_ARTICLES
    return INSIGHT_ARTICLES.filter((a) => a.category === selectedCategory)
  }, [selectedCategory])

  return (
    <section id="insights" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#258FC3]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#258FC3]">
                <BookOpen className="h-3.5 w-3.5" />
                Insights &amp; Activities
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-[#30366F] sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
                Insights for a Better Future.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Ruang publikasi wawasan seputar SDM, pengembangan karier, kewirausahaan, pajak
                &amp; legalitas. Kartu di bawah adalah template editorial yang siap diisi artikel
                resmi perusahaan.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {INSIGHT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                selectedCategory === category
                  ? 'bg-[#30366F] text-white shadow-xs'
                  : 'bg-[#F4F6F8] text-slate-600 hover:bg-slate-200/70 hover:text-[#30366F]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {filteredArticles.map((article, idx) => (
              <Reveal key={article.id} delay={idx * 0.05}>
                <article className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-[#F4F6F8]/60 p-6 transition hover:border-[#258FC3]/50 hover:bg-white hover:shadow-sm">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg bg-[#258FC3]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#258FC3]">
                        {article.category}
                      </span>
                      <span className="text-[10px] font-medium text-slate-400">
                        {article.statusLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-bold leading-snug text-[#30366F]">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-200/70 pt-4">
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#30366F] transition hover:text-[#258FC3]"
                    >
                      Preview Draft
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-[#F4F6F8] p-10 text-center">
            <p className="text-sm font-semibold text-[#30366F]">
              Belum ada artikel yang dipublikasikan untuk kategori &ldquo;{selectedCategory}&rdquo;.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Tambahkan entri artikel baru di <code className="font-mono">src/data/companyData.ts</code>{' '}
              untuk menampilkan konten kategori ini.
            </p>
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#20243A]/70 p-4 backdrop-blur-xs"
          onClick={() => setActiveArticle(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-xl w-full rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="absolute right-5 top-5 rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
              aria-label="Close article preview"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="rounded-lg bg-[#258FC3]/10 px-2.5 py-1 text-xs font-bold text-[#258FC3]">
              {activeArticle.category} &bull; {activeArticle.statusLabel}
            </span>
            <h3 className="mt-3 text-xl font-extrabold text-[#30366F]">
              {activeArticle.title}
            </h3>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
              {activeArticle.bodyPlaceholder.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
