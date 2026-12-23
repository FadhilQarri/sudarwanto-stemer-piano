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
  tagline: 'Tuning Piano Akustik dengan Pendengaran',
  description:
    'Layanan khusus tuning (stem) piano akustik dengan pendengaran oleh Bapak Sudarwanto. Berbasis di Cibodas Baru, Kota Tangerang, melayani panggilan ke seluruh Jadetabek.',
  phoneDisplay: '0813-8861-2734',
  whatsappNumber: '6281388612734',
  address:
    'Jl. Hanila IV, RT.006/RW.007, Cibodas Baru, Kec. Cibodas, Kota Tangerang, Banten 15138',
  plusCode: 'QJX3+5G Cibodas Baru, Kota Tangerang, Banten',
  hours:
    'Buka setiap hari hingga pukul 22.00 WIB (penjadwalan kunjungan melalui WhatsApp)',
  mapsUrl: 'https://share.google/SueXUZhH6L4FGOWV2',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Jl.+Hanila+IV,+RT.006%2FRW.007,+Cibodas+Baru,+Kec.+Cibodas,+Kota+Tangerang,+Banten+15138&t=&z=16&ie=UTF8&iwloc=&output=embed',
  serviceAreaSummary: 'Melayani Jadetabek (Jakarta, Depok, Tangerang, Bekasi)',
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Layanan & Harga', href: '/layanan' },
  { label: 'Galeri', href: '/galeri' },
  { label: 'Tentang', href: '/tentang' },
  { label: 'Area Layanan', href: '/area-layanan' },
  { label: 'Kontak & FAQ', href: '/kontak' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'upright',
    name: 'Upright Piano',
    priceFormatted: 'Rp 350.000',
    priceNumber: 350000,
    duration: 'Sekitar 60–90 menit',
    description:
      'Penyeteman nada menyeluruh untuk piano tegak (upright piano) menggunakan pendengaran guna menghasilkan resonansi yang jernih, selaras, dan nyaman dimainkan di rumah maupun ruang belajar.',
    image: '/images/upright-piano.png',
    highlights: [
      'Tuning menyeluruh seluruh tuts dengan pendengaran',
      'Acuan nada standar konser A440 Hz',
      'Penyelarasan unison, oktaf, dan harmoni antar-nada',
      'Tarif transparan, di luar ongkos transport',
    ],
  },
  {
    id: 'grand',
    name: 'Grand Piano',
    priceFormatted: 'Rp 500.000',
    priceNumber: 500000,
    duration: 'Sekitar 90–120 menit',
    description:
      'Penyeteman nada presisi untuk baby grand hingga concert grand piano dengan pendekatan pendengaran yang menjaga karakter resonansi alami papan suara serta keseimbangan tangga nada.',
    image: '/images/grand-piano.png',
    highlights: [
      'Tuning menyeluruh untuk baby grand hingga grand piano',
      'Acuan nada standar konser A440 Hz',
      'Kepekaan tinggi pada resonansi dan overtone alami',
      'Tarif transparan, di luar ongkos transport',
    ],
  },
];

export const SERVICE_AREAS: ServiceArea[] = [
  {
    name: 'Tangerang & Sekitarnya',
    zone: 'Area Terdekat',
    details:
      'Berangkat langsung dari Cibodas Baru, Kota Tangerang, sehingga jadwal kunjungan dapat diatur lebih fleksibel dengan ongkos transport yang paling ringan.',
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
    zone: 'Seluruh Wilayah DKI',
    details:
      'Melayani panggilan tuning piano akustik ke rumah tinggal, sekolah musik, studio latihan, dan tempat ibadah di seluruh wilayah Jakarta.',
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
    zone: 'Jadetabek Selatan',
    details:
      'Kunjungan terjadwal ke kawasan perumahan dan studio di Kota Depok dengan konfirmasi waktu serta ongkos transport sejak awal melalui WhatsApp.',
    examples: ['Margonda', 'Cinere', 'Sawangan', 'Beji', 'Cimanggis'],
  },
  {
    name: 'Bekasi',
    zone: 'Jadetabek Timur',
    details:
      'Melayani permintaan tuning untuk area Kota maupun Kabupaten Bekasi dengan penjadwalan yang rapi agar waktu kunjungan tetap tepat.',
    examples: [
      'Bekasi Barat',
      'Bekasi Selatan',
      'Bekasi Timur',
      'Harapan Indah',
      'Summarecon Bekasi',
    ],
  },
  {
    name: 'Catatan Ongkos Transport',
    zone: 'Transparan di Awal',
    details:
      'Tarif tuning Upright Piano (Rp 350.000) dan Grand Piano (Rp 500.000) belum termasuk ongkos transport. Nominal transport dihitung berdasarkan jarak dari Cibodas Baru, Kota Tangerang, dan selalu diinformasikan sebelum jadwal disepakati.',
    examples: [
      'Titik berangkat: Cibodas Baru',
      'Dikonfirmasi via WhatsApp',
      'Tanpa biaya tersembunyi',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: '/images/hero-piano.png',
    alt: 'Piano akustik di ruangan tenang dengan pencahayaan alami yang hangat',
    title: 'Harmoni untuk Ruang Rumah Anda',
    caption:
      'Suasana tenang dan pencahayaan yang nyaman membantu proses pendengaran nada berlangsung lebih jernih dan fokus.',
    category: 'Suasana',
  },
  {
    src: '/images/upright-piano.png',
    alt: 'Upright piano akustik kayu klasik siap disetem di ruang keluarga',
    title: 'Upright Piano — Rp 350.000',
    caption:
      'Penyeteman menyeluruh untuk piano tegak rumahan maupun ruang les musik agar setiap tuts kembali selaras.',
    category: 'Upright Piano',
  },
  {
    src: '/images/grand-piano.png',
    alt: 'Grand piano hitam mengilap dengan tutup terbuka di ruang akustik lapang',
    title: 'Grand Piano — Rp 500.000',
    caption:
      'Penyeteman grand piano dengan ketelitian terhadap resonansi panjang, keseimbangan bas, hingga kejernihan oktaf atas.',
    category: 'Grand Piano',
  },
  {
    src: '/images/tuning-tools.png',
    alt: 'Peralatan tuning piano seperti tuning hammer dan mute wedge di atas permukaan kayu',
    title: 'Peralatan Tuning Profesional',
    caption:
      'Tuning hammer dan rubber mute dipilih secara teliti untuk mendukung penyeteman yang stabil dan aman bagi pinblock.',
    category: 'Peralatan',
  },
  {
    src: '/images/tuning-by-ear.png',
    alt: 'Tangan stemer menyetel senar piano akustik dengan penuh konsentrasi',
    title: 'Ketelitian Tuning dengan Pendengaran',
    caption:
      'Setiap nada diselaraskan dengan mendengarkan detak gelombang (beat) secara langsung sehingga harmoni terdengar alami.',
    category: 'Proses Tuning',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Apa keunggulan tuning piano dengan pendengaran?',
    answer:
      'Tuning dengan pendengaran (tuning by ear) memungkinkan stemer menyesuaikan harmoni, resonansi alami papan suara, serta overtone khas dari masing-masing piano. Hasilnya bukan sekadar tepat secara angka, tetapi juga terdengar hangat, hidup, dan menyatu saat dimainkan bersama-sama dalam satu akord.',
  },
  {
    question: 'Berapa tarif jasa tuning piano di Sudarwanto Stemer Piano?',
    answer:
      'Tarif jasa tuning untuk Upright Piano adalah Rp 350.000 dan untuk Grand Piano adalah Rp 500.000. Harga tersebut berlaku per unit piano dan berada di luar ongkos transport kunjungan.',
  },
  {
    question: 'Bagaimana perhitungan ongkos transport untuk wilayah Jadetabek?',
    answer:
      'Ongkos transport disesuaikan dengan jarak lokasi dari titik berangkat di Cibodas Baru, Kota Tangerang. Cukup kirimkan nama kecamatan atau titik lokasi melalui WhatsApp, dan kami akan menginformasikan total estimasi biaya secara transparan sebelum jadwal dikunci.',
  },
  {
    question: 'Berapa lama proses penyeteman satu unit piano?',
    answer:
      'Rata-rata proses tuning memakan waktu sekitar 60 hingga 90 menit untuk upright piano, dan 90 hingga 120 menit untuk grand piano, tergantung kondisi terakhir kestabilan nada piano Anda.',
  },
  {
    question: 'Seberapa sering piano akustik sebaiknya disetem?',
    answer:
      'Untuk pemakaian rumahan yang wajar, piano akustik idealnya disetem setiap 6 bulan sekali atau minimal setahun sekali. Jika piano berada di ruangan dengan perubahan suhu dan kelembapan yang cukup besar, atau baru dipindahkan ke tempat baru, penyeteman berkala sangat disarankan agar nada tetap stabil.',
  },
  {
    question: 'Apa yang perlu disiapkan sebelum stemer tiba?',
    answer:
      'Mohon kosongkan barang-barang di atas tutup piano (seperti bingkai foto, vas, atau buku) agar getaran tidak mengganggu resonansi. Selain itu, usahakan suasana ruangan cukup tenang selama proses penyeteman karena kami mengandalkan pendengaran langsung.',
  },
  {
    question: 'Bagaimana cara memesan jadwal kunjungan?',
    answer:
      'Pemesanan dapat dilakukan langsung melalui WhatsApp di 0813-8861-2734 atau lewat formulir pemesanan di halaman Kontak. Anda cukup menyebutkan jenis piano, alamat/wilayah di Jadetabek, serta hari dan jam yang diinginkan.',
  },
];

export function buildWhatsAppUrl(
  message = 'Halo Bapak Sudarwanto, saya ingin menanyakan jadwal tuning piano akustik.'
): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
