import type {
  ButtonColor,
  CharacterDialogue,
  SceneConfig,
  SoundItem,
} from '../types/soundboard'

const COLOR_MAP: Record<ButtonColor, string> = {
  purple: '#9333ea',
  'light-green': '#4ade80',
  green: '#16a34a',
  blue: '#2563eb',
  red: '#ef4444',
  white: '#f1f5f9',
  indigo: '#6366f1',
  pink: '#ec4899',
  cyan: '#06b6d4',
  yellow: '#eab308',
  black: '#1f2937',
}

const COLOR_ROTATION: ButtonColor[] = [
  'purple',
  'light-green',
  'green',
  'blue',
  'red',
  'white',
  'indigo',
  'pink',
  'cyan',
  'yellow',
  'black',
]

function resolveAudioPath(sceneFolder: string, fileName: string): string {
  const baseUrl = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`
  return `${baseUrl}sounds/${sceneFolder}/${encodeURIComponent(fileName)}`
}

interface SceneCueSeed {
  id: string
  name: string
  category: string
  character?: string
  audioInfo?: string
  description: string
  fileName?: string
  color: ButtonColor
  dialogue?: CharacterDialogue
  allowOverlay?: boolean
  stopButtonOnly?: boolean
  hasVolumeControl?: boolean
  disabled?: boolean
}

const SCENE_1_CUES: SceneCueSeed[] = [
  {
    id: 'scene-1-opening-sfx',
    name: 'Opening SFX',
    category: 'Sound Effect',
    audioInfo: 'Notifikasi WhatsApp beruntun dilanjutkan detak jam yang semakin cepat.',
    description:
      'Efek pembuka ketika panggung gelap total sebelum spotlight mengarah ke awal adegan.',
    fileName: 'opening-sfx.mp3',
    color: 'red',
  },
  {
    id: 'scene-1-evaluasi-hindia',
    name: 'Evaluasi — Hindia',
    category: 'Lagu',
    audioInfo: 'Evaluasi oleh Hindia.',
    description:
      'Lagu pembuka ketika Rehan, Maryana, dan Bintang melakukan gerakan fast-forward, sementara Salsa berdiri diam memperhatikan ponselnya.',
    fileName: 'evaluasi-hindia.mp3',
    color: 'blue',
  },
  {
    id: 'scene-1-record-scratch',
    name: 'Record Scratch',
    category: 'Sound Effect',
    audioInfo: 'Efek record scratch.',
    description:
      'Musik Evaluasi berhenti mendadak setelah Reff 1 selesai. Semua pemain membeku sebelum Ikbal masuk membawa es teh.',
    fileName: 'record-scratch.mp3',
    color: 'yellow',
  },
  {
    id: 'scene-1-comedy-background',
    name: 'Sound Mail',
    category: 'Background Music',
    audioInfo: 'Sound Mail.',
    description:
      'Musik saat ikbal masuk.',
    fileName: 'comedy-background.mp3',
    color: 'light-green',
  },
  {
    id: 'scene-1-comedy-background2',
    name: 'Comedy Background',
    category: 'Background Music',
    audioInfo: 'Petikan gitar akustik dan perkusi ceria.',
    description:
      'Musik latar ketika Ikbal, Maryana, Rehan, dan Bintang melakukan percakapan komedi di dalam kelas.',
    fileName: 'comedy-background2.mp3',
    color: 'light-green',
    allowOverlay: true,
    stopButtonOnly: true,
    hasVolumeControl: true,
  },
  {
    id: 'scene-1-maryana-menatap-gelas',
    name: 'maryana — Menatap Gelas',
    category: 'Dialog Pemain',
    character: 'maryana',
    description:
      'Bal, itu es teh kenapa mendarat mulus di atas rangkuman Kimia gue? Kalau bocor, luntur semua rumus gue!',
    color: 'cyan',
    fileName: 'maryana-menatap-gelas.mp3',
  },
  {
    id: 'scene-1-ikbal-wajah-tanpa-dosa',
    name: 'Ikbal — Wajah Tanpa Dosa',
    category: 'Dialog Pemain',
    character: 'Ikbal',
    description:
    'Justru itu bentuk kepedulian gue, Mar. Otak lu dari tadi ngebul ngerjain soal, butuh water cooling biar nggak meledak. Lagian meja gue zona merah.',
    color: 'cyan',
    fileName: 'ikbal-wajah.mp3',
  },
    {
    id: 'scene-1-bintang-zona-merah',
    name: 'bintang — Zona Merah',
    category: 'Dialog Pemain',
    character: 'bintang',
    description:
    '(Menoleh dari kursinya) Zona merah apaan? Rawan gempa?',
    color: 'cyan',
    fileName: 'bintang-zona.mp3',
  },
  {
    id: 'scene-1-ikbal-rawan-dijarah',
    name: 'Ikbal — Rawan Dijarah',
    category: 'Dialog Pemain',
    character: 'Ikbal',
    description:
    'Rawan dijarah! Di kelas ini ada tiga spesies berbahaya: yang haus ilmu, yang haus validasi, sama yang haus beneran tapi nggak bawa duit. Gue cuma nyari tempat parkir paling aman.',
    color: 'cyan',
    fileName: 'ikbal-rawan.mp3',
  },
  {
    id: 'scene-1-maryana-mengeser-gelas',
    name: 'maryana — Mengeser Gelas',
    category: 'Dialog Pemain',
    character: 'maryana',
    description:
    '(Menggeser es teh dengan dua jari, kesal) Ini meja belajar, bukan valet parking! Tugas kelompok kita udah lu sentuh belum? Besok dikumpulin.',
    color: 'cyan',
    fileName: 'maryana-geser-gelas.mp3',
  },
  {
    id: 'scene-1-ikbal-satset',
    name: 'Ikbal — Sat-Set',
    category: 'Dialog Pemain',
    character: 'Ikbal',
    description:
    'Udah dong. Gue kan tipe sat-set.',
    color: 'cyan',
    fileName: 'ikbal-satset.mp3',
  },
  {
    id: 'scene-1-menulis',
    name: 'Rehan — Menulis',
    category: 'Dialog Pemain',
    character: 'Rehan',
    description:
    '(Berhenti menulis di papan, menoleh antusias) Serius lu udah kelar? Bagian lu yang analisis bab dua, kan?',
    color: 'cyan',
    fileName: 'rehan-nulis.mp3',
  },
  {
  id: 'scene-1-ikbal-batin',
  name: 'Ikbal — Secara Batin',
  category: 'Dialog Pemain',
  character: 'Ikbal',
  description:
    '(Mengangguk yakin, jeda 0,5 detik) Secara batin udah kelar, Han. Semua materinya udah tersusun rapi di kepala gue. Kendalanya cuma teknis: pulpen gue masih disegel dari pabrik.',
  color: 'cyan',
  fileName: 'ikbal-secara-batin.mp3',
},
{
  id: 'scene-1-bintang-daftar-pustaka',
  name: 'Bintang — Daftar Pustaka',
  category: 'Dialog Pemain',
  character: 'Bintang',
  description:
    '(Menunjuk Ikbal) Itu mah belum mulai, Bal! Mending gue—bagian penutup udah kelar sampai daftar pustaka. Isinya tiga sumber: satu dari buku paket, satu dari artikel blog, satu lagi karangan bebas sambil berdoa guru nggak baca sampai halaman terakhir.',
  color: 'cyan',
  fileName: 'bintang-daftar-pustaka.mp3',
},
{
  id: 'scene-1-ikbal-jalur-langit',
  name: 'Ikbal — Jalur Langit',
  category: 'Dialog Pemain',
  character: 'Ikbal',
  description:
    '(Menepuk bahu Bintang) Nah, itu dia! Usaha jalur langit, koreksi jalur pasrah.',
  color: 'cyan',
  fileName: 'ikbal-jalur-langit.mp3',
},
  {
    id: 'sorrowful reunion',
    name: 'sorrowful reunion',
    category: 'Background Music',
    audioInfo: 'lagu reality club a sorrowful reunion.',
    description:
      'Salsa mengunci ponselnya sebelum menyampaikan pengumuman seleksi lomba.',
    fileName: 'reality-club.mp3',
    color: 'light-green',
    allowOverlay: true,
    stopButtonOnly: true,
    hasVolumeControl: true,
  },
{
  id: 'scene-1-bintang-negur',
  name: 'Bintang — Negur',
  category: 'Dialog Pemain',
  character: 'Bintang',
  description:
  '(Mencondongkan badan ke arah Salsa) Sal, lu dari tadi diem aja kayak manekin toko baju. Lagi chatting sama siapa sih serius amat? Sama kepsek?',
  color: 'cyan',
  fileName: 'Bintang negur.mp3',
},
{
  id: 'scene-1-ikbal-nyeletuk',
  name: 'Ikbal — Nyeletuk',
  category: 'Dialog Pemain',
  character: 'Ikbal',
  description:
    '(Menyeletuk santai) Bukan, lagi chat sama admin pinjol, nanya bisa gadai nilai rapor apa enggak.',
  color: 'cyan',
  fileName: 'ikbal nyeletuk.mp3',
},
{
    id: 'scene-1-klik',
    name: 'Layar Mati',
    category: 'Sound Effect',
    audioInfo: 'Layar Mati.',
    description:
      '(Salsa tiba-tiba mengunci layar ponselnya dengan bunyi klik keras, lalu memasukkan ponsel ke laci meja. Tawa mereka langsung terhenti. Musik ceria berganti dentingan piano tunggal yang sunyi).',
    fileName: 'klik-hp.mp3',
    color: 'yellow',
  },
  {
  id: 'scene-1-salsa-lomba',
  name: 'Salsa — Lomba',
  category: 'Dialog Pemain',
  character: 'Salsa',
  description:
    '(Suara pelan, datar) Pengumuman seleksi lomba karya tulis tingkat provinsi barusan keluar.',
  color: 'cyan',
  fileName: 'Salsa lomba.mp3',
 },
  {
  id: 'scene-1-maryana-antusias',
  name: 'Maryana — Antusias',
  category: 'Dialog Pemain',
  character: 'Maryana',
  description:
    '(Matanya berbinar antusias) Wah, juara berapa lu?! Konsep lu kemarin kan niat banget!',
  color: 'cyan',
  fileName: 'Maryana antusias.mp3',
  },
  {
    id: 'scene-1-salsa-tidak-juara',
    name: 'Salsa — Tidak Juara',
    category: 'Dialog Pemain',
    character: 'Salsa',
    description:
      '(Menarik napas pendek) Gue nggak juara. Gue bahkan nggak ada di daftar peserta.',
    color: 'cyan',
    fileName: 'Salsa Tidak juara.mp3',
  },
  {
    id: 'scene-1-rehan-heran',
    name: 'Rehan — Heran',
    category: 'Dialog Pemain',
    character: 'Rehan',
    description:
      '(Kening berkerut) Lah? Kok bisa? Eror sistem pendaftarannya?',
    color: 'cyan',
    fileName: 'Rehan heran.mp3',
  },
  {
    id: 'scene-1-salsa-hapus-berkas',
    name: 'Salsa — Hapus Berkas',
    category: 'Dialog Pemain',
    character: 'Salsa',
    description:
      'Bukan sistemnya yang eror. Gue yang hapus berkasnya sepuluh menit sebelum batas pengumpulan.',
    color: 'cyan',
    fileName: 'Salsa hapus berkas.mp3',
  },
  {
    id: 'scene-1-salsa-malu',
    name: 'Salsa — Merasa Kecil & Malu',
    category: 'Dialog Pemain',
    character: 'Salsa',
    description:
      '(Salsa berdiri perlahan dan berjalan ke depan panggung menghadap penonton, suara bergetar) Pas gue lihat cuplikan karya peserta sekolah lain di media sosial, punya gue kelihatan kecil banget... kayak tulisan anak baru belajar. Gue malu. Di rumah tiap hari ditanya mau kuliah di mana, mau jadi apa, targetnya apa.',
    color: 'cyan',
    fileName: 'Salsa malu.mp3',
  },
  {
    id: 'scene-1-runtuh-feby-putri',
    name: 'Runtuh — Feby Putri ft. Fiersa Besari',
    category: 'Lagu',
    audioInfo: 'Runtuh oleh Feby Putri ft. Fiersa Besari.',
    description:
      'Lagu ketika Salsa melakukan solo lipsync di depan panggung, menggambarkan perasaan kecewa, minder, dan takut gagal.',
    fileName: 'runtuh-feby-putri.mp3',
    color: 'purple',
    allowOverlay: true,
    stopButtonOnly: true,
    hasVolumeControl: true,
  },
  {
    id: 'scene-1-maryana-terkejut',
    name: 'Maryana — Terkejut',
    category: 'Dialog Pemain',
    character: 'Maryana',
    description:
      '(Nada suara meninggi) Lu apa?! Sal, lu begadang tiga hari buat nyusun konsep itu! Kenapa dihapus?!',
    color: 'cyan',
    fileName: 'Maryana terkejut.mp3',
  },
  {
    id: 'scene-1-salsa-takut-gagal',
    name: 'Salsa — Takut Gagal',
    category: 'Dialog Pemain',
    character: 'Salsa',
    description:
      '(Berbalik menghadap Maryana) gue nggak mau gagal di depan banyak orang, Mar!',
    color: 'cyan',
    fileName: 'Salsa-takut-gagal.mp3',
  },
  {
    id: 'scene-1-maryana-kalah-sebelum-bertanding',
    name: 'Maryana — Kalah Sebelum Bertanding',
    category: 'Dialog Pemain',
    character: 'Maryana',
    description:
      'Justru karena lu nggak ngirim, lu otomatis kalah sebelum bertanding! Di dunia ini nggak ada tempat buat orang yang ragu-ragu, Sal! Kalau kita nggak kelihatan siap dari awal, orang bakal nganggep kita nggak mampu!',
    color: 'cyan',
    fileName: 'maryana-kalah-sebelum-bertanding.mp3',
  },
  {
    id: 'scene-1-tutur-batin-yura-yunita',
    name: 'Tutur Batin — Yura Yunita',
    category: 'Lagu + Background Music',
    audioInfo: 'Tutur Batin oleh Yura Yunita dengan pengiring musik tegang.',
    description:
      'Lagu ketika konflik antara Salsa dan Maryana memuncak. Keduanya melakukan lipsync dengan ekspresi emosional.',
    fileName: 'tutur-batin-yura-yunita.mp3',
    color: 'pink',
    allowOverlay: true,
    stopButtonOnly: true,
    hasVolumeControl: true,
  },
  {
    id: 'scene-1-cymbal-stop',
    name: 'Cymbal Stop',
    category: 'Sound Effect',
    audioInfo: 'Efek cymbal stop.',
    description:
      'Musik berhenti tajam setelah bagian Reff 1 Tutur Batin. Salsa dan Maryana saling membuang muka.',
    fileName: 'cymbal-stop.mp3',
    color: 'black',
  },
  {
    id: 'scene-1-rehan-menghentikan-pertengkaran',
    name: 'Rehan — Menghentikan Pertengkaran',
    category: 'Dialog Pemain',
    character: 'Rehan',
    description:
      '(Suara tegas tapi bergetar) Cukup! Kalian berdua berhenti nyalahin diri sendiri kayak gitu! (Menarik napas panjang, menunjuk papan tulis) Lu pikir gue yang tiap hari nulis target di papan ini nggak panik? Tiap malem gue susah tidur mikirin gimana kalau pilihan gue salah. Gue cuma pura-pura tenang karena kalau ketua kelasnya ikut tumbang, kelas ini mau pegangan ke siapa?',
    color: 'cyan',
    fileName: 'Rehan menghentikan pertengkaran.mp3',
  },
  {
    id: 'scene-1-maryana-capek',
    name: 'Maryana — Capek & Takut Kecewa',
    category: 'Dialog Pemain',
    character: 'Maryana',
    description:
      '(Suaranya melemah, menunduk memegang ujung meja) Gue juga capek, Han... Gue belajar tiap malem sampe mata panda gini bukan karena gue pinter. Gue cuma takut kalau nilai gue turun sedikit aja, orang tua gue kecewa.',
    color: 'cyan',
    fileName: 'Maryana capek.mp3',
  },
  {
    id: 'scene-1-warm-background',
    name: 'Warm Background',
    category: 'Background Music',
    audioInfo: 'Piano dan petikan gitar hangat.',
    description:
      'Musik ketika Ikbal mulai mencairkan suasana dengan humor, Bintang ikut bercerita, dan ketegangan mulai menghilang.',
    fileName: 'warm-background.mp3',
    color: 'light-green',
    allowOverlay: true,
    stopButtonOnly: true,
    hasVolumeControl: true,
  },
  {
    id: 'scene-1-ikbal-penghapus',
    name: 'Ikbal — Penghapus Papan Tulis',
    category: 'Dialog Pemain',
    character: 'Ikbal',
    description:
      'Tahu nggak kenapa papan tulis dikasih penghapus di sebelahnya? Karena kalau salah tulis, tinggal dihapus terus dibenerin—bukan papan tulisnya yang langsung dijual kiloan ke tukang loak.',
    color: 'cyan',
    fileName: 'ikbal-penghapus.mp3',
  },
  {
    id: 'scene-1-bintang-foto-kucing',
    name: 'Bintang — Foto Kucing Mangap',
    category: 'Dialog Pemain',
    character: 'Bintang',
    description:
      '(Menimpali dengan gaya polos dan ekspresi serius) Bener, Sal. Lu minimal cuma ragu ngirim. Lah gue? Minggu lalu gue niat banget ngumpulin tugas rangkuman ke wali kelas lewat WA. Gue udah ngetik salam panjang lebar, "Assalamualaikum Pak, izin mengumpulkan tugas terbaik saya..." (Jeda 0,5 detik) Pas gue cek lima menit kemudian, yang kekirim malah foto kucing gue lagi mangap!',
    color: 'cyan',
    fileName: 'Bintang foto kucing.mp3',
  },
  {
    id: 'scene-1-ikbal-tanya-wa',
    name: 'Ikbal — Tanya Balasan WA',
    category: 'Dialog Pemain',
    character: 'Ikbal',
    description:
      '(Wajah datar/deadpan) Terus dibales apa sama wali kelas?',
    color: 'cyan',
    fileName: 'Ikbal nanya.mp3',
  },
  {
    id: 'scene-1-bintang-balasan-wali-kelas',
    name: 'Bintang — Balasan Wali Kelas',
    category: 'Dialog Pemain',
    character: 'Bintang',
    description:
      'Dibales: "Bagus, Nak. Sangat menggambarkan kondisi kelas saat jam terakhir."',
    color: 'cyan',
    fileName: 'bintang-balasan-wali-kelas.mp3',
  },
  {
    id: 'scene-1-ikbal-kucing-masuk-kelas',
    name: 'Ikbal — Kucing Masuk Kelas',
    category: 'Dialog Pemain',
    character: 'Ikbal',
    description:
      '(Melirik Bintang) Kalau kucing lu dapet nilai A, semester depan suruh dia aja yang masuk kelas gantiin lu, Tang.',
    color: 'cyan',
    fileName: 'Ikbal kucing.mp3',
  },
  {
    id: 'scene-1-maryana-minta-maaf',
    name: 'Maryana — Minta Maaf',
    category: 'Dialog Pemain',
    character: 'Maryana',
    description:
      '(Mendekati Salsa dan menepuk bahunya singkat) Maaf, Sal. Gue tadi ngegas ke lu, padahal sebenarnya gue lagi marah sama diri gue sendiri yang terlalu takut bikin kesalahan.',
    color: 'cyan',
    fileName: 'Maryana maaf.mp3',
  },
  {
    id: 'scene-1-salsa-folder-sampah',
    name: 'Salsa — Berkas di Folder Sampah',
    category: 'Dialog Pemain',
    character: 'Salsa',
    description:
      '(Menghela napas lega, melirik ke arah laci mejanya dengan mata berbinar) Untungnya... berkas lombanya masih ada di folder sampah ponsel gue. Belum gue hapus permanen.',
    color: 'cyan',
    fileName: 'Salsa folder sampah.mp3',
  },
  {
    id: 'scene-1-ikbal-plot-twist',
    name: 'Ikbal — Plot Twist',
    category: 'Dialog Pemain',
    character: 'Ikbal',
    description:
      '(Langsung ceria, menepuk tangan keras) Nah! Itu baru namanya plot twist! Buruan pulihin sekarang, kirim buat gelombang kedua!',
    color: 'cyan',
    fileName: 'Ikbal plot twist.mp3',
  },
  {
    id: 'scene-1-bintang-makan-makan',
    name: 'Bintang — Makan-Makan',
    category: 'Dialog Pemain',
    character: 'Bintang',
    description:
      '(Berdiri antusias) Kalau menang, kita makan-makan!',
    color: 'cyan',
    fileName: 'Bintang makan makan.mp3',
  },
  {
    id: 'scene-1-ikbal-kalau-kalah',
    name: 'Ikbal — Kalau Kalah?',
    category: 'Dialog Pemain',
    character: 'Ikbal',
    description: 'Kalau kalah?',
    color: 'cyan',
    fileName: 'Ikbal kalau kalah.mp3',
  },
  {
    id: 'scene-1-rehan-tetap-dirayakan',
    name: 'Rehan — Tetap Dirayakan',
    category: 'Dialog Pemain',
    character: 'Rehan',
    description:
      '(Tersenyum mantap) Tetap kita rayain. Minimal lu udah berani nekan tombol kirim.',
    color: 'cyan',
    fileName: 'Rehan tetap di rayakan.mp3',
  },
  {
    id: 'scene-1-tujuh-belas-tulus',
    name: 'Tujuh Belas — Tulus',
    category: 'Lagu',
    audioInfo: 'Tujuh Belas oleh Tulus.',
    description:
      'Lagu penutup ketika Salsa, Maryana, Rehan, Ikbal, dan Bintang berdiri membentuk setengah lingkaran dan melakukan lipsync bersama.',
    fileName: 'tujuh-belas-tulus.mp3',
    color: 'blue',
    allowOverlay: true,
    stopButtonOnly: true,
    hasVolumeControl: true,
  },
  {
    id: 'scene-1-ikbal-callback-es-teh',
    name: 'Ikbal — Callback Es Teh',
    category: 'Dialog Pemain',
    character: 'Ikbal',
    description:
      '(Menutup lagu dengan celetukan santai sambil mengangkat gelas es tehnya — callback ke bit awal) Setuju! Tapi traktirannya nanti jangan numpang di meja orang kayak es teh gue tadi—harus beli masing-masing!',
    color: 'cyan',
    fileName: 'Ikbal callback es teh.mp3',
  },
  {
    id: 'scene-1-maryana-bayar-sendiri',
    name: 'Maryana — Bayar Sendiri-Sendiri',
    category: 'Dialog Pemain',
    character: 'Maryana',
    description:
      '(Menggeleng sambil tersenyum) Ujung-ujungnya tetap bayar sendiri-sendiri.',
    color: 'cyan',
    fileName: 'Maryana bayar sendiri.mp3',
  },
  {
    id: 'scene-1-transition-piano',
    name: 'Transition Piano',
    category: 'Background Music',
    audioInfo: 'Piano lembut selama 8–10 detik.',
    description:
      'Musik transisi ketika seluruh pemain meninggalkan panggung, properti dipindahkan, dan panggung dipersiapkan untuk Scene 2.',
    fileName: 'transition-piano.mp3',
    color: 'white',
    allowOverlay: true,
    stopButtonOnly: true,
    hasVolumeControl: true,
  },
]

const SCENE_2_CUES: SceneCueSeed[] = [
  {
    id: 'scene-2-pandangan-pertama',
    name: 'Pandangan Pertama — RAN',
    category: 'Lagu',
    audioInfo:
      'Pandangan Pertama oleh RAN (Intro hingga akhir Reff 1, durasi ± 44 detik).',
    description:
      'Lagu pembuka Scene 2 dengan fade-in 1 detik setelah narasi penutup Scene 1. Ghaizan melakukan lipsync ceria sambil mengarahkan kamera ponsel ke piring gorengan; musik mengecil menjadi instrumental akustik santai saat Ghaizan mulai berbicara.',
    fileName: 'pandangan-pertama-ran.mp3',
    color: 'blue',
  },
  {
    id: 'scene-2-acoustic-background',
    name: 'Acoustic Background',
    category: 'Background Music',
    audioInfo: 'Gitar akustik santai (durasi 90 detik).',
    description:
      'Musik latar instrumental akustik santai saat Ghaizan, Fahmi, Auny, Asri, dan Dadan berbincang di kedai jajanan (mulai saat Ghaizan berbicara hingga sebelum lagu Secukupnya).',
    fileName: 'acoustic-background.mp3',
    color: 'light-green',
    allowOverlay: true,
    stopButtonOnly: true,
    hasVolumeControl: true,
  },
  {
    id: 'scene-2-ghaizan-review-jajanan',
    name: 'Ghaizan — Review Jajanan',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      'Oke, guys. Hari ini kita review jajanan legendaris di sekitar sekolah yang katanya rating-nya bintang lima. Kita lihat apakah— (Fahmi lewat tepat di depan kamera sambil mengambil gorengan.)',
    color: 'cyan',
    fileName: 'gojin-oke guys.mp3',
  },
  {
    id: 'scene-2-kamera-error-buzzer',
    name: 'Kamera Error / Buzzer',
    category: 'Sound Effect',
    audioInfo: 'Efek suara kamera error / buzzer.',
    description:
      'Efek suara saat Fahmi lewat tepat di depan kamera sambil mengambil gorengan sehingga take vlog Ghaizan gagal.',
    fileName: 'kamera-error-sfx.mp3',
    color: 'red',
  },
  {
    id: 'scene-2-ghaizan-nutup-lensa',
    name: 'Ghaizan — Nutup Lensa Lagi',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      'Mi! Lu nutup lensa lagi! Gue lagi take gaya food vlogger estetik, lu lewat bawa bola udah kayak iklan obat pegel linu! Ini take ketujuh gagal gara-gara lu!',
    color: 'cyan',
    fileName: 'gojin-mii lu gak pake lensa lagi 1.mp3',
  },
  {
    id: 'scene-2-fahmi-cacing-demo',
    name: 'Fahmi — Cacing Demo',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Lah, gue kira lu udah kelar. Lagian abis lari, cacing di perut gue udah demo minta jatah.',
    color: 'cyan',
    fileName: 'fahmi-lah gua kira udah kelar.mp3',
  },
  {
    id: 'scene-2-ghaizan-bintang-tamu',
    name: 'Ghaizan — Bintang Tamu',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      'Lu kesini mau jadi bintang tamu apa mau ngabisin aset warung ibu kantin?!',
    color: 'cyan',
    fileName: 'gojin-lu kesini mau jadi bintang tamu 2.mp3',
  },
  {
    id: 'scene-2-fahmi-multitalenta',
    name: 'Fahmi — Multitalenta',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Dua-duanya. Multitalenta. (Fahmi duduk santai dan mengambil satu gorengan lagi.)',
    color: 'cyan',
    fileName: 'fahmi- ya dua dua nya.mp3',
  },
  {
    id: 'scene-2-auny-gorengan-beli-berapa',
    name: 'Auny — Beli Berapa Gorengan',
    category: 'Dialog Pemain',
    character: 'Auny',
    description:
      'Itu gorengan lu beli berapa sih, Mi, dari tadi ngambil terus?',
    color: 'cyan',
    fileName: 'auny-itu gorengan.mp3',
  },
  {
    id: 'scene-2-fahmi-beli-dua',
    name: 'Fahmi — Beli Dua',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Beli dua.',
    color: 'cyan',
    fileName: 'fahmi-beli dua.mp3',
  },
  {
    id: 'scene-2-asri-tangan-kiri',
    name: 'Asri — Tangan Kiri',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Terus yang di tangan kiri lu itu apaan?',
    color: 'cyan',
    fileName: 'Bunga 1.m4a.mp3',
  },
  {
    id: 'scene-2-fahmi-bonus-semesta',
    name: 'Fahmi — Bonus Dari Semesta',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      '(Jeda 0,5 detik) Bonus dari semesta. Tadi pas gue ambil, ibu kantinnya kebetulan lagi nengok ke belakang.',
    color: 'cyan',
    fileName: 'fahmi-bonus daeri semesta.mp3',
  },
  {
    id: 'scene-2-asri-kriminal-ringan',
    name: 'Asri — Tindak Kriminal Ringan',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Itu bukan bonus semesta, Mi, itu tindak kriminal ringan.',
    color: 'cyan',
    fileName: 'Bunga 2.m4a.mp3',
  },
  {
    id: 'scene-2-dadan-hidup-enak',
    name: 'Dadan — Hidup Lu Enak',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description:
      'Hidup lu enak banget, ya. Gue dari tadi malah kepikiran sesuatu. (Mengambil satu gorengan dari piring.)',
    color: 'cyan',
    fileName: 'dadan-hidup lu enak yah 1.mp3',
  },
  {
    id: 'scene-2-fahmi-bakwan-anget',
    name: 'Fahmi — Bakwan Anget',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      '(Menyodorkan piring) Nih, obat paling ampuh buat yang kebanyakan lihat pencapaian orang: bakwan anget. Kolesterol naik, tapi overthinking turun.',
    color: 'cyan',
    fileName: 'fahmi-obat paling ampuh.mp3',
  },
  {
    id: 'scene-2-dadan-makasih-mi',
    name: 'Dadan — Makasih Mi',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description:
      'Makasih, Mi. Di saat orang lain lagi upgrade skill, minimal gue upgrade asam lambung. Bukan itu maksud gue.',
    color: 'cyan',
    fileName: 'dadan- makasih mi 2.mp3',
  },
  {
    id: 'scene-2-ghaizan-emang-bukan-itu',
    name: 'Ghaizan — Emang Bukan Itu',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      'Nah, kalau udah bilang bukan itu, berarti emang bukan itu.',
    color: 'cyan',
    fileName: 'gojin-nah kalau udah bilang iitu 3.mp3',
  },
  {
    id: 'scene-2-asri-selesai-ngomong',
    name: 'Asri — Selesai Ngomong Dulu',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Zan, bisa nggak kasih orang selesai ngomong dulu?',
    color: 'cyan',
    fileName: 'Bunga 3.m4a.mp3',
  },
  {
    id: 'scene-2-ghaizan-panggung-milikmu',
    name: 'Ghaizan — Panggung Milikmu',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description: 'Bisa. Silakan, panggung milikmu.',
    color: 'cyan',
    fileName: 'gojin-bisa silahkan 4.mp3',
  },
  {
    id: 'scene-2-dadan-ngerasa-ketinggalan',
    name: 'Dadan — Ngerasa Ketinggalan',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description:
      'Gue lihat teman-teman lain udah punya pencapaian. Ada yang menang lomba, keterima kampus, ikut pelatihan. Gue jadi ngerasa ketinggalan.',
    color: 'cyan',
    fileName: 'dadan-Gue lihat teman-teman lain udah punya pencapaian 3.mp3',
  },
  {
    id: 'scene-2-auny-batal-upload',
    name: 'Auny — Batal Upload Gambar',
    category: 'Dialog Pemain',
    character: 'Auny',
    description:
      'Gue paham. Kemarin gue mau upload gambar, tapi pas lihat karya orang lain, gue batal. Bagus-bagus banget. Tiba-tiba gambar gue sendiri kelihatan biasa aja.',
    color: 'cyan',
    fileName: 'auny-gua faham sih.mp3',
  },
  {
    id: 'scene-2-fahmi-gambar-bagus',
    name: 'Fahmi — Gambar Lu Bagus',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Padahal gambar lu bagus, Ny.',
    color: 'cyan',
    fileName: 'fahmi-padahal gambar lu bagus ny.mp3',
  },
  {
    id: 'scene-2-auny-menurut-lu',
    name: 'Auny — Menurut Lu',
    category: 'Dialog Pemain',
    character: 'Auny',
    description: 'Menurut lu.',
    color: 'cyan',
    fileName: 'auny-menurut lu.mp3',
  },
  {
    id: 'scene-2-fahmi-acc-tukang-parkir',
    name: 'Fahmi — ACC Tukang Parkir',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Iya, menurut gue. Masa harus nunggu di-acc tukang parkir dulu baru lu percaya?',
    color: 'cyan',
    fileName: 'fahmi-iya menurut gua.mp3',
  },
  {
    id: 'scene-2-asri-penghapus-papan',
    name: 'Asri — Penghapus Papan Tulis',
    category: 'Dialog Pemain',
    character: 'Asri',
    description:
      'Kalau menurut gue juga bagus. Gue aja kemarin nyoba gambar muka Ghaizan, hasilnya bukan mirip manusia—malah mirip penghapus papan tulis dikasih alis.',
    color: 'cyan',
    fileName: 'Bunga 4.m4a.mp3',
  },
  {
    id: 'scene-2-ghaizan-penghapus-papan',
    name: 'Ghaizan — Penghapus Papan Tulis',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      '(Menoleh cepat, ekspresi tersinggung) Heh, penghapus papan tulis minimal berjasa mencerdaskan bangsa! Muka gue dosanya apa?!',
    color: 'cyan',
    fileName: 'gojin-heh penghapush papan tulis.mp3',
  },
  {
    id: 'scene-2-asri-diem-lu',
    name: 'Asri — Diem Lu',
    category: 'Dialog Pemain',
    character: 'Asri',
    description:
      '(Melempar gumpalan tisu ke arah Ghaizan) Diem lu! (Auny tertawa.)',
    color: 'cyan',
    fileName: 'Bunga 5.m4a.mp3',
  },
  {
    id: 'scene-2-fahmi-pemain-futsal',
    name: 'Fahmi — Pemain Futsal Sebelah',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Gue juga sering dibandingin sama pemain futsal sebelah. Katanya gue harusnya bisa main secepet mereka.',
    color: 'cyan',
    fileName: 'fahmi-gua juga sering di bandungin.mp3',
  },
  {
    id: 'scene-2-ghaizan-ya-latihan-mi',
    name: 'Ghaizan — Ya Latihan, Mi',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description: 'Ya latihan, Mi.',
    color: 'cyan',
    fileName: 'gojin-ya latihan mi.mp3',
  },
  {
    id: 'scene-2-fahmi-tendangan-melengkung',
    name: 'Fahmi — Tendangan Melengkung',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Gue latihan, kok! Kemarin gue nyoba niru tendangan melengkung ala pemain pro.',
    color: 'cyan',
    fileName: 'fahmi-gua latihan kok.mp3',
  },
  {
    id: 'scene-2-asri-terus',
    name: 'Asri — Terus?',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Terus?',
    color: 'cyan',
    fileName: 'Bunga 6.m4a.mp3',
  },
  {
    id: 'scene-2-fahmi-bengkel-tambal-ban',
    name: 'Fahmi — Bengkel Tambal Ban',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Bolanya beneran melengkung indah... lurus masuk ke bengkel tambal ban seberang lapangan, tepat mendarat di ember air cek bocor!',
    color: 'cyan',
    fileName: 'fahmi-bolanya melengkung indah.mp3',
  },
  {
    id: 'scene-2-ghaizan-abang-tambal-ban',
    name: 'Ghaizan — Abang Tambal Ban',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      'Pantesan abang tambal bannya keluar bawa kunci inggris! Dia kira bola lu mau sekalian nambal ban dalem.',
    color: 'cyan',
    fileName: 'gojin-pantesan abang tambal ban.mp3',
  },
  {
    id: 'scene-2-fahmi-balik-bolanya',
    name: 'Fahmi — Balik Kok Bolanya',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Balik, kok bolanya. Cuma lewat tukang tambal ban.',
    color: 'cyan',
    fileName: 'fahmi-baliik kok cuman lewat tukang ban.mp3',
  },
  {
    id: 'scene-2-dadan-gampang-ngomongnya',
    name: 'Dadan — Kalian Gampang Ngomongnya',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description:
      'Kalian gampang ngomongnya. Gue tahu nggak seharusnya bandingin diri, tapi tiap buka media sosial, rasanya semua orang lebih maju.',
    color: 'cyan',
    fileName: 'dadan-Kalian gampang ngomongnya 4.mp3',
  },
  {
    id: 'scene-2-secukupnya-hindia',
    name: 'Secukupnya — Hindia',
    category: 'Lagu',
    audioInfo:
      'Secukupnya oleh Hindia (Pre-Chorus 1 hingga akhir Reff 1, durasi ± 50 detik).',
    description:
      'Musik akustik santai berhenti. Dadan berdiri melangkah setengah langkah ke depan meja dan melakukan solo lipsync dengan ekspresi lelah membandingkan diri di media sosial, sementara Asri, Auny, Ghaizan, dan Fahmi mendengarkan dengan empati.',
    fileName: 'secukupnya-hindia.mp3',
    color: 'purple',
  },
  {
    id: 'scene-2-asri-muncul-di-layar',
    name: 'Asri — Yang Muncul Di Layar',
    category: 'Dialog Pemain',
    character: 'Asri',
    description:
      'Karena yang muncul di layar biasanya bagian yang mau mereka tunjukin. Kita nggak tahu proses di belakangnya.',
    color: 'cyan',
    fileName: 'Bunga 7.m4a.mp3',
  },
  {
    id: 'scene-2-ghaizan-upload-sertifikat',
    name: 'Ghaizan — Upload Sertifikat',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      'Betul. Orang upload sertifikat, bukan waktu dia salah isi formulir.',
    color: 'cyan',
    fileName: 'gojin-Betul. Orang upload sertifikat,.mp3',
  },
  {
    id: 'scene-2-fahmi-upload-gol',
    name: 'Fahmi — Orang Upload Gol',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Orang upload gol, bukan pas bolanya disita tukang tambal ban.',
    color: 'cyan',
    fileName: 'fahmi-orang upload goal.mp3',
  },
  {
    id: 'scene-2-asri-pengalaman-pribadi',
    name: 'Asri — Pengalaman Pribadi Lu',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Itu pengalaman pribadi lu, jangan dijadiin teori.',
    color: 'cyan',
    fileName: 'Bunga 8.m4a.mp3',
  },
  {
    id: 'scene-2-auny-punya-proses',
    name: 'Auny — Kita Juga Punya Proses',
    category: 'Dialog Pemain',
    character: 'Auny',
    description:
      'Kadang kita lihat satu pencapaian orang, terus langsung ngerasa diri sendiri nggak punya apa-apa. Padahal kita juga punya proses.',
    color: 'cyan',
    fileName: 'auny-kadang kita lihat.mp3',
  },
  {
    id: 'scene-2-dadan-belum-tahu-banggain',
    name: 'Dadan — Belum Tahu Dibanggain',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description:
      'Gue cuma belum tahu apa yang bisa gue banggain. (Asri meletakkan ponsel dan menghadap Dadan.)',
    color: 'cyan',
    fileName: 'dadan-Gue cuma belum tahu apa 5.mp3',
  },
  {
    id: 'scene-2-asri-fotoin-catatan',
    name: 'Asri — Fotoin Satu Buku',
    category: 'Dialog Pemain',
    character: 'Asri',
    description:
      'Dan, lu tuh kalau ada yang kesusahan selalu mau bantu. Kemarin gue ketinggalan catatan, lu yang fotoin satu buku penuh.',
    color: 'cyan',
    fileName: 'Bunga 9.m4a.mp3',
  },
  {
    id: 'scene-2-dadan-karena-maksa',
    name: 'Dadan — Karena Lu Maksa',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description: 'Itu karena lu maksa.',
    color: 'cyan',
    fileName: 'dadan-itu karena lu maksa 6.mp3',
  },
  {
    id: 'scene-2-asri-tetap-kirim',
    name: 'Asri — Tetap Aja Lu Kirim',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Tetap aja lu kirim.',
    color: 'cyan',
    fileName: 'Bunga 10.m4a.mp3',
  },
  {
    id: 'scene-2-ghaizan-miring-45-derajat',
    name: 'Ghaizan — Foto Miring 45 Derajat',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      'Iya, walaupun hasil fotonya miring 45 derajat semua—gue bacanya sampai harus miringin kepala kayak burung hantu.',
    color: 'cyan',
    fileName: 'gojin-walaupun hasil foto nya.mp3',
  },
  {
    id: 'scene-2-dadan-hp-miring',
    name: 'Dadan — HP Gue yang Miring',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description: 'HP gue yang miring!',
    color: 'cyan',
    fileName: 'dadan-hp gua miring.mp3',
  },
  {
    id: 'scene-2-fahmi-hp-atau-hidup',
    name: 'Fahmi — HP atau Hidup Lu?',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'HP lu atau hidup lu?',
    color: 'cyan',
    fileName: 'fahmi-hp lu atau hidup lu.mp3',
  },
  {
    id: 'scene-2-dadan-lagi-lurusin',
    name: 'Dadan — Lagi Gue Lurusin',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description:
      'Dua-duanya lagi gue lurusin! (Tawa kecil. Ketegangan mencair.)',
    color: 'cyan',
    fileName: 'dadan-dua duanya lagi gua lurusin 7.mp3',
  },
  {
    id: 'scene-2-rehat-kunto-aji',
    name: 'Rehat — Kunto Aji',
    category: 'Lagu',
    audioInfo:
      'Rehat oleh Kunto Aji (Awal Reff penuh pertama hingga akhir bait Reff, durasi ± 35 detik).',
    description:
      'Asri, Auny, dan Dadan melakukan lipsync bersama dengan bahu perlahan rileks; Fahmi dan Ghaizan mengangguk mengikuti irama. Musik kemudian mengecil menjadi underscoring piano hangat.',
    fileName: 'rehat-kunto-aji.mp3',
    color: 'green',
  },
  {
    id: 'scene-2-auny-terlalu-sibuk-lihat',
    name: 'Auny — Lupa Hal Sudah Dilakukan',
    category: 'Dialog Pemain',
    character: 'Auny',
    description:
      'Mungkin kita terlalu sibuk lihat apa yang belum kita punya sampai lupa sama hal yang sudah kita lakukan.',
    color: 'cyan',
    fileName: 'auny-mungkin kita terlalu sibuk.mp3',
  },
  {
    id: 'scene-2-fahmi-latihan-bola-lagi',
    name: 'Fahmi — Mau Latihan Bola Lagi',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Gue mau latihan bola lagi. Bukan buat ngalahin siapa-siapa. Gue emang suka main.',
    color: 'cyan',
    fileName: 'fahmi-gua mau latihan bola lagi.mp3',
  },
  {
    id: 'scene-2-ghaizan-jangan-depan-bengkel',
    name: 'Ghaizan — Jangan Depan Bengkel',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      'Bagus. Tapi jangan latihan di depan bengkel tambal ban lagi.',
    color: 'cyan',
    fileName: 'gojin-bagus tapi jangan latihan.mp3',
  },
  {
    id: 'scene-2-fahmi-belajar-pengalaman',
    name: 'Fahmi — Belajar Dari Pengalaman',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Lu pikir gue nggak belajar dari pengalaman?',
    color: 'cyan',
    fileName: 'fahmi-lu pikir gua gak belajar dari pengalaman.mp3',
  },
  {
    id: 'scene-2-asri-besok-diulang',
    name: 'Asri — Besok Diulang Lagi',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Belajar, tapi besok diulang lagi.',
    color: 'cyan',
    fileName: 'bunga-belajar.tapi besok di ulangin lagi.mpeg',
  },
  {
    id: 'scene-2-fahmi-konsisten',
    name: 'Fahmi — Itu Namanya Konsisten',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Itu namanya konsisten.',
    color: 'cyan',
    fileName: 'fahmi-itu namanya konsisten.mp3',
  },
  {
    id: 'scene-2-auny-mau-upload-gambar',
    name: 'Auny — Mau Upload Gambar',
    category: 'Dialog Pemain',
    character: 'Auny',
    description:
      'Gue juga mau upload gambar gue. Nggak harus sempurna dulu.',
    color: 'cyan',
    fileName: 'auny-gua juga mau upload gambar gue.mp3',
  },
  {
    id: 'scene-2-ghaizan-upload-tag-gue',
    name: 'Ghaizan — Kalau Udah Upload Tag',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description: 'Nah, kalau udah upload, tag gue.',
    color: 'cyan',
    fileName: 'gojin-nah kalau udah upload.mp3',
  },
  {
    id: 'scene-2-auny-buat-apa',
    name: 'Auny — Buat Apa?',
    category: 'Dialog Pemain',
    character: 'Auny',
    description: 'Buat apa?',
    color: 'cyan',
    fileName: 'auny-buat apa.mp3',
  },
  {
    id: 'scene-2-ghaizan-kasih-dukungan',
    name: 'Ghaizan — Biar Kasih Dukungan',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description: 'Biar gue bisa kasih dukungan.',
    color: 'cyan',
    fileName: 'gojin-biar gua kasih dukungan.mp3',
  },
  {
    id: 'scene-2-asri-atau-komentar',
    name: 'Asri — Atau Komentar?',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Atau komentar?',
    color: 'cyan',
    fileName: 'bunga-dukungan atau komentar.mpeg',
  },
  {
    id: 'scene-2-ghaizan-tergantung-hasil',
    name: 'Ghaizan — Tergantung Hasilnya',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      'Tergantung hasilnya—minimal gue komen "Keren, mirip penghapus!"',
    color: 'cyan',
    fileName: 'gojin-tergantung hasil nya sih.mp3',
  },
  {
    id: 'scene-2-auny-nggak-jadi-tag',
    name: 'Auny — Nggak Jadi Gue Tag',
    category: 'Dialog Pemain',
    character: 'Auny',
    description: 'Nggak jadi gue tag!',
    color: 'cyan',
    fileName: 'auny-kagak jadi gua tag.mp3',
  },
  {
    id: 'scene-2-dadan-ikut-kegiatan',
    name: 'Dadan — Ikut Kegiatan Diminati',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description:
      'Gue mau coba ikut kegiatan yang gue minati. Daripada cuma lihat orang lain mulai.',
    color: 'cyan',
    fileName: 'dadan-Gue mau coba ikut kegiatan 8.mp3',
  },
  {
    id: 'scene-2-fahmi-mulai-dari-kecil',
    name: 'Fahmi — Mulai Dari yang Kecil',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Nah, gitu. Kita mulai dari yang kecil dulu.',
    color: 'cyan',
    fileName: 'fahmi-nah gitu kita mulai dari yang kecil dulu.mp3',
  },
  {
    id: 'scene-2-asri-ikut-senang',
    name: 'Asri — Ikut Senang Teman Berhasil',
    category: 'Dialog Pemain',
    character: 'Asri',
    description:
      'Dan jangan lupa, kalau teman berhasil, kita bisa ikut senang tanpa merasa diri kita jadi kurang.',
    color: 'cyan',
    fileName: 'bunga-dan jangan lupa.mpeg',
  },
  {
    id: 'scene-2-ghaizan-foto-dulu',
    name: 'Ghaizan — Sekarang Foto Dulu',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description: 'Setuju. Sekarang foto dulu. Mumpung semua masih lengkap.',
    color: 'cyan',
    fileName: 'gojin-setuju sekarang foto dulu.mp3',
  },
  {
    id: 'scene-2-fahmi-belum-siap',
    name: 'Fahmi — Belum Siap',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Tunggu, gue belum siap.',
    color: 'cyan',
    fileName: 'fahmi-tunggu belum siap.mp3',
  },
  {
    id: 'scene-2-asri-paling-siap-kamera',
    name: 'Asri — Paling Siap Urusan Kamera',
    category: 'Dialog Pemain',
    character: 'Asri',
    description:
      'Dari tadi lu paling siap kalau urusan kamera—sampai take orang lu tutupin.',
    color: 'cyan',
    fileName: 'bunga-dari tadi lu yang paling siap.mpeg',
  },
  {
    id: 'scene-2-fahmi-pilih-sisi-terbaik',
    name: 'Fahmi — Pilih Sisi Terbaik',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Ini beda. Gue belum pilih sisi terbaik.',
    color: 'cyan',
    fileName: 'fahmi-ini beda ini belum sisi terbaik.mp3',
  },
  {
    id: 'scene-2-auny-sisi-terbaik-mana',
    name: 'Auny — Sisi Terbaik Lu Mana?',
    category: 'Dialog Pemain',
    character: 'Auny',
    description: 'Sisi terbaik lu yang mana?',
    color: 'cyan',
    fileName: 'auny-sisi tebaik mu yang mana.mp3',
  },
  {
    id: 'scene-2-fahmi-nggak-kelihatan-bengkel',
    name: 'Fahmi — Nggak Kelihatan Bengkel',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Yang nggak kelihatan bengkelnya! (Mereka tertawa dan berfoto. Ghaizan melihat hasil foto.)',
    color: 'cyan',
    fileName: 'fahmi-ya gak keliatan bengkel nya.mp3',
  },
  {
    id: 'scene-2-ghaizan-fahmi-merem',
    name: 'Ghaizan — Fahmi Merem',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description: 'Bagus. Cuma satu minusnya: Fahmi merem.',
    color: 'cyan',
    fileName: 'gojin-bagus tapi fahmi merem.mp3',
  },
  {
    id: 'scene-2-fahmi-ulang',
    name: 'Fahmi — Ulang!',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Ulang!',
    color: 'cyan',
    fileName: 'fahmi-ulangg.mp3',
  },
  {
    id: 'scene-2-asri-mulai-lagi',
    name: 'Asri — Nah, Mulai Lagi',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Nah, mulai lagi.',
    color: 'cyan',
  },
  {
    id: 'scene-2-ingatlah-hari-ini',
    name: 'Shutter & Ingatlah Hari Ini — Project Pop',
    category: 'Sound Effect + Lagu',
    audioInfo:
      'Efek suara jepretan kamera disusul Reff penuh "Ingatlah Hari Ini" oleh Project Pop (durasi ± 57 detik).',
    description:
      'Kelima pemain berpose ulang dan saling merangkul menghadap penonton untuk lipsync penuh semangat, lalu berjalan keluar sisi kiri panggung sambil bergaya di depan kamera vlog Ghaizan.',
    fileName: 'ingatlah-hari-ini-project-pop.mp3',
    color: 'yellow',
  },
  {
    id: 'scene-2-transition-piano-pop',
    name: 'Transition Piano ke Pop Enerjik',
    category: 'Background Music',
    audioInfo: 'Underscoring transisi piano ke pop enerjik (10 detik).',
    description:
      'Tim logistik merapikan properti kedai menjadi area selasar sekolah tanpa menutup tirai. Lampu sorot mengarah ke Andra.',
    fileName: 'transition-piano-pop.mp3',
    color: 'white',
  },
  {
    id: 'scene-2-andra-narator',
    name: 'Andra — Narator Penutup',
    category: 'Dialog Pemain',
    character: 'Andra',
    description:
      'Andra (Narator) menutup Adegan 2 sebelum lampu panggung meredup 2 detik menuju Adegan 3 — Finding My Way:\n"Mereka mulai mengerti bahwa media sosial hanya menampilkan sebagian cerita. Pencapaian orang lain tidak menghapus nilai dari perjalanan mereka sendiri."',
    color: 'indigo',
    dialogue: {
      title: 'Andra — Narator Penutup Scene 2',
      character: 'Andra (Narator)',
      delivery: 'Lampu sorot mengarah ke Andra di selasar sekolah:',
      line: '"Mereka mulai mengerti bahwa media sosial hanya menampilkan sebagian cerita. Pencapaian orang lain tidak menghapus nilai dari perjalanan mereka sendiri."',
    },
  },
]

const SCENE_3_CUES: SceneCueSeed[] = [
  {
    id: 'scene-3-zona-nyaman',
    name: 'Zona Nyaman — Fourtwnty',
    category: 'Lagu',
    audioInfo:
      'Zona Nyaman oleh Fourtwnty (Reff pertama, fade-in 1 detik, durasi ± 40 detik).',
    description:
      'Lampu menyala hangat di area selasar/bangku taman sekolah. Alifhia dan Jahran berbincang santai di bangku kanan, Lintang memutar kubus Rubik di bangku kiri, M Galih duduk bingung menatap langit-langit. Menjelang akhir Reff, Alqe masuk bergaya pemeran sinetron.',
    color: 'blue',
  },
  {
    id: 'scene-3-sfx-dramatis-petir',
    name: 'SFX Dramatis / Petir Sinetron',
    category: 'Sound Effect',
    audioInfo: 'Efek suara dramatis singkat / petir sinetron.',
    description:
      'Musik Zona Nyaman memudar, digantikan efek suara dramatis singkat saat Alqe berhenti di tengah panggung sambil menatap jauh ke depan.',
    color: 'red',
  },
  {
    id: 'scene-3-underscoring-pop-santai',
    name: 'Underscoring Pop Santai',
    category: 'Background Music',
    audioInfo: 'Petikan gitar santai mengiringi dialog di selasar.',
    description:
      'Musik latar petikan gitar santai setelah SFX petir sinetron mengiringi percakapan M Galih, Alqe, Lintang, Jahran, dan Alifhia hingga sebelum lagu Perahu Kertas.',
    color: 'light-green',
    allowOverlay: true,
    stopButtonOnly: true,
    hasVolumeControl: true,
  },
  {
    id: 'scene-3-alqe-persimpangan-hidup',
    name: 'Alqe — Persimpangan Hidup',
    category: 'Dialog Pemain',
    character: 'Alqe',
    description:
      '(Suara berat penuh penghayatan) Kadang hidup membawa kita ke persimpangan yang tak pernah kita duga...',
    color: 'cyan',
    fileName: 'alqe-kadang hidup.mp4',
  },
  {
    id: 'scene-3-alifhia-pindah-selasar',
    name: 'Alifhia — Pindah ke Selasar',
    category: 'Dialog Pemain',
    character: 'Alifhia',
    description:
      '(Menoleh datar) Qe, kita cuma pindah jam istirahat dari kantin ke selasar.',
    color: 'cyan',
  },
  {
    id: 'scene-3-jahran-audisi-sinetron',
    name: 'Jahran — Audisi Sinetron Azab',
    category: 'Dialog Pemain',
    character: 'Jahran',
    description:
      'Biarin, Fhi. Lagi latihan buat audisi pemeran utama sinetron azab.',
    color: 'cyan',
  },
  {
    id: 'scene-3-galih-telat-15-menit',
    name: 'M Galih — Telat Lima Belas Menit',
    category: 'Dialog Pemain',
    character: 'M Galih',
    description: 'Pemeran utama tapi telat ngumpul lima belas menit.',
    color: 'cyan',
  },
  {
    id: 'scene-3-alqe-apresiasi-seni-peran',
    name: 'Alqe — Apresiasi Seni Peran',
    category: 'Dialog Pemain',
    character: 'Alqe',
    description:
      '(Menoleh sambil berkacak pinggang) Kalian ini nggak punya apresiasi terhadap seni peran.',
    color: 'cyan',
    fileName: 'alqe-kalian ini nggak.mp4',
  },
  {
    id: 'scene-3-lintang-hilal-tepat-waktu',
    name: 'Lintang — Belum Ada Hilalnya',
    category: 'Dialog Pemain',
    character: 'Lintang',
    description:
      '(Tanpa mengalihkan pandangan dari Rubik-nya) Apresiasi ada. Waktu lu datang tepat waktu aja yang belum ada hilalnya. (Semua tertawa. Alqe menghela napas dan duduk di sebelah M Galih.)',
    color: 'cyan',
  },
  {
    id: 'scene-3-alifhia-lanjut-ke-mana',
    name: 'Alifhia — Mau Lanjut ke Mana?',
    category: 'Dialog Pemain',
    character: 'Alifhia',
    description:
      'Eh, serius deh. Abis lulus nanti kalian udah kebayang mau lanjut ke mana?',
    color: 'cyan',
  },
  {
    id: 'scene-3-jahran-serius-musik',
    name: 'Jahran — Serius di Musik',
    category: 'Dialog Pemain',
    character: 'Jahran',
    description:
      'Gue pengen serius di musik. Pengen bikin lagu sendiri, terus tampil di panggung beneran.',
    color: 'cyan',
  },
  {
    id: 'scene-3-galih-langsung-ngehang',
    name: 'M Galih — Langsung Nge-hang',
    category: 'Dialog Pemain',
    character: 'M Galih',
    description:
      '(Menghela napas) Keren, Ran. Gue kalau ditanya begitu malah langsung nge-hang.',
    color: 'cyan',
  },
  {
    id: 'scene-3-alqe-target-jelas',
    name: 'Alqe — Target Jelas',
    category: 'Dialog Pemain',
    character: 'Alqe',
    description:
      '(Menepuk dada dengan bangga) Kalau gue udah punya target jelas: sukses, punya rumah tingkat, kendaraan pribadi, hidup tenang.',
    color: 'cyan',
  },
  {
    id: 'scene-3-lintang-langkah-pertama',
    name: 'Lintang — Langkah Pertamanya Apa?',
    category: 'Dialog Pemain',
    character: 'Lintang',
    description: 'Bagus. Langkah pertamanya apa?',
    color: 'cyan',
  },
  {
    id: 'scene-3-alqe-bahas-nanti',
    name: 'Alqe — Bahas Nanti',
    category: 'Dialog Pemain',
    character: 'Alqe',
    description:
      '(Jeda 0,5 detik, tertegun) Langkah pertama... kita bahas nanti.',
    color: 'cyan',
  },
  {
    id: 'scene-3-alifhia-belum-berangkat',
    name: 'Alifhia — Orangnya Belum Berangkat?!',
    category: 'Dialog Pemain',
    character: 'Alifhia',
    description:
      'Jadi targetnya udah nyampe garis finis, orangnya belum berangkat?!',
    color: 'cyan',
  },
  {
    id: 'scene-3-jahran-spanduk-syukuran',
    name: 'Jahran — Nyetak Spanduk Syukuran',
    category: 'Dialog Pemain',
    character: 'Jahran',
    description:
      'Dia udah nyetak spanduk syukuran sukses, tapi belum bikin rencana.',
    color: 'cyan',
  },
  {
    id: 'scene-3-alqe-visi-jangka-panjang',
    name: 'Alqe — Visi Jangka Panjang',
    category: 'Dialog Pemain',
    character: 'Alqe',
    description: 'Kalian nggak paham visi jangka panjang gue.',
    color: 'cyan',
  },
  {
    id: 'scene-3-galih-lupa-jalan-pulang',
    name: 'M Galih — Jangan Lupa Jalan Pulang',
    category: 'Dialog Pemain',
    character: 'M Galih',
    description:
      'Visi boleh jauh, Qe, asal jangan lupa jalan pulang. (Mereka tertawa kecil, lalu ekspresi M Galih kembali serius.)',
    color: 'cyan',
  },
  {
    id: 'scene-3-galih-bingung-banyak-hal',
    name: 'M Galih — Bingung Banyak Pilihan',
    category: 'Dialog Pemain',
    character: 'M Galih',
    description:
      'Tapi jujur, gue bingung banget. Gue suka banyak hal. Kadang pengen fokus di bidang desain, kadang pengen serius olahraga, kadang kepikiran buka usaha kecil-kecilan. Gue takut kalau milih satu, pilihan lain malah hilang—dan ternyata gue salah pilih.',
    color: 'cyan',
  },
  {
    id: 'scene-3-lintang-jendela-pikiran',
    name: 'Lintang — Kebanyakan Buka Jendela',
    category: 'Dialog Pemain',
    character: 'Lintang',
    description:
      '(Berhenti memutar Rubik, menoleh ke M Galih) Otak lu kebanyakan buka jendela pikiran sekaligus, Mad. Yang satu nyetel lagu galau, yang satu nyetel tutorial masak, makanya macet sendiri.',
    color: 'cyan',
  },
  {
    id: 'scene-3-jahran-takut-hilang-senang',
    name: 'Jahran — Takut Kehilangan Kesenangan',
    category: 'Dialog Pemain',
    character: 'Jahran',
    description:
      '(Mengangguk pelan, ikut jujur) Gue juga kadang ragu, Lih. Gue suka banget musik, tapi takut kalau nanti dijadiin kerjaan utama, gue malah kehilangan kesenangannya.',
    color: 'cyan',
  },
  {
    id: 'scene-3-alifhia-arah-pertama',
    name: 'Alifhia — Cukup Tahu Arah Pertama',
    category: 'Dialog Pemain',
    character: 'Alifhia',
    description:
      '(Tersenyum hangat) Gue juga belum tahu persis kerja di bidang apa nanti. Yang gue tahu, gue seneng kerja yang ketemu dan bantu banyak orang. Nggak semua orang harus punya peta lengkap dari awal, Lih—kadang cukup tahu arah pertama.',
    color: 'cyan',
  },
  {
    id: 'scene-3-perahu-kertas',
    name: 'Perahu Kertas — Maudy Ayunda',
    category: 'Lagu',
    audioInfo:
      'Perahu Kertas oleh Maudy Ayunda (Crossfade Pre-Chorus hingga selesai Reff pertama, durasi ± 45 detik).',
    description:
      'M Galih, Jahran, dan Alifhia melakukan lipsync penuh keyakinan tentang keberanian melajukan mimpi dan percaya pada proses diri sendiri. Alqe dan Lintang menyimak sambil memberi gestur dukungan.',
    color: 'purple',
  },
  {
    id: 'scene-3-underscoring-akustik-hangat',
    name: 'Underscoring Akustik Hangat',
    category: 'Background Music',
    audioInfo: 'Petikan gitar akustik ringan.',
    description:
      'Musik Perahu Kertas memudar menjadi petikan gitar akustik ringan mengiringi dialog Lintang, Alqe, M Galih, Alifhia, dan Jahran.',
    color: 'light-green',
    allowOverlay: true,
    stopButtonOnly: true,
    hasVolumeControl: true,
  },
  {
    id: 'scene-3-lintang-lihat-rubik',
    name: 'Lintang — Lihat Rubik Ini',
    category: 'Dialog Pemain',
    character: 'Lintang',
    description:
      '(Mengangkat kubus Rubik-nya yang sudah tersusun rapi) Lihat Rubik ini. Nggak pernah langsung jadi dalam satu kali putar. Harus dicoba geser satu sisi dulu—kalau salah, tinggal putar balik dan evaluasi.',
    color: 'cyan',
  },
  {
    id: 'scene-3-alqe-coba-dulu-aja',
    name: 'Alqe — Coba Dulu Aja!',
    category: 'Dialog Pemain',
    character: 'Alqe',
    description:
      '(Langsung menyahut gaya) Nah! Coba dulu aja! Kalau nggak cocok, tinggal evaluasi!',
    color: 'cyan',
  },
  {
    id: 'scene-3-lintang-tumben-bener',
    name: 'Lintang — Tumben Kalimat Lu Bener',
    category: 'Dialog Pemain',
    character: 'Lintang',
    description: '(Wajah datar/deadpan) Tumben kalimat lu bener, Qe.',
    color: 'cyan',
  },
  {
    id: 'scene-3-alqe-jangan-pulpen',
    name: 'Alqe — Jangan Pulpen Kesayangan',
    category: 'Dialog Pemain',
    character: 'Alqe',
    description: 'Ilmu boleh minjem, asal jangan pulpen kesayangan.',
    color: 'cyan',
  },
  {
    id: 'scene-3-lintang-pulpen-nolak',
    name: 'Lintang — Pulpen Gue Juga Nolak',
    category: 'Dialog Pemain',
    character: 'Lintang',
    description:
      'Pulpen gue juga nolak kalau lu yang pegang. (Semua tertawa lepas.)',
    color: 'cyan',
  },
  {
    id: 'scene-3-galih-proyek-desain',
    name: 'M Galih — Fokus Proyek Desain',
    category: 'Dialog Pemain',
    character: 'M Galih',
    description:
      '(Berdiri mantap) Oke, fix! Minggu ini gue fokus nyoba satu hal dulu—ikut proyek desain bareng teman-teman. Nggak cuma dipikirin di kepala doang.',
    color: 'cyan',
  },
  {
    id: 'scene-3-alqe-jadwal-rencana-hidup',
    name: 'Alqe — Jadwal Rencana Hidup',
    category: 'Dialog Pemain',
    character: 'Alqe',
    description: 'Gue juga malem ini langsung bikin jadwal rencana hidup!',
    color: 'cyan',
  },
  {
    id: 'scene-3-alifhia-malem-ini-beneran',
    name: 'Alifhia — Malem Ini Beneran?',
    category: 'Dialog Pemain',
    character: 'Alifhia',
    description: 'Malem ini beneran?',
    color: 'cyan',
  },
  {
    id: 'scene-3-alqe-iya',
    name: 'Alqe — Iya!',
    category: 'Dialog Pemain',
    character: 'Alqe',
    description: 'Iya!',
    color: 'cyan',
  },
  {
    id: 'scene-3-jahran-judul-halaman',
    name: 'Jahran — Jangan Judul Halaman Doang',
    category: 'Dialog Pemain',
    character: 'Jahran',
    description:
      'Janji jangan cuma bikin judul halamannya doang di buku tulis, Qe!',
    color: 'cyan',
  },
  {
    id: 'scene-3-alqe-tahu-kebiasaan',
    name: 'Alqe — Kok Tahu Kebiasaan Gue?!',
    category: 'Dialog Pemain',
    character: 'Alqe',
    description: '(Kaget menunjuk Jahran) Kok kalian tahu kebiasaan gue?!',
    color: 'cyan',
  },
  {
    id: 'scene-3-laskar-pelangi',
    name: 'Laskar Pelangi — Nidji',
    category: 'Lagu',
    audioInfo:
      'Laskar Pelangi oleh Nidji (Bagian Reff penuh pertama hingga akhir bait Reff, durasi ± 50 detik).',
    description:
      'Kelima pemain Scene 3 melakukan lipsync penuh energi. Di pertengahan lagu, seluruh pemain Scene 1 dan Scene 2 masuk dari sisi kiri dan kanan panggung membentuk formasi setengah lingkaran besar.',
    color: 'green',
  },
  {
    id: 'scene-3-underscoring-piano-emosional',
    name: 'Underscoring Piano Emosional',
    category: 'Background Music',
    audioInfo: 'Iringan piano lembut.',
    description:
      'Musik Laskar Pelangi mengecil menjadi iringan piano lembut saat lampu sorot mengarah ke Andra.',
    color: 'white',
    allowOverlay: true,
    stopButtonOnly: true,
    hasVolumeControl: true,
  },
  {
    id: 'scene-3-andra-narator',
    name: 'Andra — Narator Penutup',
    category: 'Dialog Pemain',
    character: 'Andra',
    description:
      'Andra (Narator) menutup Adegan 3 sebelum lampu panggung menyala penuh menuju Adegan 4 — We Are Not Alone (Finale):\n"Ada yang mengejar kesempurnaan, ada yang sibuk membandingkan diri, dan ada yang masih mencari arah. Perjalanan mereka berbeda, tetapi semuanya sedang belajar menerima diri sendiri. Menemukan jati diri bukan perlombaan—tidak ada yang harus paling cepat punya jawaban. Kita boleh berubah, boleh mencoba lagi, dan boleh berjalan bersama."',
    color: 'indigo',
    dialogue: {
      title: 'Andra — Narator Penutup Scene 3',
      character: 'Andra (Narator)',
      delivery: 'Suara hangat, penuh penekanan di bawah sorotan lampu:',
      line: '"Ada yang mengejar kesempurnaan, ada yang sibuk membandingkan diri, dan ada yang masih mencari arah. Perjalanan mereka berbeda, tetapi semuanya sedang belajar menerima diri sendiri. Menemukan jati diri bukan perlombaan—tidak ada yang harus paling cepat punya jawaban. Kita boleh berubah, boleh mencoba lagi, dan boleh berjalan bersama."',
    },
  },
]

const SCENE_4_CUES: SceneCueSeed[] = [
  {
    id: 'scene-4-underscoring-piano-hangat',
    name: 'Underscoring Piano Hangat & Inspiratif',
    category: 'Background Music',
    audioInfo: 'Iringan piano lembut hangat dan inspiratif.',
    description:
      'Melanjutkan iringan piano lembut setelah narasi penutup Scene 3 dari Andra. Lampu panggung menyala terang dan hangat dengan formasi 15 pemain setengah lingkaran besar.',
    color: 'white',
    allowOverlay: true,
    stopButtonOnly: true,
    hasVolumeControl: true,
  },
  {
    id: 'scene-4-salsa-nyusun-ulang',
    name: 'Salsa — Nyusun Ulang Rencana',
    category: 'Dialog Pemain',
    character: 'Salsa',
    description:
      '(Menoleh ke arah Dadan dan Galih dengan senyum lega) Jadi, ternyata nggak cuma gue yang masih nyusun ulang rencana masa depan.',
    color: 'cyan',
  },
  {
    id: 'scene-4-dadan-langkah-pertama',
    name: 'Dadan — Langkah Pertama Minggu Depan',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description: 'Jelas. Gue aja baru mau mulai langkah pertama minggu depan.',
    color: 'cyan',
  },
  {
    id: 'scene-4-galih-bingung-keroyokan',
    name: 'Galih — Bingungnya Keroyokan',
    category: 'Dialog Pemain',
    character: 'M Galih',
    description:
      '(Mengangkat tangan) Gue ikut daftar. Ternyata bingungnya keroyokan.',
    color: 'cyan',
  },
  {
    id: 'scene-4-ikbal-grup-whatsapp',
    name: 'Ikbal — Bikin Grup WhatsApp Baru',
    category: 'Dialog Pemain',
    character: 'Ikbal',
    description:
      '(Logat Betawi santai) Wah, cocok. Kita bikin grup WhatsApp baru aja khusus kalian bertiga.',
    color: 'cyan',
  },
  {
    id: 'scene-4-ghaizan-nama-grupnya',
    name: 'Ghaizan — Nama Grupnya Apa?',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description: 'Nama grupnya apa?',
    color: 'cyan',
  },
  {
    id: 'scene-4-bintang-generasi-emas',
    name: 'Bintang — Generasi Emas 2035',
    category: 'Dialog Pemain',
    character: 'Bintang',
    description:
      '(Wajah polos/deadpan, jeda 0,5 detik) "Generasi Emas 2035." Biar kalau ditanya orang tua abis lulus mau jadi apa, tinggal jawab: "Sabar Ma, lagi proses menuju keemasan."',
    color: 'cyan',
  },
  {
    id: 'scene-4-asri-generasi-cemas',
    name: 'Asri — Generasi Cemas',
    category: 'Dialog Pemain',
    character: 'Asri',
    description:
      '(Menyahut datar) Masalahnya sekarang baru 2026—yang kelihatan baru generasi cemas-nya doang! (Semua pemain tertawa lepas.)',
    color: 'cyan',
  },
  {
    id: 'scene-4-maryana-nggak-harus-sempurna',
    name: 'Maryana — Nggak Harus Sempurna',
    category: 'Dialog Pemain',
    character: 'Maryana',
    description:
      'Yang penting sekarang kita sadar, nggak harus sempurna buat mulai melangkah.',
    color: 'cyan',
  },
  {
    id: 'scene-4-auny-punya-waktunya',
    name: 'Auny — Punya Waktu Masing-Masing',
    category: 'Dialog Pemain',
    character: 'Auny',
    description: 'Setiap orang punya waktunya masing-masing.',
    color: 'cyan',
  },
  {
    id: 'scene-4-fahmi-nggak-harus-jago',
    name: 'Fahmi — Nggak Harus Jago Hal Sama',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Nggak harus jago di hal yang sama.',
    color: 'cyan',
  },
  {
    id: 'scene-4-jahran-mimpi-berbeda',
    name: 'Jahran — Mimpi yang Berbeda',
    category: 'Dialog Pemain',
    character: 'Jahran',
    description: 'Boleh punya mimpi yang berbeda.',
    color: 'cyan',
  },
  {
    id: 'scene-4-lintang-langkah-kecil',
    name: 'Lintang — Langkah Paling Kecil',
    category: 'Dialog Pemain',
    character: 'Lintang',
    description: 'Boleh mulai dari langkah paling kecil.',
    color: 'cyan',
  },
  {
    id: 'scene-4-alifhia-berubah-arah',
    name: 'Alifhia — Boleh Berubah Arah',
    category: 'Dialog Pemain',
    character: 'Alifhia',
    description: 'Boleh berubah arah setelah mencoba.',
    color: 'cyan',
  },
  {
    id: 'scene-4-rehan-nggak-sendirian',
    name: 'Rehan — Nggak Harus Sendirian',
    category: 'Dialog Pemain',
    character: 'Rehan',
    description: 'Dan nggak harus ngejalanin semuanya sendirian.',
    color: 'cyan',
  },
  {
    id: 'scene-4-alqe-saling-ngingetin',
    name: 'Alqe — Teman Saling Ngingetin',
    category: 'Dialog Pemain',
    character: 'Alqe',
    description: 'Karena kita punya teman yang selalu saling ngingetin!',
    color: 'cyan',
  },
  {
    id: 'scene-4-ikbal-foto-kucing',
    name: 'Ikbal — Jangan Salah Kirim Foto Kucing',
    category: 'Dialog Pemain',
    character: 'Ikbal',
    description:
      '(Menunjuk Bintang dengan ekspresi serius dibuat-buat) Betul! Saling dukung, saling jaga, dan saling ngingetin—terutama ngingetin Bintang biar nggak salah kirim foto kucing lagi ke wali kelas!',
    color: 'cyan',
  },
  {
    id: 'scene-4-bintang-gue-lagi',
    name: 'Bintang — Kok Gue Lagi yang Kena?!',
    category: 'Dialog Pemain',
    character: 'Bintang',
    description: '(Kaget menunjuk diri sendiri) Lah, kok gue lagi yang kena?!',
    color: 'cyan',
  },
  {
    id: 'scene-4-ghaizan-tukang-tambal-ban',
    name: 'Ghaizan — Panen Rezeki Tambal Ban',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      '(Menyeletuk cepat) Minimal lebih mending daripada Fahmi—latihan bola doang, yang panen rezeki malah tukang tambal ban!',
    color: 'cyan',
  },
  {
    id: 'scene-4-fahmi-roda-umkm',
    name: 'Fahmi — Menggerakkan Roda UMKM',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      '(Wajah datar/deadpan, jeda 0,5 detik) Heh, itu namanya kontribusi nyata menggerakkan roda UMKM sekitar sekolah! (Seluruh pemain tertawa hangat. Alqe melangkah ke depan penuh penghayatan.)',
    color: 'cyan',
  },
  {
    id: 'scene-4-alqe-ujung-senja',
    name: 'Alqe — Di Ujung Senja',
    category: 'Dialog Pemain',
    character: 'Alqe',
    description: '(Suara berat) Di ujung senja perjalanan kita hari ini...',
    color: 'cyan',
  },
  {
    id: 'scene-4-rehan-tutup-bareng',
    name: 'Rehan — Tutup Bareng-Bareng!',
    category: 'Dialog Pemain',
    character: 'Rehan',
    description:
      '(Langsung memotong cepat sebelum Alqe melanjutkan) Sebelum Alqe buka pidato tiga jam, mending kita tutup bareng-bareng! (Semua pemain tertawa singkat, lalu mengambil sikap siap menghadap penonton.)',
    color: 'cyan',
  },
  {
    id: 'scene-4-semua-tagline',
    name: 'Semua Pemain — Tagline Finale',
    category: 'Dialog Pemain',
    character: 'Semua Pemain',
    description:
      'Seluruh 15 pemain mengucapkan serempak dengan lantang dan penuh semangat:\n"WE ARE NOT PERFECT, BUT WE ARE UNIQUE!"',
    color: 'blue',
    dialogue: {
      title: 'Semua Pemain — Tagline Penutup',
      character: 'Semua Pemain (15 Orang)',
      delivery: 'Serempak, lantang, penuh semangat menghadap penonton:',
      line: '"WE ARE NOT PERFECT, BUT WE ARE UNIQUE!"',
    },
  },
  {
    id: 'scene-4-harta-berharga',
    name: 'Harta Berharga — Bunga Citra Lestari',
    category: 'Lagu',
    audioInfo:
      'Harta Berharga oleh Bunga Citra Lestari (Awal Verse 1 hingga selesai Reff penuh + fade-out, durasi ± 2 menit).',
    description:
      'Lagu finale saat seluruh pemain + Andra melakukan lipsync haru, membungkuk hormat bersama (Curtain Call), dan prosesi penyerahan 26 bunga (+ 1 cadangan) kepada Kepala Sekolah/Wakil Kepala Sekolah, orang tua/wali, serta kru di balik layar hingga musik selesai.',
    color: 'pink',
  },
]

function createSceneSounds(
  sceneName: string,
  sceneFolder: string,
  cues: SceneCueSeed[],
  disableMissingFiles = false,
  availableFiles?: Set<string>,
): SoundItem[] {
  return cues.map((cue) => {
    const isFileMissing =
      !cue.fileName || (availableFiles ? !availableFiles.has(cue.fileName) : false)

    return {
      id: cue.id,
      name: cue.name,
      category: cue.category,
      character: cue.character,
      audioInfo: cue.audioInfo,
      description: cue.description,
      audioPath: cue.fileName ? resolveAudioPath(sceneFolder, cue.fileName) : undefined,
      fileName: cue.fileName,
      scene: sceneName,
      color: cue.color,
      hexColor: COLOR_MAP[cue.color],
      dialogue: cue.dialogue,
      allowOverlay: cue.allowOverlay,
      stopButtonOnly: cue.stopButtonOnly,
      hasVolumeControl: cue.hasVolumeControl,
      disabled: cue.disabled ?? (disableMissingFiles && isFileMissing),
    }
  })
}

const SCENE_1_AVAILABLE_FILES = new Set([
  'Bintang foto kucing.mp3',
  'Bintang makan makan.mp3',
  'Bintang negur.mp3',
  'bintang-daftar-pustaka.mp3',
  'bintang-zona.mp3',
  'comedy-background.mp3',
  'comedy-background2.mp3',
  'evaluasi-hindia.mp3',
  'Ikbal callback es teh.mp3',
  'Ikbal kalau kalah.mp3',
  'Ikbal kucing.mp3',
  'Ikbal nanya.mp3',
  'ikbal nyeletuk.mp3',
  'Ikbal plot twist.mp3',
  'ikbal-jalur-langit.mp3',
  'ikbal-satset.mp3',
  'ikbal-secara-batin.mp3',
  'klik-hp.mp3',
  'Maryana antusias.mp3',
  'Maryana bayar sendiri.mp3',
  'Maryana capek.mp3',
  'Maryana maaf.mp3',
  'Maryana terkejut.mp3',
  'maryana-geser-gelas.mp3',
  'maryana-menatap-gelas.mp3',
  'opening-sfx.mp3',
  'reality-club.mp3',
  'record-scratch.mp3',
  'Rehan heran.mp3',
  'Rehan menghentikan pertengkaran.mp3',
  'Rehan tetap di rayakan.mp3',
  'rehan-nulis.mp3',
  'tujuh-belas-tulus.mp3',
  'ikbal-wajah.mp3',
  'ikbal-rawan.mp3',
  'maryana-kalah-sebelum-bertanding.mp3',
  'cymbal-stop.mp3',
  'runtuh-feby-putri.mp3',
  'tutur-batin-yura-yunita.mp3',
  'Salsa folder sampah.mp3',
  'Salsa hapus berkas.mp3',
  'Salsa lomba.mp3',
  'Salsa malu.mp3',
  'Salsa Tidak juara.mp3',
  'Salsa-takut-gagal.mp3',
])
export const SCENES: SceneConfig[] = [
  {
    id: 'scene-1',
    name: 'Scene 1',
    subtitle: 'The Perfect Image',
    folder: 'scene-1',
    description: 'Panel kontrol audio & dialog — Scene 1: The Perfect Image',
    sounds: createSceneSounds(
      'Scene 1',
      'scene-1',
      SCENE_1_CUES,
      true,
      SCENE_1_AVAILABLE_FILES,
    ),
  },
  {
    id: 'scene-2',
    name: 'Scene 2',
    subtitle: 'Lost in Comparison',
    folder: 'scene-2',
    description: 'Panel kontrol audio & dialog — Scene 2: Lost in Comparison',
    sounds: createSceneSounds('Scene 2', 'scene-2', SCENE_2_CUES, true),
  },
  {
    id: 'scene-3',
    name: 'Scene 3',
    subtitle: 'Finding My Way',
    folder: 'scene-3',
    description: 'Panel kontrol audio & dialog — Scene 3: Finding My Way',
    sounds: createSceneSounds('Scene 3', 'scene-3', SCENE_3_CUES, true),
  },
  {
    id: 'scene-4',
    name: 'Scene 4',
    subtitle: 'We Are Not Alone',
    folder: 'scene-4',
    description: 'Panel kontrol audio & dialog — Scene 4: We Are Not Alone (Finale)',
    sounds: createSceneSounds('Scene 4', 'scene-4', SCENE_4_CUES, true),
  },
]

export const GLOBAL_SFX_FOLDER = 'sfx'

export const GLOBAL_SFX: SoundItem[] = [
  {
    id: 'global-sfx-boom',
    name: 'boom',
    category: 'Sound Effect',
    audioInfo: 'Efek suara boom (boom.mp3).',
    description: 'Efek suara boom yang selalu tersedia di semua Scene.',
    audioPath: resolveAudioPath(GLOBAL_SFX_FOLDER, 'boom.mp3'),
    fileName: 'boom.mp3',
    scene: 'Sound Effect (Semua Scene)',
    color: 'red',
    hexColor: COLOR_MAP.red,
    channel: 'sfx',
    stopButtonOnly: true,
    retriggerOnPress: true,
  },
  ...Array.from({ length: 5 }, (_, index) => {
    const number = index + 1
    const fileName = `sfx${number}.mp3`
    const color = COLOR_ROTATION[(index + 2) % COLOR_ROTATION.length]

    return {
      id: `global-sfx-${number}`,
      name: `SFX ${number}`,
      category: 'Sound Effect',
      audioInfo: `Efek suara global #${number} (${fileName}).`,
      description: `Tombol Sound Effect cepat yang selalu tersedia di semua Scene. Masukkan file MP3 ke public/sounds/${GLOBAL_SFX_FOLDER}/${fileName}.`,
      audioPath: resolveAudioPath(GLOBAL_SFX_FOLDER, fileName),
      fileName,
      scene: 'Sound Effect (Semua Scene)',
      color,
      hexColor: COLOR_MAP[color],
      channel: 'sfx' as const,
      stopButtonOnly: true,
      retriggerOnPress: true,
    }
  }),
]
