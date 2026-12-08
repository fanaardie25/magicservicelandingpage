export interface TvSlide {
  id: string;
  type: 'image' | 'video';
  /** 'cinema' = full-bleed 16:9 landscape; 'spotlight' = split editorial layout for portrait 4:5 / 9:16 photos or Reels videos */
  layout: 'cinema' | 'spotlight';
  src: string;
  alt: string;
  badge: string;
  title: string;
  subtitle?: string;
  caption: string;
  /** Duration in ms for image slides (default 8000). Video slides advance automatically when playback ends. */
  durationMs?: number;
  /** Optional poster image shown while a video buffers */
  poster?: string;
  /** For video slides: set true if the video has its own voice/audio so backsound ducks automatically */
  muteBacksound?: boolean;
  objectPosition?: string;
}

export const TV_DISPLAY_CONFIG = {
  backsoundSrc: '/audio/abrakadabra.mp3',
  defaultDurationMs: 8000,
  backsoundVolume: 0.45,
};

/**
 * Daftar slide dokumentasi untuk layar TV Store Magic Service (/tv).
 * Mendukung foto (.webp/.jpg/.png) maupun video (.mp4/.webm).
 *
 * Cara tambah foto dokumentasi:
 * 1. Taruh file foto di folder `public/images/` (misal `public/images/servis-iphone.webp`).
 * 2. Tambahkan objek baru di array TV_SLIDES di bawah, contoh:
 *    {
 *      id: 'tv-foto-servis',
 *      type: 'image',
 *      layout: 'cinema', // pakai 'spotlight' jika fotonya vertikal / portrait
 *      src: '/images/servis-iphone.webp',
 *      alt: 'Dokumentasi pengerjaan unit di Magic Service',
 *      badge: 'DOKUMENTASI SERVIS',
 *      title: 'Pengecekan Unit Pelanggan',
 *      caption: 'Dokumentasi pengerjaan harian dengan alat ukur presisi.',
 *      durationMs: 8000,
 *    }
 *
 * Cara tambah video kegiatan:
 * 1. Taruh file video di folder `public/video/` (misal `public/video/ganti-lcd.mp4`).
 * 2. Tambahkan objek baru di array TV_SLIDES di bawah, contoh:
 *    {
 *      id: 'tv-video-lcd',
 *      type: 'video',
 *      layout: 'cinema', // pakai 'spotlight' jika videonya vertikal 9:16 (Reels/TikTok)
 *      src: '/video/ganti-lcd.mp4',
 *      poster: '/images/hero-magic-store.webp',
 *      alt: 'Video pengerjaan ganti LCD di Magic Service',
 *      badge: 'VIDEO KEGIATAN',
 *      title: 'Proses Ganti Layar Presisi',
 *      caption: 'Pemasangan layar baru dicek sensor sentuh, warna, dan kerapian lem sebelum unit diambil.',
 *      muteBacksound: false, // ubah ke true jika videonya bersuara / ada narasi
 *    }
 */
export const TV_SLIDES: TvSlide[] = [
  {
    id: 'tv-store-hero',
    type: 'image',
    layout: 'cinema',
    src: '/images/hero-magic-store.webp',
    alt: 'Meja kerja Magic Service Semarang dengan papan logo dan mikroskop stereo',
    badge: 'MAGIC SERVICE SEMARANG',
    title: 'Ponsel & Laptop Bermasalah? Beres di Tangan Ahli.',
    caption:
      'Setiap unit dicek pakai alat ukur sebelum dibongkar, biaya disepakati di awal, dan hasil pengerjaan bergaransi tertulis.',
    durationMs: 9000,
    objectPosition: 'object-top',
  },
  {
    id: 'tv-workbench-microscope',
    type: 'image',
    layout: 'cinema',
    src: '/images/hero-workbench.webp',
    alt: 'Meja diagnostik dan micro-soldering Magic Service Banyumanik',
    badge: 'DIAGNOSTIK & MICRO-SOLDERING',
    title: 'Dicek Pakai Mikroskop & Alat Ukur Presisi',
    caption:
      'Penanganan layar pecah, baterai drop, kena air, hingga motherboard mati total untuk iPhone, Android, dan Laptop.',
    durationMs: 8000,
    objectPosition: 'object-center',
  },
];
