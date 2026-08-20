"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { fireConfetti } from "@/lib/confetti";
import { balloonMessages } from "@/lib/config";

type LiveBalloon = {
  id: number;
  left: number;
  color: string;
  duration: number;
  delay: number;
};

const BALLOON_COLORS = ["#ff5fa2", "#d6006c", "#b985e8", "#ffc94a", "#ff8fc7", "#f7a9d0"];
const TOTAL = balloonMessages.length;

export default function BalloonPopGame() {
  const [balloons, setBalloons] = useState<LiveBalloon[]>([]);
  const [popped, setPopped] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const spawnTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nextId = useRef(0);
  const poppedRef = useRef(0);

  const showToast = useCallback((msg: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast(msg);
    toastTimer.current = setTimeout(() => setToast(null), 2300);
  }, []);

  const spawnBalloon = useCallback(() => {
    if (poppedRef.current >= TOTAL) return;

    setBalloons((prev) => {
      if (poppedRef.current + prev.length >= TOTAL) return prev;

      const b: LiveBalloon = {
        id: nextId.current++,
        left: Math.random() * 82 + 4,
        color: BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)],
        duration: 6 + Math.random() * 2.2,
        delay: Math.random() * 0.15,
      };

      return [...prev, b];
    });
  }, []);

  const startGame = useCallback(() => {
    poppedRef.current = 0;
    nextId.current = 0;
    setPopped(0);
    setBalloons([]);
    setToast(null);

    if (spawnTimer.current) clearInterval(spawnTimer.current);

    // Jangan memenuhi layar sekaligus. Balon masuk bertahap agar 17 balon
    // terasa seperti permainan, bukan hujan elemen yang saling bertabrakan.
    spawnTimer.current = setInterval(spawnBalloon, 850);
    spawnBalloon();
  }, [spawnBalloon]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          if (!spawnTimer.current) startGame();
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    io.observe(stage);

    return () => {
      io.disconnect();
      if (spawnTimer.current) clearInterval(spawnTimer.current);
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, [startGame]);

  const popBalloon = (balloon: LiveBalloon, e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    const rect = e.currentTarget.getBoundingClientRect();
    fireConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 36);

    const msg = balloonMessages[poppedRef.current];
    showToast(msg);

    poppedRef.current += 1;
    const nextPopped = poppedRef.current;
    setPopped(nextPopped);
    setBalloons((prev) => prev.filter((b) => b.id !== balloon.id));

    if (nextPopped >= TOTAL) {
      if (spawnTimer.current) {
        clearInterval(spawnTimer.current);
        spawnTimer.current = null;
      }

      window.setTimeout(() => {
        showToast("17 balon sudah pecah. Selamat datang di usia 17! 🥳🩷");
        fireConfetti(window.innerWidth / 2, window.innerHeight / 3, 170);
      }, 300);
    }
  };

  const removeMissed = (id: number) => {
    setBalloons((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <section id="pop-section" className="relative z-[2] mx-auto max-w-[980px] px-4 py-16 sm:px-5 sm:py-24">
      <div className="text-center">
        <p className="mb-5 inline-block rounded-full bg-white px-5 py-1.5 font-display text-[.82rem] font-semibold uppercase tracking-wider text-pinkDeep shadow-pinkSm">
          17 Balon Untuk 17 Tahun
        </p>

        <h2 className="mb-3.5 font-display" style={{ fontSize: "clamp(1.9rem, 4.2vw, 2.8rem)" }}>
          Pecahkan 17 Balon, Satu-Satu 🎈
        </h2>

        <p className="mx-auto mb-8 sm:mb-10 max-w-[570px] text-textSoft">
          Ada 17 balon untuk 17 tahun yang sudah kamu lewati. Pecahkan satu per satu, dan biarkan setiap balon membawa satu pesan kecil untukmu. 🩷
        </p>
      </div>

      <div className="mx-auto mb-7 flex w-full max-w-[760px] items-center gap-3.5">
        <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-pinkBlush shadow-inner">
          <div
            className="h-full rounded-full transition-[width] duration-300"
            style={{
              width: `${(popped / TOTAL) * 100}%`,
              background: "linear-gradient(90deg, #ff5fa2, #ffc94a, #b985e8)",
            }}
          />
        </div>
        <span className="whitespace-nowrap font-display font-semibold text-pinkDeep">
          {popped} / {TOTAL}
        </span>
      </div>

      <div
        ref={stageRef}
        className="relative mx-auto mb-5 h-[390px] w-full max-w-[760px] overflow-hidden rounded-[2rem] border border-white/80 shadow-pink sm:h-[450px]"
        style={{
          background:
            "radial-gradient(circle at 50% 15%, rgba(255,255,255,.72), transparent 35%), linear-gradient(160deg, #ffe0f0, #f6e2ff)",
        }}
      >
        <div
          className={`absolute left-1/2 top-3.5 z-20 max-w-[calc(100%-24px)] -translate-x-1/2 rounded-full bg-white px-5 py-2.5 text-center font-display text-sm font-semibold text-pinkDeep shadow-lg transition-transform duration-300 ease-in-out ${
            toast ? "translate-y-0" : "-translate-y-[140%]"
          }`}
          aria-live="polite"
        >
          {toast ?? "\u00a0"}
        </div>

        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <span className="absolute left-[9%] top-[16%] text-lg opacity-40">✦</span>
          <span className="absolute right-[12%] top-[28%] text-sm opacity-40">♡</span>
          <span className="absolute left-[17%] bottom-[18%] text-sm opacity-30">✧</span>
          <span className="absolute right-[18%] bottom-[16%] text-lg opacity-30">♡</span>
        </div>

        {balloons.map((b) => (
          <button
            key={b.id}
            type="button"
            aria-label="Pecahkan balon ini"
            onPointerUp={(e) => popBalloon(b, e)}
            onAnimationEnd={() => removeMissed(b.id)}
            className="absolute h-[72px] w-[58px] cursor-pointer rounded-full border-0 p-0 outline-none select-none touch-manipulation focus-visible:ring-2 focus-visible:ring-pinkDeep focus-visible:ring-offset-2 sm:h-[82px] sm:w-[66px]"
            style={{
              left: `${b.left}%`,
              bottom: "-105px",
              borderRadius: "50% 50% 48% 48% / 58% 58% 42% 42%",
              background: `radial-gradient(circle at 32% 25%, rgba(255,255,255,.72), transparent 22%), ${b.color}`,
              boxShadow:
                "inset -9px -11px 20px rgba(0,0,0,.12), inset 7px 9px 15px rgba(255,255,255,.52), 0 10px 22px rgba(214,0,108,.16)",
              animation: `floatBalloon ${b.duration}s linear ${b.delay}s forwards`,
            }}
          >
            <span
              className="absolute left-1/2 top-[15px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/70"
              aria-hidden="true"
            />
          </button>
        ))}

        {popped === 0 && balloons.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
            <p className="rounded-full bg-white/70 px-5 py-3 font-display text-sm text-pinkDeep backdrop-blur-sm">
              Bersiap… balon pertamamu sebentar lagi datang 🎀
            </p>
          </div>
        )}
      </div>

      <div className="text-center">
        <p className="mb-5 min-h-[1.5rem] text-sm text-textSoft" aria-live="polite">
          {popped === TOTAL
            ? "Semua 17 balon sudah pecah. Ada kejutan kecil di baliknya. 🩷"
            : `${TOTAL - popped} balon lagi menunggu untuk dipecahkan.`}
        </p>

        <button
          type="button"
          onClick={startGame}
          className="rounded-full bg-pinkDeep px-8 py-3 font-display font-semibold text-white shadow-pinkSm transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
        >
          🔄 Main Lagi
        </button>
      </div>
    </section>
  );
}
