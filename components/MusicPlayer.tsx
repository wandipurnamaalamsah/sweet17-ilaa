"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { musicTracks } from "@/lib/config";

const DEFAULT_VOLUME = 0.28;

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const shouldPlayRef = useRef(true);
  const gestureListenersActive = useRef(false);
  const previousTrackRef = useRef(0);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [mutedAutoplay, setMutedAutoplay] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);

  const track = musicTracks[trackIndex];

  // Klik/tap di mana pun di luar panel musik (dan di luar tombol toggle-nya)
  // otomatis menutup panel — nggak harus pencet ikon garis-tiga lagi.
  useEffect(() => {
    if (!menuOpen) return;
    const onOutside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target)) return;
      if (toggleBtnRef.current?.contains(target)) return;
      setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onOutside);
    return () => document.removeEventListener("pointerdown", onOutside);
  }, [menuOpen]);

  const playCurrent = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !shouldPlayRef.current) return false;

    try {
      await audio.play();
      setPlaying(true);
      setAutoplayBlocked(false);
      return true;
    } catch {
      setPlaying(false);
      setAutoplayBlocked(true);
      return false;
    }
  }, []);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "auto";
    audio.loop = true;
    audio.volume = DEFAULT_VOLUME;
    audio.src = musicTracks[0]?.src ?? "";
    audioRef.current = audio;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    const removeGestureListeners = () => {
      if (!gestureListenersActive.current) return;
      window.removeEventListener("pointerdown", startAfterGesture);
      window.removeEventListener("keydown", startAfterGesture);
      window.removeEventListener("touchstart", startAfterGesture);
      gestureListenersActive.current = false;
    };

    const addGestureListeners = () => {
      if (gestureListenersActive.current) return;
      window.addEventListener("pointerdown", startAfterGesture, { passive: true });
      window.addEventListener("keydown", startAfterGesture, { passive: true });
      window.addEventListener("touchstart", startAfterGesture, { passive: true });
      gestureListenersActive.current = true;
    };

    // Sentuhan/klik pertama di mana pun (di luar kontrol musik) dipakai buat
    // menyalakan suara kalau tadinya diputar dalam kondisi mute, atau buat
    // mulai memutar kalau autoplay sama sekali diblokir.
    const startAfterGesture = (event: Event) => {
      const target = event.target as Element | null;
      if (target?.closest("[data-music-control]")) return;
      if (!shouldPlayRef.current) {
        removeGestureListeners();
        return;
      }
      if (audio.muted) {
        audio.muted = false;
        setMutedAutoplay(false);
      }
      if (audio.paused) {
        void playCurrent();
      } else {
        setAutoplayBlocked(false);
      }
      removeGestureListeners();
    };

    // Strategi autoplay yang aman untuk browser modern:
    // 1) coba mulai dalam kondisi muted (browser umumnya mengizinkan muted autoplay),
    // 2) pada gesture pertama pengguna, buka mute tanpa meminta klik play lagi,
    // 3) trigger "sweet17:start-music" dari interaksi nyata juga langsung membuka mute.
    // Dengan begitu musik sudah berjalan sejak awal bila browser mengizinkan,
    // tetapi tidak memaksa audio bersuara yang memang sering diblokir Chrome/Safari.
    shouldPlayRef.current = true;
    audio.muted = true;
    setMutedAutoplay(true);
    setAutoplayBlocked(false);
    addGestureListeners();

    void audio.play().then(() => {
      setPlaying(true);
      setAutoplayBlocked(false);
    }).catch(() => {
      // Kalau bahkan muted autoplay ditolak, fallback ke gesture pertama.
      audio.pause();
      audio.muted = false;
      setMutedAutoplay(false);
      setPlaying(false);
      setAutoplayBlocked(true);
    });

    // Trigger eksplisit: begitu interaksi Sweet 17 terjadi, langsung buka mute
    // dan lanjutkan musik dengan suara dalam call stack gesture pengguna.
    const startFromSeventeenBalloon = () => {
      if (!shouldPlayRef.current) return;
      if (audio.muted) {
        audio.muted = false;
        setMutedAutoplay(false);
      }
      setAutoplayBlocked(false);
      void playCurrent();
      removeGestureListeners();
    };
    window.addEventListener("sweet17:start-music", startFromSeventeenBalloon);

    return () => {
      removeGestureListeners();
      window.removeEventListener("sweet17:start-music", startFromSeventeenBalloon);
      audio.pause();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.src = "";
      audioRef.current = null;
    };
  }, [playCurrent]);

  // Ganti sumber audio setiap kali trackIndex berubah, lalu lanjutkan
  // otomatis kalau musik memang sedang/ingin diputar — jadi user nggak
  // perlu menekan tombol play lagi setiap kali pilih lagu.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track?.src) return;
    if (previousTrackRef.current === trackIndex) return;

    previousTrackRef.current = trackIndex;
    const resume = shouldPlayRef.current;
    audio.pause();
    audio.volume = volume;
    audio.src = track.src;
    audio.load();
    setPlaying(false);

    if (resume) {
      void playCurrent();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackIndex, track?.src, playCurrent]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      shouldPlayRef.current = false;
      audio.pause();
      setPlaying(false);
      setAutoplayBlocked(false);
      return;
    }

    shouldPlayRef.current = true;
    if (audio.muted) {
      audio.muted = false;
      setMutedAutoplay(false);
    }
    void playCurrent();
  };

  // Pilih lagu langsung dari daftar — otomatis diputar walau sebelumnya
  // sedang diam, karena memilih lagu berarti mau langsung dengar itu.
  const selectTrack = (index: number) => {
    const audio = audioRef.current;
    if (audio?.muted) {
      audio.muted = false;
      setMutedAutoplay(false);
    }
    if (index === trackIndex) {
      shouldPlayRef.current = true;
      if (!playing) void playCurrent();
      return;
    }
    shouldPlayRef.current = true;
    setTrackIndex(index);
  };

  const stopMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    shouldPlayRef.current = false;
    audio.pause();
    audio.currentTime = 0;
    setPlaying(false);
    setAutoplayBlocked(false);
  };

  const handleVolumeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(event.target.value) / 100;
    setVolume(next);
    const audio = audioRef.current;
    if (audio) audio.volume = next;
  };

  return (
    // PENTING: container ini "fixed" dan selalu di atas segalanya (z-900), jadi
    // ukurannya HARUS selalu presis sebesar tombol bulatnya saja (56px). Sebelumnya
    // panel lagu (di bawah) ikut sebagai anak flex biasa — walau div panelnya sendiri
    // dikasih pointer-events-none pas tertutup, div PEMBUNGKUS ini (yang nggak punya
    // pointer-events-none) tetap ikut membesar setinggi kontennya panel (karena masih
    // ada di DOM & masih makan ruang layout meski transparan), lalu ruang kosong itu
    // ikut nangkep tap ke area section-section di baliknya — di HP kerasa kayak
    // "separuh layar ke bawah nggak bisa dipencet". Sekarang panel dilepas dari alur
    // (position: absolute, nempel di ATAS tombol lewat bottom-full), jadi dia nggak
    // pernah menambah ukuran container fixed ini — container selalu pas sebesar
    // tombolnya, nggak peduli panel lagi kebuka atau nggak.
    <div className="fixed bottom-5 right-5 z-[900] sm:bottom-6 sm:right-6">
      <div
        ref={panelRef}
        className={`absolute bottom-full right-0 mb-3 w-[230px] rounded-[1.4rem] border border-white/80 bg-white/97 p-4 shadow-pink backdrop-blur-sm transition-all duration-300 ease-out sm:w-[250px] ${
          menuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <p className="mb-2 text-[.68rem] font-semibold uppercase tracking-[.14em] text-textSoft">
          Pilih lagu
        </p>
        <div className="mb-3 flex flex-col gap-1.5">
          {musicTracks.map((t, index) => {
            const active = index === trackIndex;
            return (
              <button
                key={t.src}
                type="button"
                onClick={() => selectTrack(index)}
                data-music-control
                aria-pressed={active}
                className={`flex items-center gap-2 rounded-xl px-3 py-2 text-left text-[.8rem] leading-tight transition-colors ${
                  active
                    ? "bg-pinkDeep text-white shadow-pinkSm"
                    : "bg-pink-50 text-textDark hover:bg-pink-100"
                }`}
              >
                <span aria-hidden="true">{active && playing ? "♫" : "♪"}</span>
                <span className="min-w-0 flex-1 truncate">{t.title}</span>
              </button>
            );
          })}
        </div>

        <div className="mb-3 flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={playing ? "Jeda musik" : "Putar musik"}
            title={playing ? "Jeda musik" : "Putar musik"}
            data-music-control
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/80 shadow-pinkSm transition-transform hover:scale-110 active:scale-95 ${
              playing ? "bg-pinkDeep text-white" : "bg-pink-50 text-pinkDeep"
            }`}
          >
            <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
          </button>

          <button
            type="button"
            onClick={stopMusic}
            aria-label="Stop musik dan kembali ke awal lagu"
            title="Stop musik"
            data-music-control
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/80 bg-pink-50 text-pinkDeep shadow-pinkSm transition-transform hover:scale-110 active:scale-95"
          >
            <span className="h-3 w-3 rounded-[3px] bg-current" aria-hidden="true" />
          </button>

          <div className="flex flex-1 items-center gap-1.5 rounded-full bg-pink-50 px-3 py-2">
            <span className="text-[.85rem] text-pinkDeep" aria-hidden="true">
              {volume === 0 ? "🔇" : volume < 0.5 ? "🔉" : "🔊"}
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(volume * 100)}
              onChange={handleVolumeChange}
              aria-label="Volume musik"
              data-music-control
              className="h-1.5 w-full cursor-pointer accent-pinkDeep"
            />
          </div>
        </div>

        {autoplayBlocked && mutedAutoplay && (
          <p className="rounded-xl bg-pink-50 px-3 py-2 text-center text-[.68rem] leading-relaxed text-textSoft">
            🔇 Musik sudah main tanpa suara. Sentuh bagian mana pun sekali untuk menyalakan suaranya.
          </p>
        )}
        {autoplayBlocked && !mutedAutoplay && !playing && (
          <p className="rounded-xl bg-pink-50 px-3 py-2 text-center text-[.68rem] leading-relaxed text-textSoft">
            Browser menahan autoplay. Sentuh bagian mana pun sekali untuk menyalakan musik.
          </p>
        )}
      </div>

      <button
        ref={toggleBtnRef}
        type="button"
        onClick={() => setMenuOpen((value) => !value)}
        aria-label={menuOpen ? "Tutup kontrol musik" : "Buka kontrol musik"}
        aria-expanded={menuOpen}
        data-music-control
        className="flex h-14 w-14 items-center justify-center rounded-full border border-white/90 bg-pinkDeep text-white shadow-[0_10px_28px_rgba(190,41,104,.3)] transition-all duration-300 hover:scale-105 active:scale-95"
      >
        <span className="flex w-6 flex-col gap-1.5" aria-hidden="true">
          <span className={`h-0.5 w-full rounded-full bg-current transition-transform duration-300 ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-full rounded-full bg-current transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-full rounded-full bg-current transition-transform duration-300 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </span>
      </button>
    </div>
  );
}
