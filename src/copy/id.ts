import type { Copy } from './en';

export default {
  title: 'SuperHSK — Belajar bahasa Mandarin dari nol sampai HSK 6',
  description: 'Kursus bahasa Mandarin lengkap untuk Android, dari kata pertama sampai HSK 6: nada, menulis hanzi goresan demi goresan, bermain peran dengan AI, dan ujian ala HSK. Seluruh kursus gratis.',
  badge: { small: 'Segera hadir di', big: 'Google Play' },
  hero: {
    title: 'Belajar bahasa Mandarin dari nol sampai HSK 6.',
    lead: 'Kursus lengkap di ponselmu: pelajaran dengan urutan yang tepat, nada, hanzi, dan percakapan sungguhan. Cukup beberapa menit sehari.',
    chips: ['Seluruh kursus gratis', '10 menit sehari', 'Bisa offline'],
  },
  ribbon: ['halo', 'terima kasih', 'teman', 'kopi', 'belajar', 'hari ini', 'suka', 'Tiongkok', 'bepergian', 'semangat!'],
  tour: {
    title: 'Semua yang kamu butuhkan, dalam satu aplikasi',
    steps: [
      ['Pelajaran yang saling menyambung', 'Setiap pelajaran mengajarkan beberapa kata baru beserta bunyi, nada, dan trik mengingat hanzinya, lalu memakainya dalam kalimat nyata.'],
      ['Latih pendengaranmu', 'Dengarkan dan pilih nada yang kamu dengar. Latihannya mulai dari mudah dan makin sulit seiring kemajuanmu.'],
      ['Menulis dengan jari', 'Telusuri setiap hanzi goresan demi goresan. Aplikasi memeriksa urutan dan arah setiap goresan.'],
      ['Berbicara sejak hari pertama', 'Bermain peran dengan AI di setiap unit: memesan makanan, menanyakan jalan, berdebat dengan teman. Kalau buntu, kamu dapat petunjuk.'],
      ['Tutor saat kamu butuh', 'Tanyakan apa saja kepada Laoshi, tutor AI, tentang kata atau latihan: kenapa salah, penjelasan yang lebih sederhana, contoh lainnya.'],
      ['Latih apa yang kamu suka', 'Tata bahasa, bacaan berjenjang, perpustakaan cerita, latihan nada, dan menulis, kapan pun kamu mau.'],
    ],
  },
  stats: { label: 'Kursus dalam angka', items: [['162', 'unit'], ['1800', 'pelajaran'], ['6', 'level HSK'], ['10', 'bahasa']] },
  free: {
    title: 'Seluruh kursus gratis.',
    text: 'Setiap unit, setiap ujian, dan setiap ulasan, dari 你好 pertamamu sampai HSK 6, tanpa pelajaran yang dikunci di balik pembayaran. Pro bersifat opsional dan menambahkan ekstra seperti tanpa iklan dan simulasi ujian HSK.',
  },
  try: {
    title: 'Coba sekarang',
    lead: 'Lihat 学中文 ditulis goresan demi goresan, lalu tulis sendiri 学 di kotak kosong.',
    caption: 'xué Zhōngwén · belajar bahasa Mandarin',
    yourTurn: 'Giliranmu: tulis 学 di kotak kosong, goresan demi goresan.',
    done: 'Bagus sekali. Begitulah setiap hanzi dilatih di aplikasi.',
    again: 'Tulis lagi',
  },
  tones: {
    title: 'Empat nada mengubah kata',
    lead: 'Suku kata yang sama punya empat arti berbeda tergantung nadanya. Ketuk masing-masing untuk mendengarnya.',
    meanings: ['ibu', 'rami', 'kuda', 'memarahi'],
  },
  build: {
    title: 'Hanzi tersusun dari bagian-bagian',
    lead: 'Banyak hanzi memakai bagian yang sama. Pelajari 木 dan kamu sudah setengah jalan menuju 林 dan 森. Aplikasi menunjukkan bagian-bagian ini sepanjang kursus.',
    meanings: ['pohon', 'hutan kecil', 'hutan lebat'],
    hint: 'Terus gulir',
  },
  faq: {
    title: 'Pertanyaan',
    items: [
      ['Apakah aku harus sudah bisa bahasa Mandarin?', 'Tidak. Kursus dimulai dari bunyi: pinyin dan empat nada. Kalau sudah bisa sedikit, lulus ujian dan lompat ke depan.'],
      ['Berapa lama setiap hari?', 'Sekitar sepuluh menit: pelajaran berikutnya, ulasan singkat, dan sedikit latihan mendengar. Setiap kata kembali tepat sebelum kamu lupa.'],
      ['Apakah bisa tanpa internet?', 'Bisa. Pelajaran, ulasan, dan kamus bisa dipakai offline. Hanya latihan AI dan pengenalan suara yang butuh koneksi.'],
      ['Kapan bisa diunduh?', 'SuperHSK segera hadir di Google Play, untuk ponsel Android.'],
    ],
  },
  final: { title: 'Mulai dengan 你好.', lead: 'Dari kata pertama sampai HSK 6, beberapa menit sehari. Segera hadir di Google Play.' },
  intro: { skip: 'Lewati intro' },
  nav: { home: 'Beranda', method: 'Metode', levels: 'Level', faq: 'Pertanyaan' },
  footer: { privacy: 'Privasi', terms: 'Ketentuan', legal: 'Pemberitahuan hukum', contact: 'Kontak', top: 'Kembali ke atas', language: 'Bahasa', menu: 'Menu' },
} satisfies Copy;
