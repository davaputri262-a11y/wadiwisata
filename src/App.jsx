import React, { useEffect, useId, useState } from 'react';
import { supabase } from './supabaseClient';

// Logo Instagram Penuh Warna
function InstagramLogo({ className = 'w-5 h-5' }) {
  const gradientId = useId();
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id={gradientId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill={`url(#${gradientId})`} />
      <rect x="4.5" y="4.5" width="15" height="15" rx="4" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.5" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="16.8" cy="7.2" r="1.1" fill="#FFFFFF" />
    </svg>
  );
}

// Logo TikTok Penuh Warna
function TikTokLogo({ className = 'w-5 h-5' }) {
  const notePath =
    'M16.6 8.2c-.9-.6-1.5-1.5-1.7-2.6h-2.5v9.2c0 1.2-1 2.2-2.2 2.2s-2.2-1-2.2-2.2 1-2.2 2.2-2.2c.2 0 .5 0 .7.1V10c-.2 0-.5-.1-.7-.1-2.6 0-4.7 2.1-4.7 4.7s2.1 4.7 4.7 4.7 4.7-2.1 4.7-4.7V9.9c1 .7 2.2 1.1 3.5 1.1V8.5c-.7 0-1.4-.1-2-.3z';

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="6" fill="#010101" />
      <path d={notePath} fill="#25F4EE" transform="translate(-0.65, -0.65)" />
      <path d={notePath} fill="#FE2C55" transform="translate(0.65, 0.65)" />
      <path d={notePath} fill="#FFFFFF" />
    </svg>
  );
}

// Komponen Kartu Foto Dokumentasi (dengan pengaman jika file foto belum diunggah)
function DokumentasiCard({ item, onSelect }) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="group text-left bg-white rounded-[20px] overflow-hidden border border-slate-200/80 hover:border-[#018140] shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#D2F3FF]/50">
        {!imgError ? (
          <img
            src={item.foto_url}
            alt={item.judul}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#D2F3FF] to-white">
            <svg
              className="w-10 h-10 text-[#018140]/60 mb-2"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="text-xs font-medium text-[#0F2B3A]/70">{item.foto_url}</span>
          </div>
        )}

        {/* Badge Kategori */}
        <span className="absolute top-3 left-3 px-3.5 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[#0F2B3A] text-xs font-medium shadow-2xs">
          {item.kategori}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
        <h3 className="text-[18px] leading-[26px] font-bold text-[#0F2B3A] group-hover:text-[#018140] transition-colors">
          {item.judul}
        </h3>
        {item.keterangan && (
          <p className="text-sm leading-relaxed text-[#0F2B3A]/80 line-clamp-2">
            {item.keterangan}
          </p>
        )}
      </div>
    </button>
  );
}

const DEFAULT_SETTINGS = {
  nama_travel: 'Wadi Wisata',
  nama_pt: 'PT Wainah Budi Wisata',
  hero_badge: 'Layanan Umroh Keluarga • Berbasis di Depok Sejak 2019',
  hero_title: 'Umroh 12 hari yang tenang untuk orang tua tercinta',
  hero_subtitle:
    'Umroh di usia senja butuh perencanaan yang matang, bukan sekadar ikut rombongan biasa. Jangan sampai ibadah yang telah lama dinanti justru habis oleh rasa lelah dan jadwal yang tidak ramah fisik.',
  hero_bg_image: '/hero-umroh.jpeg',
  about_title: 'Perjalanan Hati yang Tenang, Aman, dan Penuh Khidmat',
  about_description:
    'Wadi Wisata adalah layanan perjalanan umroh dari PT Wainah Budi Wisata, berbasis di Depok dan berjalan sejak 2019. Kami hadir untuk anak yang ingin mengumrohkan orang tuanya, baik ikut mendampingi maupun tidak, dan untuk orang tua yang menginginkan perjalanan ibadah yang nyaman bagi usianya.',
  visi_text:
    'Menjadi teman perjalanan umroh yang dipercaya keluarga: tempat anak merasa tenang dan orang tua beribadah dengan nyaman.',
  izin_ppiu: 'PT Wainah Budi Wisata • Resmi & Terpercaya',
  alamat_kantor: 'Jl. Bukit Pasir No. 09, Cimanggis, Depok',
  email_resmi: 'wadiwisatatour@gmail.com',
  whatsapp_number: '6281231268171',
  jam_layanan: 'Senin – Sabtu, 08.00 – 17.00 WIB',
  cta_title: 'Konsultasikan Rencana Umroh Orang Tua Anda',
  cta_subtitle:
    'Diskusikan jadwal keberangkatan, kesiapan dokumen, dan pendampingan ibadah bersama tim kami dengan tenang dan jelas.',
  instagram_handle: '@wadiwisata.official',
  instagram_url: 'https://www.instagram.com/wadiwisata.official',
  tiktok_handle: '@wadiwisata.official',
  tiktok_url: 'https://www.tiktok.com/@wadiwisata.official',
};

const TIGA_ALASAN = [
  {
    judul: 'Tenang untuk anak',
    deskripsi: 'Kabar perjalanan jelas dan berkala untuk keluarga di tanah air.',
    ikon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    judul: 'Nyaman untuk orang tua',
    deskripsi: 'Ritme perjalanan 12 hari yang lapang dan tidak terburu-buru.',
    ikon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    judul: 'Didampingi dengan hati',
    deskripsi: 'Menemani langkah orang tua di setiap fase perjalanan di Tanah Suci dengan penuh perhatian, sabar, dan kepedulian.',
    ikon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

const MISI_LIST = [
  'Menjaga ritme perjalanan 12 hari yang tidak terburu-buru.',
  'Mendampingi jamaah dengan pembimbing laki-laki dan perempuan hingga area salat.',
  'Membantu persiapan teknis: dokumen, paspor, suntik meningitis, dan manasik yang memahamkan.',
  'Menyampaikan informasi perjalanan dengan jelas kepada jamaah dan keluarganya.',
];

const CERITA_JAMAAH = [
  {
    nama: 'Ibu Sulis',
    keterangan: 'Program Umroh 12 Hari Ramah Usia',
    ulasan:
      'Sangat cocok untuk Saya. Bimbingan, persiapan, dan pelaksanaan selalu didampingi dengan teliti. Perjalanan sangat nyaman serta mendapatkan penginapan & makanan yang memuaskan. ',
  },
  {
    nama: 'Bpk Alfian',
    keterangan: 'Program Umroh 12 Hari Reguler',
    ulasan:
      'Amanah & Nyaman. Dengan perjalanan yang aman dan cepat saya sangat bersyukur dapat melaksanakan Umroh dengan Tim Wadi Wisata. ',
  },
  {
    nama: 'Ibu Euis',
    keterangan: 'Program Umroh 12 Hari Keluarga',
    ulasan:
      'Hotel bintang 5 dan tidak terlalu jauh. Dengan Tim Wadi Wisata sangat puas. Terutama dengan bibingannya, dijelaskan dengan sangat detail. Membuat saya sangat nyaman dan puas. Terima Kasih Wadi Wisata.',
  },
];

const FAQ_LIST = [
  {
    tanya: 'Bagaimana jika orang tua berangkat tanpa didampingi anak?',
    jawab:
      'Keluarga tidak perlu cemas karena orang tua didampingi dengan hati di setiap langkah di Tanah Suci. Alur perjalanan dirancang agar tenaga mereka tetap terjaga dan ibadah lebih khusyuk, dengan pembaruan kabar yang jelas kepada keluarga.',
  },
  {
    tanya: 'Mengapa durasi perjalanan disusun 12 hari?',
    jawab:
      'Ritme 12 hari memberikan waktu istirahat yang cukup bagi orang tua agar ibadah di Masjidil Haram dan Masjid Nabawi dapat dijalani dengan lapang, tenang, dan tidak terburu-buru.',
  },
  {
    tanya: 'Apa saja persiapan teknis yang dibantu oleh Wadi Wisata?',
    jawab:
      'Tim kami membantu pendampingan pengurusan dokumen perjalanan, paspor, arahan suntik meningitis, serta bimbingan manasik yang memahamkan sebelum hari keberangkatan.',
  },
];

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [paketList, setPaketList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const [logoError, setLogoError] = useState(false);
  const [galeriList, setGaleriList] = useState([]);
  const [kategoriGaleri, setKategoriGaleri] = useState('Semua');
  const [fotoTerpilih, setFotoTerpilih] = useState(null);

  const fetchWebsiteData = async () => {
    setLoading(true);
    setErrorMsg(null);

    try {
      const [settingsRes, paketRes, galeriRes] = await Promise.all([
        supabase.from('website_settings').select('key, value'),
        supabase.from('paket_umroh').select('*').order('harga', { ascending: true }),
        supabase
          .from('galeri_dokumentasi')
          .select('*')
          .eq('is_tampil', true)
          .order('urutan', { ascending: true }),
      ]);

      if (settingsRes.error) throw settingsRes.error;
      if (paketRes.error) throw paketRes.error;
      if (galeriRes.error) throw galeriRes.error;

      if (settingsRes.data && settingsRes.data.length > 0) {
        const mappedSettings = settingsRes.data.reduce((acc, item) => {
          acc[item.key] = item.value;
          return acc;
        }, {});
        setSettings((prev) => ({ ...prev, ...mappedSettings }));
      }

      setPaketList(paketRes.data || []);
      setGaleriList(galeriRes.data || []);
    } catch (err) {
      console.error('Gagal mengambil data dari Supabase:', err);
      setErrorMsg(
        err.message || 'Terjadi gangguan saat memuat data dari server. Silakan muat ulang halaman.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWebsiteData();
  }, []);

  const formatRupiah = (angka) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(angka);
  };

  const formatTanggal = (tanggalStr) => {
    if (!tanggalStr) return '-';
    const date = new Date(tanggalStr);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const getWhatsAppUrl = (pesanTambahan = '') => {
    const cleanPhone = (settings.whatsapp_number || '6281231268171').replace(/\D/g, '');
    const defaultText =
      pesanTambahan ||
      `Assalamu'alaikum ${settings.nama_travel}, saya ingin berkonsultasi mengenai program umroh 12 hari untuk orang tua/keluarga.`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(defaultText)}`;
  };

  const daftarKategoriGaleri = [
    'Semua',
    ...Array.from(new Set(galeriList.map((item) => item.kategori).filter(Boolean))),
  ];

  const galeriTersaring =
    kategoriGaleri === 'Semua'
      ? galeriList
      : galeriList.filter((item) => item.kategori === kategoriGaleri);

  // Mendukung key hero_bg_image maupun hero_image dari Supabase
  const heroBgUrl = settings.hero_bg_image || settings.hero_image || '/hero-umroh.jpeg';

  return (
    <div className="min-h-screen bg-white text-[#0F2B3A] font-sans antialiased selection:bg-[#D2F3FF] selection:text-[#0F2B3A]">
      {/* ==================== 1. NAVIGASI (Tinggi 72px, Latar Putih, Logo Dikembalikan) ==================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between">
          {/* Logo Horizontal di Kiri */}
          <a href="#beranda" className="flex items-center">
            {!logoError ? (
              <img
                src="/logowadi.png"
                alt="Logo Wadi Wisata - PT Wainah Budi Wisata"
                onError={() => setLogoError(true)}
                className="h-20 w-auto object-contain scale-150 origin-left"
              />
            ) : (
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-b from-[#018140] to-[#00BAFF] flex items-center justify-center text-white font-bold text-base">
                  W
                </div>
                <div>
                  <span className="block font-bold text-lg tracking-tight text-[#0F2B3A] leading-none">
                    Wadi Wisata
                  </span>
                  <span className="block text-[11px] font-medium text-[#018140] mt-0.5">
                    PT Wainah Budi Wisata
                  </span>
                </div>
              </div>
            )}
          </a>

          {/* Menu Navigasi */}
          <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#0F2B3A]">
            <a href="#beranda" className="hover:text-[#018140] transition-colors">
              Beranda
            </a>
            <a href="#program" className="hover:text-[#018140] transition-colors">
              Program Umroh
            </a>
            <a href="#pendampingan" className="hover:text-[#018140] transition-colors">
              Pendampingan
            </a>
            <a href="#testimoni" className="hover:text-[#018140] transition-colors">
              Dokumentasi
            </a>
            <a href="#kontak" className="hover:text-[#018140] transition-colors">
              Kontak
            </a>
          </nav>

          {/* Tombol Utama WhatsApp */}
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-11 px-6 rounded-full bg-[#018140] hover:bg-[#016934] text-white text-[15px] font-medium transition-all hover:-translate-y-0.5 shadow-xs"
          >
            WhatsApp
          </a>
        </div>
      </header>

      {/* ==================== ALERT ERROR JIKA SUPABASE GAGAL ==================== */}
      {errorMsg && (
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-6">
          <div className="bg-red-50 border border-red-200 rounded-[20px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-red-900">
            <p className="text-sm">
              <strong className="font-bold">Gangguan Koneksi:</strong> {errorMsg}
            </p>
            <button
              onClick={fetchWebsiteData}
              className="shrink-0 bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-5 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              Muat Ulang Data
            </button>
          </div>
        </div>
      )}

      {/* ==================== 2. HERO SECTION (Foto Latar Penuh + Warna Brand Guidelines) ==================== */}
      <section
        id="beranda"
        className="relative overflow-hidden bg-[#07324A] text-white py-16 lg:py-24"
      >
        {/* Lapisan 1: Foto Latar Belakang Penuh (/hero-umroh.jpg) */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage: `url('${heroBgUrl}')`,
          }}
          aria-hidden="true"
        />

        {/* Lapisan 2: Overlay Gradasi Biru Malam (#07324A) & Hijau Nabawi (#018140) */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#07324A]/92 via-[#07324A]/80 to-[#018140]/65"
          aria-hidden="true"
        />

        {/* Lapisan 3: Konten Utama Hero */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Kolom Kiri: Judul & Tombol Resmi Brand Guidelines */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-xs border border-white/25 text-[#D2F3FF] text-xs sm:text-sm font-medium">
              {settings.hero_badge}
            </span>

            <h1 className="text-[32px] leading-[40px] lg:text-[48px] lg:leading-[56px] font-bold tracking-[0.01em] text-white">
              {settings.hero_title}
            </h1>

            <p className="text-[16px] leading-[26px] text-white/90 max-w-[65ch]">
              {settings.hero_subtitle}
            </p>

            {/* Tombol Utama (#018140) & Tombol Sekunder (#00BAFF dengan Teks Tinta #0F2B3A) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full bg-[#018140] hover:bg-[#016934] text-white text-[16px] font-medium transition-all hover:-translate-y-0.5 shadow-md"
              >
                Konsultasi via WhatsApp
              </a>

              <a
                href="#program"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full bg-[#00BAFF] hover:bg-[#00A3E0] text-[#0F2B3A] text-[16px] font-medium transition-all hover:-translate-y-0.5 shadow-md"
              >
                Lihat Program
              </a>
            </div>
          </div>

          {/* Kolom Kanan: Kartu Ringkasan Pendampingan (Putih Bersih Sudut 20px) */}
          <div className="lg:col-span-5">
            <div className="bg-white/95 backdrop-blur-md text-[#0F2B3A] rounded-[20px] p-6 sm:p-8 shadow-xl border border-white/40">
              <div className="border-b border-slate-100 pb-4 mb-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0079AD]">
                  Komitmen Pendampingan
                </p>
                <h2 className="text-[22px] leading-[30px] font-bold text-[#0F2B3A] mt-1">
                  Perjalanan Ibadah yang Tenang
                </h2>
              </div>

              <ul className="space-y-3.5 text-[15px] leading-[24px] text-[#0F2B3A]/90">
                {[
                  'Jadwal 12 hari dengan tempo lapang agar fisik lansia tidak terkuras',
                  'Pendampingan terarah di Makkah dan Madinah sejak langkah pertama',
                  'Urusan paspor, dokumen, dan suntik meningitis tertangani rapi sejak awal',
                  'Kabar harian terkirim jelas kepada keluarga di rumah',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#D2F3FF] text-[#018140] flex items-center justify-center text-xs font-bold shrink-0">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4 text-xs text-[#0F2B3A]/75">
                <span className="shrink-0">Kantor Layanan:</span>
                <span className="font-medium text-[#0F2B3A] text-right">{settings.alamat_kantor}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3. TIGA ALASAN (Latar Putih, Kartu Sudut 20px) ==================== */}
      <section className="py-14 lg:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12 space-y-3 text-left">
            <p className="text-sm font-medium uppercase tracking-wider text-[#0079AD]">
              Mengapa Keluarga Memilih Kami
            </p>
            <h2 className="text-[28px] leading-[36px] lg:text-[36px] lg:leading-[44px] font-bold tracking-[0.01em] text-[#0F2B3A]">
              Tenang, nyaman, dan didampingi
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TIGA_ALASAN.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-[20px] p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#D2F3FF] text-[#018140] flex items-center justify-center mb-5">
                  {item.ikon}
                </div>
                <h3 className="text-[20px] leading-[28px] lg:text-[24px] lg:leading-[32px] font-bold text-[#0F2B3A] mb-2">
                  {item.judul}
                </h3>
                <p className="text-[16px] leading-[26px] text-[#0F2B3A]/85">
                  {item.deskripsi}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. PROGRAM 12 HARI (Katalog dari Supabase) ==================== */}
      <section id="program" className="py-14 lg:py-24 bg-[#D2F3FF]/45">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12 space-y-3 text-left">
            <p className="text-sm font-medium uppercase tracking-wider text-[#0079AD]">
              Jadwal &amp; Pilihan Perjalanan
            </p>
            <h2 className="text-[28px] leading-[36px] lg:text-[36px] lg:leading-[44px] font-bold tracking-[0.01em] text-[#0F2B3A]">
              Pilihan Program Umroh
            </h2>
            <p className="text-[16px] leading-[26px] text-[#0F2B3A]/85 max-w-[65ch]">
              Program perjalanan disusun dengan ritme yang tidak terburu-buru agar ibadah orang tua dan keluarga terasa lapang.
            </p>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 space-y-4">
              <div className="w-11 h-11 border-4 border-[#018140]/20 border-t-[#018140] rounded-full animate-spin" />
              <p className="text-sm font-medium text-[#0F2B3A]">
                Memuat jadwal program umroh...
              </p>
            </div>
          ) : paketList.length === 0 ? (
            <div className="bg-white rounded-[20px] p-8 border border-slate-200 max-w-xl">
              <h3 className="text-xl font-bold text-[#0F2B3A]">
                Jadwal Keberangkatan Sedang Diperbarui
              </h3>
              <p className="text-[16px] leading-[26px] text-[#0F2B3A]/85 mt-2">
                Silakan hubungi tim kami melalui WhatsApp untuk mendapatkan informasi jadwal keberangkatan terdekat.
              </p>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full bg-[#018140] hover:bg-[#016934] text-white font-medium mt-5 transition-all"
              >
                Konsultasi via WhatsApp
              </a>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {paketList.map((paket) => {
                const pesanWaPaket = `Assalamu'alaikum ${settings.nama_travel}, saya ingin menanyakan informasi mengenai *${paket.nama_paket}* (Keberangkatan: ${formatTanggal(paket.jadwal_berangkat)}).`;

                return (
                  <div
                    key={paket.id}
                    className="bg-white rounded-[20px] p-6 flex flex-col justify-between border border-slate-200/80 hover:border-[#018140] shadow-xs hover:shadow-lg transition-all hover:-translate-y-1"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-4">
                        <span className="px-3.5 py-1 rounded-full bg-[#D2F3FF] text-[#0F2B3A] text-xs font-medium">
                          Program {paket.durasi_hari} Hari
                        </span>
                        <span className="px-3.5 py-1 rounded-full bg-[#018140]/10 text-[#018140] text-xs font-medium">
                          {paket.kategori}
                        </span>
                        {paket.is_unggulan && (
                          <span className="px-3.5 py-1 rounded-full bg-[#018140] text-white text-xs font-medium">
                            Program unggulan
                          </span>
                        )}
                      </div>

                      <h3 className="text-[20px] leading-[28px] lg:text-[24px] lg:leading-[32px] font-bold text-[#0F2B3A] mb-3">
                        {paket.nama_paket}
                      </h3>

                      <div className="py-4 my-4 border-y border-slate-100 flex items-baseline justify-between gap-2">
                        <div>
                          <span className="block text-xs text-[#0F2B3A]/70">Mulai dari</span>
                          <span className="text-2xl font-bold text-[#018140]">
                            {formatRupiah(paket.harga)}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-[#0079AD] bg-[#D2F3FF]/60 px-3 py-1 rounded-full">
                          Tersedia {paket.sisa_kuota} kursi
                        </span>
                      </div>

                      <ul className="space-y-3 text-sm text-[#0F2B3A]/90">
                        <li>
                          <span className="block text-xs text-[#0079AD] font-medium">
                            Jadwal Keberangkatan
                          </span>
                          <span className="font-medium">{formatTanggal(paket.jadwal_berangkat)}</span>
                        </li>
                        <li>
                          <span className="block text-xs text-[#0079AD] font-medium">
                            Akomodasi Makkah
                          </span>
                          <span>{paket.hotel_makkah}</span>
                        </li>
                        <li>
                          <span className="block text-xs text-[#0079AD] font-medium">
                            Akomodasi Madinah
                          </span>
                          <span>{paket.hotel_madinah}</span>
                        </li>
                        <li>
                          <span className="block text-xs text-[#0079AD] font-medium">
                            Penerbangan
                          </span>
                          <span>{paket.maskapai}</span>
                        </li>
                      </ul>
                    </div>

                    <div className="pt-6 mt-6 border-t border-slate-100">
                      <a
                        href={getWhatsAppUrl(pesanWaPaket)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center h-12 px-6 rounded-full text-[16px] font-medium bg-white hover:bg-[#018140] text-[#018140] hover:text-white border-2 border-[#018140] transition-all hover:-translate-y-0.5"
                      >
                        Tanya Program Ini
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ==================== 5. TENTANG KAMI & VISI ==================== */}
      <section id="pendampingan" className="py-14 lg:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <p className="text-sm font-medium uppercase tracking-wider text-[#0079AD]">
              Tentang Kami &amp; Pendampingan
            </p>

            <h2 className="text-[28px] leading-[36px] lg:text-[36px] lg:leading-[44px] font-bold tracking-[0.01em] text-[#0F2B3A]">
              {settings.about_title}
            </h2>

            <div className="space-y-4 text-[16px] leading-[26px] text-[#0F2B3A]/90 max-w-[65ch] mx-auto whitespace-pre-line">
              <p>{settings.about_description}</p>
              <p>
                Bagi kami, umroh bukan sekadar perjalanan fisik. Ia adalah perjalanan hati, dan setiap langkahnya layak dijalani dengan tenang, aman, dan penuh khidmat.
              </p>
            </div>

            {/* Kotak Visi */}
            <div className="bg-[#D2F3FF] rounded-[20px] p-6 sm:p-8 space-y-2 mt-8">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#018140]">
                Visi Wadi Wisata
              </span>
              <p className="text-[18px] leading-[28px] font-medium text-[#0F2B3A] max-w-[55ch] mx-auto">
                &ldquo;{settings.visi_text}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. GALERI DOKUMENTASI, CERITA JAMAAH & MEDIA SOSIAL ==================== */}
      <section id="testimoni" className="py-14 lg:py-24 bg-[#D2F3FF]/45">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-16">
          {/* Bagian A: Galeri Foto Dokumentasi Jamaah */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl space-y-3 text-left">
                <p className="text-sm font-medium uppercase tracking-wider text-[#0079AD]">
                  Dokumentasi Perjalanan
                </p>
                <h2 className="text-[28px] leading-[36px] lg:text-[36px] lg:leading-[44px] font-bold tracking-[0.01em] text-[#0F2B3A]">
                  Momen Hangat &amp; Pendampingan Jamaah
                </h2>
                <p className="text-[16px] leading-[26px] text-[#0F2B3A]/85 max-w-[65ch]">
                  Dokumentasi kegiatan manasik, keberangkatan, dan pendampingan ibadah jamaah bersama Wadi Wisata.
                </p>
              </div>

              {/* Filter Kategori Foto (Otomatis muncul dari data Supabase) */}
              {daftarKategoriGaleri.length > 1 && (
                <div className="flex flex-wrap items-center gap-2">
                  {daftarKategoriGaleri.map((kategori) => (
                    <button
                      key={kategori}
                      type="button"
                      onClick={() => setKategoriGaleri(kategori)}
                      className={`h-10 px-5 rounded-full text-sm font-medium transition-all cursor-pointer ${kategoriGaleri === kategori
                        ? 'bg-[#018140] text-white shadow-xs'
                        : 'bg-white text-[#0F2B3A] hover:bg-[#D2F3FF] border border-slate-200/80'
                        }`}
                    >
                      {kategori}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Grid Kartu Foto Dokumentasi */}
            {galeriTersaring.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {galeriTersaring.map((item) => (
                  <DokumentasiCard
                    key={item.id}
                    item={item}
                    onSelect={(foto) => setFotoTerpilih(foto)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-[20px] p-8 border border-slate-200/80 text-center text-sm text-[#0F2B3A]/75">
                Belum ada foto dokumentasi pada kategori ini.
              </div>
            )}

            {/* Banner Tautan Instagram & TikTok (Tetap Dipertahankan) */}
            {(settings.instagram_url || settings.tiktok_url) && (
              <div className="mt-8 bg-white rounded-[20px] p-6 sm:p-8 border border-slate-200/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-1 max-w-[65ch]">
                  <h3 className="text-[20px] leading-[28px] font-bold text-[#0F2B3A]">
                    Ikuti Dokumentasi Lengkap di Media Sosial Kami
                  </h3>
                  <p className="text-sm sm:text-base text-[#0F2B3A]/80">
                    Lihat video perjalanan dan kabar terbaru jamaah di Tanah Suci melalui akun resmi Instagram dan TikTok Wadi Wisata.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {settings.instagram_url && (
                    <a
                      href={settings.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 h-12 px-6 rounded-full bg-white hover:bg-slate-50 text-[#0F2B3A] border border-slate-300 text-[15px] font-medium transition-all"
                    >
                      <InstagramLogo className="w-5 h-5 shrink-0" />
                      <span>Instagram</span>
                    </a>
                  )}

                  {settings.tiktok_url && (
                    <a
                      href={settings.tiktok_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 h-12 px-6 rounded-full bg-white hover:bg-slate-50 text-[#0F2B3A] border border-slate-300 text-[15px] font-medium transition-all"
                    >
                      <TikTokLogo className="w-5 h-5 shrink-0" />
                      <span>TikTok</span>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Bagian B: Cerita Jamaah */}
          <div className="pt-4 border-t border-[#0079AD]/15">
            <div className="max-w-2xl mb-10 space-y-3 text-left">
              <p className="text-sm font-medium uppercase tracking-wider text-[#0079AD]">
                Cerita Jamaah
              </p>
              <h3 className="text-[24px] leading-[32px] lg:text-[32px] lg:leading-[40px] font-bold tracking-[0.01em] text-[#0F2B3A]">
                Pengalaman Keluarga Bersama Wadi Wisata
              </h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {CERITA_JAMAAH.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-[20px] p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between"
                >
                  <p className="text-[16px] leading-[26px] text-[#0F2B3A]/90">
                    &ldquo;{item.ulasan}&rdquo;
                  </p>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <p className="font-bold text-base text-[#0F2B3A]">{item.nama}</p>
                    <p className="text-sm text-[#018140] font-medium mt-0.5">{item.keterangan}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MODAL LIGHTBOX PERBESAR FOTO ==================== */}
      {fotoTerpilih && (
        <div
          onClick={() => setFotoTerpilih(null)}
          className="fixed inset-0 z-50 bg-[#07324A]/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[20px] max-w-3xl w-full overflow-hidden shadow-2xl"
          >
            <div className="relative bg-[#07324A] max-h-[70vh] flex items-center justify-center">
              <img
                src={fotoTerpilih.foto_url}
                alt={fotoTerpilih.judul}
                className="w-full max-h-[70vh] object-contain"
              />
              <button
                type="button"
                onClick={() => setFotoTerpilih(null)}
                aria-label="Tutup pratinjau foto"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0F2B3A] font-bold flex items-center justify-center shadow-md cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-2">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#D2F3FF] text-[#0F2B3A] text-xs font-medium">
                {fotoTerpilih.kategori}
              </span>
              <h4 className="text-xl font-bold text-[#0F2B3A]">{fotoTerpilih.judul}</h4>
              {fotoTerpilih.keterangan && (
                <p className="text-sm sm:text-base text-[#0F2B3A]/85">{fotoTerpilih.keterangan}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== 7. TANYA JAWAB (FAQ) ==================== */}
      <section className="py-14 lg:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12 space-y-3 text-left">
            <p className="text-sm font-medium uppercase tracking-wider text-[#0079AD]">
              Tanya Jawab
            </p>
            <h2 className="text-[28px] leading-[36px] lg:text-[36px] lg:leading-[44px] font-bold tracking-[0.01em] text-[#0F2B3A]">
              Hal yang Sering Ditanyakan Keluarga
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {FAQ_LIST.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-[20px] p-6 bg-[#D2F3FF]/35 border border-[#D2F3FF] space-y-3"
              >
                <h3 className="text-[18px] leading-[26px] font-bold text-[#0F2B3A]">
                  {faq.tanya}
                </h3>
                <p className="text-[16px] leading-[26px] text-[#0F2B3A]/85">
                  {faq.jawab}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 8. AJAKAN BERTINDAK & FOOTER BIRU MALAM (#07324A) ==================== */}
      <section className="bg-[#D2F3FF] py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-[65ch]">
            <h2 className="text-[28px] leading-[36px] lg:text-[36px] lg:leading-[44px] font-bold text-[#0F2B3A]">
              {settings.cta_title}
            </h2>
            <p className="text-[16px] leading-[26px] text-[#0F2B3A]/90">
              {settings.cta_subtitle}
            </p>
          </div>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center h-12 px-8 rounded-full bg-[#018140] hover:bg-[#016934] text-white text-[16px] font-medium transition-all hover:-translate-y-0.5 shadow-sm"
          >
            Konsultasi via WhatsApp
          </a>
        </div>
      </section>

      <footer id="kontak" className="bg-[#07324A] text-white py-14 text-sm">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-3 max-w-xl">
            {/* Logo Putih di Footer Biru Malam */}
            {!logoError ? (
              <img
                src="/logowadi.png"
                alt="Logo Wadi Wisata"
                className="h-16 w-auto object-contain scale-125 origin-left brightness-0 invert"
              />
            ) : (
              <div>
                <p className="text-white font-bold text-xl">{settings.nama_travel}</p>
                <p className="text-xs font-medium text-[#D2F3FF]">{settings.nama_pt}</p>
              </div>
            )}
            <p className="text-sm text-white/85 pt-1">{settings.alamat_kantor}</p>
            <p className="text-sm text-white/85">
              Email: {settings.email_resmi}  <br />Layanan: {settings.jam_layanan}
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            {/* Ikon Media Sosial Tanpa Teks */}
            <div className="flex items-center gap-3">
              {settings.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Wadi Wisata"
                  title={settings.instagram_handle || 'Instagram Wadi Wisata'}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <InstagramLogo className="w-5 h-5 shrink-0" />
                </a>
              )}

              {settings.tiktok_url && (
                <a
                  href={settings.tiktok_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok Wadi Wisata"
                  title={settings.tiktok_handle || 'TikTok Wadi Wisata'}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <TikTokLogo className="w-5 h-5 shrink-0 rounded-[5px] ring-1 ring-white/20" />
                </a>
              )}
            </div>

            <p className="text-xs text-white/70">
              &copy; {new Date().getFullYear()} {settings.nama_travel} ({settings.nama_pt}).
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}