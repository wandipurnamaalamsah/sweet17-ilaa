"use client";

import { useState, useEffect, useRef } from "react";
import { fireConfetti } from "@/lib/confetti";
import { SITE } from "@/lib/config";

// Urutan reveal kuenya sekarang bertahap per "layer", biar bener-bener
// kerasa muncul selapis-selapis (bukan langsung nongol semua sekaligus).
// Kuenya sekarang 3 TINGKAT: gift → opening → revealing (kado kebuka) →
// layer1 (tingkat PALING BAWAH, paling besar, muncul dulu) → layer2
// (tingkat TENGAH menyusul) → layer3 (tingkat PALING ATAS, paling kecil,
// + beruang/awan yang mengintip di sampingnya) → lighting (lilinnya baru
// nyala satu-satu, setelah ketiga lapis kuenya selesai muncul) →
// interactive → done.
type Phase =
  | "gift"
  | "opening"
  | "revealing"
  | "layer1"
  | "layer2"
  | "layer3"
  | "lighting"
  | "interactive"
  | "done";

export default function CakeCandles() {
  const [phase, setPhase] = useState<Phase>("gift");
  const [blown, setBlown] = useState<boolean[]>(Array(SITE.candleCount).fill(false));
  const [litCount, setLitCount] = useState(0);
  const confettiFired = useRef(false);

  const remaining = blown.filter((b) => !b).length;

  /* ── Phase transitions ── */

  const openGift = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (phase !== "gift") return;
    const rect = e.currentTarget.getBoundingClientRect();
    fireConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 55);
    setPhase("opening");
  };

  // opening → revealing (tunggu tutup & pita kado selesai terbang dulu)
  useEffect(() => {
    if (phase !== "opening") return;
    const t = setTimeout(() => setPhase("revealing"), 850);
    return () => clearTimeout(t);
  }, [phase]);

  // revealing → layer1 (badan kado memudar lembut, tingkat BAWAH kuenya
  // muncul duluan dari dalam)
  useEffect(() => {
    if (phase !== "revealing") return;
    const t = setTimeout(() => setPhase("layer1"), 650);
    return () => clearTimeout(t);
  }, [phase]);

  // layer1 → layer2 (nyusul tingkat TENGAH)
  useEffect(() => {
    if (phase !== "layer1") return;
    const t = setTimeout(() => setPhase("layer2"), 500);
    return () => clearTimeout(t);
  }, [phase]);

  // layer2 → layer3 (nyusul tingkat PALING ATAS + beruang & awan yang
  // mengintip)
  useEffect(() => {
    if (phase !== "layer2") return;
    const t = setTimeout(() => setPhase("layer3"), 500);
    return () => clearTimeout(t);
  }, [phase]);

  // layer3 → lighting (ketiga lapis kue sudah utuh, baru lilinnya nongol &
  // mulai dinyalain satu-satu)
  useEffect(() => {
    if (phase !== "layer3") return;
    const t = setTimeout(() => setPhase("lighting"), 550);
    return () => clearTimeout(t);
  }, [phase]);

  // lighting → interactive (candles light one-by-one)
  useEffect(() => {
    if (phase !== "lighting") return;
    setLitCount(0);
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setLitCount(i);
      if (i >= SITE.candleCount) {
        clearInterval(iv);
        setTimeout(() => setPhase("interactive"), 650);
      }
    }, 500);
    return () => clearInterval(iv);
  }, [phase]);

  // interactive: watch blown state → transition to done
  useEffect(() => {
    if (phase !== "interactive") return;
    if (!blown.every(Boolean)) return;
    if (confettiFired.current) return;
    confettiFired.current = true;
    setPhase("done");
    setTimeout(() => fireConfetti(window.innerWidth / 2, window.innerHeight / 3, 130), 400);
  }, [blown, phase]);

  const blowCandle = (index: number) => {
    if (phase !== "interactive") return;
    if (blown[index]) return;
    setBlown((prev) => {
      const next = [...prev];
      next[index] = true;
      return next;
    });
  };

  /* ── Render ── */
  return (
    <section id="cake-section" className="relative z-[2] mx-auto max-w-[980px] px-4 py-16 text-center sm:px-5 sm:py-24">
      <p className="inline-block font-display font-semibold bg-white text-pinkDeep px-5 py-1.5 rounded-full text-[.82rem] tracking-wider uppercase shadow-pinkSm mb-5">
        Waktunya Tiup Lilin
      </p>
      <h2 className="font-display mb-3.5" style={{ fontSize: "clamp(1.9rem, 4.2vw, 2.8rem)" }}>
        Buat Satu Permintaan ✨
      </h2>

      {/* ════════════ GIFT PHASE ════════════ */}
      {(phase === "gift" || phase === "opening" || phase === "revealing") && (
        <div className="flex flex-col items-center gap-7 pt-4">
          <p className="text-textSoft max-w-[520px] mx-auto">
            Ada kado kecil yang sudah menunggu untukmu. Klik untuk membukanya! 🎁
          </p>

          <div
            className="relative transition-all duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)]"
            style={{
              height: "260px",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              ...(phase === "revealing" ? { opacity: 0, transform: "scale(.82) translateY(14px)" } : { opacity: 1, transform: "scale(1) translateY(0)" }),
            }}
          >
            {/* ── BOW ── */}
            <div
              className="absolute z-20 transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
              style={{
                bottom: "210px",
                left: "50%",
                transform: "translateX(-50%)",
                ...(phase === "opening" || phase === "revealing" ? { bottom: "340px", opacity: 0, rotate: "-18deg" } : {}),
              }}
            >
              <div className="relative w-20 h-14 flex items-center justify-center">
                {/* left petal */}
                <div className="absolute w-9 h-8 rounded-full left-0" style={{ background: "radial-gradient(circle at 65% 35%, #ffe899, #ffc94a)", transform: "rotate(-38deg)", transformOrigin: "right center" }} />
                {/* right petal */}
                <div className="absolute w-9 h-8 rounded-full right-0" style={{ background: "radial-gradient(circle at 35% 35%, #ffe899, #ffc94a)", transform: "rotate(38deg)", transformOrigin: "left center" }} />
                {/* knot */}
                <div className="absolute w-6 h-6 rounded-full z-10" style={{ background: "radial-gradient(circle, #fff8d0, #ffc94a)", boxShadow: "0 2px 8px rgba(255,201,74,.5)" }} />
              </div>
            </div>

            {/* ── LID ── */}
            <div
              className="absolute z-10"
              style={{
                bottom: "178px",
                left: "50%",
                transform: "translateX(-50%)",
                transition: "all 0.7s cubic-bezier(.22,1,.36,1)",
                ...(phase === "opening" || phase === "revealing"
                  ? { bottom: "320px", opacity: 0, rotate: "-20deg", scale: "0.88" }
                  : {}),
              }}
            >
              <div className="w-[200px] h-[38px] rounded-t-xl relative overflow-hidden" style={{ background: "linear-gradient(180deg,#ffc0d6,#ff5fa2)", boxShadow: "0 -4px 10px rgba(214,0,108,.2)" }}>
                {/* ribbon stripe H */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-full h-[11px]" style={{ background: "rgba(180,0,90,.22)" }} />
                </div>
                {/* ribbon stripe V */}
                <div className="absolute inset-0 flex justify-center pointer-events-none">
                  <div className="w-[11px] h-full" style={{ background: "rgba(180,0,90,.22)" }} />
                </div>
              </div>
            </div>

            {/* ── BOX BODY ── */}
            <button
              type="button"
              onClick={openGift}
              aria-label="Buka kado"
              disabled={phase === "opening" || phase === "revealing"}
              className="relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pinkDeep rounded-xl"
              style={{
                cursor: phase === "opening" || phase === "revealing" ? "default" : "pointer",
                animation: phase === "gift" ? "giftWobble 2.8s ease-in-out infinite" : "none",
              }}
            >
              <div
                className="w-[200px] h-[172px] rounded-b-xl relative overflow-hidden"
                style={{
                  background: "linear-gradient(160deg,#ffacd4,#ff5fa2 55%,#d6006c)",
                  boxShadow: "0 28px 52px rgba(214,0,108,.38), inset 0 1px 0 rgba(255,255,255,.28)",
                }}
              >
                {/* ribbon stripe H */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-full h-[13px]" style={{ background: "rgba(180,0,90,.2)" }} />
                </div>
                {/* ribbon stripe V */}
                <div className="absolute inset-0 flex justify-center pointer-events-none">
                  <div className="w-[13px] h-full" style={{ background: "rgba(180,0,90,.2)" }} />
                </div>
                {/* shine */}
                <div className="absolute top-4 left-5 w-7 h-14 rounded-full opacity-15 pointer-events-none" style={{ background: "white", transform: "rotate(22deg)" }} />
              </div>
            </button>
          </div>

          {phase === "gift" && (
            <p className="text-sm text-pinkDeep font-display font-semibold animate-pulse">
              Klik kado untuk membukanya 🎀
            </p>
          )}
          {phase === "opening" && (
            <p className="text-sm text-pinkDeep font-display font-semibold animate-pulse">
              Membuka… ✨
            </p>
          )}
          {phase === "revealing" && (
            <p className="text-sm text-pinkDeep font-display font-semibold animate-pulse">
              Menyiapkan kuenya… 🍰
            </p>
          )}
        </div>
      )}

      {/* ════════════ CAKE + CANDLES ════════════ */}
      {(phase === "layer1" ||
        phase === "layer2" ||
        phase === "layer3" ||
        phase === "lighting" ||
        phase === "interactive" ||
        phase === "done") && (
        <div className="flex flex-col items-center px-2 pb-4 pt-3 sm:px-4">
          {/* Phase description */}
          <div className="mb-6 min-h-[32px] px-2">
            {phase === "layer1" && <p className="text-textSoft">Kuenya mulai muncul… 🍰</p>}
            {phase === "layer2" && <p className="text-textSoft">Tingkat keduanya nyusul… 🩷</p>}
            {phase === "layer3" && <p className="text-textSoft">Hampir siap… 💜</p>}
            {phase === "lighting" && (
              <p className="text-textSoft">Lilinnya menyala satu per satu… 🕯️</p>
            )}
            {phase === "interactive" && (
              <p className="text-textSoft max-w-[480px] mx-auto">
                Sekarang giliranmu! Klik satu per satu lilinnya untuk meniup apinya. 🕯️
              </p>
            )}
          </div>

          {/* Tingginya sengaja dilebihkan dari isinya (overflow visible) biar
             beruang & awan yang "mengintip" di kiri/kanan boleh nongol keluar
             dari lebar kue tanpa kepotong. */}
          <div className="relative w-full max-w-[500px] overflow-visible px-3 pt-5 sm:px-5">
            <div className="mx-auto w-[min(330px,82vw)] overflow-visible">
            {/* ── Candles row (baru nongol pas fase "lighting" ke atas, jadi
               nunggu ketiga tingkat kuenya selesai muncul dulu) ── */}
            <div
              className="candles-row flex justify-center gap-4 mb-[-6px] relative z-[5] transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
              style={
                phase === "layer1" || phase === "layer2" || phase === "layer3"
                  ? { opacity: 0, transform: "translateY(10px) scale(.85)" }
                  : { opacity: 1, transform: "translateY(0) scale(1)" }
              }
            >
              {blown.map((isBlown, i) => {
                const isLit = i < litCount;
                return (
                  <div
                    key={i}
                    role={phase === "interactive" && !isBlown ? "button" : undefined}
                    tabIndex={phase === "interactive" && !isBlown ? 0 : undefined}
                    aria-label={phase === "interactive" && !isBlown ? "Tiup lilin" : undefined}
                    onClick={() => blowCandle(i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        blowCandle(i);
                      }
                    }}
                    className={`w-2.5 h-[46px] rounded-sm relative ${
                      phase === "interactive" && !isBlown ? "cursor-pointer" : ""
                    }`}
                    style={{
                      background: "repeating-linear-gradient(180deg, #b985e8, #b985e8 8px, #fff 8px, #fff 16px)",
                      boxShadow: "0 2px 4px rgba(185,133,232,.35)",
                    }}
                  >
                    {/* Soft, steady glow behind the flame — "napas" pelan,
                       terpisah dari goyangan api itu sendiri, biar kesan
                       nyalanya tenang & bertahan, bukan kedap-kedip drastis. */}
                    <div
                      className="pointer-events-none absolute -top-6 left-1/2 w-6 h-6 rounded-full"
                      style={{
                        background: "radial-gradient(circle, rgba(255,201,74,.65), transparent 70%)",
                        opacity: isLit && !isBlown ? 1 : 0,
                        transform: "translateX(-50%)",
                        animation: isLit && !isBlown ? "candleGlow 2.6s ease-in-out infinite" : "none",
                        transition: "opacity .4s ease",
                      }}
                    />
                    {/* Flame */}
                    <div
                      className="absolute -top-6 left-1/2 w-3.5 h-6 transition-opacity duration-500"
                      style={{
                        borderRadius: "50% 50% 50% 50% / 65% 65% 35% 35%",
                        background: "radial-gradient(circle at 50% 70%, #fff59a, #ffc94a 60%, #ff8a3d 100%)",
                        boxShadow: "0 0 10px rgba(255,201,74,.8)",
                        opacity: isLit && !isBlown ? 1 : 0,
                        transform: isBlown ? "translateX(-50%) scale(.2)" : "translateX(-50%) scale(1)",
                        animation: isLit && !isBlown ? "flicker 2.2s ease-in-out infinite alternate" : "none",
                      }}
                    />
                    {/* Smoke after blowing */}
                    {isBlown && (
                      <div
                        className="absolute -top-6 left-1/2 w-1 h-1 rounded-full bg-gray-400/50 pointer-events-none"
                        style={{ animation: "smokeRise 1.2s ease-out forwards" }}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* ── Tingkat PALING ATAS (terkecil) + beruang & awan mengintip
               (fase "layer3" ke atas — nunggu tingkat bawah & tengah selesai
               muncul dulu) ── */}
            <div
              className="relative z-[3] mx-auto w-[76%] transition-all duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)]"
              style={
                phase === "layer1" || phase === "layer2"
                  ? { opacity: 0, transform: "translateY(18px) scale(.86)" }
                  : { opacity: 1, transform: "translateY(0) scale(1)" }
              }
            >
              {/* Beruang mengintip — kiri */}
              <div
                className="pointer-events-none absolute -left-8 bottom-2 z-[4] transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] [transition-delay:120ms]"
                style={
                  phase === "layer1" || phase === "layer2"
                    ? { opacity: 0, transform: "translateY(10px) scale(.7)" }
                    : { opacity: 1, transform: "translateY(0) scale(1)" }
                }
              >
                <div className="relative w-[52px] h-[52px]">
                  {/* ears */}
                  <div className="absolute -top-2 left-0 w-4 h-4 rounded-full" style={{ background: "radial-gradient(circle at 35% 30%, #fffaf0, #f3dcc2)" }} />
                  <div className="absolute -top-2 right-0 w-4 h-4 rounded-full" style={{ background: "radial-gradient(circle at 35% 30%, #fffaf0, #f3dcc2)" }} />
                  <div className="absolute -top-1.5 left-1 w-2 h-2 rounded-full bg-[#ffc0d6]" />
                  <div className="absolute -top-1.5 right-1 w-2 h-2 rounded-full bg-[#ffc0d6]" />
                  {/* head */}
                  <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle at 34% 30%, #fffaf0, #f3dcc2)", boxShadow: "inset -4px -5px 8px rgba(0,0,0,.06)" }} />
                  {/* bow between ears */}
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center">
                    <div className="w-2.5 h-2 rounded-full" style={{ background: "#ff5fa2", transform: "rotate(-30deg)" }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#d6006c] mx-[-2px] z-[1]" />
                    <div className="w-2.5 h-2 rounded-full" style={{ background: "#ff5fa2", transform: "rotate(30deg)" }} />
                  </div>
                  {/* face */}
                  <div className="absolute left-[15px] top-[24px] w-[3px] h-[3px] rounded-full bg-[#5a3a2a]" />
                  <div className="absolute right-[15px] top-[24px] w-[3px] h-[3px] rounded-full bg-[#5a3a2a]" />
                  <div className="absolute left-[13px] top-[29px] w-2.5 h-2 rounded-full bg-[#ffc0d6]/70" />
                  <div className="absolute right-[13px] top-[29px] w-2.5 h-2 rounded-full bg-[#ffc0d6]/70" />
                  <div className="absolute left-1/2 -translate-x-1/2 top-[27px] w-1.5 h-1 rounded-full bg-[#c98a5a]" />
                </div>
              </div>

              {/* Awan mengintip — kanan */}
              <div
                className="pointer-events-none absolute -right-7 bottom-3 z-[4] transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] [transition-delay:220ms]"
                style={
                  phase === "layer1" || phase === "layer2"
                    ? { opacity: 0, transform: "translateY(10px) scale(.7)" }
                    : { opacity: 1, transform: "translateY(0) scale(1)" }
                }
              >
                <div className="relative w-[54px] h-[38px]">
                  <div className="absolute left-0 bottom-0 w-7 h-7 rounded-full" style={{ background: "radial-gradient(circle at 35% 30%, #fff, #ffd3e8)" }} />
                  <div className="absolute left-4 bottom-1 w-9 h-9 rounded-full" style={{ background: "radial-gradient(circle at 35% 30%, #fff, #ffd3e8)", boxShadow: "inset -3px -4px 7px rgba(0,0,0,.05)" }} />
                  <div className="absolute right-0 bottom-0 w-6 h-6 rounded-full" style={{ background: "radial-gradient(circle at 35% 30%, #fff, #ffd3e8)" }} />
                  <div className="absolute left-[21px] top-[10px] w-[3px] h-[3px] rounded-full bg-[#5a3a2a]" />
                  <div className="absolute left-[30px] top-[10px] w-[3px] h-[3px] rounded-full bg-[#5a3a2a]" />
                  <div className="absolute left-[18px] top-[15px] w-2 h-1.5 rounded-full bg-[#ffb3d0]/70" />
                  <div className="absolute left-[32px] top-[15px] w-2 h-1.5 rounded-full bg-[#ffb3d0]/70" />
                </div>
              </div>

              {/* bintang kecil, pemanis di dekat awan */}
              <span
                className="pointer-events-none absolute -right-2 -top-4 text-lg transition-opacity duration-500 [transition-delay:340ms]"
                style={{ opacity: phase === "layer1" || phase === "layer2" ? 0 : 1 }}
                aria-hidden="true"
              >
                ⭐
              </span>

              {/* isi tingkat paling atas */}
              <div
                className="h-[56px] relative rounded-t-[16px] rounded-b-[6px] overflow-hidden"
                style={{ background: "linear-gradient(180deg, #fff, #ffd9ec)", boxShadow: "inset 0 -7px 12px rgba(0,0,0,.06), 0 10px 20px rgba(214,0,108,.16)" }}
              >
                <div
                  className="absolute inset-x-0 top-0 h-3"
                  style={{
                    background:
                      "radial-gradient(circle at 15% 0, #fff 0 5px, transparent 6px), radial-gradient(circle at 42% 0, #fff 0 6px, transparent 7px), radial-gradient(circle at 68% 0, #fff 0 5px, transparent 6px), radial-gradient(circle at 90% 0, #fff 0 5px, transparent 6px)",
                  }}
                />
                {/* hati-hati kecil di tingkat paling atas */}
                <span className="absolute left-3.5 bottom-2 text-[10px] opacity-80" aria-hidden="true">💗</span>
                <span className="absolute right-4 bottom-2 text-[10px] opacity-80" aria-hidden="true">💜</span>
              </div>
            </div>

            {/* ── Pita bergelombang pink, antara tingkat ATAS & TENGAH (fase
               "layer3" ke atas, bareng sama tingkat paling atas) ── */}
            <svg
              viewBox="0 0 320 30"
              preserveAspectRatio="none"
              className="relative z-[2] -mt-1.5 mx-auto block w-[76%] h-[22px] transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] [transition-delay:80ms]"
              style={
                phase === "layer1" || phase === "layer2"
                  ? { opacity: 0, transform: "scaleY(0)", transformOrigin: "top" }
                  : { opacity: 1, transform: "scaleY(1)", transformOrigin: "top" }
              }
              aria-hidden="true"
            >
              <path
                d="M0,14 C20,2 40,26 60,14 C80,2 100,26 120,14 C140,2 160,26 180,14 C200,2 220,26 240,14 C260,2 280,26 300,14 C310,9 320,14 320,14 L320,30 L0,30 Z"
                fill="#ff8fc4"
              />
            </svg>

            {/* ── Tingkat TENGAH (fase "layer2" ke atas — nunggu tingkat
               bawah selesai muncul dulu, baru dia nyusul) ── */}
            <div
              className="relative z-[2.5] mx-auto w-[88%] transition-all duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)]"
              style={
                phase === "layer1"
                  ? { opacity: 0, transform: "translateY(18px) scale(.88)" }
                  : { opacity: 1, transform: "translateY(0) scale(1)" }
              }
            >
              <div
                className="h-[74px] relative rounded-t-[17px] rounded-b-[7px] overflow-hidden"
                style={{ background: "linear-gradient(180deg, #f1e0ff, #d6aef2 55%, #b985e8)", boxShadow: "inset 0 -7px 13px rgba(0,0,0,.06), 0 12px 22px rgba(185,133,232,.28)" }}
              >
                <div
                  className="absolute inset-x-0 top-0 h-3"
                  style={{
                    background:
                      "radial-gradient(circle at 10% 0, #fff 0 6px, transparent 7px), radial-gradient(circle at 34% 0, #fff 0 7px, transparent 8px), radial-gradient(circle at 60% 0, #fff 0 6px, transparent 7px), radial-gradient(circle at 84% 0, #fff 0 7px, transparent 8px)",
                  }}
                />
                {/* pita-pita & hati kecil di tingkat tengah */}
                <span className="absolute left-3.5 bottom-2.5 text-xs opacity-90" aria-hidden="true">🎀</span>
                <span className="absolute right-3.5 bottom-2.5 text-xs opacity-90" aria-hidden="true">🎀</span>
                <span className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 text-[10px] opacity-80" aria-hidden="true">💗</span>
              </div>
            </div>

            {/* ── Pita bergelombang ungu, antara tingkat TENGAH & BAWAH ── */}
            <svg
              viewBox="0 0 320 30"
              preserveAspectRatio="none"
              className="relative z-[2] -mt-1.5 mx-auto block w-[88%] h-[22px] transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] [transition-delay:80ms]"
              style={
                phase === "layer1"
                  ? { opacity: 0, transform: "scaleY(0)", transformOrigin: "top" }
                  : { opacity: 1, transform: "scaleY(1)", transformOrigin: "top" }
              }
              aria-hidden="true"
            >
              <path
                d="M0,14 C20,2 40,26 60,14 C80,2 100,26 120,14 C140,2 160,26 180,14 C200,2 220,26 240,14 C260,2 280,26 300,14 C310,9 320,14 320,14 L320,30 L0,30 Z"
                fill="#b985e8"
              />
            </svg>

            {/* ── Tingkat BAWAH (paling besar, muncul duluan, begitu blok
               kue ini mount di fase "layer1" — pakai keyframe "cakeReveal"
               biar keputar pas nongolnya, bukan cuma transisi dari state
               yang butuh dua render terpisah). ── */}
            <div className="relative z-[1]" style={{ animation: "cakeReveal .7s cubic-bezier(.22,1,.36,1) forwards" }}>
              <div
                className="h-[92px] -mt-1 relative rounded-t-[18px] rounded-b-[8px] overflow-hidden"
                style={{ background: "linear-gradient(180deg, #ffb8dc, #ff5fa2 55%, #d6006c)", boxShadow: "inset 0 -8px 14px rgba(0,0,0,.06), 0 14px 26px rgba(214,0,108,.22)" }}
              >
                <div
                  className="absolute inset-x-0 top-0 h-3.5"
                  style={{
                    background:
                      "radial-gradient(circle at 8% 0, #ffd9ec 0 7px, transparent 8px), radial-gradient(circle at 30% 0, #ffd9ec 0 8px, transparent 9px), radial-gradient(circle at 54% 0, #ffd9ec 0 7px, transparent 8px), radial-gradient(circle at 76% 0, #ffd9ec 0 8px, transparent 9px), radial-gradient(circle at 96% 0, #ffd9ec 0 7px, transparent 8px)",
                  }}
                />
                {/* pita-pita kecil */}
                <span className="absolute left-4 bottom-3 text-sm opacity-90" aria-hidden="true">🎀</span>
                <span className="absolute right-4 bottom-3 text-sm opacity-90" aria-hidden="true">🎀</span>
                <span className="absolute left-8 top-1/2 -translate-y-1/2 text-[10px] opacity-80" aria-hidden="true">💗</span>
                <span className="absolute right-8 top-1/2 -translate-y-1/2 text-[10px] opacity-80" aria-hidden="true">💜</span>

                {/* pita besar di tengah depan */}
                <div className="absolute left-1/2 bottom-1.5 -translate-x-1/2 flex items-center">
                  <div className="w-6 h-5 rounded-[40%]" style={{ background: "linear-gradient(135deg,#ffacd4,#ff5fa2)", transform: "rotate(-32deg)" }} />
                  <div className="w-3.5 h-3.5 rounded-full mx-[-6px] z-[1]" style={{ background: "#d6006c", boxShadow: "0 0 0 2px rgba(255,255,255,.5)" }} />
                  <div className="w-6 h-5 rounded-[40%]" style={{ background: "linear-gradient(225deg,#e2c2ff,#b985e8)", transform: "rotate(32deg)" }} />
                </div>
              </div>

              {/* piring/alas berkerut di paling bawah */}
              <div
                className="h-4 w-[112%] -ml-[6%] rounded-[50%] relative z-0"
                style={{ background: "linear-gradient(180deg,#fff,#ffd9ec)", boxShadow: "0 8px 16px rgba(214,0,108,.2)" }}
              />
            </div>
            </div>
          </div>

          <p className="mt-4 text-textSoft text-sm">
            {phase === "done"
              ? "Semua lilin padam! Permintaan terkabul ✨"
              : phase === "layer1" || phase === "layer2" || phase === "layer3"
                ? "Kuenya lagi disiapin…"
                : `${remaining} lilin lagi menyala 🕯️`}
          </p>

          {/* Wish reveal */}
          <div
            className={`mt-7 text-center transition-all duration-500 font-display text-pinkDeep max-w-[420px] ${
              phase === "done" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3.5 pointer-events-none"
            }`}
            style={{ fontSize: "1.3rem" }}
          >
            &ldquo;{SITE.cakeWish}&rdquo;
          </div>
        </div>
      )}
    </section>
  );
}
