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

export interface CsProfile {
  name: string;
  role: string;
  initials: string;
  photoSrc: string | null;
  photoAlt: string;
  photoNote: string;
  summary: string;
  whatsappMessage: string;
}

export interface BrandMark {
  name: string;
  logoSrc: string;
  width: number;
  height: number;
}

export interface ServiceFlowStep {
  step: string;
  id: 'intake' | 'qc-in' | 'quote' | 'repair' | 'handover';
  shortLabel: string;
  title: string;
  summary: string;
  checks: string[];
  outputLabel: string;
  showStamp?: boolean;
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
  establishedYear: '2021',
  parentName: 'Quantum Telecommunication',
  quantumWebsiteUrl: 'https://quantumtelecom.id',
  logoSrc: '/images/logo/magic.webp',
  logoAlt: 'Logo Magic Service',
  parentTagline: 'LPK Teknisi Handphone Semarang',
  // TODO: Ganti nomor WhatsApp placeholder dengan nomor resmi Magic Service (format 628...)
  whatsappNumber: '628989778899',
  whatsappDisplay: '+62 898-977-8899',
  addressDisplay: 'Jl. Bina Remaja No.4, Srondol Wetan, Kec. Banyumanik, Kota Semarang, Jawa Tengah 50263',
  hoursDisplay: 'Senin - MInggu 09.00 - 20.00 WIB',
  googleMapsUrl:
    'https://www.google.com/maps/place/magic+service+banyumanik/@-7.0644424,110.4165375,17z/data=!4m8!3m7!1s0x2e70895a2fd701b3:0x4e0958c89b4d28fa!8m2!3d-7.0644424!4d110.4165375!16s%2Fg%2F11m_qcl4qs',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3959.5294291032533!2d110.4165375!3d-7.0644424!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e70895a2fd701b3%3A0x4e0958c89b4d28fa!2smagic%20service%20banyumanik!5e0!3m2!1sid!2sid!4v1796390917871!5m2!1sid!2sid',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SPARE_PART_BRANDS: BrandMark[] = [
  { name: 'BT-ACC', logoSrc: '/images/brands/bt-acc.webp', width: 2560, height: 2324 },
  { name: 'Braderparts', logoSrc: '/images/brands/braderparts.webp', width: 212, height: 53 },
  { name: 'Meeto', logoSrc: '/images/brands/meeto.webp', width: 180, height: 1000 },
  { name: 'OG', logoSrc: '/images/brands/og.svg', width: 132, height: 52 },
  { name: 'Sunshine', logoSrc: '/images/brands/sunshine.webp', width: 404, height: 104 },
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

export const SERVICE_FLOW_STEPS: ServiceFlowStep[] = [
  {
    step: '01',
    id: 'intake',
    shortLabel: 'Cerita Keluhan',
    title: 'Datang & Ceritakan Keluhan Unit',
    summary:
      'Bawa HP atau laptop Anda langsung ke meja penerimaan Magic Service (atau mulai tanya lewat WhatsApp dulu). Ceritakan kronologi kerusakan seperti jatuh, kena air, mati mendadak, atau layar bergaris.',
    checks: [
      'Penerimaan unit di meja depan bersama staf dan teknisi',
      'Pencatatan keluhan utama dan gejala yang dirasakan pemilik',
      'Penjelasan awal apakah kasus umum bisa langsung ditunggu',
    ],
    outputLabel: 'Tiket penerimaan unit tercatat',
  },
  {
    step: '02',
    id: 'qc-in',
    shortLabel: 'QC Masuk',
    title: 'QC Masuk & Cek Alat Ukur',
    summary:
      'Sebelum perangkat dibongkar, seluruh fungsi dasar dicek di depan mata agar kondisi awal jelas dan tidak ada salah paham. Teknisi juga mengukur arus daya serta jalur tegangan untuk menemukan sumber kerusakan.',
    checks: [
      'Cek kondisi fisik bodi, layar, tombol, kamera, speaker, dan sinyal',
      'Ukur arus pengisian baterai dan jalur power pakai alat ukur',
      'Catatan kondisi awal disetujui bersama pemilik unit',
    ],
    outputLabel: 'Lembar QC Masuk tersimpan',
  },
  {
    step: '03',
    id: 'quote',
    shortLabel: 'Estimasi Biaya',
    title: 'Konfirmasi Biaya & Estimasi Waktu',
    summary:
      'Setelah penyebab kerusakan dipastikan, kami jelaskan bagian mana yang perlu diperbaiki atau diganti beserta rincian biayanya. Tidak ada pengerjaan sepihak sebelum Anda setuju.',
    checks: [
      'Penjelasan sumber kerusakan dengan bahasa yang mudah dipahami',
      'Rincian biaya perbaikan dan estimasi lama pengerjaan disampaikan di awal',
      'Unit baru masuk meja pengerjaan setelah disetujui pemilik',
    ],
    outputLabel: 'Biaya & jadwal disepakati di depan',
  },
  {
    step: '04',
    id: 'repair',
    shortLabel: 'Pengerjaan',
    title: 'Ditangani Teknisi Bersertifikat',
    summary:
      'Unit dikerjakan oleh teknisi lulusan LPK Quantum Telecommunication Semarang menggunakan mikroskop stereo, solder uap terkalibrasi, dan prosedur kerja yang menjaga kebersihan papan mesin serta privasi data.',
    checks: [
      'Pengerjaan komponen halus atau ganti modul sesuai standar kerja store',
      'Perbaikan ringan seperti layar, baterai, atau port cas bisa ditunggu',
      'Data pribadi pelanggan tidak dibuka-buka dan tidak di-reset tanpa izin',
    ],
    outputLabel: 'Unit selesai dirakit rapi',
  },
  {
    step: '05',
    id: 'handover',
    shortLabel: 'QC & Ambil',
    title: 'QC Keluar & Pengembalian Unit',
    summary:
      'Selesai diperbaiki, perangkat wajib melewati pengecekan ulang menyeluruh sebelum kami hubungi untuk diambil. Anda juga bisa mengetes langsung di meja serah terima bersama nota garansi tertulis.',
    checks: [
      'Uji ulang masalah utama serta tes sentuh, suara, kamera, sinyal, dan suhu',
      'Cek kerapian baut, lem layar, dan kebersihan bodi perangkat',
      'Penyerahan unit kembali bersama nota rincian dan garansi servis tertulis',
    ],
    outputLabel: 'Unit normal & nota garansi diserahkan',
    showStamp: true,
  },
];

export const ABOUT_MAGIC_PILLARS = [
  {
    label: 'Berdiri Sejak',
    value: '2021',
    note: 'Melayani pelanggan Semarang dari Banyumanik',
  },
  {
    label: 'Rating Google Maps',
    value: '4,7 / 5',
    note: 'Dari 603 ulasan pelanggan nyata',
  },
  {
    label: 'Fokus Layanan',
    value: 'HP & Laptop',
    note: 'Ganti modul, mesin, sampai penyelamatan data',
  },
];

export const CS_PROFILE: CsProfile = {
  name: 'Kharisma Dini Saputri',
  role: 'Customer Service & Meja Depan',
  initials: 'KD',
  photoSrc: '/images/cs-kharisma.webp',
  photoAlt: 'Foto Kharisma Dini Saputri, Customer Service Magic Service Semarang berseragam biru dongker Quantum Telecommunication',
  photoNote: 'Front Desk · Konsultasi WhatsApp',
  summary:
    'Menyambut perangkat di meja depan, mencatat keluhan awal, serta membantu cek estimasi biaya dan antrean lewat WhatsApp.',
  whatsappMessage:
    'Halo Kak Kharisma, saya mau tanya estimasi perbaikan dan antrean di Magic Service Semarang hari ini.',
};

export const TECHNICIANS: TechnicianProfile[] = [
  {
    id: 'tech-mujiono',
    name: 'Mujiono',
    role: 'Teknisi & Kepala Toko',
    specialty: 'Servis Hp dan kepala toko Magic Service Semarang, lulusan LPK Quantum Telecommunication.',
    initials: 'MJ',
    photoSrc: '/images/tech-3.webp',
    photoAlt: 'Foto Mujiono, Teknisi & Kepala Toko Magic Service di depan dinding sertifikat BNSP dan Disnaker',
    photoLabel: 'Teknisi Magic Service',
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
  {
    id: 'tech-djunaedin',
    name: 'Djunaedi sammad',
    role: 'Teknisi Hp & Laptop',
    specialty: 'Servis motherboard laptop, ganti keyboard/layar, upgrade SSD/RAM, dan cooling.',
    initials: 'MJ',
    photoSrc: '/images/tech-4.jpeg',
    photoAlt: 'Foto Djunaedi sammad, Teknisi Hp & Laptop Magic Service di depan dinding sertifikat BNSP dan Disnaker',
    photoLabel: 'Teknisi Magic Service',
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
  {
    id: 'tech-fajar',
    name: 'Fajar Saputra',
    role: 'Teknisi Magic Service',
    specialty: 'Cek kerusakan Android/iPhone, ganti layar presisi, dan penyelamatan data.',
    initials: 'FS',
    photoSrc: '/images/tech-1.webp',
    photoAlt: 'Foto Fajar Saputra, Teknisi Magic Service berseragam biru dongker Quantum Telecommunication',
    photoLabel: 'Teknisi Magic Service',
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
    id: 'tech-fana',
    name: 'Fana Ardi K',
    role: 'Teknisi Magic Service',
    specialty: 'Penanganan HP mati total, IC Power, IC Cas, dan jalur putus di bawah mikroskop.',
    initials: 'FA',
    photoSrc: '/images/tech-2.webp',
    photoAlt: 'Foto Fana Ardi K, Teknisi Magic Service berkacamata berseragam biru dongker Quantum Telecommunication',
    photoLabel: 'Teknisi Magic Service',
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
    id: 'tech-slot-4',
    name: 'Teknisi Inti 04',
    role: 'Teknisi Magic Service',
    specialty: 'Penggantian layar OLED/LCD, baterai, konektor cas, dan pengecekan QC unit.',
    initials: 'T4',
    photoSrc: null,
    photoAlt: 'Slot foto asli teknisi inti 04 Magic Service Semarang',
    photoLabel: 'Slot Foto Teknisi 04',
    certNumber: 'CONTOH-QT-SMG-029',
    certTitle: 'Sertifikat Kompetensi Perbaikan Modul & Jalur Daya Smartphone',
    certIssuer: 'LPK Quantum Telecommunication Semarang',
    certYear: '2025 (Contoh Data)',
    competencies: [
      'Penggantian layar OLED/LCD dengan perakitan lem presisi dan tes sensor',
      'Analisa arus pengisian, penggantian konektor cas, dan perbaikan IC Charging',
      'Pengecekan QC fungsi sentuh, kamera, speaker, dan baterai sebelum serah terima',
    ],
  },
  {
    id: 'tech-slot-5',
    name: 'Teknisi Inti 05',
    role: 'Teknisi Magic Service',
    specialty: 'Penanganan kasus sinyal hilang, baseband, audio IC, dan mesin terkena cairan.',
    initials: 'T5',
    photoSrc: null,
    photoAlt: 'Slot foto asli teknisi inti 05 Magic Service Semarang',
    photoLabel: 'Slot Foto Teknisi 05',
    certNumber: 'CONTOH-QT-SMG-033',
    certTitle: 'Sertifikat Kompetensi Diagnostik RF & Board Level Repair',
    certIssuer: 'LPK Quantum Telecommunication Semarang',
    certYear: '2025 (Contoh Data)',
    competencies: [
      'Pelacakan gangguan jaringan, baseband, Wi-Fi, dan komponen RF menggunakan skematik',
      'Pembersihan korosi papan mesin terkena cairan dengan pembersih ultrasonik',
      'Pengujian stabilitas suhu dan sinyal pasca-perbaikan sebelum unit dikembalikan',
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
    imageSrc: '/images/hero-workbench.webp',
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
    imageSrc: '/images/hero-workbench.webp',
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
    imageSrc: '/images/hero-workbench.webp',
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
    imageSrc: '/images/tech-3.webp',
    imageAlt: 'Foto teknisi Magic Service berseragam Quantum Telecommunication di depan dinding sertifikat kompetensi',
    cropClass: 'object-top',
    statusTag: 'Foto Asli Tim',
  },
  {
    id: 'gal-slot-quantum',
    category: 'pelatihan-quantum',
    categoryLabel: 'Pelatihan Quantum',
    title: 'Suasana Kelas Praktik LPK Quantum Telecommunication Semarang',
    caption: 'Slot siap diisi foto dokumentasi kelas pelatihan teknisi handphone dan suasana store Semarang Anda.',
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
  id: 'wait' | 'price' | 'academy' | 'privacy';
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
    id: 'privacy',
    title: 'Privasi Data Pelanggan Terjaga',
    detail:
      'File, foto, dan akun di HP atau laptop Anda tidak dibuka-buka dan tidak di-reset sembarangan. Jika memang perlu reset sistem, kami konfirmasi lebih dulu.',
    tag: 'Data Aman',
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
