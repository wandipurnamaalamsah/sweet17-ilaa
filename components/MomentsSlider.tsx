"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Strip foto yang bisa digeser pakai tangan (drag mouse di desktop, swipe
 * jari di HP — keduanya lewat Pointer Events yang sama), dan tetap auto-
 * scroll pelan begitu didiamkan biar terasa hidup. Looping mulus dicapai
 * dengan daftar foto yang sudah diduplikasi 2x dari pemanggilnya, lalu kita
 * "lompat" balik separuh scrollWidth begitu sudah lewat setengah jalan —
 * user nggak pernah lihat jahitannya.
 */
export default function MomentsSlider({
  photos,
  onOpen,
}: {
  photos: string[];
  onOpen: (src: string) => void;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const movedRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollRef = useRef(0);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Foto mana yang lagi "dipegang" (pointerdown dimulai di atasnya). Dipakai
  // supaya buka-lightbox nggak bergantung ke event "click" bawaan browser —
  // lihat catatan panjang di endDrag() kenapa itu penting.
  const downSrcRef = useRef<string | null>(null);
  // Posisi scroll "asli" (boleh koma), disimpan terpisah dari DOM. Chromium
  // (jadi Chrome/Android WebView — browser mayoritas user) MEMBULATKAN
  // scrollLeft ke integer setiap kali dibaca. Kalau kita langsung nulis
  // `track.scrollLeft += 0.4` tiap frame, nilai 0.4 itu selalu kepotong pas
  // dibaca balik, jadi scrollLeft-nya nyangkut di angka yang sama selamanya
  // — inilah kenapa striknya kelihatan diam padahal animasinya jalan.
  // Nyimpen progres di ref biasa (bukan DOM) menghindari pembulatan itu.
  const progressRef = useRef(0);

  // Loop auto-scroll pelan pakai requestAnimationFrame (transform/scrollLeft
  // murni, ringan buat main thread) — berhenti otomatis saat user sedang
  // menyentuh/menggeser stripnya.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId: number;
    const SPEED = 0.4; // px per frame — santai, bukan buru-buru

    const step = () => {
      if (!pausedRef.current && track.scrollWidth > 0) {
        const half = track.scrollWidth / 2;
        progressRef.current += SPEED;
        if (progressRef.current >= half) progressRef.current -= half;
        if (progressRef.current < 0) progressRef.current += half;
        track.scrollLeft = progressRef.current;
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(rafId);
  }, []);

  const pauseAuto = () => {
    pausedRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
  };

  // Lanjutkan auto-scroll lagi sesaat setelah user selesai menyentuh, biar
  // nggak tiba-tiba "nyosor" begitu jari baru saja diangkat.
  const scheduleResume = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      pausedRef.current = false;
    }, 900);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    draggingRef.current = true;
    movedRef.current = false;
    pauseAuto();
    startXRef.current = e.clientX;
    startScrollRef.current = track.scrollLeft;
    track.setPointerCapture(e.pointerId);

    // Catat foto yang lagi disentuh (lewat data-src di tombolnya), supaya
    // pas jari/mouse diangkat kita tahu persis foto mana yang harus dibuka
    // — tanpa perlu menunggu event "click" bawaan browser (lihat endDrag).
    const btn = (e.target as HTMLElement)?.closest<HTMLElement>("[data-src]");
    downSrcRef.current = btn?.dataset.src ?? null;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const track = trackRef.current;
    if (!track) return;
    const dx = e.clientX - startXRef.current;
    // Threshold-nya sengaja dilebarkan dari 4px ke 10px. Di layar sentuh,
    // jari yang "cuma nge-tap" tetap wajar bergeser beberapa pixel akibat
    // getaran tangan/koordinat sentuh yang nggak presisi — dengan threshold
    // sekecil 4px, tap yang niatnya cuma "buka foto" gampang kesalah-baca
    // sebagai "geser", jadi foto nggak pernah kebuka. 10px masih cukup kecil
    // buat bedain drag beneran, tapi nggak terlalu sensitif ke jitter tap.
    if (Math.abs(dx) > 10) movedRef.current = true;

    const half = track.scrollWidth / 2;
    let next = startScrollRef.current - dx;
    // Bungkus pakai modulo (bukan cuma satu kali +/- half) biar geser SEJAUH
    // apapun — sekali sentuh ujung ke ujung, atau swipe cepat (flick) — tetap
    // "muter" dengan benar. Versi lama cuma nambah/ngurang "half" satu kali,
    // jadi kalau jarak geser (dx) lebih jauh dari setengah lebar track, hasil
    // "next"-nya masih di luar rentang [0, half) → dipaksa browser mentok ke
    // 0 (paling kiri), sementara progressRef masih nyimpen angka negatif.
    // Akibatnya stripnya "kejepit" keliatan diam di ujung kiri terus, dan
    // foto-fotonya jadi susah/nggak kena pas diklik. Modulo membungkus nilai
    // sebesar apapun ke rentang yang benar, sekali jalan.
    if (half > 0) {
      next = ((next % half) + half) % half;
    }
    track.scrollLeft = next;
    progressRef.current = next;
  };

  const endDrag = (e?: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    // Lepas pointer capture secara eksplisit. Secara spek, capture memang
    // otomatis lepas begitu pointer diangkat — tapi ini justru akar masalah
    // "foto yang bergeraknya nggak bisa dibuka": di beberapa browser (WebView
    // Android tertentu, Safari versi lama), begitu sebuah elemen memegang
    // pointer capture, event "click" sintetis yang biasanya muncul setelah
    // pointerup TIDAK konsisten ditembak ke tombol foto yang sebenarnya
    // disentuh — kadang malah nggak muncul sama sekali. Makanya sekarang
    // buka-lightbox-nya TIDAK bergantung ke "click" bawaan itu (lihat di
    // bawah), tapi kita tetap lepas capture-nya di sini biar bersih & nggak
    // mengganggu interaksi lain di halaman setelahnya.
    if (e) {
      try {
        trackRef.current?.releasePointerCapture(e.pointerId);
      } catch {
        // Sudah lepas duluan / pointer sudah nggak valid — aman diabaikan.
      }
    }
    // Sinkronkan ulang progressRef dengan scrollLeft yang SEBENARNYA dibaca
    // dari DOM (bukan nilai "next" hasil hitungan kita). Browser kadang
    // membulatkan/mengoreksi scrollLeft sendiri (mis. dibulatkan ke integer,
    // atau di-clamp kalau sempat sedikit meleset dari rentang valid) — kalau
    // progressRef tidak disamakan lagi di titik ini, auto-scroll pelan yang
    // jalan lagi setelahnya bisa mulai dari angka yang sudah "nyimpang" dan
    // pelan-pelan bikin striknya geser nggak wajar / nyangkut ke satu sisi.
    const track = trackRef.current;
    if (track) progressRef.current = track.scrollLeft;

    // Ini yang sebenernya buka lightbox-nya sekarang: kalau dari pointerdown
    // sampai pointerup jarinya nggak digeser (bukan drag), dan kita tahu
    // foto mana yang disentuh, langsung panggil onOpen — nggak nunggu event
    // "click" lagi sama sekali, jadi nggak kena bug di atas.
    if (!movedRef.current && downSrcRef.current) {
      onOpen(downSrcRef.current);
    }
    movedRef.current = false;
    downSrcRef.current = null;

    scheduleResume();
  };

  return (
    <div
      ref={trackRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
      onPointerCancel={endDrag}
      className="moments-track flex cursor-grab select-none gap-3 overflow-x-auto active:cursor-grabbing sm:gap-4"
      style={{ touchAction: "pan-y" }}
      role="region"
      aria-label="Geser untuk melihat momen lainnya"
    >
      {photos.map((src, i) => (
        <button
          key={`${src}-${i}`}
          type="button"
          data-src={src}
          // Bukan sumber utama lagi buat buka lightbox (itu sekarang lewat
          // pointerup di endDrag, lihat catatan di sana) — onClick di sini
          // cuma jaring pengaman buat interaksi keyboard (Enter/Space), yang
          // memang menembak "click" tanpa lewat pointer events sama sekali.
          onClick={() => {
            if (!movedRef.current) onOpen(src);
          }}
          aria-label="Lihat momen ini lebih besar"
          className="relative h-[168px] w-[126px] shrink-0 overflow-hidden rounded-xl border border-white/70 shadow-pinkSm transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.03] sm:h-[220px] sm:w-[165px] md:h-[240px] md:w-[180px]"
        >
          <Image
            src={src}
            alt=""
            fill
            draggable={false}
            sizes="(max-width: 640px) 126px, (max-width: 1023px) 165px, 180px"
            className="pointer-events-none object-cover"
          />
        </button>
      ))}
    </div>
  );
}
