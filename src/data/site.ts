export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: 'upright' | 'grand';
  name: string;
  priceFormatted: string;
  priceNumber: number;
  duration: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface ServiceArea {
  name: string;
  zone: string;
  details: string;
  examples: string[];
}

export interface GalleryItem {
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE = {
  name: 'Sudarwanto Stemer Piano',
  tagline: 'Jasa stem piano panggilan dengan pendengaran',
  description:
    'Jasa tuning (stem) piano akustik Upright dan Grand dengan pendengaran oleh Bapak Sudarwanto. Rumah di Cibodas Baru, Kota Tangerang. Melayani panggilan area Jadetabek.',
  phoneDisplay: '0813-8861-2734',
  whatsappNumber: '6281388612734',
  address:
    'Jl. Hanila IV, RT.006/RW.007, Cibodas Baru, Kec. Cibodas, Kota Tangerang, Banten 15138',
  plusCode: 'QJX3+5G Cibodas Baru, Kota Tangerang, Banten',
  hours: 'Buka setiap hari sampai pukul 22.00 WIB',
  mapsUrl: 'https://share.google/SueXUZhH6L4FGOWV2',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Jl.+Hanila+IV,+RT.006%2FRW.007,+Cibodas+Baru,+Kec.+Cibodas,+Kota+Tangerang,+Banten+15138&t=&z=16&ie=UTF8&iwloc=&output=embed',
  serviceAreaSummary: 'Jakarta, Depok, Tangerang, Bekasi',
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Tarif', href: '/layanan' },
  { label: 'Galeri', href: '/galeri' },
  { label: 'Tentang', href: '/tentang' },
  { label: 'Area', href: '/area-layanan' },
  { label: 'Kontak', href: '/kontak' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'upright',
    name: 'Upright Piano',
    priceFormatted: 'Rp 350.000',
    priceNumber: 350000,
    duration: '60–90 menit',
    description:
      'Stem seluruh tuts piano tegak (upright) menggunakan pendengaran langsung, dengan acuan A440 Hz. Harga di luar ongkos transport.',
    image: '/images/upright-piano.png',
    highlights: [
      'Penyetelan semua tuts dari bas sampai nada tinggi',
      'Acuan standar A440 Hz',
      'Penyetelan unison dan oktaf dengan telinga',
      'Belum termasuk ongkos transport',
    ],
  },
  {
    id: 'grand',
    name: 'Grand Piano',
    priceFormatted: 'Rp 500.000',
    priceNumber: 500000,
    duration: '90–120 menit',
    description:
      'Stem menyeluruh untuk baby grand maupun grand piano dengan pendengaran langsung, menyesuaikan resonansi papan suara. Harga di luar ongkos transport.',
    image: '/images/grand-piano.png',
    highlights: [
      'Untuk baby grand sampai concert grand',
      'Acuan standar A440 Hz',
      'Disesuaikan dengan karakter resonansi tiap unit',
      'Belum termasuk ongkos transport',
    ],
  },
];

export const SERVICE_AREAS: ServiceArea[] = [
  {
    name: 'Tangerang',
    zone: 'Paling dekat',
    details:
      'Berangkat dari Cibodas Baru, Kota Tangerang. Jadwal paling mudah diatur dan ongkos transport paling ringan.',
    examples: [
      'Cibodas',
      'Karawaci',
      'Kota Tangerang',
      'Cipondoh',
      'Alam Sutera',
      'BSD City',
      'Gading Serpong',
      'Bintaro',
    ],
  },
  {
    name: 'Jakarta',
    zone: 'DKI Jakarta',
    details:
      'Menerima panggilan ke rumah, studio latihan, sekolah musik, dan ruang ibadah di seluruh Jakarta.',
    examples: [
      'Jakarta Barat',
      'Jakarta Selatan',
      'Jakarta Pusat',
      'Jakarta Timur',
      'Jakarta Utara',
    ],
  },
  {
    name: 'Depok',
    zone: 'Jadetabek selatan',
    details:
      'Kunjungan terjadwal ke perumahan dan studio di Depok. Ongkos transport dikabarkan dulu sebelum berangkat.',
    examples: ['Margonda', 'Cinere', 'Sawangan', 'Beji', 'Cimanggis'],
  },
  {
    name: 'Bekasi',
    zone: 'Jadetabek timur',
    details:
      'Melayani area Kota maupun Kabupaten Bekasi dengan kesepakatan hari dan jam lewat WhatsApp.',
    examples: [
      'Bekasi Barat',
      'Bekasi Selatan',
      'Bekasi Timur',
      'Harapan Indah',
      'Summarecon Bekasi',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: '/images/hero-piano.png',
    alt: 'Piano akustik di ruang keluarga yang tenang dan terang',
    title: 'Ruang piano di rumah',
    caption: 'Suasana yang tenang memudahkan proses mendengar nada saat stem berlangsung.',
    category: 'Suasana',
  },
  {
    src: '/images/upright-piano.png',
    alt: 'Bagian dalam upright piano akustik yang terbuka',
    title: 'Upright piano',
    caption: 'Stem piano tegak (upright) Rp 350.000 per sesi, di luar ongkos transport.',
    category: 'Upright',
  },
  {
    src: '/images/grand-piano.png',
    alt: 'Grand piano dengan tutup terbuka di ruangan terang',
    title: 'Grand piano',
    caption: 'Stem grand piano Rp 500.000 per sesi, di luar ongkos transport.',
    category: 'Grand',
  },
  {
    src: '/images/tuning-tools.png',
    alt: 'Peralatan stem piano berupa kunci tuning, karet peredam, dan garpu tala',
    title: 'Peralatan stem',
    caption: 'Kunci tuning, karet peredam (mute), dan garpu tala yang dibawa saat kunjungan.',
    category: 'Peralatan',
  },
  {
    src: '/images/tuning-by-ear.png',
    alt: 'Tangan stemer memutar pin tuning di dalam piano akustik',
    title: 'Menyetel dengan pendengaran',
    caption: 'Setiap senar didengarkan langsung sampai getaran nadanya rata dan bersih.',
    category: 'Proses',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Kenapa disetem pakai pendengaran, bukan aplikasi atau alat?',
    answer:
      'Setiap piano akustik punya panjang senar dan resonansi papan suara yang sedikit berbeda. Dengan mendengarkan langsung, suara antar tuts dan akor terdengar lebih pas dan enak di telinga, bukan cuma cocok di layar angka.',
  },
  {
    question: 'Berapa tarif stem piano di sini?',
    answer:
      'Upright piano Rp 350.000 dan grand piano Rp 500.000 per unit. Tarif tersebut belum termasuk ongkos transport ke lokasi.',
  },
  {
    question: 'Berapa ongkos transport ke lokasi saya?',
    answer:
      'Ongkos dihitung sesuai jarak dari rumah kami di Cibodas Baru, Kota Tangerang. Kirimkan nama kecamatan atau titik lokasi lewat WhatsApp, nanti nominalnya kami infokan dulu sebelum jadwal disepakati.',
  },
  {
    question: 'Berapa lama waktu pengerjaannya?',
    answer:
      'Untuk upright piano biasanya 60 sampai 90 menit. Untuk grand piano sekitar 90 sampai 120 menit, tergantung seberapa jauh nada piano sudah turun.',
  },
  {
    question: 'Seberapa sering piano perlu disetem?',
    answer:
      'Kalau dipakai normal di rumah, idealnya setiap 6 bulan sekali atau minimal setahun sekali. Setelah piano dipindahkan ke ruangan baru, biasanya juga perlu disetem ulang.',
  },
  {
    question: 'Apa yang perlu disiapkan sebelum Bapak datang?',
    answer:
      'Mohon turunkan dulu barang di atas piano seperti vas, foto, atau buku supaya tidak ikut bergetar. Selama proses stem, usahakan ruangan agak tenang karena pengerjaan mengandalkan pendengaran.',
  },
  {
    question: 'Bagaimana cara pesan jadwal?',
    answer:
      'Langsung chat WhatsApp ke 0813-8861-2734 atau isi formulir di halaman Kontak. Cukup sebutkan jenis piano, alamat/area, dan hari yang diinginkan.',
  },
];

export function buildWhatsAppUrl(
  message = 'Halo Pak Sudarwanto, saya mau tanya jadwal stem piano.'
): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
