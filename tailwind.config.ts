import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  future: {
    // Sitewide fix for "tap terasa macet / harus dipencet berkali-kali":
    // tanpa ini, semua utility `hover:` (scale, translate, rotate, dst)
    // tetap ke-trigger oleh TAP di HP, bukan cuma mouse hover beneran.
    // Itu bikin elemen "geser" transform pas jari masih nempel, sehingga
    // tap pertama sering dianggap batal & baru kepencet di tap kedua.
    // Dengan flag ini, semua class hover: otomatis dibungkus
    // `@media (hover: hover) and (pointer: fine)` — jadi cuma aktif di
    // device yang beneran punya hover (mouse/trackpad), tidak di touchscreen.
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        pinkBlush: "#ffd9ec",
        pinkHot: "#ff5fa2",
        pinkDeep: "#d6006c",
        pinkGlossy: "#fff0f7",
        lavender: "#f1d9ff",
        lavenderDeep: "#b985e8",
        gold: "#ffc94a",
        textDark: "#5a2340",
        textSoft: "#8a4a6b",
      },
      fontFamily: {
        display: ["var(--font-fredoka)", "sans-serif"],
        body: ["var(--font-quicksand)", "sans-serif"],
      },
      boxShadow: {
        pink: "0 18px 40px rgba(214,0,108,.25)",
        pinkSm: "0 10px 24px rgba(214,0,108,.22)",
      },
      borderRadius: {
        lg2: "28px",
      },
      keyframes: {
        floatUp: {
          "0%": { transform: "translateY(110vh) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "0.6" },
          "90%": { opacity: "0.6" },
          "100%": { transform: "translateY(-10vh) rotate(360deg)", opacity: "0" },
        },
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(26px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        flicker: {
          from: { transform: "translateX(-50%) scale(1) rotate(-3deg)" },
          to: { transform: "translateX(-50%) scale(1.12) rotate(3deg)" },
        },
      },
      animation: {
        floatUp: "floatUp linear infinite",
        bob: "bob 1.4s ease-in-out infinite",
        fadeUp: "fadeUp .9s ease forwards",
        flicker: "flicker 1s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};
export default config;
