import ckMarkLogo from '../assets/logos/ck-mark.png'
import ckFullLogo from '../assets/logos/ck-full.png'
import ckcLogo from '../assets/logos/ckc-logo.png'
import crBlackLogo from '../assets/logos/cr-black.png'
import crWhiteLogo from '../assets/logos/cr-white.png'

import founderIsyaImg from '../assets/company/founder-isya.jpg'
import academyGraduatesImg from '../assets/company/academy-graduates.jpg'
import academyHandbookImg from '../assets/company/academy-handbook.jpg'
import academyClassImg from '../assets/company/academy-class.jpg'
import origin2020Img from '../assets/company/origin-2020.jpg'
import rambutHaircutImg from '../assets/company/rambut-haircut.jpg'
import rambutStylingImg from '../assets/company/rambut-styling.jpg'

import client2 from '../assets/testimonials/client-2.jpg'
import client3 from '../assets/testimonials/client-3.jpg'
import client4 from '../assets/testimonials/client-4.jpg'
import client5 from '../assets/testimonials/client-5.jpg'
import client6 from '../assets/testimonials/client-6.jpg'
import client7 from '../assets/testimonials/client-7.jpg'
import client8 from '../assets/testimonials/client-8.jpg'
import client9 from '../assets/testimonials/client-9.jpg'
import client10 from '../assets/testimonials/client-10.jpg'
import client11 from '../assets/testimonials/client-11.jpg'
import client12 from '../assets/testimonials/client-12.jpg'
import client13 from '../assets/testimonials/client-13.jpg'
import client14 from '../assets/testimonials/client-14.jpg'
import client15 from '../assets/testimonials/client-15.jpg'
import client16Papua from '../assets/testimonials/client-16-papua.jpg'
import client17Hyra from '../assets/testimonials/client-17-hyra.jpg'
import client18Traveluce from '../assets/testimonials/client-18-traveluce.jpg'

export const BRAND_ASSETS = {
  ckMark: ckMarkLogo,
  ckFull: ckFullLogo,
  ckcLogo: ckcLogo,
  crBlack: crBlackLogo,
  crWhite: crWhiteLogo,
  founderPhoto: founderIsyaImg,
  academyPhotos: {
    graduates: academyGraduatesImg,
    handbook: academyHandbookImg,
    classroom: academyClassImg,
    origin2020: origin2020Img,
  },
  rambutPhotos: {
    haircut: rambutHaircutImg,
    styling: rambutStylingImg,
  },
  hrVideos: [
  {
    id: 'hr-policy',
    title: 'HR Policy & Labor Regulation Workshop',
    caption:
      'Sesi pemaparan regulasi ketenagakerjaan (PP No. 35, 36 & 37) dan penyusunan peraturan perusahaan.',
    src: '/videos/hr-session-3.mp4',
    unit: 'Cerita Academy',
  },
  {
    id: 'hr-practice',
    title: 'HR System & Compensation Practice',
    caption: 'Praktik langsung pengelolaan data HR dan sistem administrasi SDM bersama mentor.',
    src: '/videos/hr-session-2.mp4',
    unit: 'Cerita Academy',
  },
  {
    id: 'hr-mentoring',
    title: 'Interactive Q&A & Case Discussion',
    caption: 'Pendampingan intensif studi kasus HR dan persiapan karier peserta.',
    src: '/videos/hr-session-1.mp4',
    unit: 'Cerita Academy',
  },
],
}

export interface ClientDocumentation {
  id: string
  companyName: string
  location: string
  province: string
  serviceTag: string
  image: string
}

/**
 * 17 real client documentation photos from assets/Testimoni CK/ and Investor Pitch Deck 2026.
 */
export const VERIFIED_CLIENTS: ClientDocumentation[] = [
  {
    id: 'client-12',
    companyName: 'PT Berkat Aqua Natura',
    location: 'Jakarta Selatan',
    province: 'DKI Jakarta',
    serviceTag: 'Legalitas PT / CV',
    image: client12,
  },
  {
    id: 'client-17',
    companyName: 'PT. Hyra Property Partners',
    location: 'Jakarta',
    province: 'DKI Jakarta',
    serviceTag: 'Legalitas PT / CV',
    image: client17Hyra,
  },
  {
    id: 'client-2',
    companyName: 'PT Apexsoft Digital Agency',
    location: 'Karangasem',
    province: 'Bali',
    serviceTag: 'Legalitas PT / CV',
    image: client2,
  },
  {
    id: 'client-16',
    companyName: 'PT. Papua Development Services',
    location: 'Jayapura',
    province: 'Papua',
    serviceTag: 'Legalitas PT / CV',
    image: client16Papua,
  },
  {
    id: 'client-5',
    companyName: 'PT Solusi Bermain Gim Bersama',
    location: 'Bandung',
    province: 'Jawa Barat',
    serviceTag: 'Legalitas PT / CV',
    image: client5,
  },
  {
    id: 'client-13',
    companyName: 'PT. Putra Agung Group',
    location: 'Bandung',
    province: 'Jawa Barat',
    serviceTag: 'Legalitas PT / CV',
    image: client13,
  },
  {
    id: 'client-18',
    companyName: 'PT. Traveluce Wisata',
    location: 'Bogor',
    province: 'Jawa Barat',
    serviceTag: 'Legalitas PT / CV',
    image: client18Traveluce,
  },
  {
    id: 'client-3',
    companyName: 'PT Medplan Health Training & Center',
    location: 'Karawang',
    province: 'Jawa Barat',
    serviceTag: 'Legalitas PT / CV',
    image: client3,
  },
  {
    id: 'client-4',
    companyName: 'Yayasan Pagi Berdaya Improve',
    location: 'Bogor',
    province: 'Jawa Barat',
    serviceTag: 'Pendirian Yayasan',
    image: client4,
  },
  {
    id: 'client-6',
    companyName: 'PT Tata Laksana Jaya',
    location: 'Bogor',
    province: 'Jawa Barat',
    serviceTag: 'Legalitas PT / CV',
    image: client6,
  },
  {
    id: 'client-8',
    companyName: 'CV Sakinah Utama Logistik',
    location: 'Soreang, Bandung',
    province: 'Jawa Barat',
    serviceTag: 'Legalitas PT / CV',
    image: client8,
  },
  {
    id: 'client-9',
    companyName: 'PT Kyoiku Indonesia Center',
    location: 'Bekasi',
    province: 'Jawa Barat',
    serviceTag: 'Legalitas PT / CV',
    image: client9,
  },
  {
    id: 'client-11',
    companyName: 'PT Kuat Karya Sejahtera',
    location: 'Cimahi',
    province: 'Jawa Barat',
    serviceTag: 'Legalitas PT / CV',
    image: client11,
  },
  {
    id: 'client-14',
    companyName: 'PT. Andalas Sakti Nusantara',
    location: 'Sidoarjo',
    province: 'Jawa Timur',
    serviceTag: 'Legalitas PT / CV',
    image: client14,
  },
  {
    id: 'client-10',
    companyName: 'PT Rizky Jaya Lestari',
    location: 'Riau',
    province: 'Kepulauan Riau',
    serviceTag: 'Legalitas PT / CV',
    image: client10,
  },
  {
    id: 'client-7',
    companyName: 'PT Madinah Qolbu',
    location: 'Kota Palu',
    province: 'Sulawesi Tengah',
    serviceTag: 'Legalitas PT / CV',
    image: client7,
  },
  {
    id: 'client-15',
    companyName: 'PT Untung Bersama Trans',
    location: 'Barru',
    province: 'Sulawesi Selatan',
    serviceTag: 'Legalitas PT / CV',
    image: client15,
  },
]

/**
 * 22 corporate & UMKM clients explicitly listed in Company Profile PDF ("OUR CLIENT").
 */
export const COMPANY_PROFILE_CLIENTS: string[] = [
  'PT Golden Gemilang Nusantara',
  'PT Cahaya Ekonomi Pratama',
  'PT Mega Sakti Trans',
  'PT Star Trans Bandung',
  'PT Kencana Trans Mandiri',
  'PT Bima Digital Network',
  'PT Arumi Jaya Transindo',
  'PT Alpha Digital Entertainment',
  'PT Nakalama Kibaraya Indonesia',
  'PT Anugerah Pesantren Raudhatul',
  'PT Hayatii Exceelent System',
  'PT. Permata Darul Muhajirin',
  'CV Rie Jasa Jaya Raya',
  'CV Sagasta Desta Ganda',
  'PT Samara Unggul Nusantara',
  'CV Sinar Jaya Media',
  'CV Tasela Group Bersaudara',
  'PT Trengginas Ghalib Utama',
  'Pussatcantik Pontianak',
  'Quenbee Nail Art & Eyelash Pontianak',
  'CV Ecogreen Berkah Lestari',
  'Nazmi.id Fashion',
]

export interface BusinessUnit {
  id: 'cerita-academy' | 'ck-consulting' | 'cerita-rambut'
  name: string
  positioning: string
  tagline: string
  description: string
  ecosystemRole: string
  accentColor: string
  badgeBg: string
  services: string[]
  highlights: string[]
  logo?: string
  logoAlt?: string
  logoDark?: boolean
  mediaType: 'video' | 'gallery' | 'brand'
  detailedOverview: string
  deliverables: string[]
  tractionNote: string
}

export const BUSINESS_UNITS: BusinessUnit[] = [
  {
    id: 'cerita-academy',
    name: 'CERITA ACADEMY',
    positioning: 'People Development & Learning',
    tagline: '"We don\'t just train. We prepare people for work."',
    description:
      'Platform pelatihan berbasis praktik untuk mencetak talenta siap kerja — mulai dari Fresh Graduate, Career Switcher, Professional, Employee, hingga Entrepreneur dan Barber Candidate.',
    ecosystemRole: 'Engine 1 — Learn → Assignment → Practice → Assessment → Job Ready',
    accentColor: '#258FC3',
    badgeBg: 'bg-[#258FC3]/10 text-[#258FC3]',
    services: [
      'HR Training & Bootcamp',
      'Corporate Training',
      'Career Development',
      'CV & Interview Preparation',
      'Barber Training',
    ],
    highlights: [
      '1,300+ peserta telah bergabung dalam 30 batch pelatihan (Online & Offline)',
      'Alur terstruktur: Learn → Practice → Assessment → CV, Interview & Psychotest Prep',
      'Mencetak talenta siap kerja termasuk jalur vokasi Barber Training',
    ],
    logo: ckMarkLogo,
    logoAlt: 'Cerita Academy — Cerita Kerja Mark',
    mediaType: 'video',
    detailedOverview:
      'Cerita Academy lahir untuk menjembatani skill gap antara dunia pendidikan dan kebutuhan industri nyata. Dengan 30 batch yang telah berjalan dan 1,300 peserta, setiap program dirancang agar peserta tidak hanya memahami teori, tetapi menguasai praktik kerja, penyusunan CV, persiapan psikotes, dan kesiapan wawancara.',
    deliverables: [
      'HR Training & Bootcamp (Online & Offline) berbasis studi kasus industri',
      'Corporate Training sesuai kebutuhan peningkatan kinerja tim perusahaan',
      'Bimbingan Career Development, CV & Lamaran Kerja, serta Interview Prep',
      'Barber Training terapan yang terhubung langsung dengan praktik di Cerita Rambut',
    ],
    tractionNote: '30 Batch (Online & Offline) • 1,300 Participants • 20 Barber Trainees',
  },
  {
    id: 'ck-consulting',
    name: 'CK CONSULTING',
    positioning: 'Integrated Business Services',
    tagline: '"From People to Business — The business needs more than one service."',
    description:
      'Layanan konsultasi bisnis terintegrasi sejak 2022 yang mendampingi UMKM hingga korporasi melalui solusi menyeluruh di bidang Human Resource, Legalitas Usaha, dan Perpajakan.',
    ecosystemRole: 'Engine 2 — Legal → Tax → HR → Training → Sustainable Business Growth',
    accentColor: '#30366F',
    badgeBg: 'bg-[#30366F]/10 text-[#30366F]',
    services: [
      'Human Resource Consulting',
      'Recruitment & Headhunter',
      'HR System, KPI & SOP',
      'Tax Consulting',
      'Legal & Business Licensing',
      'Company Establishment',
    ],
    highlights: [
      '1,500 pelanggan aktif telah mempercayakan kebutuhan bisnis kepada CK Consulting',
      'Layanan lengkap: HR (KPI, OKR, SOP, Headhunter, Outsourcing), Tax (PKP, SP2DK), Legal (Badan Hukum, Merek, Visa/KITAS, Halal, BPOM)',
      'Mendampingi klien lintas wilayah Indonesia dari Bandung hingga Papua',
    ],
    logo: ckcLogo,
    logoAlt: 'CK Consulting — Tax, Legal & HR Consulting',
    mediaType: 'gallery',
    detailedOverview:
      'CK Consulting beroperasi sejak 2022 sebagai mitra strategis terpadu bagi UMKM, SME, hingga korporasi. Kami menangani pendirian badan hukum (PT, CV, Yayasan), perizinan, pendaftaran merek, Halal/BPOM, kepatuhan pajak (Laporan Pajak, PKP, SP2DK), hingga sistem HR (KPI, OKR, Performance Management, SOP, Recruitment/Headhunter, serta Outsourcing Cleaning Service & Security).',
    deliverables: [
      'Human Resource: Recruitment/Headhunter, HR System, KPI, OKR, Performance Management, SOP, Outsourcing',
      'Tax: Tax Compliance, Laporan Pajak, PKP, SP2DK & Tax Consulting',
      'Legal: Pendirian Badan Hukum, Perizinan Usaha, Pendaftaran Merek, Visa/KITAS, Halal & BPOM',
    ],
    tractionNote: '1,500 Consulting Customers • Layanan Terpadu Sejak 2022',
  },
  {
    id: 'cerita-rambut',
    name: 'CERITA RAMBUT',
    positioning: 'Grooming & Barber Business',
    tagline: '"From Skill to Real Business — Learn → Practice → Work → Business."',
    description:
      'Unit bisnis barber dan grooming yang lahir dari keahlian barber founder — menghubungkan lulusan Barber Training Cerita Academy dengan pengalaman praktik nyata, karier barber, hingga ekspansi outlet.',
    ecosystemRole: 'Engine 3 — Skill Vokasi → Praktik Nyata → Karier & Ekspansi Bisnis',
    accentColor: '#24B8B5',
    badgeBg: 'bg-[#24B8B5]/10 text-[#1B8A88]',
    services: [
      'Haircut & Grooming',
      'Barber Training',
      'Practical Experience',
      'Barber Career Development',
      'Business Expansion',
    ],
    highlights: [
      'Mencapai 200 customers (heads) hanya dalam 2 bulan pertama operasional',
      'Standar kualitas seragam lintas segmen layanan (Entry Rp35K • Middle Rp70K • Premium Rp100–150K)',
      'Satu jalur terintegrasi dari pelatihan barber menuju kapster profesional & pemilik bisnis',
    ],
    logo: crWhiteLogo,
    logoAlt: 'Cerita Rambut Logo',
    logoDark: true,
    mediaType: 'brand',
    detailedOverview:
      'Cerita Rambut merupakan bukti nyata dari The Scale Flywheel Cerita Kerja Group. Berawal dari pengalaman dan skill barber founder serta terhubung langsung dengan Barber Training di Cerita Academy, unit ini membuktikan bahwa keterampilan vokasi dapat tumbuh menjadi bisnis konsumen yang berkelanjutan dan membuka jalur kepemilikan usaha.',
    deliverables: [
      'Layanan Haircut & Grooming berkualitas dengan segmentasi Entry, Middle & Premium',
      'Ruang Practical Experience langsung bagi peserta lulusan Barber Training',
      'Pembinaan jalur karier kapster hingga peluang kemitraan/ekspansi barbershop',
    ],
    tractionNote: '200 Heads dalam 2 Bulan Pertama • Target Ekspansi 500 Lokasi',
  },
]

export const ECOSYSTEM_SYNERGY = [
  {
    step: '01',
    title: 'Cerita Academy → Talent & Skill',
    unit: 'Cerita Academy',
    summary:
      'Melatih individu (HR, karier, dan vokasi barber) melalui alur Learn → Practice → Assessment → Job Ready.',
  },
  {
    step: '02',
    title: 'Cerita Rambut → Practice & Career',
    unit: 'Cerita Rambut',
    summary:
      'Menghubungkan skill terapan ke praktik bisnis konsumen nyata, menciptakan lapangan kerja kapster & peluang usaha.',
  },
  {
    step: '03',
    title: 'CK Consulting → Business Growth',
    unit: 'CK Consulting',
    summary:
      'Mendampingi bisnis dalam Legal, Tax, dan HR agar bertumbuh kuat — dan mendorong kebutuhan talent kembali ke Cerita Academy.',
  },
]

export const ABOUT_DATA = {
  entityLegalName: 'PT Yuzar Technology & Innovation',
  brandGroupName: 'Cerita Kerja Group',
  headline: 'Building People. Empowering Businesses.',
  overview:
    'Cerita Kerja Group (PT Yuzar Technology & Innovation) adalah perusahaan pengembang SDM dan UMKM yang berbasis di Bandung, Indonesia — menjembatani kesenjangan skill lulusan dengan kebutuhan nyata dunia kerja dan pertumbuhan bisnis.',
  history:
    'Didirikan pada tahun 2020 dari satu pertanyaan sederhana: "Bagaimana membuat lulusan lebih siap kerja?" Cerita Kerja berkembang dari sebuah program HR Bootcamp menjadi ekosistem tiga unit bisnis terintegrasi (Cerita Academy, CK Consulting sejak 2022, dan Cerita Rambut di 2026).',
  background:
    'Lulusan perguruan tinggi sering menghadapi kesenjangan keterampilan dengan kebutuhan perusahaan, sementara UMKM dan bisnis bertumbuh memerlukan pendampingan legalitas, perpajakan, dan sistem SDM yang terstruktur. Cerita Kerja hadir menyatukan kedua solusi tersebut.',
  vision:
    'Menjadi mitra strategis dalam pengembangan SDM dan UMKM yang berkontribusi pada pertumbuhan ekonomi yang inklusif dan berkelanjutan.',
  mission: [
    'Mengembangkan SDM yang kompeten dan siap kerja.',
    'Mendorong inovasi dan transformasi UMKM.',
    'Membangun ekosistem kolaboratif antara individu, bisnis, dan komunitas.',
    'Mengedepankan nilai-nilai keberlanjutan dalam setiap pertumbuhan.',
  ],
  targetMarkets: [
    {
      title: 'Individu & Fresh Graduate',
      description: 'Profesional, fresh graduate, dan career switcher yang ingin meningkatkan skill serta kesiapan karier.',
    },
    {
      title: 'Organisasi & Korporasi',
      description: 'Perusahaan, lembaga pemerintah, dan non-profit yang membutuhkan pelatihan SDM serta sistem HR.',
    },
    {
      title: 'UMKM & Business Owners',
      description: 'Pelaku usaha mikro, kecil, dan menengah yang membutuhkan legalitas, kepatuhan pajak, dan inovasi bisnis.',
    },
    {
      title: 'Pendidikan & Komunitas Bisnis',
      description: 'Sekolah, perguruan tinggi, lembaga pelatihan, dan komunitas yang bermitra mencetak talenta siap kerja.',
    },
  ],
  founder: {
    name: 'Isya Yuzar Ansori, S.E., M.M.',
    role: 'Founder & CEO — Cerita Kerja Group (PT Yuzar Technology & Innovation)',
    quote:
      'Cerita Kerja lahir untuk menjembatani gap kesiapan kerja — mempersiapkan talenta yang tidak hanya memiliki gelar, tetapi juga skill dan kesiapan nyata, sekaligus mendampingi bisnis bertumbuh berkelanjutan.',
    bio: 'Berbasis di Bandung, Jawa Barat, Isya Yuzar Ansori memimpin Cerita Kerja Group membangun ekosistem "People Learn. People Work. Businesses Grow." melalui pengembangan SDM (Cerita Academy), layanan legalitas-pajak-HR (CK Consulting), serta ekspansi bisnis nyata (Cerita Rambut).',
    photo: founderIsyaImg,
  },
}

export interface JourneyMilestone {
  period: string
  phase: string
  title: string
  description: string
  tags: string[]
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    period: '2020',
    phase: 'Bootcamp HR',
    title: 'Titik Awal: Menjawab Skill Gap Lulusan',
    description:
      'Dimulai dari pertanyaan sederhana: "Bagaimana membuat lulusan lebih siap kerja?" dengan fokus pada skill praktis, pemahaman industri, dan kesiapan kerja.',
    tags: ['Origin 2020', 'HR Bootcamp'],
  },
  {
    period: '2021 – 2022',
    phase: 'Cerita Academy',
    title: 'Platform Pengembangan Skill & Talent',
    description:
      'Berkembang menjadi Cerita Academy dengan kurikulum terstruktur (Learn → Assignment → Practice → Assessment → CV & Interview Prep) untuk peserta online dan offline.',
    tags: ['Cerita Academy', '30 Batches'],
  },
  {
    period: '2022 – 2023',
    phase: 'CK Consulting',
    title: 'Ekspansi Layanan Bisnis HR, Legal & Tax',
    description:
      'Meluncurkan CK Consulting ("From People to Business") untuk mendampingi pendirian badan hukum, perizinan, perpajakan, rekrutmen, hingga sistem HR, KPI & SOP.',
    tags: ['CK Consulting', '1,500 Customers'],
  },
  {
    period: '2025',
    phase: 'Market Validation',
    title: 'Penguatan Klien Nasional & Pertumbuhan 2×',
    description:
      'Memperluas layanan legalitas dan konsultasi ke berbagai provinsi di Indonesia serta mencatat fondasi revenue Rp480 Juta menuju akselerasi ekosistem.',
    tags: ['National Reach', 'Rp480M Revenue'],
  },
  {
    period: '2026',
    phase: 'Integrated Ecosystem',
    title: 'Cerita Rambut & Scale Ekosistem (Rp960 Juta)',
    description:
      'Meluncurkan Cerita Rambut (200 heads dalam 2 bulan pertama) dan memvalidasi siklus Education → Talent → Business dengan proyeksi pertumbuhan revenue 2× menuju Rp960 Juta.',
    tags: ['Cerita Rambut', '2× Growth'],
  },
]

export interface StatMetric {
  value: string
  numericTarget?: number
  prefix?: string
  suffix?: string
  label: string
  sublabel: string
}

export const WHY_CHOOSE_METRICS: StatMetric[] = [
  {
    value: '1,500',
    numericTarget: 1500,
    suffix: '+',
    label: 'CK Consulting Customers',
    sublabel: 'Pelanggan bisnis aktif yang mempercayakan layanan HR, Legal & Tax.',
  },
  {
    value: '1,300',
    numericTarget: 1300,
    suffix: '+',
    label: 'Cerita Academy Participants',
    sublabel: 'Peserta lulusan dari 30 batch pelatihan Online & Offline.',
  },
  {
    value: '200',
    numericTarget: 200,
    suffix: '+',
    label: 'Cerita Rambut Heads',
    sublabel: 'Pelanggan terlayani hanya dalam 2 bulan pertama operasional.',
  },
  {
    value: '2×',
    numericTarget: 2,
    suffix: '×',
    label: 'Revenue Growth (Rp480M → Rp960M)',
    sublabel: 'Pertumbuhan pendapatan 2 kali lipat dari 2025 menuju 2026.',
  },
]

export const ADVANTAGES = [
  {
    title: 'Integrated Business Ecosystem',
    description:
      'The Scale Flywheel menghubungkan Cerita Academy, Cerita Rambut, dan CK Consulting dalam satu siklus pertumbuhan yang saling memperkuat.',
  },
  {
    title: 'Proven Market Traction',
    description:
      'Tervalidasi oleh 1,500 pelanggan konsultasi, 1,300 peserta pelatihan di 30 batch, 20 peserta Barber Training, dan 200 pelanggan grooming di 2 bulan awal.',
  },
  {
    title: 'Practical Learning Approach',
    description:
      'Peserta menjalani alur Learn → Assignment → Practice → Assessment → CV, Interview & Psychotest Preparation hingga benar-benar Job Ready.',
  },
  {
    title: 'Comprehensive Business Solutions',
    description:
      'Satu mitra untuk HR (KPI, OKR, SOP, Headhunter, Outsourcing), Pajak (Laporan, PKP, SP2DK), hingga Legalitas (Badan Hukum, Merek, Halal, BPOM, KITAS).',
  },
  {
    title: 'Long-Term Partnership',
    description:
      'Satu pelanggan dapat bertumbuh bersama ekosistem kami dari tahap awal belajar karier hingga scale-up perusahaan.',
  },
]

export interface RoadmapItem {
  id: string
  pillar: string
  category: 'Proven 2026' | '5-Year Expansion Target' | 'Technology & Ecosystem'
  title: string
  description: string
  deliverables: string[]
}

export const FUTURE_ROADMAP: RoadmapItem[] = [
  {
    id: 'roadmap-academy',
    pillar: 'Cerita Academy',
    category: '5-Year Expansion Target',
    title: 'Top 10 HR Training Brand di Indonesia',
    description:
      'Scale dari ±30 peserta online/bulan menuju 60–100 peserta/bulan serta memperkuat posisi sebagai Bandung leading HR bootcamp dan Top 10 HR Training Brand nasional.',
    deliverables: [
      '4 pilar tim khusus: Curriculum, Assignment, Training & Career Team',
      'Scale kapasitas kelas menjadi 60–100 peserta per bulan',
      'Ekosistem penyaluran karier penuh menuju perusahaan mitra',
    ],
  },
  {
    id: 'roadmap-consulting',
    pillar: 'CK Consulting',
    category: 'Proven 2026',
    title: 'Specialist Consulting: SME → Large Enterprise',
    description:
      'Bertransformasi dari layanan umum menjadi specialist consulting company dengan divisi ahli untuk melayani segmen SME, Mid Market, hingga Large Enterprise.',
    deliverables: [
      'HR Division: HR Expert, Recruitment Expert & OD Expert',
      'Tax Division: Tax Consultant, Tax Compliance & Tax Advisory',
      'Legal Division: Corporate Legal, Immigration (Visa/KITAS) & Licensing',
    ],
  },
  {
    id: 'roadmap-rambut',
    pillar: 'Cerita Rambut',
    category: '5-Year Expansion Target',
    title: 'Ekspansi 1 Lokasi Menuju 500 Lokasi Nasional',
    description:
      'Menargetkan ekspansi jaringan barbershop ke Bandung Raya, Purwakarta, Subang, Cianjur, Sukabumi, Jabodetabek, hingga seluruh Indonesia dengan satu standar kualitas.',
    deliverables: [
      'Target 5 tahun: 500 lokasi dengan standar layanan seragam',
      'Segmentasi harga terukur: Entry Rp35K | Middle Rp70K | Premium Rp100–150K',
      'Jalur karier kapster menuju Barbershop Owner melalui ekosistem',
    ],
  },
  {
    id: 'roadmap-tech',
    pillar: 'PT Yuzar Technology & Innovation',
    category: 'Technology & Ecosystem',
    title: 'Digitalisasi Ekosistem & Scale Timeline (2026–2031)',
    description:
      'Membangun infrastruktur teknologi terpadu dan membuka peluang strategic equity participation (hingga 50% equity sesuai valuasi & growth plan tervalidasi).',
    deliverables: [
      'Pengembangan CRM, Learning Platform, Customer Database & Automation',
      'Roadmap bertahap: 2026 Proven → 2027–2028 Scale → 2029–2030 Expand → 2031 Ecosystem',
      'Kemitraan investasi strategis untuk akselerasi tiga business engine',
    ],
  },
]

export const INSIGHT_CATEGORIES = [
  'All',
  'Human Resources',
  'Career Development',
  'Business & Entrepreneurship',
  'Tax & Legal',
  'Training & Development',
  'Company Updates',
] as const

export type InsightCategory = (typeof INSIGHT_CATEGORIES)[number]

export interface InsightArticle {
  id: string
  category: Exclude<InsightCategory, 'All'>
  title: string
  excerpt: string
  statusLabel: string
  readTime: string
  bodyPlaceholder: string[]
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'insight-hr-policy',
    category: 'Human Resources',
    title: 'Menyusun Sistem HR, KPI, OKR & SOP yang Efektif bagi Bisnis Bertumbuh',
    excerpt:
      '[Editorial Placeholder] Panduan praktis menyelaraskan struktur organisasi, regulasi ketenagakerjaan, dan KPI agar perusahaan siap scale dari SME ke Mid Market.',
    statusLabel: 'Editorial Draft Placeholder',
    readTime: 'Template 4 min read',
    bodyPlaceholder: [
      'Artikel placeholder ini disiapkan untuk kanal edukasi Human Resources Cerita Kerja.',
      'Konten lengkap dapat diisi studi kasus dari kelas HR Policy Cerita Academy dan pendampingan sistem SDM oleh CK Consulting.',
    ],
  },
  {
    id: 'insight-legal-pt',
    category: 'Tax & Legal',
    title: 'Checklist Pendirian Badan Hukum, Merek, dan Kepatuhan Pajak (PKP & SP2DK)',
    excerpt:
      '[Editorial Placeholder] Langkah penting menjaga kepatuhan hukum dan efisiensi pajak usaha sejak pendirian PT/CV hingga pengurusan izin lanjutan.',
    statusLabel: 'Editorial Draft Placeholder',
    readTime: 'Template 5 min read',
    bodyPlaceholder: [
      'Artikel placeholder untuk kategori Tax & Legal.',
      'Siap diisi panduan resmi CK Consulting seputar badan hukum, pendaftaran merek, Halal/BPOM, dan pelaporan pajak.',
    ],
  },
  {
    id: 'insight-career-readiness',
    category: 'Career Development',
    title: 'Menutup Skill Gap: Alur Persiapan CV, Psikotes & Interview agar Job Ready',
    excerpt:
      '[Editorial Placeholder] Bagaimana pendekatan belajar berbasis tugas, praktik nyata, dan asesmen meningkatkan peluang fresh graduate maupun career switcher.',
    statusLabel: 'Editorial Draft Placeholder',
    readTime: 'Template 4 min read',
    bodyPlaceholder: [
      'Artikel placeholder untuk kategori Career Development & Training.',
      'Mengangkat metodologi Learn → Assignment → Practice → Assessment → Job Ready di Cerita Academy.',
    ],
  },
  {
    id: 'insight-barber-ecosystem',
    category: 'Business & Entrepreneurship',
    title: 'The Scale Flywheel: Mengubah Keterampilan Vokasi Menjadi Bisnis Konsumen',
    excerpt:
      '[Editorial Placeholder] Studi model Cerita Rambut dalam menghubungkan Barber Training dengan pengalaman praktik nyata dan rencana ekspansi 500 lokasi.',
    statusLabel: 'Editorial Draft Placeholder',
    readTime: 'Template 3 min read',
    bodyPlaceholder: [
      'Artikel placeholder untuk kategori Business & Entrepreneurship / Company Updates.',
      'Menyoroti sinergi Cerita Academy, Cerita Rambut, dan CK Consulting dalam Growth Ecosystem Plan 2026.',
    ],
  },
]

export const CONTACT_INFO = {
  companyName: 'Cerita Kerja Group — PT Yuzar Technology & Innovation',
  email: 'Ceritakerja.id@gmail.com',
  whatsappNumberRaw: '6282338428494',
  whatsappDisplay: '0823-3842-8494',
  whatsappUrl: 'https://wa.me/6282338428494',
  officePhoneDisplay: '+62 851-5617-1175',
  address:
    'Jalan Holtikultura RT 08 RW 15 No. 5, Blok D5, Komplek Tanimulya, Kecamatan Ngamprah, Kabupaten Bandung Barat, Jawa Barat',
  instagramHandle: '@ceritakerja.id',
  instagramUrl: 'https://instagram.com/ceritakerja.id',
  websiteUrl: 'https://www.ceritakerja.co.id',
  websiteDisplay: 'www.ceritakerja.co.id',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.237727873732!2d107.52468667549316!3d-6.862087893136332!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e500264c9af9%3A0xc03321de779619aa!2sOffice%20Ceritakerja.id!5e0!3m2!1sid!2sid!4v1797062044474!5m2!1sid!2sid',
}
