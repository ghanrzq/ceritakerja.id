import { useRef, useState } from 'react'
import { ArrowRight, Play, Pause, Volume2, VolumeX, Layers, ShieldCheck, GraduationCap, Scissors } from 'lucide-react'
import { motion } from 'framer-motion'
import { BRAND_ASSETS } from '../data/companyData'

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)

  const togglePlay = () => {
    const vid = videoRef.current
    if (!vid) return
    if (vid.paused) {
      void vid.play()
      setIsPlaying(true)
    } else {
      vid.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = () => {
    const vid = videoRef.current
    if (!vid) return
    vid.muted = !vid.muted
    setIsMuted(vid.muted)
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ck-gradient pt-28 pb-20 text-white sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32"
    >
      {/* Subtle architectural background accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-[#65DCE6]/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#30366F]/50 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
              <img
                src={BRAND_ASSETS.ckMark}
                alt="Cerita Kerja Mark"
                className="h-5 w-5 rounded-full bg-white p-0.5 object-contain"
              />
              <span className="text-xs font-semibold tracking-wide text-[#65DCE6] uppercase">
                Cerita Kerja Group &bull; PT Yuzar Technology &amp; Innovation
              </span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              People Grow.{' '}
              <span className="text-[#65DCE6]">Businesses Thrive.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-white/95 sm:text-xl">
              Cerita Kerja empowers individuals, develops future-ready talent, and helps
              businesses grow through integrated human resource development and business
              solutions.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Menghubungkan pengembangan keterampilan praktis, kesiapan karier, sistem SDM &amp;
              legalitas perusahaan, hingga praktik bisnis nyata dalam satu ekosistem yang saling
              menguatkan.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#ecosystem"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#30366F] shadow-lg shadow-[#30366F]/25 transition-all hover:-translate-y-0.5 hover:bg-[#F4F6F8]"
              >
                Explore Our Ecosystem
                <ArrowRight className="h-4 w-4 text-[#258FC3]" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
              >
                Get in Touch
              </a>
            </div>

            {/* 3 Unit Quick Anchor Strip */}
            <div className="mt-10 grid grid-cols-1 gap-3 border-t border-white/20 pt-6 sm:grid-cols-3">
              <a
                href="#ecosystem"
                className="flex items-center gap-3 rounded-xl bg-white/10 px-3.5 py-2.5 backdrop-blur-sm transition hover:bg-white/15"
              >
                <GraduationCap className="h-5 w-5 shrink-0 text-[#65DCE6]" />
                <div>
                  <p className="text-xs font-bold text-white">Cerita Academy</p>
                  <p className="text-[11px] text-white/75">People Development</p>
                </div>
              </a>
              <a
                href="#ecosystem"
                className="flex items-center gap-3 rounded-xl bg-white/10 px-3.5 py-2.5 backdrop-blur-sm transition hover:bg-white/15"
              >
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#65DCE6]" />
                <div>
                  <p className="text-xs font-bold text-white">CK Consulting</p>
                  <p className="text-[11px] text-white/75">HR, Tax &amp; Legal Services</p>
                </div>
              </a>
              <a
                href="#ecosystem"
                className="flex items-center gap-3 rounded-xl bg-white/10 px-3.5 py-2.5 backdrop-blur-sm transition hover:bg-white/15"
              >
                <Scissors className="h-5 w-5 shrink-0 text-[#65DCE6]" />
                <div>
                  <p className="text-xs font-bold text-white">Cerita Rambut</p>
                  <p className="text-[11px] text-white/75">Grooming &amp; Barber Unit</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Visual Showcase: Real HR Training Activity Video */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative overflow-hidden rounded-3xl border border-white/25 bg-[#20243A]/40 p-2.5 shadow-2xl backdrop-blur-md">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#20243A]">
                  <video
                    ref={videoRef}
                    src={BRAND_ASSETS.hrVideos[0].src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover"
                    aria-label="Dokumentasi pelatihan HR Policy Cerita Kerja"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#20243A]/85 via-transparent to-[#20243A]/20" />

                  {/* Top Live Documentation Badge */}
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2 rounded-full bg-[#20243A]/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#65DCE6]" />
                    Real Activity Documentation
                  </div>

                  {/* Video Controls */}
                  <div className="absolute right-3.5 top-3.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleMute}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#20243A]/75 text-white backdrop-blur-md transition hover:bg-[#258FC3]"
                      aria-label={isMuted ? 'Unmute activity video' : 'Mute activity video'}
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#20243A]/75 text-white backdrop-blur-md transition hover:bg-[#258FC3]"
                      aria-label={isPlaying ? 'Pause activity video' : 'Play activity video'}
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </button>
                  </div>

                  {/* Bottom Caption */}
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#65DCE6]">
                      <Layers className="h-3.5 w-3.5" />
                      Cerita Academy &bull; HR Policy Session
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-white/90">
                      Dokumentasi asli kelas pelatihan SDM dan pembahasan regulasi ketenagakerjaan bersama peserta.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
