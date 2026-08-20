"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/config";

const heading = "17 tahun yang lalu, kamu lahir. 🌷";

const paragraphs = [
  "Tujuh belas tahun yang lalu, dunia belum tahu bahwa hari itu akan kedatangan seseorang yang kelak punya begitu banyak cerita, tawa, mimpi, dan kenangan untuk ditulis.",
  "Pada 21 Agustus 2009, kamu lahir. Kecil, polos, dan belum tahu apa-apa tentang hidup. Tapi sejak hari itu, satu cerita baru dimulai — cerita tentang seorang Ilaa yang pelan-pelan tumbuh menjadi dirinya yang sekarang.",
  "Hari ini kamu berdiri di umur 17. Di antara masa kecil yang perlahan menjadi kenangan dan masa depan yang pintunya mulai terbuka satu per satu. Mungkin semuanya terasa sedikit menakutkan, tapi justru di situlah indahnya: kamu belum tahu seberapa banyak hal baik yang masih menunggumu.",
  "Akan ada hari ketika semuanya terasa mudah. Akan ada juga hari ketika kamu capek, kecewa, bingung, atau merasa tertinggal. Kalau hari seperti itu datang, jangan buru-buru menyalahkan dirimu sendiri. Istirahatlah. Tarik napas. Kamu tidak harus selalu kuat untuk tetap menjadi seseorang yang hebat.",
  "Jangan pernah merasa harus menjadi sempurna agar pantas dicintai. Kamu boleh salah. Kamu boleh berubah pikiran. Kamu boleh berjalan pelan. Dan kamu boleh memilih jalan yang berbeda dari orang lain. Yang penting, jangan sampai dalam perjalanan menjadi dewasa, kamu kehilangan sisi lembut dari dirimu sendiri.",
  "Semoga di umur 17 ini kamu bertemu banyak orang yang tulus, menemukan tempat-tempat yang membuatmu merasa aman, punya keberanian untuk mengejar hal yang kamu cintai, dan selalu punya alasan kecil untuk pulang kepada dirimu sendiri.",
  "Dan kalau suatu hari nanti kamu membaca halaman ini lagi, mungkin kamu sudah jauh lebih dewasa. Semoga saat itu kamu tersenyum dan berkata, “Ternyata aku berhasil melewati semuanya.” Semoga mimpi-mimpi yang sekarang masih kamu simpan diam-diam sudah berubah menjadi kenyataan yang bisa kamu genggam.",
  "Selamat datang di 17, Ilaa. Tidak perlu terburu-buru menjadi dewasa. Nikmati setiap langkahnya. Karena 17 bukan tentang harus sudah menjadi siapa — 17 adalah tentang mulai menemukan siapa dirimu, lalu berani mencintai dirimu sendiri sepanjang perjalanan itu."
];

/** Batang kayu gulungan — dipakai untuk versi atas (diam) & bawah (turun saat dibuka). */
function Dowel({ pinned }: { pinned: "top" | "bottom" }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute left-1/2 z-30 h-[46px] w-[calc(100%+18px)] max-w-[798px] -translate-x-1/2 ${
        pinned === "top" ? "top-0 -translate-y-1/2" : "bottom-0 translate-y-1/2"
      }`}
    >
      <i className="absolute left-0 top-1/2 h-[56px] w-[38px] -translate-y-1/2 rounded-full border border-[#6e3d1d] bg-[linear-gradient(90deg,#47230f,#9a5a2c_30%,#d09250_52%,#6c3819_78%,#3e1f0e)] shadow-[inset_6px_0_7px_rgba(255,230,175,.22),inset_-6px_0_7px_rgba(0,0,0,.3),0_8px_12px_rgba(63,31,12,.28)]" />
      <i className="absolute right-0 top-1/2 h-[56px] w-[38px] -translate-y-1/2 rounded-full border border-[#6e3d1d] bg-[linear-gradient(90deg,#47230f,#9a5a2c_30%,#d09250_52%,#6c3819_78%,#3e1f0e)] shadow-[inset_6px_0_7px_rgba(255,230,175,.22),inset_-6px_0_7px_rgba(0,0,0,.3),0_8px_12px_rgba(63,31,12,.28)]" />
      <i className="absolute left-[24px] right-[24px] top-1/2 h-[34px] -translate-y-1/2 rounded-full border border-[#825026] bg-[linear-gradient(180deg,#d49a5a,#a86330_46%,#713c1d)] shadow-[inset_0_4px_5px_rgba(255,232,190,.25),inset_0_-5px_6px_rgba(0,0,0,.25),0_5px_8px_rgba(64,31,11,.2)]" />
    </div>
  );
}

/** Tampilan gulungan tertutup: kertas tergulung + pita pink. Hilang begitu dibuka.
 *  Lebar ditentukan eksplisit (bukan shrink-to-fit) dan diposisikan lewat
 *  inset-x-0 + mx-auto, supaya benar-benar center di semua ukuran layar dan
 *  anak-anaknya yang pakai lebar persentase (w-full) punya acuan yang jelas. */
function ClosedScrollCover({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Buka gulungan"
      className="group absolute left-1/2 top-0 z-40 flex w-[min(90%,700px)] -translate-x-1/2 cursor-pointer flex-col items-center border-none bg-transparent p-0"
    >
      {/* badan kertas yang tergulung — di-translate naik separuh TINGGI DIRINYA SENDIRI (70px)
          saja (bukan tinggi total tombol termasuk caption di bawah), supaya pusatnya presisi
          pas di garis tengah batang kayu, berapa pun panjang teks caption di bawahnya. */}
      <span
        aria-hidden="true"
        className="relative block h-[70px] w-full -translate-y-1/2 rounded-full border border-[#d7af70] bg-[linear-gradient(180deg,#fdf3d8,#f3dfa9_50%,#f8e8c2)] shadow-[inset_0_6px_10px_rgba(255,255,255,.55),inset_0_-8px_12px_rgba(120,74,24,.18),0_18px_38px_rgba(84,43,16,.28)] transition-transform duration-300 group-hover:scale-[1.015] group-active:scale-[.985]"
      >
        {/* garis-garis lipatan kertas tergulung */}
        <span className="absolute inset-x-4 top-2 h-[2px] rounded-full bg-[#c79a5b]/40" />
        <span className="absolute inset-x-4 bottom-2 h-[2px] rounded-full bg-[#c79a5b]/40" />

        {/* pita pink melilit di tengah — dipusatkan relatif ke badan kertas (full width) supaya presisi di tengah pada semua breakpoint */}
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          {/* dua ekor pita */}
          <span className="absolute -left-[3px] top-1/2 h-[26px] w-[34px] -translate-y-1/2 -translate-x-full rounded-l-[3px] bg-[linear-gradient(135deg,#ff9ecb,#ff5fa2)] shadow-[0_4px_10px_rgba(214,0,108,.35)]" style={{ clipPath: "polygon(0 15%,100% 0,100% 100%,0 85%,25% 50%)" }} />
          <span className="absolute -right-[3px] top-1/2 h-[26px] w-[34px] -translate-y-1/2 translate-x-full rounded-r-[3px] bg-[linear-gradient(225deg,#ff9ecb,#ff5fa2)] shadow-[0_4px_10px_rgba(214,0,108,.35)]" style={{ clipPath: "polygon(0 0,100% 15%,75% 50%,100% 85%,0 100%)" }} />
          {/* simpul pita */}
          <span className="relative flex h-[38px] w-[54px] items-center justify-center rounded-full bg-[linear-gradient(160deg,#ff9ecb,#ff4f9e)] shadow-[0_6px_14px_rgba(214,0,108,.4),inset_0_2px_3px_rgba(255,255,255,.5)]">
            <span className="h-[14px] w-[14px] rounded-full bg-[#ff4f9e] shadow-[inset_0_1px_2px_rgba(0,0,0,.2)]" />
          </span>
        </span>
      </span>

      <span className="-mt-[15px] block text-center text-[.72rem] font-semibold uppercase tracking-[.14em] text-[#8a542e] opacity-80 transition-opacity group-hover:opacity-100">
        Sentuh pitanya untuk membuka ✨
      </span>
    </button>
  );
}

export default function SeventeenMessage() {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState<string[]>(paragraphs.map(() => ""));
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const run = async () => {
      setTyping(true);
      setTyped(paragraphs.map(() => ""));
      for (let p = 0; p < paragraphs.length && !cancelled; p++) {
        const text = paragraphs[p];
        // Nge-render tiap KARAKTER (bisa 2000+ kali update state buat semua
        // paragraf) bikin HP kelas menengah kebawah keteteran & interaksi lain
        // di halaman jadi kerasa macet selagi efek ini jalan. Jadi karakternya
        // digabung per beberapa huruf sekaligus (step), dengan jeda yang
        // disesuaikan supaya total durasi & kesan "ngetik"-nya tetap sama,
        // cuma jumlah render-nya jauh lebih sedikit (~4x lebih hemat).
        // Step lebih kecil + jeda lebih panjang dari sebelumnya supaya
        // kemunculan tulisannya kerasa lebih pelan & lembut.
        const step = Math.max(1, Math.ceil(text.length / 90));
        for (let i = step; i - step < text.length && !cancelled; i += step) {
          const sliceEnd = Math.min(i, text.length);
          setTyped((prev) => {
            const n = [...prev];
            n[p] = text.slice(0, sliceEnd);
            return n;
          });
          await sleep(26 * step);
        }
        await sleep(550);
      }
      if (!cancelled) setTyping(false);
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [open]);

  const active = typed.findIndex((v, i) => v.length < paragraphs[i].length);

  return (
    <section id="seventeen-section" className="relative z-[2] mx-auto max-w-[1050px] px-5 py-16 sm:py-24">
      <div className="mb-8 text-center sm:mb-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-white font-display px-5 py-1.5 text-[.82rem] font-semibold uppercase tracking-wider text-pinkDeep shadow-pinkSm">
          <span aria-hidden="true">♡</span> Sebuah halaman kecil untuk masa depan
        </span>
        <h2 className="font-display mt-5 mb-4" style={{ fontSize: "clamp(2rem, 5vw, 3.3rem)" }}>
          {heading}
        </h2>
      </div>

      {/* Wrapper ini TINGGINYA mengikuti animasi grid di bawah, jadi kayu bawah
          (yang ditempel di bottom-0) otomatis ikut turun pelan-pelan seiring
          kertas terbuka — tanpa hitungan persen yang bisa "kejar-kejaran". */}
      <div className="relative mx-auto my-9 max-w-[780px]">
        <div
          className={`grid transition-[grid-template-rows] ease-[cubic-bezier(.22,1,.36,1)] ${
            open ? "duration-[1600ms] delay-0" : "duration-[1400ms] delay-500"
          }`}
          style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
        >
          <div className="relative overflow-hidden rounded-[1.25rem] border border-[#d7af70] bg-[#f7e5b8] shadow-[0_25px_70px_rgba(84,43,16,.22)]">
            {/* Dulu div ini nggak punya "relative" di parent-nya, jadi `absolute
                inset-0` malah ngikutin ancestor yang lebih jauh di atas (bukan
                kartu ini) — ukurannya bisa meleset dan (karena nggak dikasih
                pointer-events-none) berpotensi nangkep tap yang harusnya buat
                tombol ✕ atau teks di bawahnya. Sekarang parent-nya "relative"
                (jadi ukurannya presisi ngikutin kartu ini aja) dan div-nya
                sendiri pointer-events-none (murni dekorasi, nggak boleh
                pernah nangkep klik). */}
            <div className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(circle_at_15%_20%,rgba(121,74,24,.13)_0_1px,transparent_1.5px),radial-gradient(circle_at_78%_62%,rgba(121,74,24,.09)_0_1px,transparent_1.5px)] [background-size:24px_21px,32px_29px]" />
            <div
              className={`relative px-5 pb-12 pt-12 sm:px-12 sm:pb-16 sm:pt-14 transition-opacity ease-out ${
                open ? "duration-[900ms] delay-300 opacity-100" : "duration-[550ms] delay-0 opacity-0"
              }`}
            >
              <div className="mx-auto max-w-[750px]">
                <div
                  className={`mb-8 flex items-start justify-between gap-4 border-b border-[#d1aa70]/70 pb-5 transition-all ease-out ${
                    open ? "duration-700 delay-[420ms] opacity-100 translate-y-0" : "duration-300 delay-0 opacity-0 translate-y-3"
                  }`}
                >
                  <div>
                    <p className="font-display text-xl text-[#754321]">Untuk {SITE.name},</p>
                    <p className="mt-1 text-[.7rem] uppercase tracking-[.2em] text-[#9a6b42]">
                      {SITE.birthDate} · sebuah awal
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2.5">
                    <span className="text-3xl">🩷</span>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Gulung suratnya lagi"
                      title="Gulung lagi"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d7af70] bg-[#f7e5b8] text-[#754321] transition-all duration-300 hover:rotate-90 hover:bg-[#f0d9a0]"
                    >
                      ✕
                    </button>
                  </div>
                </div>
                <div
                  className={`space-y-5 text-[.96rem] leading-[1.95] text-[#5f422c] sm:text-[1.04rem] transition-all ease-out ${
                    open ? "duration-700 delay-[600ms] opacity-100 translate-y-0" : "duration-300 delay-0 opacity-0 translate-y-3"
                  }`}
                >
                  {typed.map((t, i) => (
                    <p key={i} className="min-h-[1.9em]">
                      {t}
                      {typing && i === active && (
                        <span className="ml-1 inline-block h-[1.05em] w-[2px] animate-pulse bg-[#8a542e] align-middle" />
                      )}
                    </p>
                  ))}
                </div>
                <div
                  className={`mt-7 border-t border-[#d1aa70]/70 pt-6 text-center transition-all ease-out ${
                    open ? "duration-700 delay-[780ms] opacity-100 translate-y-0" : "duration-300 delay-0 opacity-0 translate-y-3"
                  }`}
                >
                  <p className="font-display text-lg text-[#754321]">
                    “Tumbuhlah pelan-pelan, tapi jangan berhenti menjadi dirimu sendiri.”
                  </p>
                  <p className="mt-2 text-sm italic text-[#9a6b42]">
                    Untuk semua hari yang belum sempat kamu jalani. ✨
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Kayu atas: diam di tempat, nggak pernah bergerak */}
        <Dowel pinned="top" />
        {/* Kayu bawah: nempel di tepi bawah wrapper, otomatis turun pelan mengikuti animasi tinggi di atas */}
        <Dowel pinned="bottom" />

        {/* Gulungan tertutup + pita — memudar begitu dibuka */}
        <div
          className={`transition-all duration-500 ease-out ${
            open ? "pointer-events-none -translate-y-2 opacity-0" : "opacity-100"
          }`}
        >
          {!open && <ClosedScrollCover onOpen={() => setOpen(true)} />}
        </div>
      </div>
    </section>
  );
}
