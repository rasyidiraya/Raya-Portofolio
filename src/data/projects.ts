export const SITE = {
  brand: 'RAYA',
  fullName: 'Rasyidi Raya',
  handle: 'sidth',
  role: 'WEB DEVELOPER',
  location: 'Bandung, Indonesia',
  status: 'Open to work & internship',
  year: '2026',
  domain: 'https://raya-arsnxx.vercel.app',
  email: 'rasyidiraya2007@gmail.com',
  whatsappDisplay: '+62 895-3898-29222',
  whatsappHref: 'https://wa.me/62895389829222',
  heroStatementLine1: 'BUILDING CLEAN WEB',
  heroStatementLine2: 'APPS & INTERFACES.',
  heroDescription:
    'Tersertifikasi BNSP Junior Programmer dengan pengalaman membangun aplikasi Laravel, CodeIgniter 4, Filament v3, dan React Native (Expo).',
  footerSummary:
    'Tertarik dengan profil atau pengalaman proyek saya? Silakan hubungi lewat email, WhatsApp, atau LinkedIn.',
  techStack: [
    'Laravel',
    'PHP',
    'CodeIgniter 4',
    'Filament v3',
    'TailwindCSS',
    'MySQL',
    'JavaScript',
    'React Native (Expo)',
    'Python',
    'Kali Linux',
  ],
} as const;

export interface GallerySlide {
  label: string;
  title: string;
  caption: string;
  tags: string[];
  image?: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  index: string;
  category: string;
  year: string;
  title: string;
  statusLabel: string;
  summary: string;
  overview: string;
  challenge?: string;
  solution?: string;
  metrics?: ProjectMetric[];
  highlights?: string[];
  role: string;
  services: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  statusNote: string;
  layout: 'portrait' | 'panoramic';
  useShutter: boolean;
  plateTheme: 'ink' | 'paper' | 'red';
  coverImage?: string;
  heroImage?: string;
  gallery: GallerySlide[];
  nextSlug: string | null;
}

export const PROJECTS: Project[] = [
  {
    slug: 'lab-hci-unpad',
    index: '01',
    category: 'Laravel',
    year: '2026',
    title: 'LAB HCI UNPAD',
    statusLabel: 'GITHUB REPO',
    summary:
      'Portal web dan panel admin Lab HCI Dept. Ilmu Komputer UNPAD berbasis Laravel 12 selama PKL (Jan–Apr 2026).',
    overview:
      'Dikembangkan selama PKL empat bulan di Departemen Ilmu Komputer Universitas Padjadjaran. Portal ini menyatukan informasi profil lab, riset, berita, galeri, dataset, reservasi, serta panel manajemen konten internal berbasis Laravel 12 MVC, PHP 8.2, dan MySQL.',
    challenge:
      'Laboratorium membutuhkan fondasi portal resmi terpadu yang memisahkan halaman informasi publik dari sistem manajemen konten admin, lengkap dengan autentikasi akun yang aman untuk peneliti dan pengelola.',
    solution:
      'Merancang struktur routing modular dengan 11 controller publik, autentikasi Laravel + Google OAuth (Laravel Socialite), serta area admin terproteksi middleware auth/admin dengan 7 modul CRUD resource.',
    metrics: [
      { value: 'Laravel 12', label: 'PHP 8.2 · MySQL' },
      { value: '7 Modul', label: 'CRUD Panel Admin' },
      { value: '11+', label: 'Halaman & Route Publik' },
      { value: 'OAuth 2.0', label: 'Login Google Socialite' },
    ],
    highlights: [
      'Portal publik lengkap: Home, About (Profile, Members, Facilities), Research (Topics, Publications), Gallery, Dataset, Reservation, News (slug), Collaboration, Career, dan Contact.',
      'Sistem autentikasi standar dan login Google OAuth menggunakan Laravel Socialite, plus halaman profil pengguna terproteksi.',
      'Panel Admin dengan middleware khusus mencakup CRUD News, Gallery, Jobs, Users, Research Topics, Publications, dan Research Projects.',
      'Monitoring aplikasi terintegrasi menggunakan Laravel Nightwatch.',
    ],
    role: 'PKL Web Developer · HCI Lab UNPAD',
    services: 'Laravel 12, PHP 8.2, Blade, Tailwind CSS, Bootstrap 5, MySQL',
    stack: ['Laravel 12', 'PHP 8.2', 'Blade', 'MySQL', 'Socialite'],
    repoUrl: 'https://github.com/rasyidiraya/-lab-hci-unpad',
    statusNote: 'Kode sumber tersedia di GitHub — belum ada live demo publik',
    layout: 'panoramic',
    useShutter: false,
    plateTheme: 'ink',
    coverImage: '/images/rasyidi/projects/lab-hci-showcase.jpg',
    heroImage: '/images/rasyidi/projects/lab-hci-showcase.jpg',
    gallery: [
      {
        label: '01 / BACKEND ARCHITECTURE',
        title: 'LARAVEL MVC & MYSQL',
        caption:
          'Pemisahan route publik, auth/Google OAuth, dan middleware admin agar pengembangan lanjutan tim internal mudah dirawat.',
        tags: ['Laravel 12', 'MySQL', 'Socialite'],
      },
    ],
    nextSlug: 'spmb-bn666',
  },
  {
    slug: 'spmb-bn666',
    index: '02',
    category: 'Laravel',
    year: '2026',
    title: 'SPMB-BN666',
    statusLabel: 'GITHUB REPO',
    summary:
      'Sistem Penerimaan Murid Baru (SPMB) berbasis Laravel 11 dengan 5 role pengguna, verifikasi OTP, dan dashboard analitik.',
    overview:
      'Aplikasi web full-stack untuk mengotomatisasi alur pendaftaran siswa baru secara online — mulai dari registrasi akun dengan OTP email, pengisian formulir, unggah berkas, verifikasi administrasi & pembayaran, hingga cetak kartu ujian digital.',
    challenge:
      'Proses penerimaan siswa manual rentan tercecer pada tahap pemeriksaan berkas, konfirmasi bukti transfer, serta rekapitulasi kuota antar jurusan dan gelombang pendaftaran.',
    solution:
      'Membangun sistem multi-role (5 level hak akses) di Laravel 11 dan MySQL dengan alur status terstruktur, verifikasi OTP email, grafik sebaran Chart.js, peta domisili Leaflet.js, dan ekspor laporan Excel.',
    metrics: [
      { value: 'Laravel 11', label: 'PHP 8.2+ · MySQL 8.0' },
      { value: '5 Role', label: 'Multi-Role Access Control' },
      { value: '5 Jurusan', label: 'PPLG, DKV, ANM, AKT, BDP' },
      { value: 'OTP & XLSX', label: 'Verifikasi Email & Ekspor' },
    ],
    highlights: [
      'Calon Murid: registrasi dengan verifikasi OTP email, formulir terpadu, unggah berkas (Ijazah/SKL, Akta, KK, KIP maks 5MB), upload bukti bayar, cek status real-time, dan cetak kartu ujian.',
      'Administrator: dashboard statistik harian (Chart.js), master jurusan & gelombang, kelola user panitia, peta sebaran wilayah (Leaflet.js / OpenStreetMap), serta log aktivitas (audit trail).',
      'Verifikator Administrasi: checklist dokumen digital dan catatan koreksi spesifik untuk pendaftar.',
      'Staff Keuangan: validasi bukti transfer (PAYMENT_ACCEPT / PAYMENT_REJECT) dan rekap arus kas per gelombang.',
      'Kepala Sekolah: dashboard monitoring eksekutif read-only dan ekspor laporan pendaftaran ke format Microsoft Excel.',
    ],
    role: 'Web Developer · Full-Stack MVC',
    services: 'Laravel 11, PHP 8.2, Bootstrap 4.6, MySQL, Chart.js, Leaflet.js',
    stack: ['Laravel 11', 'PHP 8.2', 'MySQL', 'Chart.js', 'Leaflet.js'],
    repoUrl: 'https://github.com/rasyidiraya/SPMB-BN666',
    statusNote: 'Source code & dokumentasi lengkap tersedia di GitHub',
    layout: 'panoramic',
    useShutter: false,
    plateTheme: 'paper',
    coverImage: '/images/rasyidi/projects/spmb-bn666-showcase.jpg',
    heroImage: '/images/rasyidi/projects/spmb-bn666-showcase.jpg',
    gallery: [
      {
        label: '01 / ADMIN WORKFLOW',
        title: 'VERIFIKASI DATA SISWA',
        caption:
          'Panel pencatatan, verifikasi berkas & pembayaran, serta monitoring eksekutif berbasis database relasional MySQL.',
        tags: ['MySQL', '5 Roles', 'Chart.js'],
      },
    ],
    nextSlug: 'coffee-shop-website',
  },
  {
    slug: 'coffee-shop-website',
    index: '03',
    category: 'UMKM Demo',
    year: '2026',
    title: 'COFFEE SHOP WEBSITE',
    statusLabel: 'LIVE DEMO · NAXTIT',
    summary:
      'Website demo kedai kopi dengan menu digital, galeri, halaman profil, dan tampilan responsif.',
    overview:
      'Dibuat sebagai website demo di NaxtIT untuk memperlihatkan bagaimana kedai kopi dapat menampilkan menu digital, suasana tempat lewat galeri, serta informasi kontak dengan tampilan responsif yang nyaman dibuka dari ponsel maupun desktop.',
    role: 'Web Developer (Part-Time) · NaxtIT',
    services: 'Demo Website, Digital Menu, Gallery, Responsive UI',
    stack: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    liveUrl: 'https://coffeshopwebsite.infinityfreeapp.com/about',
    statusNote: 'Live demo tersedia · Repositori privat',
    layout: 'panoramic',
    useShutter: false,
    plateTheme: 'red',
    coverImage: '/images/rasyidi/projects/proj-angka9.webp',
    heroImage: '/images/rasyidi/projects/proj-angka9.webp',
    gallery: [
      {
        label: '01 / STOREFRONT',
        title: 'MENU DIGITAL & HARGA',
        caption:
          'Susunan kategori kopi dan non-kopi yang mudah dipindai langsung dari layar ponsel.',
        tags: ['Digital Menu', 'Mobile Ready', 'Responsive'],
        image: '/images/rasyidi/projects/angka9cfe.webp',
      },
      {
        label: '02 / VISUAL & INFO',
        title: 'GALERI & LOKASI KEDAI',
        caption:
          'Bagian galeri suasana tempat, ringkasan jam operasional, dan navigasi responsif.',
        tags: ['Gallery Layout', 'Responsive UI'],
      },
    ],
    nextSlug: 'flower-bouquet-website',
  },
  {
    slug: 'flower-bouquet-website',
    index: '04',
    category: 'UMKM Demo',
    year: '2026',
    title: 'FLOWER BOUQUET WEBSITE',
    statusLabel: 'LIVE DEMO · OUTREACH',
    summary:
      'Website katalog buket bunga untuk mendukung kegiatan outreach UMKM di NaxtIT.',
    overview:
      'Katalog produk digital untuk usaha buket bunga yang dirancang agar pengunjung dapat menelusuri varian buket dengan cepat dan langsung menghubungi penjual. Digunakan sebagai contoh website dalam kegiatan outreach tim NaxtIT.',
    role: 'Web Developer (Part-Time) · NaxtIT',
    services: 'Product Catalog, UMKM Outreach Demo, Responsive Web',
    stack: ['HTML', 'CSS', 'JavaScript', 'Product Catalog'],
    liveUrl: 'https://buketbungawebsite.wuaze.com/',
    statusNote: 'Live demo tersedia · Repositori privat',
    layout: 'panoramic',
    useShutter: false,
    plateTheme: 'ink',
    coverImage: '/images/rasyidi/projects/proj-zulfa.webp',
    heroImage: '/images/rasyidi/projects/proj-zulfa.webp',
    gallery: [
      {
        label: '01 / CATALOG DESIGN',
        title: 'KATALOG VARIAN BUKET',
        caption:
          'Tampilan daftar produk yang rapi dengan hirarki harga dan informasi pemesanan jelas.',
        tags: ['Product Catalog', 'Clean Hierarchy', 'UMKM'],
        image: '/images/rasyidi/projects/zfbqt.webp',
      },
      {
        label: '02 / CONVERSION PATH',
        title: 'ALUR ORDER CEPAT',
        caption:
          'Dirancang agar pengunjung ponsel bisa langsung berpindah dari katalog menuju kontak penjual.',
        tags: ['Mobile-First', 'Direct Contact'],
      },
    ],
    nextSlug: 'laundry-service-website',
  },
  {
    slug: 'laundry-service-website',
    index: '05',
    category: 'UMKM Demo',
    year: '2026',
    title: 'LAUNDRY SERVICE WEBSITE',
    statusLabel: 'LIVE DEMO · NAXTIT',
    summary:
      'Website company profile layanan laundry dengan paket layanan, FAQ, dan layout mobile-first.',
    overview:
      'Demo ini memprioritaskan kejelasan informasi layanan: daftar paket dengan estimasi harga, FAQ singkat untuk pertanyaan umum, dan tata letak mobile-first agar mudah dibaca di layar kecil tanpa harus scroll jauh.',
    role: 'Web Developer (Part-Time) · NaxtIT',
    services: 'Company Profile, Service Packages, FAQ, Mobile-First UI',
    stack: ['HTML', 'CSS', 'JavaScript', 'Mobile-First'],
    liveUrl: 'https://laundry.wuaze.com/',
    statusNote: 'Live demo tersedia · Repositori privat',
    layout: 'panoramic',
    useShutter: false,
    plateTheme: 'paper',
    coverImage: '/images/rasyidi/projects/proj-kiyowash.webp',
    heroImage: '/images/rasyidi/projects/proj-kiyowash.webp',
    gallery: [
      {
        label: '01 / CUSTOMER CLARITY',
        title: 'FAQ & MOBILE-FIRST UI',
        caption:
          'Bagian tanya jawab pelanggan untuk mengurangi pertanyaan berulang dengan tata letak ramah ponsel.',
        tags: ['FAQ Section', 'Mobile-First'],
      },
    ],
    nextSlug: 'fashion-store-website',
  },
  {
    slug: 'fashion-store-website',
    index: '06',
    category: 'UMKM Demo',
    year: '2026',
    title: 'FASHION STORE WEBSITE',
    statusLabel: 'LIVE DEMO · NAXTIT',
    summary:
      'Website demo toko fashion untuk menampilkan katalog produk, kategori pakaian, dan tampilan responsif.',
    overview:
      'Website demo ini dirancang untuk membantu bisnis fashion menampilkan koleksi produk secara rapi di ponsel maupun desktop, dengan navigasi kategori yang jelas dan alur kontak cepat ke penjual.',
    role: 'Web Developer (Part-Time) · NaxtIT',
    services: 'UMKM Demo, Product Catalog, Responsive Web',
    stack: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    liveUrl: 'https://fashionwebsite.wuaze.com/',
    statusNote: 'Live demo tersedia · Repositori privat',
    layout: 'panoramic',
    useShutter: false,
    plateTheme: 'ink',
    gallery: [],
    nextSlug: 'craft-store-website',
  },
  {
    slug: 'craft-store-website',
    index: '07',
    category: 'Laravel',
    year: '2025',
    title: 'CRAFT STORE WEBSITE',
    statusLabel: 'ARCHIVE',
    summary:
      'Website katalog dan profil toko kerajinan berbasis Laravel dengan tampilan responsif.',
    overview:
      'Arsip proyek web toko kerajinan tangan berbasis Laravel MVC yang menampilkan koleksi produk, detail informasi usaha, serta navigasi yang rapi untuk pengguna desktop maupun mobile.',
    role: 'Web Developer · Archive Project',
    services: 'Laravel, PHP, MySQL, Responsive Web',
    stack: ['Laravel', 'PHP', 'MySQL'],
    statusNote: 'Proyek arsip — belum ada live demo publik',
    layout: 'panoramic',
    useShutter: false,
    plateTheme: 'paper',
    coverImage: '/images/rasyidi/projects/proj-rumahbagus.webp',
    heroImage: '/images/rasyidi/projects/proj-rumahbagus.webp',
    gallery: [],
    nextSlug: 'florist-catalog-website',
  },
  {
    slug: 'florist-catalog-website',
    index: '08',
    category: 'CodeIgniter 4',
    year: '2025',
    title: 'FLORIST CATALOG WEBSITE',
    statusLabel: 'ARCHIVE',
    summary:
      'Website katalog florist berbasis CodeIgniter 4 untuk menampilkan produk rangkaian bunga secara terstruktur.',
    overview:
      'Arsip proyek pengembangan web katalog bunga menggunakan arsitektur MVC CodeIgniter 4 dengan pengelolaan daftar produk dan tampilan mobile-friendly.',
    role: 'Web Developer · Archive Project',
    services: 'CodeIgniter 4, PHP, MySQL, Product Catalog',
    stack: ['CodeIgniter 4', 'PHP', 'MySQL'],
    statusNote: 'Proyek arsip — belum ada live demo publik',
    layout: 'panoramic',
    useShutter: false,
    plateTheme: 'red',
    coverImage: '/images/rasyidi/projects/proj-dbloom.webp',
    heroImage: '/images/rasyidi/projects/proj-dbloom.webp',
    gallery: [],
    nextSlug: 'plusminus-tracker',
  },
  {
    slug: 'plusminus-tracker',
    index: '09',
    category: 'Mobile',
    year: '2025',
    title: 'PLUSMINUS TRACKER',
    statusLabel: 'ARCHIVE',
    summary:
      'Aplikasi mobile lintas platform untuk pencatatan pemasukan dan pengeluaran menggunakan React Native (Expo).',
    overview:
      'Proyek eksplorasi mobile lintas platform menggunakan React Native (Expo) untuk membangun antarmuka pencatatan keuangan sederhana yang ringan, bersih, dan mudah digunakan di ponsel.',
    role: 'Mobile Developer · Archive Project',
    services: 'React Native (Expo), JavaScript, Mobile UI',
    stack: ['React Native', 'Expo', 'JavaScript'],
    statusNote: 'Proyek arsip — aplikasi mobile eksplorasi',
    layout: 'panoramic',
    useShutter: false,
    plateTheme: 'ink',
    coverImage: '/images/rasyidi/projects/proj-plusminus.webp',
    heroImage: '/images/rasyidi/projects/proj-plusminus.webp',
    gallery: [],
    nextSlug: null,
  },
];

export const FEATURED_PROJECTS = PROJECTS.slice(0, 5);
export const ARCHIVE_PROJECTS = PROJECTS.slice(5);

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export const PRACTICE_DISCIPLINES = [
  {
    index: '001',
    title: 'WEB DEVELOPMENT',
    description:
      'Pengembangan aplikasi web end-to-end dengan arsitektur MVC, database relasional, dan tampilan responsif.',
    stack: ['Laravel', 'CodeIgniter 4', 'PHP', 'MySQL', 'JavaScript'],
    plateTheme: 'ink' as const,
  },
  {
    index: '002',
    title: 'ADMIN PANEL & DASHBOARD',
    description:
      'Pembuatan back-office panel untuk pengelolaan data, role pengguna, dan operasional harian.',
    stack: ['Filament v3', 'Laravel', 'MySQL', 'Role-Based Access'],
    plateTheme: 'red' as const,
  },
  {
    index: '003',
    title: 'UMKM & BUSINESS WEBSITES',
    description:
      'Pengalaman membuat company profile dan katalog produk yang rapi serta ramah perangkat mobile.',
    stack: ['Company Profile', 'Product Catalog', 'Laravel', 'TailwindCSS'],
    plateTheme: 'paper' as const,
  },
  {
    index: '004',
    title: 'MOBILE APP DEVELOPMENT',
    description:
      'Eksplorasi dan pembuatan antarmuka mobile lintas platform yang ringan dan mudah digunakan.',
    stack: ['React Native (Expo)', 'JavaScript', 'TailwindCSS'],
    plateTheme: 'ink' as const,
  },
];

export const EXPERIENCE_ITEMS = [
  {
    period: 'MAY 2026 — PRESENT',
    title: 'NaxtIT',
    role: 'Web Developer (Part-Time)',
    detail:
      'Membangun website demo UMKM dan sistem klien dengan Laravel, Filament v3, dan CodeIgniter 4.',
  },
  {
    period: 'JAN — APR 2026',
    title: 'HCI Lab UNPAD',
    role: 'PKL Web Developer',
    detail:
      'Merancang arsitektur Laravel MVC dan membangun halaman awal website resmi Lab HCI; pengembangan lanjutan diteruskan tim internal setelah PKL selesai. Repo tersedia di GitHub.',
  },
];

export const EDUCATION_ITEMS = [
  {
    period: '2026 — PRESENT',
    title: 'Universitas Teknologi Bandung',
    role: 'Informatics Engineering',
    detail: 'Belajar mandiri Cybersecurity: Kali Linux & Python.',
  },
  {
    period: 'GRADUATED 2026',
    title: 'SMK Bakti Nusantara 666',
    role: 'Software & Game Development (PPLG)',
    detail: 'Fokus dasar rekayasa perangkat lunak dan pengembangan web.',
  },
];

export const CREDENTIALS = [
  { year: '2026', title: 'BNSP Junior Programmer', issuer: 'BNSP' },
  {
    year: '2026',
    title: 'Cisco Introduction to Cybersecurity',
    issuer: 'Cisco',
  },
];

export const PROFILE_INFO = [
  {
    index: '[ 01 ]',
    question: 'FOKUS PERAN',
    answer:
      'Web Developer (Full-Stack / Backend MVC) serta antarmuka mobile lintas platform menggunakan React Native (Expo).',
  },
  {
    index: '[ 02 ]',
    question: 'TECH STACK UTAMA',
    answer:
      'Laravel, PHP, CodeIgniter 4, Filament v3, TailwindCSS, MySQL, JavaScript, dan React Native (Expo). Sedang mendalami Python & Kali Linux.',
  },
  {
    index: '[ 03 ]',
    question: 'PENGALAMAN & SERTIFIKASI',
    answer:
      'Web Developer (Part-Time) di NaxtIT, PKL Web Developer di HCI Lab UNPAD, tersertifikasi BNSP Junior Programmer, dan Cisco Introduction to Cybersecurity.',
  },
  {
    index: '[ 04 ]',
    question: 'KONTAK & PROFIL LENGKAP',
    answer:
      'Untuk keperluan rekrutmen atau diskusi teknis, silakan hubungi via email (rasyidiraya2007@gmail.com), WhatsApp (+62 895-3898-29222), atau LinkedIn.',
  },
];

export const SOCIAL_LINKS = [
  { label: 'GITHUB', href: 'https://github.com/rasyidiraya' },
  {
    label: 'LINKEDIN',
    href: 'https://www.linkedin.com/in/rasyidi-raya-97ba2a374',
  },
  {
    label: 'INSTAGRAM',
    href: 'https://www.instagram.com/rasyidi_raya/',
  },
];
