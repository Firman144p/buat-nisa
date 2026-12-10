/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, Check, ChevronDown, MessageCircle } from 'lucide-react';

/* ============================================================================
 * [EDIT DISINI] PENGATURAN NAMA, TEKS SURAT, DAN NOMOR WHATSAPP
 * Silakan ubah teks di bawah ini agar sesuai dengan kondisi dan panggilan kalian.
 * ============================================================================ */
const LETTER_CONFIG = {
  // 1. [EDIT DISINI] Ganti dengan nama pacar kamu
  namaPacar: 'Kamu',

  // 2. [EDIT DISINI] Nomor WhatsApp tujuan (gunakan kode negara 62 tanpa tanda '+' atau angka '0' di depan)
  // Contoh: jika nomor 0812-3456-7890, tulis '6281234567890'
  nomorWhatsApp: '6281234567890',

  // 3. [EDIT DISINI] Pesan otomatis yang muncul di kolom chat WhatsApp saat tombol diklik
  pesanWhatsApp: 'Hai, aku udah baca suratnya. Ayo kita ngobrol pelan-pelan.',

  // 5. [EDIT DISINI] Teks Hero / Pembuka
  hero: {
    labelAtas: 'Buat kamu malam ini',
    judulPrefix: 'Untuk',
    judulSuffix: ', ada yang mau aku akui.',
    subjudul:
      'Aku bikin ini bukan buat cari-cari alasan. Cuma mau jujur aja sama kamu, sebelum kita makin jauh.',
    tombolBuka: 'Buka Surat',
  },

  // 6. [EDIT DISINI] Bagian 1: Pengakuan & Kekecewaan pada Diri Sendiri
  pengakuan: {
    judul: 'Aku sadar, aku belum bisa jadi cowok yang pengertian buat kamu.',
    paragraf: [
      'Belakangan ini aku kepikiran terus sama sikapku sendiri. Pas aku inget-inget lagi, ternyata aku masih sering gagal jadi tempat yang bikin kamu ngerasa nyaman dan dimengerti.',
      'Jujur, aku kecewa banget sama diriku sendiri. Harusnya aku bisa lebih sabar, lebih nenangin kamu, dan mau ngelihat semuanya dari posisi kamu. Bukannya malah bikin kamu ngerasa sendirian padahal lagi sama aku.',
      'Kamu nggak pantes ngerasa capek sendirian cuma gara-gara aku yang telat mikir dan kurang ngertiin kamu.',
    ],
  },

  // 7. [EDIT DISINI] Bagian 2: 3 Kartu Refleksi Interaktif
  refleksi: {
    judul: 'Tiga hal yang akhirnya bikin aku sadar.',
    instruksi: 'Coba ketuk satu-satu ya, ada beberapa hal yang pengen aku akui.',
    kartu: [
      {
        id: 'peka',
        nomor: '01',
        judul: 'Aku kurang peka',
        isi: 'Aku sering kelewat hal-hal kecil yang sebenernya penting banget buat kamu. Dari nada suaramu yang berubah, capek yang kamu simpen sendiri, sampai kode kecil pas kamu cuma butuh ditemenin tanpa harus bilang.',
      },
      {
        id: 'egois',
        nomor: '02',
        judul: 'Aku terlalu egois',
        isi: 'Seringnya aku malah sibuk sama pikiranku sendiri. Terlalu pengen dimengerti dan ngerasa paling bener, sampai lupa duduk sebentar buat beneran dengerin apa yang lagi kamu rasain.',
      },
      {
        id: 'berhak',
        nomor: '03',
        judul: 'Kamu berhak dimengerti',
        isi: 'Semua rasa kecewa, sedih, atau capekmu itu wajar banget. Kamu nggak lebay kok. Kamu pantes dapet cowok yang mau terus belajar ngertiin perasaan kamu dengan sabar.',
      },
    ],
  },

  // 8. [EDIT DISINI] Bagian 3: Harapan untuk Segera Baikan
  komitmen: {
    kutipanUtama:
      '“Jujur, aku nggak mau kita lama-lama kayak gini. Aku nyesel banget, aku kecewa sama sikapku sendiri, dan aku pengen kita bisa baikan secepatnya supaya aku bisa langsung nebus semua salahku dan jadi lebih baik buat kamu.”',
    catatanTambahan:
      'Aku kangen kita yang baik-baik aja. Sejujurnya aku nggak bisa hidup kalau nggak ada kamu—tanpa kamu, hatiku beneran bakal ngerasa hampa banget. Aku siap berubah dari sekarang juga.',
  },

  // 9. [EDIT DISINI] Bagian 4: Penutup Interaktif
  penutup: {
    judul: 'Kalau kamu udah selesai baca,',
    deskripsi: 'Pilih aja yang paling bikin kamu nyaman sekarang.',
    opsiWaktu: {
      labelTombol: 'Aku butuh waktu dulu',
      judulRespon: 'Nggak apa-apa, ambil waktumu ya.',
      pesanRespon:
        'Nggak apa-apa, ambil waktumu. Aku di sini kalau kamu sudah siap cerita. Jangan lupa istirahat ya malam ini.',
    },
    opsiNgobrol: {
      labelTombol: 'Ayo kita ngobrol',
      judulRespon: 'Makasih ya udah mau kasih kesempatan.',
      pesanRespon:
        'Aku siap dengerin semuanya kok, tanpa ngeyel atau bela diri. Kapan pun kamu udah siap, kabarin aja ya.',
      labelWhatsApp: 'Chat aku di WhatsApp',
    },
  },
};

/* ============================================================================
 * KOMPONEN REVEAL HALUS SAAT DI-SCROLL
 * ============================================================================ */
function RevealSection({
  children,
  className = '',
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </section>
  );
}

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [openCards, setOpenCards] = useState<Record<string, boolean>>({});
  const [readCards, setReadCards] = useState<Record<string, boolean>>({});
  const [selectedChoice, setSelectedChoice] = useState<'waktu' | 'ngobrol' | null>(null);

  const confessionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const progress = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleOpenLetter = () => {
    if (confessionRef.current) {
      confessionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleCard = (cardId: string) => {
    setOpenCards((prev) => {
      const nextState = !prev[cardId];
      return { ...prev, [cardId]: nextState };
    });
    setReadCards((prev) => ({ ...prev, [cardId]: true }));
  };

  const readCount = Object.values(readCards).filter(Boolean).length;
  const totalCards = LETTER_CONFIG.refleksi.kartu.length;

  const cleanPhone = LETTER_CONFIG.nomorWhatsApp.replace(/[^\d]/g, '');
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    LETTER_CONFIG.pesanWhatsApp
  )}`;

  return (
    <div className="relative min-h-screen w-full bg-[#0D0D0F] text-[#F3F4F6] overflow-x-hidden">
      {/* Cahaya latar lembut seperti temaram lampu malam */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(212, 163, 115, 0.065) 0%, rgba(13, 13, 15, 0) 58%)',
        }}
      />

      {/* Garis tipis progres baca di bagian paling atas */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-white/[0.04]"
      >
        <div
          className="h-full bg-[#D4A373]/75 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* =====================================================================
          HERO / PEMBUKA (LAYAR PENUH)
         ===================================================================== */}
      <header className="relative z-10 min-h-svh flex flex-col justify-center items-center px-6 sm:px-8 py-20">
        <div className="w-full max-w-[640px] mx-auto text-center flex flex-col items-center">
          <p className="text-xs sm:text-[13px] font-medium tracking-[0.18em] uppercase text-[#D4A373]/85 mb-8">
            {LETTER_CONFIG.hero.labelAtas}
          </p>

          <h1 className="font-serif font-normal text-[2rem] sm:text-[2.75rem] leading-[1.28] tracking-[-0.01em] text-[#F3F4F6] text-balance max-w-[18ch] sm:max-w-none">
            {LETTER_CONFIG.hero.judulPrefix}{' '}
            <span className="italic text-[#E6C29F]">{LETTER_CONFIG.namaPacar}</span>
            {LETTER_CONFIG.hero.judulSuffix}
          </h1>

          <p className="mt-6 text-base sm:text-[17px] leading-[1.75] text-[#9CA3AF] max-w-[46ch]">
            {LETTER_CONFIG.hero.subjudul}
          </p>

          <div className="mt-12 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={handleOpenLetter}
              className="inline-flex items-center justify-center gap-3 min-h-[48px] px-7 py-3.5 rounded-xl bg-[#D4A373]/12 border border-[#D4A373]/40 text-[#F3F4F6] text-sm sm:text-[15px] font-medium tracking-wide hover:bg-[#D4A373]/20 hover:border-[#D4A373]/70 active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A373] cursor-pointer whitespace-nowrap"
            >
              <span>{LETTER_CONFIG.hero.tombolBuka}</span>
              <ArrowDown className="w-4 h-4 text-[#D4A373]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          KONTEN UTAMA SURAT (TERPUSAT MAX-WIDTH 640PX)
         ===================================================================== */}
      <main className="relative z-10 w-full max-w-[640px] mx-auto px-6 sm:px-8 pb-28 sm:pb-36">
        {/* Penanda target scroll */}
        <div ref={confessionRef} className="scroll-mt-12" />

        {/* BAGIAN 1: PENGAKUAN & KEKECEWAAN PADA DIRI SENDIRI */}
        <RevealSection id="pengakuan" className="pt-14 sm:pt-20 pb-20 sm:pb-28">
          <div className="flex items-center gap-2.5 text-xs tracking-[0.14em] uppercase text-[#9CA3AF]/80 mb-5">
            <span>01</span>
            <span aria-hidden="true">·</span>
            <span>Pengakuan</span>
          </div>

          <h2 className="font-serif font-normal text-2xl sm:text-[2rem] leading-[1.35] text-[#F3F4F6] text-balance mb-8">
            {LETTER_CONFIG.pengakuan.judul}
          </h2>

          <div className="space-y-6 text-[15.5px] sm:text-base leading-[1.85] text-[#D1D5DB]">
            {LETTER_CONFIG.pengakuan.paragraf.map((teks, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'first-letter:font-serif first-letter:text-[2.6rem] first-letter:leading-[0.9] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#E6C29F]'
                    : ''
                }
              >
                {teks}
              </p>
            ))}
          </div>
        </RevealSection>

        {/* Pemisah tipis */}
        <div className="h-px w-full bg-white/[0.07]" aria-hidden="true" />

        {/* BAGIAN 2: KARTU REFLEKSI INTERAKTIF (3 HAL YANG AKU SADARI) */}
        <RevealSection id="refleksi" className="py-20 sm:py-28">
          <div className="flex items-center gap-2.5 text-xs tracking-[0.14em] uppercase text-[#9CA3AF]/80 mb-5">
            <span>02</span>
            <span aria-hidden="true">·</span>
            <span>Hal yang Aku Sadari</span>
          </div>

          <h2 className="font-serif font-normal text-2xl sm:text-[1.85rem] leading-[1.35] text-[#F3F4F6] text-balance">
            {LETTER_CONFIG.refleksi.judul}
          </h2>

          <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#9CA3AF]">
            {LETTER_CONFIG.refleksi.instruksi}
          </p>

          <div className="mt-9 space-y-4">
            {LETTER_CONFIG.refleksi.kartu.map((kartu) => {
              const isOpen = !!openCards[kartu.id];
              const isRead = !!readCards[kartu.id];

              return (
                <div
                  key={kartu.id}
                  className={`rounded-2xl backdrop-blur-md border transition-colors duration-200 ${
                    isOpen
                      ? 'bg-white/[0.045] border-[#D4A373]/35'
                      : 'bg-white/[0.02] border-white/[0.08] hover:border-white/[0.16]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleToggleCard(kartu.id)}
                    aria-expanded={isOpen}
                    aria-controls={`card-panel-${kartu.id}`}
                    className="w-full min-h-[64px] px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A373] rounded-2xl cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-serif text-sm text-[#D4A373]/85 tabular-nums shrink-0">
                        {kartu.nomor}
                      </span>
                      <span className="font-serif text-lg sm:text-[1.2rem] text-[#F3F4F6] leading-snug">
                        {kartu.judul}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {isRead && !isOpen && (
                        <span className="text-xs text-[#9CA3AF]/75 hidden sm:inline">
                          Terbaca
                        </span>
                      )}
                      <ChevronDown
                        className={`w-4 h-4 text-[#9CA3AF] transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#D4A373]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  {/* Konten kartu dengan transisi tinggi halus tanpa animasi layout mendadak */}
                  <div
                    id={`card-panel-${kartu.id}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-6 pb-6 pt-1 pl-12 sm:pl-14">
                        <p className="text-[15px] leading-[1.8] text-[#D1D5DB]/90">
                          {kartu.isi}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Keterangan status baca tanpa pill */}
          <p className="mt-6 text-xs text-[#9CA3AF]/75 tabular-nums">
            {readCount === totalCards
              ? 'Makasih ya udah mau baca pelan-pelan.'
              : `${readCount} dari ${totalCards} catatan udah dibuka`}
          </p>
        </RevealSection>

        {/* Pemisah tipis */}
        <div className="h-px w-full bg-white/[0.07]" aria-hidden="true" />

        {/* BAGIAN 3: HARAPAN UNTUK SEGERA BAIKAN */}
        <RevealSection id="komitmen" className="py-20 sm:py-28">
          <div className="flex items-center gap-2.5 text-xs tracking-[0.14em] uppercase text-[#9CA3AF]/80 mb-8">
            <span>03</span>
            <span aria-hidden="true">·</span>
            <span>Harapanku</span>
          </div>

          <blockquote className="py-2">
            <p className="font-serif italic font-normal text-[1.35rem] sm:text-[1.65rem] leading-[1.6] text-[#F3F4F6] text-balance">
              {LETTER_CONFIG.komitmen.kutipanUtama}
            </p>
          </blockquote>

          <p className="mt-7 text-[15px] sm:text-base leading-[1.8] text-[#9CA3AF]">
            {LETTER_CONFIG.komitmen.catatanTambahan}
          </p>
        </RevealSection>

        {/* Pemisah tipis */}
        <div className="h-px w-full bg-white/[0.07]" aria-hidden="true" />

        {/* BAGIAN 4: PENUTUP INTERAKTIF */}
        <RevealSection id="penutup" className="pt-20 sm:pt-28 pb-10">
          <div className="flex items-center gap-2.5 text-xs tracking-[0.14em] uppercase text-[#9CA3AF]/80 mb-5">
            <span>04</span>
            <span aria-hidden="true">·</span>
            <span>Pilihanmu</span>
          </div>

          <h2 className="font-serif font-normal text-2xl sm:text-[1.85rem] leading-[1.35] text-[#F3F4F6] text-balance">
            {LETTER_CONFIG.penutup.judul}
          </h2>

          <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#9CA3AF]">
            {LETTER_CONFIG.penutup.deskripsi}
          </p>

          {/* Dua pilihan respons sederhana */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={() => setSelectedChoice('waktu')}
              className={`min-h-[48px] px-5 py-3.5 rounded-xl border text-sm sm:text-[15px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A373] cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 ${
                selectedChoice === 'waktu'
                  ? 'bg-white/[0.08] border-white/30 text-[#F3F4F6]'
                  : 'bg-white/[0.02] border-white/[0.1] text-[#D1D5DB] hover:bg-white/[0.05] hover:border-white/20'
              }`}
            >
              {selectedChoice === 'waktu' && (
                <Check className="w-4 h-4 text-[#D4A373] shrink-0" aria-hidden="true" />
              )}
              <span>{LETTER_CONFIG.penutup.opsiWaktu.labelTombol}</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedChoice('ngobrol')}
              className={`min-h-[48px] px-5 py-3.5 rounded-xl border text-sm sm:text-[15px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A373] cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 ${
                selectedChoice === 'ngobrol'
                  ? 'bg-[#D4A373]/20 border-[#D4A373]/65 text-[#F3F4F6]'
                  : 'bg-[#D4A373]/10 border-[#D4A373]/35 text-[#F3F4F6] hover:bg-[#D4A373]/18 hover:border-[#D4A373]/55'
              }`}
            >
              {selectedChoice === 'ngobrol' && (
                <Check className="w-4 h-4 text-[#D4A373] shrink-0" aria-hidden="true" />
              )}
              <span>{LETTER_CONFIG.penutup.opsiNgobrol.labelTombol}</span>
            </button>
          </div>

          {/* Pesan hangat yang muncul sesuai pilihan */}
          {selectedChoice === 'waktu' && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-2xl bg-white/[0.025] border border-white/[0.08] p-6 sm:p-7 transition-opacity duration-300"
            >
              <p className="font-serif text-lg text-[#F3F4F6] mb-2">
                {LETTER_CONFIG.penutup.opsiWaktu.judulRespon}
              </p>
              <p className="text-[15px] leading-[1.8] text-[#9CA3AF]">
                {LETTER_CONFIG.penutup.opsiWaktu.pesanRespon}
              </p>
            </div>
          )}

          {selectedChoice === 'ngobrol' && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-2xl bg-[#D4A373]/[0.06] border border-[#D4A373]/30 p-6 sm:p-7 transition-opacity duration-300"
            >
              <p className="font-serif text-lg text-[#F3F4F6] mb-2">
                {LETTER_CONFIG.penutup.opsiNgobrol.judulRespon}
              </p>
              <p className="text-[15px] leading-[1.8] text-[#D1D5DB]/90 mb-6">
                {LETTER_CONFIG.penutup.opsiNgobrol.pesanRespon}
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-xl bg-[#D4A373] text-[#0D0D0F] text-sm font-semibold hover:bg-[#DFB68D] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3F4F6] whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{LETTER_CONFIG.penutup.opsiNgobrol.labelWhatsApp}</span>
              </a>
            </div>
          )}

          {/* Tanda tangan penutup */}
          <footer className="mt-20 pt-8 border-t border-white/[0.06] text-sm text-[#9CA3AF]">
            <p>Dari cowok kamu yang lagi belajar lebih baik.</p>
          </footer>
        </RevealSection>
      </main>
    </div>
  );
}
