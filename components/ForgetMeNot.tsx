"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const reminders = [
  ["Kamu tidak harus selalu kuat.", "Boleh istirahat. Boleh bilang capek. Boleh meminta dipeluk."],
  ["Kamu tidak terlambat.", "Hidup bukan perlombaan. Ada hal-hal yang memang perlu datang di waktunya."],
  ["Kamu tetap berharga saat sedang bingung.", "Nilai dirimu tidak berubah hanya karena kamu belum tahu langkah berikutnya."],
  ["Kamu boleh memilih bahagia.", "Bahkan kebahagiaan yang kecil tetap layak dirayakan."],
];

export default function ForgetMeNot() {
  const [opened, setOpened] = useState(0);
  return (
    <section id="forget-section" className="relative z-[2] isolate overflow-hidden px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-[980px]">
        <div className="mb-7 max-w-[650px] sm:mb-9">
          <p className="mb-4 inline-flex rounded-full bg-[#e8ddf5] px-5 py-2 text-xs font-semibold uppercase tracking-[.2em] text-[#6f557e]">Simpan Halaman Ini</p>
          <h2 className="font-display text-[clamp(2.2rem,5vw,3.5rem)] leading-none">Kalau Suatu Hari Kamu Lupa… 🌙</h2>
          <p className="mt-4 max-w-[570px] leading-relaxed text-textSoft">Empat pengingat kecil. Buka seperti membuka halaman buku satu per satu.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[220px_1fr] lg:items-start">
          <div className="relative pl-6 sm:pl-8">
            <span className="absolute bottom-4 left-[30px] top-4 w-px bg-gradient-to-b from-pink-200 via-purple-200 to-transparent" aria-hidden="true" />
            <div className="space-y-4">
              {reminders.map(([title], index) => (
                <button key={title} type="button" onClick={() => setOpened(index)} aria-pressed={opened === index} className={`relative flex w-full items-center gap-4 rounded-2xl px-3 py-3 text-left transition-all ${opened === index ? "bg-white shadow-pinkSm" : "bg-transparent hover:bg-white/55"}`}>
                  <span className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-[#faf5fb] font-display text-xs font-bold ${opened === index ? "bg-pinkDeep text-white" : "bg-[#eadcf3] text-[#6f557e]"}`}>{index + 1}</span>
                  <span className={`text-sm font-semibold ${opened === index ? "text-pinkDeep" : "text-textSoft"}`}>Catatan {index + 1}</span>
                </button>
              ))}
            </div>
          </div>

          <Reveal key={opened}>
            <article className="relative min-h-[300px] overflow-hidden rounded-[2.8rem] border border-white bg-[#fffdf8] p-7 shadow-[0_28px_70px_rgba(120,72,125,.12)] sm:p-11">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-pink-100/70 blur-2xl" aria-hidden="true" />
              <span className="relative font-display text-sm font-semibold uppercase tracking-[.22em] text-pinkDeep">Catatan {opened + 1}</span>
              <h3 className="relative mt-8 max-w-[650px] font-display text-2xl leading-tight text-[#5b3448] sm:text-3xl">{reminders[opened][0]}</h3>
              <p className="relative mt-5 max-w-[650px] text-base leading-relaxed text-textSoft sm:text-lg">{reminders[opened][1]}</p>
              <div className="relative mt-10 flex items-center gap-3 text-pinkDeep"><span className="h-px w-14 bg-pink-200" /><span>♡</span><span className="text-xs text-textSoft">baca pelan-pelan</span></div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
