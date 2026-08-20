export const SITE = {
  name: "Ilaa",
  fullName: "Nailla Viana Putri Irsanty",
  age: 17,
  birthDate: "21 Agustus 2009",
  cakeWish: "Semoga di umur 17 ini, Ilaa makin percaya diri, makin banyak ketawa, dan makin dekat sama semua mimpi-mimpinya. Happy sweet seventeen! 🎂✨",
  candleCount: 5,
  startDate: "2023-08-21T00:00:00+07:00", // Ubah tanggal jadian/ketemu di sini (Format: YYYY-MM-DDTHH:mm:ss+07:00)
  dedication: "Website kecil ini dibuat oleh Nana sendiri dengan penuh cinta khusus buat kamu, Ilaa. Semoga setiap halamannya terasa seperti pelukan kecil dari jauh. 🩷",
};

export const loveLetter = {
  envelopeLabel: "Untuk Ilaa 💌",
  hint: "Ada satu surat yang disimpan pelan-pelan. Klik amplopnya, lalu biarkan surat ini terbuka seperti kenangan yang sedang kamu temukan.",
  title: "Untuk Ilaa, di usia 17",
  body: `Selamat ulang tahun ke-17, Ilaa.

Tujuh belas tahun mungkin cuma terdengar seperti sebuah angka. Tapi kalau dipikir-pikir, angka itu menyimpan ribuan pagi, malam, tawa, tangis, pelukan, cerita, dan versi dirimu yang sudah kamu lewati satu per satu.

Aku harap kamu tahu satu hal: kamu tidak harus menjadi sempurna untuk menjadi seseorang yang begitu berarti. Kamu boleh capek. Boleh bingung. Boleh salah jalan sebentar. Boleh berhenti untuk menarik napas. Tumbuh tidak pernah harus terburu-buru.

Semoga umur 17 datang dengan banyak hal kecil yang membuat hati kamu hangat: pesan singkat yang bikin senyum sendiri, lagu yang tiba-tiba terasa seperti rumah, langit sore yang cantik, makanan favorit yang datang di waktu yang tepat, dan orang-orang yang membuatmu nyaman menjadi dirimu sendiri.

Kalau suatu hari nanti dunia terasa terlalu ramai, semoga kamu tetap punya sudut kecil untuk pulang kepada dirimu sendiri. Dan kalau kamu sedang meragukan dirimu, semoga kamu ingat bahwa kamu sudah melewati begitu banyak hal yang dulu juga sempat kamu pikir tidak akan bisa kamu lewati.

Tidak perlu tahu seluruh jawaban sekarang. Umur 17 bukan ujian untuk menentukan siapa kamu selamanya. Ini cuma awal dari halaman baru. Jadi jalani pelan-pelan, tertawalah sebanyak-banyaknya, simpan kenangan yang baik, dan jangan lupa memberi dirimu sendiri banyak kesempatan untuk bahagia.

Selamat datang di umur 17, Ilaa. Semoga hidupmu lembut kepadamu. Semoga mimpi-mimpimu menemukan jalan pulang. Dan semoga, di antara semua hal besar yang nanti kamu kejar, kamu tidak pernah lupa bahwa kebahagiaan juga boleh ditemukan dalam hal-hal kecil. 🩷`,
  signOff: "— untuk Ilaa, dan semua cerita manis yang masih menunggu ditulis",
};

export const musicTracks = [
  { title: "Sempurna", artist: "Base soundtrack", src: "/music/sempurna.mp3" },
  { title: "Sampai Jadi Debu", artist: "Banda Neira", src: "/music/sampai-jadi-debu.mp3" },
  { title: "Selalu Ada di Nadimu", artist: "Sweet 17 soundtrack", src: "/music/selalu-ada-di-nadimu.mp3" },
];

export const balloonMessages = [
  "Satu untuk setiap tahun yang sudah kamu lewati. 🎈",
  "Semoga hari-harimu selalu punya alasan kecil untuk tersenyum. 🌷",
  "17 tahun, 17 warna, dan masih banyak cerita yang menunggu. ✨",
  "Semoga kamu selalu merasa cukup menjadi dirimu sendiri. 🩷",
  "Jangan buru-buru dewasa; nikmati setiap halaman kecilnya. ☁️",
  "Semoga mimpi yang kamu simpan diam-diam menemukan jalannya. 🌙",
  "Semoga orang-orang baik selalu menemukan jalan ke hidupmu. 🫶",
  "Kalau hari ini terasa spesial, karena memang kamu pantas dirayakan. 🎀",
  "Semoga tawa kamu tetap menjadi salah satu suara favorit hidupmu. 💗",
  "Semoga kamu berani memilih hal-hal yang membuat hatimu tenang. 🦋",
  "17 bukan akhir masa kecil; ini awal dari cerita yang lebih luas. 🌸",
  "Semoga setiap langkah kecilmu membawa kamu lebih dekat pada bahagia. 🌼",
  "Kalau lelah, berhenti sebentar. Kamu tidak harus selalu kuat. 🤍",
  "Semoga masa depanmu selembut doa-doa yang dikirim hari ini. 🕊️",
  "Semoga kamu punya banyak sore indah untuk dikenang nanti. 🌅",
  "Tetap jadi Ilaa yang hangat, lucu, dan punya cara sendiri untuk bersinar. ⭐",
  "Happy Sweet Seventeen, Ilaa. Semoga 17 menjadi awal dari banyak hal indah. 🎂🩷",
];

export type Fact = { icon: string; title: string; text: string };
export const funFacts: Fact[] = [
  { icon: "🌞", title: "17 putaran matahari", text: "Sudah 17 kali bumi mengajakmu mengelilingi matahari. Dan ceritamu masih panjang sekali." },
  { icon: "✨", title: "Angka prima", text: "17 adalah bilangan prima. Cuma bisa dibagi 1 dan dirinya sendiri — agak mirip kamu: satu-satunya." },
  { icon: "🌷", title: "Bab baru", text: "Tujuh belas terasa seperti pintu kecil menuju banyak hal baru. Tidak harus dibuka sekaligus." },
  { icon: "☁️", title: "Boleh pelan", text: "Tidak ada lomba menjadi dewasa. Kamu boleh tumbuh dengan kecepatan yang membuat hatimu nyaman." },
  { icon: "🫶", title: "Tetap lembut", text: "Semoga makin dewasa tidak membuatmu kehilangan sisi kecil yang gampang kagum pada hal-hal sederhana." },
  { icon: "🎀", title: "Sweet seventeen", text: "Hari ini tugasmu cuma satu: menikmati bahwa kamu sudah sampai di sini." },
];

export type GalleryItem = {
  emoji: string;
  color: string;
  caption: string;
  description: string;
  img: string;
};

export const galleryData: GalleryItem[] = [
  {
    emoji: "🎀",
    color: "linear-gradient(160deg,#ffd9ec,#ff8fc7)",
    caption: "Senyum yang selalu bikin hangat",
    description: "Empat potongan kecil dari satu mood yang sama: manis, hangat, dan penuh senyum.",
    img: "/photos/pic1.jpeg",
  },
  {
    emoji: "🌷",
    color: "linear-gradient(160deg,#e6d5ff,#b985e8)",
    caption: "Satu frame, satu senyum",
    description: "Close-up sederhana dengan ekspresi lembut yang bikin foto ini terasa dekat.",
    img: "/photos/pic2.jpeg",
  },
  {
    emoji: "🩷",
    color: "linear-gradient(160deg,#ffd6e9,#ff9ecb)",
    caption: "Kalau satu foto belum cukup",
    description: "Satu momen, diulang beberapa kali, dan semuanya tetap punya pesonanya sendiri.",
    img: "/photos/pic3.jpeg",
  },
  {
    emoji: "☁️",
    color: "linear-gradient(160deg,#e7edf8,#b8c7df)",
    caption: "Simple, tapi tetap cantik",
    description: "Nuansa putih yang tenang dengan ekspresi natural—nggak perlu banyak gaya untuk terlihat manis.",
    img: "/photos/pic4.jpeg",
  },
  {
    emoji: "💗",
    color: "linear-gradient(160deg,#d9f4f0,#9ddfd4)",
    caption: "Senyum kecil, mood besar",
    description: "Filter gemas, beberapa ekspresi, dan satu kesimpulan: senyumnya tetap jadi bagian paling menarik.",
    img: "/photos/pic5.jpeg",
  },
  {
    emoji: "🦋",
    color: "linear-gradient(160deg,#ffd7ef,#ff9fce)",
    caption: "Pink, butterfly, happiness",
    description: "Sedikit pink, sedikit kupu-kupu, dan banyak sekali vibes manis dalam satu kolase.",
    img: "/photos/pic6.jpeg",
  },
  {
    emoji: "🌙",
    color: "linear-gradient(160deg,#ddd2ef,#a994c9)",
    caption: "Malam dengan empat cerita",
    description: "Empat ekspresi dalam nuansa gelap—masing-masing seperti punya cerita kecilnya sendiri.",
    img: "/photos/pic7.jpeg",
  },
  {
    emoji: "🌿",
    color: "linear-gradient(160deg,#e7d9d0,#bba99d)",
    caption: "A little sunshine moment",
    description: "Momen santai di luar ruangan, ditemani cahaya alami dan ekspresi yang effortless.",
    img: "/photos/pic8.jpeg",
  },
];

// Foto tambahan untuk strip yang bergeser otomatis di bawah galeri utama.
export const slidingPhotos: string[] = Array.from(
  { length: 13 },
  (_, index) => `/album/memory-${String(index + 1).padStart(2, "0")}.jpeg`
);

/**
 * Acak urutan foto, tapi hindari dua foto yang tadinya bersebelahan
 * (diasumsikan dari momen/sesi foto yang sama, karena diberi nomor urut)
 * berakhir bersebelahan lagi setelah diacak. Dipakai supaya strip
 * "momen-momen lainnya" terasa lebih bervariasi.
 */
export function shuffleAvoidingAdjacentMoments(photos: string[]): string[] {
  const arr = [...photos];

  // Fisher–Yates shuffle
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  const originalIndex = new Map(photos.map((p, i) => [p, i]));
  const sameMoment = (a: string, b: string) =>
    Math.abs((originalIndex.get(a) ?? 0) - (originalIndex.get(b) ?? 0)) === 1;

  // Perbaiki tabrakan: kalau dua foto bersebelahan ternyata dari momen yang
  // sama, cari foto lain di posisi berikutnya untuk ditukar tanpa bikin
  // tabrakan baru di sekitarnya.
  for (let i = 0; i < arr.length - 1; i++) {
    if (!sameMoment(arr[i], arr[i + 1])) continue;
    let swapped = false;
    for (let j = i + 2; j < arr.length; j++) {
      const okHere = !sameMoment(arr[i], arr[j]);
      const okPrev = j === 0 || !sameMoment(arr[j - 1], arr[i + 1]);
      const okNext = j === arr.length - 1 || !sameMoment(arr[j + 1], arr[i + 1]);
      if (okHere && okPrev && okNext) {
        [arr[i + 1], arr[j]] = [arr[j], arr[i + 1]];
        swapped = true;
        break;
      }
    }
    if (!swapped && i + 2 < arr.length) {
      [arr[i + 1], arr[i + 2]] = [arr[i + 2], arr[i + 1]];
    }
  }

  return arr;
}

export const loveNotes = [
  { name: "Satu catatan kecil", message: "Kalau hari ini ada satu hal yang harus kamu ingat: kamu tidak harus melakukan apa pun untuk pantas dirayakan. Hari ini memang milikmu. 🩷" },
  { name: "Dari halaman ini", message: "Semoga kamu selalu menemukan alasan kecil untuk tersenyum, bahkan di hari yang kelihatannya biasa saja." },
  { name: "Untuk Ilaa", message: "Jangan buru-buru dewasa ya. Ada banyak bagian dari usia ini yang terlalu cantik kalau dilewatkan." },
  { name: "Nana", message: "Kalau kamu senyum setelah baca ini, berarti website-nya berhasil melakukan tugasnya. Hehe. 🎀" },
];

export const wheelWishes = [
  "Semoga ada seseorang yang selalu membuatmu merasa aman menjadi diri sendiri.",
  "Semoga mimpi yang terasa jauh pelan-pelan menemukan jalan mendekat.",
  "Semoga kamu punya banyak sore tenang yang tidak perlu dijelaskan kepada siapa pun.",
  "Semoga saat sedih datang, kamu tidak lupa bahwa hari baik akan datang lagi.",
  "Semoga tawa kamu selalu punya tempat, bahkan di tengah hari yang sibuk.",
  "Semoga kamu berani memilih hal yang membuat hatimu damai.",
  "Semoga setiap langkah kecilmu tetap membawamu ke tempat yang baik.",
  "Semoga kamu selalu lembut kepada dirimu sendiri.",
];

export const reactionEmojis = ["🎉", "🩷", "✨", "🎂"] as const;

// 100 caption berbeda buat tombol "Kirim peluk virtual" — biar tiap
// dipencet nggak keluar kalimat yang itu-itu lagi.
export const hugCaptions: string[] = [
  "Peluknya sudah sampai. Jangan pura-pura tidak senyum. 🤭🩷",
  "Satu peluk terkirim, aman sampai tujuan. 🫶",
  "Ini peluk beneran ya, bukan cuma emoji doang. 🤗",
  "Peluk ke-2 dikirim, semoga makin hangat rasanya. 🩷",
  "Kalau kepikiran kayak ada yang meluk dari jauh, itu beneran. ✨",
  "Peluk ini gratis, boleh diminta lagi kalau kurang. 🎀",
  "Sudah nyampe? Kalau iya, boleh senyum sedikit. 😌",
  "Dari jauh, tapi pelukannya kerasa dekat. 🌷",
  "Satu peluk kecil, buat hari yang mungkin capek. 🫂",
  "Peluk spesial hari ini, khusus buat yang lagi ulang tahun. 🎂",
  "Nih, peluk hangat biar nggak dingin sendirian. ☁️",
  "Katanya kalau dipeluk suka lupa capek. Semoga bener. 🩷",
  "Peluk lagi? Boleh banget, nggak ada batasnya kok. 🤗",
  "Kalau ada yang bikin kesel hari ini, anggap peluk ini penawarnya. 🫶",
  "Peluk sudah dikirim lewat jaringan internet tercepat. 📶🩷",
  "Semoga peluk ini nyampe pas lagi butuh-butuhnya. 🕊️",
  "Ini bukan peluk biasa, ini peluk edisi ulang tahun. 🎀🎉",
  "Kalau senyumnya keluar, berarti misinya berhasil. 😊",
  "Peluk ini nggak pakai baterai, jadi awet terus. 🔋😆",
  "Satu peluk kecil buat mengingatkan: kamu nggak sendirian. 🫂",
  "Klik lagi kalau butuh satu lagi. Stoknya nggak terbatas. 🩷",
  "Ini peluk yang bilang: santai aja, kamu udah cukup baik. ☁️",
  "Peluk tanpa alasan, cuma karena hari ini harinya kamu. 🎂",
  "Dikirim langsung dari layar ke hati. Semoga nyampe. 💌",
  "Peluknya kecil tapi niatnya gede. 🫶",
  "Kalau capek jadi kuat terus, ini boleh jadi alasan buat rehat sebentar. 🌷",
  "Peluk virtual ini nggak seru sendirian, ajak orang tersayang juga ya. 🩷",
  "Sudah dipeluk, sekarang boleh lanjut senyum-senyum sendiri. 🤭",
  "Peluk edisi terbatas, cuma buat kamu hari ini. 🎀",
  "Ini peluk yang bilang: pelan-pelan aja, nggak usah buru-buru. ☁️",
  "Kalau hatinya lagi rame, semoga peluk ini bikin lebih tenang. 🕊️",
  "Peluk lagi datang, semoga bikin hari ini kerasa lebih ringan. 🫂",
  "Nggak perlu bilang apa-apa, peluk ini ngerti kok. 🩷",
  "Ini peluk yang nggak butuh alasan buat dikasih. 🎀",
  "Semoga abis ini kamu ngerasa sedikit lebih disayang. 🫶",
  "Peluk hangat, walau cuma lewat layar. 🌷",
  "Boleh dipencet berkali-kali, peluknya nggak akan habis. 🤗",
  "Ini peluk buat semua hal kecil yang kamu lakuin diam-diam. 🩷",
  "Peluk ini spesial buat kamu yang sedang tumbuh jadi 17. 🎂",
  "Ini bukan peluk sopan-sopan, ini peluk yang beneran erat. 🫂",
  "Kalau ada yang bikin ragu hari ini, semoga peluk ini bikin lebih yakin. ✨",
  "Peluk ini kirim salam juga dari Nana. 🩷",
  "Satu lagi peluk, biar harinya makin penuh. 🎀",
  "Ini peluk yang bilang: kamu boleh capek, nggak apa-apa. ☁️",
  "Peluk terkirim, semoga senyumnya juga ikut nongol. 😊",
  "Kalau perlu didengar: kamu udah keren banget sejauh ini. 🫶",
  "Ini peluk buat ngerayain kamu, bukan cuma harinya. 🎉",
  "Peluk kecil, tapi dari hati yang gede. 🩷",
  "Semoga peluk ini nyampe pas lagi kangen sesuatu. 🕊️",
  "Ini peluk yang nggak minta dibalas, cukup diterima aja. 🤗",
  "Peluk ini bilang: kamu nggak harus sempurna buat dicintai. 🌷",
  "Satu peluk lagi, biar makin yakin hari ini baik-baik aja. 🫂",
  "Ini peluk yang nemenin, walau nggak kelihatan. 🩷",
  "Peluk edisi sweet seventeen, dijamin lembut. 🎀",
  "Semoga abis dipeluk, capeknya berkurang sedikit. ☁️",
  "Ini peluk yang bilang: pelan-pelan tumbuhnya, nggak usah buru-buru. 🌷",
  "Peluk lagi terkirim, semoga hati ikut lebih hangat. 🫶",
  "Nggak semua peluk harus dijelaskan, kadang cukup dirasain. 🕊️",
  "Ini peluk buat kamu yang kadang lupa istirahat. 🫂",
  "Peluk ini nggak ada niat lain selain bikin kamu senyum. 🤭",
  "Satu peluk kecil, dari halaman kecil ini. 💌",
  "Ini peluk yang bilang: semua usahamu keliatan kok. ✨",
  "Peluk terkirim, semoga bikin hari ini kerasa lebih ringan dipikul. 🩷",
  "Ini peluk edisi ke sekian, tapi rasanya tetap sama hangatnya. 🌷",
  "Boleh dipeluk lagi kalau masih kurang. Nggak akan bosan kok. 🤗",
  "Peluk ini titipan buat kamu yang jarang minta tolong. 🫶",
  "Semoga peluk ini nyampe di saat yang tepat. 🕊️",
  "Ini peluk yang bilang: kamu boleh nangis kalau memang perlu. ☁️",
  "Satu peluk, satu pengingat: kamu berharga apa adanya. 🩷",
  "Peluk lagi, biar makin kerasa nggak sendirian. 🫂",
  "Ini peluk yang nggak butuh momen spesial buat dikasih. 🎀",
  "Semoga peluk ini bikin bebannya kerasa dikit lebih ringan. 🌷",
  "Ini peluk yang bilang: hari ini boleh santai aja. ☁️",
  "Peluk kecil buat semua hal yang belum sempat kamu ceritain. 🫶",
  "Satu peluk lagi, biar senyumnya makin lebar. 🤭",
  "Ini peluk yang titip pesan: kamu udah hebat, walau nggak selalu terasa. 🩷",
  "Peluk edisi khusus 17 tahun, semoga awet ke tahun-tahun berikutnya. 🎂",
  "Ini peluk yang bilang: nggak apa kalau hari ini nggak sempurna. 🌷",
  "Semoga peluk ini jadi alasan kecil buat tersenyum sore ini. 😊",
  "Satu peluk lagi, gratis dan nggak ada batasnya. 🫂",
  "Ini peluk yang bilang: kamu boleh minta bantuan, nggak apa-apa. 🩷",
  "Peluk terkirim, semoga jadi pengingat kamu nggak sendirian. 🕊️",
  "Ini peluk buat kamu yang suka kuat sendirian, sekali-kali boleh disandarin. ☁️",
  "Satu peluk kecil, biar hatinya ikut anget. 🌷",
  "Ini peluk yang bilang: kamu udah cukup, dari dulu juga. 🩷",
  "Peluk lagi datang, semoga jadi penutup hari yang manis. 🎀",
  "Ini peluk yang nggak pernah kehabisan stok. Aman. 🤗",
  "Satu peluk buat menemani, dari jauh tapi tulus. 🫶",
  "Ini peluk yang bilang: pelan-pelan aja, semua akan sampai pada waktunya. 🌷",
  "Peluk edisi malam, semoga bikin tidurnya lebih nyenyak. 🌙🩷",
  "Ini peluk yang bilang: kamu nggak harus kuat terus-terusan. ☁️",
  "Satu peluk lagi, biar makin yakin ada yang sayang sama kamu. 🫂",
  "Ini peluk yang titip semangat buat besok. ✨",
  "Peluk terkirim, semoga jadi alasan buat berhenti sebentar dan napas. 🕊️",
  "Ini peluk yang bilang: kamu boleh bangga sama dirimu sendiri. 🩷",
  "Satu peluk lagi, karena hari ini emang layak dirayain. 🎉",
  "Ini peluk penutup, tapi bukan berarti kasih sayangnya juga selesai. 🌷🩷",
  "Peluk ini dikirim khusus buat kamu yang lagi baca sampai sini. 🩷",
  "Satu peluk terakhir (buat sekarang), tapi boleh dipencet lagi kapan-kapan. 🫶",
  "Ini peluk paling jujur: kamu memang layak disayang. 🌷",
];
