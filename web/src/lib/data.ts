export type Kategori = 'doa' | 'hadits' | 'fiqih' | 'tafsir'

export interface Chunk {
  id: string
  judul: string
  arab: string
  teks: string
  kataKunci: string[]
}

export interface Kitab {
  id: string
  judul: string
  judulArab: string
  pengarang: string
  kategori: Kategori
  deskripsi: string
  bahasa: string[]
  ditambahkan: string
  chunks: Chunk[]
}

export const kategoriList: { slug: Kategori; nama: string; keterangan: string }[] = [
  { slug: 'doa', nama: 'Doa dan Dzikir', keterangan: 'Kumpulan doa harian dan dzikir pilihan' },
  { slug: 'hadits', nama: 'Hadits', keterangan: 'Kitab hadits dan syarahnya' },
  { slug: 'fiqih', nama: 'Fiqih', keterangan: 'Hukum ibadah dan muamalah' },
  { slug: 'tafsir', nama: 'Tafsir', keterangan: 'Penjelasan ayat Al-Qur\u2019an' },
]

// Data contoh untuk demo. Teks ditulis ulang secara ringkas, bukan salinan kitab.
export const kitabList: Kitab[] = [
  {
    id: 'hisnul-muslim',
    judul: 'Hisnul Muslim',
    judulArab: 'حصن المسلم',
    pengarang: 'Said bin Ali bin Wahf al-Qahtani',
    kategori: 'doa',
    deskripsi:
      'Kumpulan doa dan dzikir harian yang ringkas, disusun mengikuti aktivitas sehari-hari mulai bangun tidur sampai bepergian.',
    bahasa: ['Arab', 'Indonesia'],
    ditambahkan: '2026-12-14',
    chunks: [
      {
        id: 'hm-1',
        judul: 'Dzikir pagi dan petang',
        arab: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ',
        teks: 'Dzikir yang dibaca di awal pagi dan petang sebagai pengakuan bahwa segala kekuasaan hanya milik Allah, sekaligus memohon kebaikan hari itu dan perlindungan dari keburukannya.',
        kataKunci: ['dzikir pagi', 'dzikir petang', 'pagi', 'petang', 'perlindungan', 'kebaikan hari'],
      },
      {
        id: 'hm-2',
        judul: 'Doa sebelum tidur',
        arab: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
        teks: 'Doa menjelang tidur yang berisi penyerahan diri kepada Allah, mengakui bahwa hidup dan mati berada dalam genggaman-Nya.',
        kataKunci: ['tidur', 'malam', 'sebelum tidur', 'menyerah diri'],
      },
      {
        id: 'hm-3',
        judul: 'Doa keluar rumah',
        arab: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ',
        teks: 'Doa saat melangkah keluar rumah, berisi tawakal dan permohonan agar dijaga dari kesesatan serta gangguan selama di luar.',
        kataKunci: ['keluar rumah', 'tawakal', 'perjalanan', 'dijaga'],
      },
      {
        id: 'hm-4',
        judul: 'Doa ketika gelisah dan sedih',
        arab: 'اللَّهُمَّ إِنِّي عَبْدُكَ',
        teks: 'Doa untuk hati yang gelisah dan sedih, memohon agar Al-Qur\u2019an menjadi penyejuk hati dan penghilang kesedihan.',
        kataKunci: ['gelisah', 'sedih', 'cemas', 'hati', 'penyejuk'],
      },
    ],
  },
  {
    id: 'arbain-nawawi',
    judul: 'Arba\u2019in Nawawi',
    judulArab: 'الأربعون النووية',
    pengarang: 'Imam an-Nawawi',
    kategori: 'hadits',
    deskripsi:
      'Empat puluh dua hadits pilihan yang menjadi fondasi ajaran Islam, mencakup niat, keikhlasan, adab, dan akhlak sehari-hari.',
    bahasa: ['Arab', 'Indonesia'],
    ditambahkan: '2026-12-14',
    chunks: [
      {
        id: 'an-1',
        judul: 'Hadits pertama: niat',
        arab: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ',
        teks: 'Segala amal bergantung pada niatnya. Nilai sebuah perbuatan di sisi Allah ditentukan oleh maksud di baliknya, bukan semata tampilan luarnya.',
        kataKunci: ['niat', 'ikhlas', 'amal', 'maksud', 'hati'],
      },
      {
        id: 'an-2',
        judul: 'Hadits tentang adab dan akhlak',
        arab: 'اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ',
        teks: 'Bertakwalah di mana pun berada, iringi keburukan dengan kebaikan yang menghapusnya, dan bergaullah dengan manusia dengan akhlak yang baik.',
        kataKunci: ['takwa', 'akhlak', 'adab', 'bergaul', 'kebaikan'],
      },
      {
        id: 'an-3',
        judul: 'Hadits tentang mencintai saudara',
        arab: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ',
        teks: 'Iman seseorang belum sempurna sampai ia mencintai untuk saudaranya apa yang ia cintai untuk dirinya sendiri.',
        kataKunci: ['iman', 'saudara', 'cinta', 'empati', 'persaudaraan'],
      },
      {
        id: 'an-4',
        judul: 'Hadits tentang meninggalkan yang tidak bermanfaat',
        arab: 'مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ',
        teks: 'Di antara tanda baiknya keislaman seseorang adalah meninggalkan hal-hal yang tidak bermanfaat baginya.',
        kataKunci: ['bermanfaat', 'waktu', 'fokus', 'meninggalkan', 'sia-sia'],
      },
    ],
  },
]

export function getKitab(id: string) {
  return kitabList.find((k) => k.id === id)
}

export function kitabByKategori(slug: string) {
  return kitabList.filter((k) => k.kategori === slug)
}
