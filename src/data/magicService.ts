export interface ServiceItem {
  code: string;
  name: string;
  scope: string;
  durationNote: string;
}

export interface TechnicianProfile {
  id: string;
  name: string;
  role: string;
  specialty: string;
  initials: string;
  photoSrc: string | null;
  photoAlt: string;
  photoLabel: string;
  certNumber: string;
  certTitle: string;
  certIssuer: string;
  certYear: string;
  competencies: string[];
}

export interface BrandMark {
  name: string;
  logoSrc: string;
  width: number;
  height: number;
}

export interface QcStage {
  id: 'before' | 'after';
  badge: string;
  title: string;
  subtitle: string;
  items: { label: string; detail: string }[];
}

export interface GalleryItem {
  id: string;
  category: 'servis-hp' | 'servis-laptop' | 'pelatihan-quantum' | 'meja-kerja';
  categoryLabel: string;
  title: string;
  caption: string;
  imageSrc: string | null;
  imageAlt: string;
  cropClass?: string;
  statusTag: string;
}

export const SITE_CONFIG = {
  brandName: 'Magic Service',
  parentName: 'Quantum Telecommunication',
  logoSrc: '/images/logo/magic.png',
  logoAlt: 'Logo Magic Service',
  parentTagline: 'LPK Teknisi Handphone Semarang',
  // TODO: Ganti nomor WhatsApp placeholder dengan nomor resmi Magic Service (format 628...)
  whatsappNumber: '6281200000000',
  whatsappDisplay: '+62 812-0000-0000 (Placeholder)',
  addressDisplay: 'Jl. Contoh Raya No. 12, Semarang, Jawa Tengah (Ganti Alamat Asli)',
  hoursDisplay: 'Senin - Sabtu, 09.00 - 20.00 WIB (Contoh Jam Operasional)',
  googleMapsUrl: 'https://maps.google.com/?q=Semarang,+Jawa+Tengah',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Semarang,+Jawa+Tengah&output=embed',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SPARE_PART_BRANDS: BrandMark[] = [
  { name: 'BT-ACC', logoSrc: '/images/brands/bt-acc.png', width: 2560, height: 2324 },
  { name: 'Braderparts', logoSrc: '/images/brands/braderparts.png', width: 212, height: 53 },
  { name: 'Meeto', logoSrc: '/images/brands/meeto.png', width: 180, height: 1000 },
  { name: 'OG', logoSrc: '/images/brands/og.svg', width: 132, height: 52 },
  { name: 'Sunshine', logoSrc: '/images/brands/sunshine.png', width: 404, height: 104 },
  { name: 'Pozi', logoSrc: '/images/brands/pozi.svg', width: 140, height: 52 },
  { name: 'Shinestar', logoSrc: '/images/brands/shinestar.svg', width: 198, height: 52 },
  { name: 'quantum', logoSrc: '/images/brands/quantum-logo-color.webp', width: 198, height: 52 },
];

export interface DeviceLayer {
  id: 'screen' | 'board' | 'battery' | 'body';
  title: string;
  problems: string;
  handling: string;
}

export const DEVICE_LAYERS: DeviceLayer[] = [
  {
    id: 'screen',
    title: 'Layar LCD / OLED',
    problems: 'Retak, bergaris, touch ngaco',
    handling: 'Panel diganti dengan grade part yang dijelaskan di awal.',
  },
  {
    id: 'board',
    title: 'Mesin & Motherboard',
    problems: 'Mati total, kena air, gagal cas',
    handling: 'Dicek pakai power supply dan mikroskop, bukan ditebak.',
  },
  {
    id: 'battery',
    title: 'Baterai & Port Cas',
    problems: 'Kembung, cepat habis, port longgar',
    handling: 'Diganti baru, lalu arus pengisian diuji.',
  },
  {
    id: 'body',
    title: 'Bodi & Kamera',
    problems: 'Frame penyok, kamera buram, tombol macet',
    handling: 'Dirapikan dan dirakit ulang dengan presisi.',
  },
];

export const SMARTPHONE_SERVICES: ServiceItem[] = [
  {
    code: 'HP-01',
    name: 'Layar Pecah, Bergaris, atau Touch Ngaco',
    scope: 'Ganti LCD/OLED iPhone maupun Android dengan pilihan grade part yang jelas di awal (Original Copotan / OEM Berkualitas).',
    durationNote: 'Banyak tipe bisa ditunggu di tempat',
  },
  {
    code: 'HP-02',
    name: 'HP Mati Total, Kena Air, atau Gagal Cas',
    scope: 'Pengecekan jalur short, perbaikan IC Power, IC Charging, sampai kasus sinyal hilang tanpa main tebak komponen.',
    durationNote: 'Dicek pakai power supply & skematik',
  },
  {
    code: 'HP-03',
    name: 'Baterai Kembung, Drop Cepat, & Port Longgar',
    scope: 'Ganti baterai baru, perbaiki lubang cas USB-C / Lightning, tombol volume/power, hingga kamera buram.',
    durationNote: 'Tes arus masuk & keluar setelah pasang',
  },
  {
    code: 'HP-04',
    name: 'Stuck Logo, Bootloop, & Selamatkan Data',
    scope: 'Perbaikan sistem error setelah update dan penyelamatan file penting dari HP yang rusak layar atau mesinnya.',
    durationNote: 'Data pribadi pelanggan aman & tidak diintip',
  },
];

export const LAPTOP_SERVICES: ServiceItem[] = [
  {
    code: 'LP-01',
    name: 'Laptop Mati Total atau Tidak Ngisi Daya',
    scope: 'Cek jalur tegangan motherboard, ganti IC rusak, bereskan bekas tumpahan air, dan perbaiki port DC-in.',
    durationNote: 'Konfirmasi biaya dulu sebelum eksekusi',
  },
  {
    code: 'LP-02',
    name: 'Layar Laptop Pecah, Keyboard Error, & Engsel Patah',
    scope: 'Ganti panel IPS/Full HD, keyboard mengetik sendiri, touchpad macet, dan perkuat dudukan engsel yang retak.',
    durationNote: 'Rapi presisi agar bodi nyaman dibuka-tutup',
  },
  {
    code: 'LP-03',
    name: 'Laptop Cepat Panas, Kipas Berisik, & Mati Sendiri',
    scope: 'Bersihkan debu heatsink menyeluruh dan ganti thermal paste performa tinggi supaya prosesor tetap adem.',
    durationNote: 'Dites suhu kerja sebelum unit diambil',
  },
  {
    code: 'LP-04',
    name: 'Upgrade SSD NVMe, Tambah RAM, & Install Ulang',
    scope: 'Bikin laptop lemot jadi kencang lagi tanpa hapus data kerja, plus perbaikan BIOS bermasalah.',
    durationNote: 'Konsultasi spek & kecocokan gratis',
  },
];

export const QC_STAGES: QcStage[] = [
  {
    id: 'before',
    badge: 'TAHAP 01 · SEBELUM BONKAR',
    title: 'SOP QC Masuk (Kondisi Awal Unit)',
    subtitle: 'Semua fungsi dicek dan dicatat di depan pelanggan sebelum unit masuk meja kerja, jadi tidak ada salah paham soal kondisi awal.',
    items: [
      {
        label: 'Fisik Bodi, Layar & Tombol',
        detail: 'Catat retak, goresan, baut hilang, serta respons tombol power dan volume.',
      },
      {
        label: 'Fungsi Kamera, Speaker & Mic',
        detail: 'Tes kamera depan-belakang, suara dering, ear-piece, dan mikrofon panggilan.',
      },
      {
        label: 'Sinyal, WiFi & Bluetooth',
        detail: 'Pastikan kartu SIM terbaca, jaringan seluler normal, dan koneksi nirkabel aktif.',
      },
      {
        label: 'Arus Charger & Persentase Baterai',
        detail: 'Ukur apakah arus pengisian masuk normal atau memang jalur cas sudah putus.',
      },
    ],
  },
  {
    id: 'after',
    badge: 'TAHAP 02 · SESUDAH SERVIS',
    title: 'SOP QC Keluar (Siap Serah Terima)',
    subtitle: 'Setelah perbaikan selesai, teknisi wajib menguji ulang seluruh fungsi perangkat sebelum menghubungi Anda untuk pengambilan.',
    items: [
      {
        label: 'Validasi Masalah Utama Tuntas',
        detail: 'Pastikan keluhan awal (layar, cas, panas, atau sinyal) benar-benar pulih normal.',
      },
      {
        label: 'Tes Sentuh, Warna & Sensor',
        detail: 'Uji sentuhan layar di semua sudut, sensor kedekatan saat telepon, dan kecerahan.',
      },
      {
        label: 'Uji Beban & Kestabilan Suhu',
        detail: 'Laptop dan HP diuji nyala stabil agar tidak mati mendadak atau overheat saat dipakai.',
      },
      {
        label: 'Kerapian Rakit & Nota Servis',
        detail: 'Semua baut dan lem terpasang rapi, lalu unit diserahkan bersama nota rincian pengerjaan.',
      },
    ],
  },
];

export const QUANTUM_WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Dicek pakai alat ukur, bukan ditebak',
    detail: 'Teknisi mengukur arus dan jalur tegangan lebih dulu, jadi sumber kerusakan ketemu tepat sasaran dan komponen yang masih sehat tidak ikut diganti.',
  },
  {
    step: '02',
    title: 'Standar kerja yang sama dengan ruang praktik',
    detail: 'Meja kerja, mikroskop, dan prosedur pengerjaan mengikuti standar yang diajarkan di Quantum Telecommunication Semarang.',
  },
  {
    step: '03',
    title: 'Biaya dan grade part disepakati dulu',
    detail: 'Opsi sparepart dan biayanya dijelaskan sebelum pengerjaan dimulai. Unit baru dikerjakan setelah Anda setuju.',
  },
  {
    step: '04',
    title: 'Dites sebelum dan sesudah servis',
    detail: 'Fungsi perangkat dicatat saat masuk dan dites ulang saat selesai, supaya unit yang Anda ambil benar-benar siap dipakai.',
  },
];

export const TECHNICIANS: TechnicianProfile[] = [
  {
    id: 'tech-sari',
    name: 'Sari Kusuma',
    role: 'Teknisi Diagnostik & Software HP',
    specialty: 'Cek kerusakan Android/iPhone, ganti layar presisi, dan penyelamatan data.',
    initials: 'SK',
    photoSrc: '/images/tech-3.jpg',
    photoAlt: 'Contoh foto teknisi Sari Kusuma (gambar AI)',
    photoLabel: 'Contoh Foto AI',
    certNumber: 'CONTOH-QT-SMG-014',
    certTitle: 'Sertifikat Kompetensi Teknisi Handphone Tingkat Lanjut',
    certIssuer: 'LPK Quantum Telecommunication Semarang',
    certYear: '2025 (Contoh Data)',
    competencies: [
      'Pembacaan jalur tegangan dasar & diagnosa kerusakan smartphone',
      'Penggantian modul layar OLED/LCD serta kalibrasi sensor',
      'Pemulihan sistem operasi dan backup data pelanggan secara aman',
    ],
  },
  {
    id: 'tech-rama',
    name: 'Rama Pratama',
    role: 'Spesialis Micro-Soldering Motherboard',
    specialty: 'Penanganan HP mati total, IC Power, IC Cas, dan jalur putus di bawah mikroskop.',
    initials: 'RP',
    photoSrc: null,
    photoAlt: 'Placeholder profil teknisi Rama Pratama',
    photoLabel: 'Slot Foto Asli',
    certNumber: 'CONTOH-QT-SMG-008',
    certTitle: 'Sertifikat Kompetensi Micro-Soldering & Board Repair',
    certIssuer: 'LPK Quantum Telecommunication Semarang',
    certYear: '2024 (Contoh Data)',
    competencies: [
      'Analisa short board menggunakan power supply presisi & thermal check',
      'Angkat dan pasang ulang IC BGA di bawah mikroskop stereo',
      'Rekonstruksi jalur putus dan penanganan mesin terkena cairan',
    ],
  },
  {
    id: 'tech-dimas',
    name: 'Dimas Nugroho',
    role: 'Teknisi Laptop & Hardware MacBook',
    specialty: 'Servis motherboard laptop, ganti keyboard/layar, upgrade SSD/RAM, dan cooling.',
    initials: 'DN',
    photoSrc: null,
    photoAlt: 'Placeholder profil teknisi Dimas Nugroho',
    photoLabel: 'Slot Foto Asli',
    certNumber: 'CONTOH-QT-SMG-021',
    certTitle: 'Sertifikat Kompetensi Perawatan & Perbaikan Laptop',
    certIssuer: 'LPK Quantum Telecommunication Semarang',
    certYear: '2025 (Contoh Data)',
    competencies: [
      'Pengukuran jalur power rail 3V/5V dan sistem pengisian baterai laptop',
      'Pemrograman ulang BIOS dan perbaikan gangguan tampilan layar',
      'Perawatan sistem pendingin dan optimasi performa SSD/RAM',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-workbench',
    category: 'meja-kerja',
    categoryLabel: 'Meja Kerja',
    title: 'Meja Diagnostik & Micro-Soldering Magic Service',
    caption: 'Dilengkapi mikroskop stereo, hot air station, multimeter, dan alas kerja antistatis untuk pengerjaan komponen kecil.',
    imageSrc: '/images/hero-workbench.jpg',
    imageAlt: 'Meja kerja servis Magic Service dengan mikroskop, solder uap, dan papan sirkuit di atas alas kuning',
    cropClass: 'object-center',
    statusTag: 'Gambar AI',
  },
  {
    id: 'gal-microscope',
    category: 'servis-hp',
    categoryLabel: 'Servis HP',
    title: 'Cek Mesin & Jalur IC di Bawah Mikroskop',
    caption: 'Pembesaran optik membantu teknisi memastikan kaki IC dan komponen mikro tersolder bersih tanpa jembatan timah.',
    imageSrc: '/images/hero-workbench.jpg',
    imageAlt: 'Tampilan detail mikroskop dan papan sirkuit pada meja kerja servis Magic Service',
    cropClass: 'scale-[1.75] origin-[53%_26%]',
    statusTag: 'Detail Meja Kerja',
  },
  {
    id: 'gal-laptop-board',
    category: 'servis-laptop',
    categoryLabel: 'Servis Laptop',
    title: 'Penanganan Motherboard Laptop & Power Rail',
    caption: 'Pengecekan titik ukur tegangan menggunakan multimeter dan hot air terkalibrasi sebelum komponen diganti.',
    imageSrc: '/images/hero-workbench.jpg',
    imageAlt: 'Tampilan papan motherboard laptop dan multimeter di sebelah kanan meja kerja',
    cropClass: 'scale-[1.8] origin-[76%_74%]',
    statusTag: 'Detail Meja Kerja',
  },
  {
    id: 'gal-technician',
    category: 'pelatihan-quantum',
    categoryLabel: 'Tim & LPK Quantum',
    title: 'Teknisi Lulusan LPK Quantum Telecommunication',
    caption: 'Seluruh teknisi dibekali pelatihan praktik lapangan dan sertifikasi kompetensi di Semarang.',
    imageSrc: '/images/tech-3.jpg',
    imageAlt: 'Contoh foto teknisi Magic Service berseragam aksen kuning',
    cropClass: 'object-top',
    statusTag: 'Contoh Foto AI',
  },
  {
    id: 'gal-slot-quantum',
    category: 'pelatihan-quantum',
    categoryLabel: 'Pelatihan Quantum',
    title: 'Suasana Kelas Praktik LPK Quantum Telecommunication Semarang',
    caption: 'Slot siap diisi foto dokumentasi kelas pelatihan teknisi handphone dan suasana bengkel Semarang Anda.',
    imageSrc: null,
    imageAlt: 'Slot foto dokumentasi pelatihan LPK Quantum Telecommunication Semarang',
    statusTag: 'Slot Foto Asli',
  },
  {
    id: 'gal-slot-qc',
    category: 'servis-hp',
    categoryLabel: 'Hasil & QC',
    title: 'Dokumentasi Before-After & Lembar QC Pelanggan',
    caption: 'Slot siap diisi foto hasil ganti LCD, perbaikan bodi, dan pengecekan QC sebelum perangkat diserahkan.',
    imageSrc: null,
    imageAlt: 'Slot foto hasil pengerjaan dan cek QC pelanggan',
    statusTag: 'Slot Foto Asli',
  },
];

export interface WhyUsItem {
  id: 'wait' | 'price' | 'academy' | 'parts';
  title: string;
  detail: string;
  tag: string;
}

export const WHY_US_FLAGSHIP = {
  eyebrow: 'Jaminan Pengerjaan',
  title: 'Bergaransi Servis Tertulis',
  detail:
    'Setiap perangkat yang selesai diperbaiki diserahkan bersama nota garansi servis. Jika keluhan yang sama muncul kembali dalam masa garansi, unit kami cek ulang tanpa biaya jasa tambahan.',
  note: 'Berlaku sesuai nota pengerjaan dan ketentuan segel.',
};

export const WHY_US_ITEMS: WhyUsItem[] = [
  {
    id: 'wait',
    title: 'Bisa Ditunggu di Tempat',
    detail:
      'Kerusakan umum seperti ganti layar LCD, baterai, lubang cas, atau perawatan ringan bisa langsung ditunggu sambil melihat proses pengecekan.',
    tag: 'Pengerjaan Cepat',
  },
  {
    id: 'price',
    title: 'Biaya Jelas Sebelum Bongkar',
    detail:
      'Unit diukur terlebih dahulu, lalu kami sampaikan rincian biaya serta pilihan sparepart. Pengerjaan baru jalan setelah Anda setuju.',
    tag: 'Tanpa Tebak Harga',
  },
  {
    id: 'academy',
    title: 'Teknisi Lulusan LPK Quantum Telecommunication',
    detail:
      'Bukan teknisi coba-coba. Perangkat ditangani tim terlatih dari lembaga pelatihan kerja teknisi handphone di Semarang dengan SOP ukur yang rapi.',
    tag: 'Standar Pelatihan',
  },
  {
    id: 'parts',
    title: 'Pilihan Grade Sparepart Transparan',
    detail:
      'Kami jelaskan perbedaan kualitas komponen dari brand seperti BT-ACC, Braderparts, Meeto, OG, Pozi, hingga Shinestar agar pas dengan kebutuhan Anda.',
    tag: 'Part Terbuka',
  },
];

export interface GoogleReview {
  id: string;
  author: string;
  initials: string;
  rating: 5;
  timeAgo: string;
  text: string;
  featured?: 'dark' | 'warm';
  highlightLabel?: string;
}

export const GOOGLE_REVIEWS_META = {
  placeName: 'magic service banyumanik',
  ratingDisplay: '4,7',
  totalReviews: 603,
  fiveStarCount: 554,
  mapsUrl:
    'https://www.google.com/maps/place/magic+service+banyumanik/@-7.0644424,110.4165375,17z/data=!4m8!3m7!1s0x2e70895a2fd701b3:0x4e0958c89b4d28fa!8m2!3d-7.0644424!4d110.4165375!9m1!1b1!16s%2Fg%2F11m_qcl4qs',
};

// Verified 5-star public reviews sourced verbatim from Google Maps (magic service banyumanik)
export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-bebas-pulsa',
    author: 'Bebas Pulsa',
    initials: 'BP',
    rating: 5,
    timeAgo: '7 bulan lalu',
    text: 'Bisa dikatakan saya udah beberapa kali service di magic service banyumanik dengan hp berbeda dan kerusakan berbeda, selalu tidak ada kendala yang terjadi setiap selesai di magic service. Aman dan ramah juga mbak sm mas² nya. Sukses buat magic service ya',
    featured: 'dark',
    highlightLabel: 'Pelanggan Berulang',
  },
  {
    id: 'rev-heri-candra',
    author: 'Heri Candra',
    initials: 'HC',
    rating: 5,
    timeAgo: '10 bulan lalu',
    text: 'Alhamdulillah service HP. Toko recomended untuk service dan lengkap dengan kursus teknisi smartphone. Terima kasih keramahannya.',
    featured: 'warm',
    highlightLabel: 'Servis & Kursus Teknisi',
  },
  {
    id: 'rev-candra-wibowo',
    author: 'Candra Wibowo',
    initials: 'CW',
    rating: 5,
    timeAgo: '2 minggu lalu',
    text: 'Pelayanan bagus banget, mbak nya ramah, teknisinya cekatan bisa solve masalah hape saya soal rumah sim card nyangkut.',
  },
  {
    id: 'rev-thalica-safaluna',
    author: 'thalica Safaluna',
    initials: 'TS',
    rating: 5,
    timeAgo: 'sebulan lalu',
    text: '3x service,pengerjaan rapi ada garansi juga,banyak diskon nya',
  },
  {
    id: 'rev-rudi-rudiansyah',
    author: 'Rudi Rudiansyah',
    initials: 'RR',
    rating: 5,
    timeAgo: '7 bulan lalu',
    text: 'Magic servis Banyumanik. Tempatnya servis handphone dan laptop berkualitas. Bergaransi menerima berbagai kerusakan handphone dan laptop.',
  },
  {
    id: 'rev-agam-febri',
    author: 'Agam Febri',
    initials: 'AF',
    rating: 5,
    timeAgo: '2 minggu lalu',
    text: 'Teknisi yang berpengalaman dan hasil yang memuaskan',
  },
];
