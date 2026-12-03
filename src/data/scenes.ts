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
    fileName: 'maryana-menatap-gelas.aac',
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
    fileName: 'bintang-zona.mp4',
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
    fileName: 'maryana-geser-gelas.aac',
  },
  {
    id: 'scene-1-ikbal-satset',
    name: 'Ikbal — Sat-Set',
    category: 'Dialog Pemain',
    character: 'Ikbal',
    description:
    'Udah dong. Gue kan tipe sat-set.',
    color: 'cyan',
    fileName: 'ikbal-satset.mp4',
  },
  {
    id: 'scene-1-menulis',
    name: 'Rehan — Menulis',
    category: 'Dialog Pemain',
    character: 'Rehan',
    description:
    '(Berhenti menulis di papan, menoleh antusias) Serius lu udah kelar? Bagian lu yang analisis bab dua, kan?',
    color: 'cyan',
    fileName: 'rehan-nulis.mp4',
  },
  {
  id: 'scene-1-ikbal-batin',
  name: 'Ikbal — Secara Batin',
  category: 'Dialog Pemain',
  character: 'Ikbal',
  description:
    '(Mengangguk yakin, jeda 0,5 detik) Secara batin udah kelar, Han. Semua materinya udah tersusun rapi di kepala gue. Kendalanya cuma teknis: pulpen gue masih disegel dari pabrik.',
  color: 'cyan',
  fileName: 'ikbal-secara-batin.mp4',
},
{
  id: 'scene-1-bintang-daftar-pustaka',
  name: 'Bintang — Daftar Pustaka',
  category: 'Dialog Pemain',
  character: 'Bintang',
  description:
    '(Menunjuk Ikbal) Itu mah belum mulai, Bal! Mending gue—bagian penutup udah kelar sampai daftar pustaka. Isinya tiga sumber: satu dari buku paket, satu dari artikel blog, satu lagi karangan bebas sambil berdoa guru nggak baca sampai halaman terakhir.',
  color: 'cyan',
  fileName: 'bintang-daftar-pustaka.mp4',
},
{
  id: 'scene-1-ikbal-jalur-langit',
  name: 'Ikbal — Jalur Langit',
  category: 'Dialog Pemain',
  character: 'Ikbal',
  description:
    '(Menepuk bahu Bintang) Nah, itu dia! Usaha jalur langit, koreksi jalur pasrah.',
  color: 'cyan',
  fileName: 'ikbal-jalur-langit.mp4',
},
  {
    id: 'scene-1-piano-suspense',
    name: 'Piano Suspense',
    category: 'Sound Effect + Background Music',
    audioInfo: 'Klik layar HP dan piano tunggal yang sunyi.',
    description:
      'Salsa mengunci ponselnya sebelum menyampaikan pengumuman seleksi lomba.',
    fileName: 'piano-suspense.mp3',
    color: 'indigo',
  },
  {
    id: 'scene-1-salsa-pengumuman-lomba',
    name: 'Salsa — Pengumuman Lomba',
    category: 'Dialog Pemain',
    character: 'Salsa',
    description:
      'Salsa berbicara dengan suara pelan dan datar setelah mengunci ponselnya:\n"Pengumuman seleksi lomba karya tulis tingkat provinsi barusan keluar."',
    color: 'pink',
    dialogue: {
      title: 'Salsa — Pengumuman Lomba',
      character: 'Salsa',
      delivery: 'Salsa berbicara dengan suara pelan dan datar:',
      line: '"Pengumuman seleksi lomba karya tulis tingkat provinsi barusan keluar."',
    },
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
  },
  {
    id: 'scene-1-tutur-batin-yura-yunita',
    name: 'Tutur Batin — Yura Yunita',
    category: 'Lagu + Background Music',
    audioInfo: 'Tutur Batin oleh Yura Yunita dengan pengiring musik tegang.',
    description:
      'Lagu ketika konflik antara Salsa dan Maryana memuncak. Keduanya melakukan lipsync dengan ekspresi emosional.',
    fileName: 'tutur-batin-yura-yunita.mp3',
    color: 'red',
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
      'Rehan berbicara tegas tetapi suaranya bergetar untuk melerai Salsa dan Maryana:\n"Cukup! Kalian berdua berhenti nyalahin diri sendiri kayak gitu!"',
    color: 'blue',
    dialogue: {
      title: 'Rehan — Menghentikan Pertengkaran',
      character: 'Rehan',
      delivery: 'Rehan berbicara tegas tetapi suaranya bergetar:',
      line: '"Cukup! Kalian berdua berhenti nyalahin diri sendiri kayak gitu!"',
    },
  },
  {
    id: 'scene-1-warm-background',
    name: 'Warm Background',
    category: 'Background Music',
    audioInfo: 'Piano dan petikan gitar hangat.',
    description:
      'Musik ketika Ikbal mulai mencairkan suasana dengan humor, Bintang ikut bercerita, dan ketegangan mulai menghilang.',
    fileName: 'warm-background.mp3',
    color: 'green',
  },
  {
    id: 'scene-1-tujuh-belas-tulus',
    name: 'Tujuh Belas — Tulus',
    category: 'Lagu',
    audioInfo: 'Tujuh Belas oleh Tulus.',
    description:
      'Lagu penutup ketika Salsa, Maryana, Rehan, Ikbal, dan Bintang berdiri membentuk setengah lingkaran dan melakukan lipsync bersama.',
    fileName: 'tujuh-belas-tulus.mp3',
    color: 'cyan',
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
    fileName: 'gojin_jajanan.mp4',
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
    fileName: 'gojin-mii lu gak pake lensa lagi 1.mp4',
  },
  {
    id: 'scene-2-fahmi-cacing-demo',
    name: 'Fahmi — Cacing Demo',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Lah, gue kira lu udah kelar. Lagian abis lari, cacing di perut gue udah demo minta jatah.',
    color: 'cyan',
  },
  {
    id: 'scene-2-ghaizan-bintang-tamu',
    name: 'Ghaizan — Bintang Tamu',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      'Lu kesini mau jadi bintang tamu apa mau ngabisin aset warung ibu kantin?!',
    color: 'cyan',
    fileName: 'gojin-lu kesini mau jadi bintang tamu 2.mp4',
  },
  {
    id: 'scene-2-fahmi-multitalenta',
    name: 'Fahmi — Multitalenta',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Dua-duanya. Multitalenta. (Fahmi duduk santai dan mengambil satu gorengan lagi.)',
    color: 'cyan',
  },
  {
    id: 'scene-2-auny-gorengan-beli-berapa',
    name: 'Auny — Beli Berapa Gorengan',
    category: 'Dialog Pemain',
    character: 'Auny',
    description:
      'Itu gorengan lu beli berapa sih, Mi, dari tadi ngambil terus?',
    color: 'cyan',
  },
  {
    id: 'scene-2-fahmi-beli-dua',
    name: 'Fahmi — Beli Dua',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Beli dua.',
    color: 'cyan',
  },
  {
    id: 'scene-2-asri-tangan-kiri',
    name: 'Asri — Tangan Kiri',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Terus yang di tangan kiri lu itu apaan?',
    color: 'cyan',
    fileName: 'Bunga 1.m4a.mp4',
  },
  {
    id: 'scene-2-fahmi-bonus-semesta',
    name: 'Fahmi — Bonus Dari Semesta',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      '(Jeda 0,5 detik) Bonus dari semesta. Tadi pas gue ambil, ibu kantinnya kebetulan lagi nengok ke belakang.',
    color: 'cyan',
  },
  {
    id: 'scene-2-asri-kriminal-ringan',
    name: 'Asri — Tindak Kriminal Ringan',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Itu bukan bonus semesta, Mi, itu tindak kriminal ringan.',
    color: 'cyan',
    fileName: 'Bunga 2.m4a.mp4',
  },
  {
    id: 'scene-2-dadan-hidup-enak',
    name: 'Dadan — Hidup Lu Enak',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description:
      'Hidup lu enak banget, ya. Gue dari tadi malah kepikiran sesuatu. (Mengambil satu gorengan dari piring.)',
    color: 'cyan',
    fileName: 'dadan-hidup lu enak yah 1.ogg',
  },
  {
    id: 'scene-2-fahmi-bakwan-anget',
    name: 'Fahmi — Bakwan Anget',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      '(Menyodorkan piring) Nih, obat paling ampuh buat yang kebanyakan lihat pencapaian orang: bakwan anget. Kolesterol naik, tapi overthinking turun.',
    color: 'cyan',
  },
  {
    id: 'scene-2-dadan-makasih-mi',
    name: 'Dadan — Makasih Mi',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description:
      'Makasih, Mi. Di saat orang lain lagi upgrade skill, minimal gue upgrade asam lambung. Bukan itu maksud gue.',
    color: 'cyan',
    fileName: 'dadan- makasih mi 2.ogg',
  },
  {
    id: 'scene-2-ghaizan-emang-bukan-itu',
    name: 'Ghaizan — Emang Bukan Itu',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      'Nah, kalau udah bilang bukan itu, berarti emang bukan itu.',
    color: 'cyan',
    fileName: 'gojin-nah kalau udah bilang iitu 3.mp4',
  },
  {
    id: 'scene-2-asri-selesai-ngomong',
    name: 'Asri — Selesai Ngomong Dulu',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Zan, bisa nggak kasih orang selesai ngomong dulu?',
    color: 'cyan',
    fileName: 'Bunga 3.m4a.mp4',
  },
  {
    id: 'scene-2-ghaizan-panggung-milikmu',
    name: 'Ghaizan — Panggung Milikmu',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description: 'Bisa. Silakan, panggung milikmu.',
    color: 'cyan',
    fileName: 'gojin-bisa silahkan 4.mp4',
  },
  {
    id: 'scene-2-dadan-ngerasa-ketinggalan',
    name: 'Dadan — Ngerasa Ketinggalan',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description:
      'Gue lihat teman-teman lain udah punya pencapaian. Ada yang menang lomba, keterima kampus, ikut pelatihan. Gue jadi ngerasa ketinggalan.',
    color: 'cyan',
    fileName: 'dadan-Gue lihat teman-teman lain udah punya pencapaian 3.ogg',
  },
  {
    id: 'scene-2-auny-batal-upload',
    name: 'Auny — Batal Upload Gambar',
    category: 'Dialog Pemain',
    character: 'Auny',
    description:
      'Gue paham. Kemarin gue mau upload gambar, tapi pas lihat karya orang lain, gue batal. Bagus-bagus banget. Tiba-tiba gambar gue sendiri kelihatan biasa aja.',
    color: 'cyan',
  },
  {
    id: 'scene-2-fahmi-gambar-bagus',
    name: 'Fahmi — Gambar Lu Bagus',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Padahal gambar lu bagus, Ny.',
    color: 'cyan',
  },
  {
    id: 'scene-2-auny-menurut-lu',
    name: 'Auny — Menurut Lu',
    category: 'Dialog Pemain',
    character: 'Auny',
    description: 'Menurut lu.',
    color: 'cyan',
  },
  {
    id: 'scene-2-fahmi-acc-tukang-parkir',
    name: 'Fahmi — ACC Tukang Parkir',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Iya, menurut gue. Masa harus nunggu di-acc tukang parkir dulu baru lu percaya?',
    color: 'cyan',
  },
  {
    id: 'scene-2-asri-penghapus-papan',
    name: 'Asri — Penghapus Papan Tulis',
    category: 'Dialog Pemain',
    character: 'Asri',
    description:
      'Kalau menurut gue juga bagus. Gue aja kemarin nyoba gambar muka Ghaizan, hasilnya bukan mirip manusia—malah mirip penghapus papan tulis dikasih alis.',
    color: 'cyan',
    fileName: 'Bunga 4.m4a.mp4',
  },
  {
    id: 'scene-2-ghaizan-penghapus-papan',
    name: 'Ghaizan — Penghapus Papan Tulis',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      '(Menoleh cepat, ekspresi tersinggung) Heh, penghapus papan tulis minimal berjasa mencerdaskan bangsa! Muka gue dosanya apa?!',
    color: 'cyan',
    fileName: 'gojin-penghapus papan tulis.mp4',
  },
  {
    id: 'scene-2-asri-diem-lu',
    name: 'Asri — Diem Lu',
    category: 'Dialog Pemain',
    character: 'Asri',
    description:
      '(Melempar gumpalan tisu ke arah Ghaizan) Diem lu! (Auny tertawa.)',
    color: 'cyan',
    fileName: 'Bunga 5.m4a.mp4',
  },
  {
    id: 'scene-2-fahmi-pemain-futsal',
    name: 'Fahmi — Pemain Futsal Sebelah',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Gue juga sering dibandingin sama pemain futsal sebelah. Katanya gue harusnya bisa main secepet mereka.',
    color: 'cyan',
  },
  {
    id: 'scene-2-ghaizan-ya-latihan-mi',
    name: 'Ghaizan — Ya Latihan, Mi',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description: 'Ya latihan, Mi.',
    color: 'cyan',
    fileName: 'gojin-ya latihan mi.mp4',
  },
  {
    id: 'scene-2-fahmi-tendangan-melengkung',
    name: 'Fahmi — Tendangan Melengkung',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Gue latihan, kok! Kemarin gue nyoba niru tendangan melengkung ala pemain pro.',
    color: 'cyan',
  },
  {
    id: 'scene-2-asri-terus',
    name: 'Asri — Terus?',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Terus?',
    color: 'cyan',
    fileName: 'Bunga 6.m4a.mp4',
  },
  {
    id: 'scene-2-fahmi-bengkel-tambal-ban',
    name: 'Fahmi — Bengkel Tambal Ban',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Bolanya beneran melengkung indah... lurus masuk ke bengkel tambal ban seberang lapangan, tepat mendarat di ember air cek bocor!',
    color: 'cyan',
  },
  {
    id: 'scene-2-ghaizan-abang-tambal-ban',
    name: 'Ghaizan — Abang Tambal Ban',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      'Pantesan abang tambal bannya keluar bawa kunci inggris! Dia kira bola lu mau sekalian nambal ban dalem.',
    color: 'cyan',
    fileName: 'gojin-pantesan abang tambal ban.mp4',
  },
  {
    id: 'scene-2-fahmi-balik-bolanya',
    name: 'Fahmi — Balik Kok Bolanya',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Balik, kok bolanya. Cuma lewat tukang tambal ban.',
    color: 'cyan',
  },
  {
    id: 'scene-2-dadan-gampang-ngomongnya',
    name: 'Dadan — Kalian Gampang Ngomongnya',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description:
      'Kalian gampang ngomongnya. Gue tahu nggak seharusnya bandingin diri, tapi tiap buka media sosial, rasanya semua orang lebih maju.',
    color: 'cyan',
    fileName: 'dadan-Kalian gampang ngomongnya 4.ogg',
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
    fileName: 'Bunga 7.m4a.mp4',
  },
  {
    id: 'scene-2-ghaizan-upload-sertifikat',
    name: 'Ghaizan — Upload Sertifikat',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      'Betul. Orang upload sertifikat, bukan waktu dia salah isi formulir.',
    color: 'cyan',
    fileName: 'gojin-Betul. Orang upload sertifikat,.mp4',
  },
  {
    id: 'scene-2-fahmi-upload-gol',
    name: 'Fahmi — Orang Upload Gol',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Orang upload gol, bukan pas bolanya disita tukang tambal ban.',
    color: 'cyan',
  },
  {
    id: 'scene-2-asri-pengalaman-pribadi',
    name: 'Asri — Pengalaman Pribadi Lu',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Itu pengalaman pribadi lu, jangan dijadiin teori.',
    color: 'cyan',
    fileName: 'Bunga 8.m4a.mp4',
  },
  {
    id: 'scene-2-auny-punya-proses',
    name: 'Auny — Kita Juga Punya Proses',
    category: 'Dialog Pemain',
    character: 'Auny',
    description:
      'Kadang kita lihat satu pencapaian orang, terus langsung ngerasa diri sendiri nggak punya apa-apa. Padahal kita juga punya proses.',
    color: 'cyan',
  },
  {
    id: 'scene-2-dadan-belum-tahu-banggain',
    name: 'Dadan — Belum Tahu Dibanggain',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description:
      'Gue cuma belum tahu apa yang bisa gue banggain. (Asri meletakkan ponsel dan menghadap Dadan.)',
    color: 'cyan',
    fileName: 'dadan-Gue cuma belum tahu apa 5.ogg',
  },
  {
    id: 'scene-2-asri-fotoin-catatan',
    name: 'Asri — Fotoin Satu Buku',
    category: 'Dialog Pemain',
    character: 'Asri',
    description:
      'Dan, lu tuh kalau ada yang kesusahan selalu mau bantu. Kemarin gue ketinggalan catatan, lu yang fotoin satu buku penuh.',
    color: 'cyan',
    fileName: 'Bunga 9.m4a.mp4',
  },
  {
    id: 'scene-2-dadan-karena-maksa',
    name: 'Dadan — Karena Lu Maksa',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description: 'Itu karena lu maksa.',
    color: 'cyan',
    fileName: 'dadan-itu karena lu maksa 6.ogg',
  },
  {
    id: 'scene-2-asri-tetap-kirim',
    name: 'Asri — Tetap Aja Lu Kirim',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Tetap aja lu kirim.',
    color: 'cyan',
    fileName: 'Bunga 10.m4a.mp4',
  },
  {
    id: 'scene-2-ghaizan-miring-45-derajat',
    name: 'Ghaizan — Foto Miring 45 Derajat',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      'Iya, walaupun hasil fotonya miring 45 derajat semua—gue bacanya sampai harus miringin kepala kayak burung hantu.',
    color: 'cyan',
    fileName: 'gojin-walaupun hasil foto nya.mp4',
  },
  {
    id: 'scene-2-dadan-hp-miring',
    name: 'Dadan — HP Gue yang Miring',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description: 'HP gue yang miring!',
    color: 'cyan',
  },
  {
    id: 'scene-2-fahmi-hp-atau-hidup',
    name: 'Fahmi — HP atau Hidup Lu?',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'HP lu atau hidup lu?',
    color: 'cyan',
  },
  {
    id: 'scene-2-dadan-lagi-lurusin',
    name: 'Dadan — Lagi Gue Lurusin',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description:
      'Dua-duanya lagi gue lurusin! (Tawa kecil. Ketegangan mencair.)',
    color: 'cyan',
    fileName: 'dadan-dua duanya lagi gua lurusin 7.ogg',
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
  },
  {
    id: 'scene-2-fahmi-latihan-bola-lagi',
    name: 'Fahmi — Mau Latihan Bola Lagi',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Gue mau latihan bola lagi. Bukan buat ngalahin siapa-siapa. Gue emang suka main.',
    color: 'cyan',
  },
  {
    id: 'scene-2-ghaizan-jangan-depan-bengkel',
    name: 'Ghaizan — Jangan Depan Bengkel',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      'Bagus. Tapi jangan latihan di depan bengkel tambal ban lagi.',
    color: 'cyan',
    fileName: 'gojin-bagus tapi jangan latihan.mp4',
  },
  {
    id: 'scene-2-fahmi-belajar-pengalaman',
    name: 'Fahmi — Belajar Dari Pengalaman',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Lu pikir gue nggak belajar dari pengalaman?',
    color: 'cyan',
  },
  {
    id: 'scene-2-asri-besok-diulang',
    name: 'Asri — Besok Diulang Lagi',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Belajar, tapi besok diulang lagi.',
    color: 'cyan',
  },
  {
    id: 'scene-2-fahmi-konsisten',
    name: 'Fahmi — Itu Namanya Konsisten',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Itu namanya konsisten.',
    color: 'cyan',
  },
  {
    id: 'scene-2-auny-mau-upload-gambar',
    name: 'Auny — Mau Upload Gambar',
    category: 'Dialog Pemain',
    character: 'Auny',
    description:
      'Gue juga mau upload gambar gue. Nggak harus sempurna dulu.',
    color: 'cyan',
  },
  {
    id: 'scene-2-ghaizan-upload-tag-gue',
    name: 'Ghaizan — Kalau Udah Upload Tag',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description: 'Nah, kalau udah upload, tag gue.',
    color: 'cyan',
    fileName: 'gojin-nah kalau udah upload.mp4',
  },
  {
    id: 'scene-2-auny-buat-apa',
    name: 'Auny — Buat Apa?',
    category: 'Dialog Pemain',
    character: 'Auny',
    description: 'Buat apa?',
    color: 'cyan',
  },
  {
    id: 'scene-2-ghaizan-kasih-dukungan',
    name: 'Ghaizan — Biar Kasih Dukungan',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description: 'Biar gue bisa kasih dukungan.',
    color: 'cyan',
    fileName: 'gojin-biar gua kasih dukungan.mp4',
  },
  {
    id: 'scene-2-asri-atau-komentar',
    name: 'Asri — Atau Komentar?',
    category: 'Dialog Pemain',
    character: 'Asri',
    description: 'Atau komentar?',
    color: 'cyan',
  },
  {
    id: 'scene-2-ghaizan-tergantung-hasil',
    name: 'Ghaizan — Tergantung Hasilnya',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description:
      'Tergantung hasilnya—minimal gue komen "Keren, mirip penghapus!"',
    color: 'cyan',
    fileName: 'gojin-tergantung hasil nya sih.mp4',
  },
  {
    id: 'scene-2-auny-nggak-jadi-tag',
    name: 'Auny — Nggak Jadi Gue Tag',
    category: 'Dialog Pemain',
    character: 'Auny',
    description: 'Nggak jadi gue tag!',
    color: 'cyan',
  },
  {
    id: 'scene-2-dadan-ikut-kegiatan',
    name: 'Dadan — Ikut Kegiatan Diminati',
    category: 'Dialog Pemain',
    character: 'Dadan',
    description:
      'Gue mau coba ikut kegiatan yang gue minati. Daripada cuma lihat orang lain mulai.',
    color: 'cyan',
    fileName: 'dadan-Gue mau coba ikut kegiatan 8.ogg',
  },
  {
    id: 'scene-2-fahmi-mulai-dari-kecil',
    name: 'Fahmi — Mulai Dari yang Kecil',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Nah, gitu. Kita mulai dari yang kecil dulu.',
    color: 'cyan',
  },
  {
    id: 'scene-2-asri-ikut-senang',
    name: 'Asri — Ikut Senang Teman Berhasil',
    category: 'Dialog Pemain',
    character: 'Asri',
    description:
      'Dan jangan lupa, kalau teman berhasil, kita bisa ikut senang tanpa merasa diri kita jadi kurang.',
    color: 'cyan',
  },
  {
    id: 'scene-2-ghaizan-foto-dulu',
    name: 'Ghaizan — Sekarang Foto Dulu',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description: 'Setuju. Sekarang foto dulu. Mumpung semua masih lengkap.',
    color: 'cyan',
    fileName: 'gojin-setuju sekarang foto dulu.mp4',
  },
  {
    id: 'scene-2-fahmi-belum-siap',
    name: 'Fahmi — Belum Siap',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Tunggu, gue belum siap.',
    color: 'cyan',
  },
  {
    id: 'scene-2-asri-paling-siap-kamera',
    name: 'Asri — Paling Siap Urusan Kamera',
    category: 'Dialog Pemain',
    character: 'Asri',
    description:
      'Dari tadi lu paling siap kalau urusan kamera—sampai take orang lu tutupin.',
    color: 'cyan',
  },
  {
    id: 'scene-2-fahmi-pilih-sisi-terbaik',
    name: 'Fahmi — Pilih Sisi Terbaik',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Ini beda. Gue belum pilih sisi terbaik.',
    color: 'cyan',
  },
  {
    id: 'scene-2-auny-sisi-terbaik-mana',
    name: 'Auny — Sisi Terbaik Lu Mana?',
    category: 'Dialog Pemain',
    character: 'Auny',
    description: 'Sisi terbaik lu yang mana?',
    color: 'cyan',
  },
  {
    id: 'scene-2-fahmi-nggak-kelihatan-bengkel',
    name: 'Fahmi — Nggak Kelihatan Bengkel',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description:
      'Yang nggak kelihatan bengkelnya! (Mereka tertawa dan berfoto. Ghaizan melihat hasil foto.)',
    color: 'cyan',
  },
  {
    id: 'scene-2-ghaizan-fahmi-merem',
    name: 'Ghaizan — Fahmi Merem',
    category: 'Dialog Pemain',
    character: 'Ghaizan',
    description: 'Bagus. Cuma satu minusnya: Fahmi merem.',
    color: 'cyan',
    fileName: 'gojin-bagus tapi fahmi merem.mp4',
  },
  {
    id: 'scene-2-fahmi-ulang',
    name: 'Fahmi — Ulang!',
    category: 'Dialog Pemain',
    character: 'Fahmi',
    description: 'Ulang!',
    color: 'cyan',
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

function createSceneSounds(
  sceneName: string,
  sceneFolder: string,
  cues: SceneCueSeed[],
  disableMissingFiles = false,
): SoundItem[] {
  return cues.map((cue) => ({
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
    disabled: cue.disabled ?? (disableMissingFiles && !cue.fileName),
  }))
}

function createPlaceholderSceneSounds(
  sceneName: string,
  sceneFolder: string,
  colorOffset: number,
  count = 10,
): SoundItem[] {
  return Array.from({ length: count }, (_, index) => {
    const number = index + 1
    const name = `suara${number}`
    const fileName = `${name}.mp3`
    const color = COLOR_ROTATION[(index + colorOffset) % COLOR_ROTATION.length]

    return {
      id: `${sceneFolder}-${name}`,
      name,
      category: 'Audio Cue',
      description: `Ini adalah contoh yang ke ${number} dalam ini itu yang itu huiabjjgahwlkgshdbhjsc`,
      audioPath: resolveAudioPath(sceneFolder, fileName),
      fileName,
      scene: sceneName,
      color,
      hexColor: COLOR_MAP[color],
    }
  })
}

export const SCENES: SceneConfig[] = [
  {
    id: 'scene-1',
    name: 'Scene 1',
    subtitle: 'The Perfect Image',
    folder: 'scene-1',
    description: 'Panel kontrol audio & dialog — Scene 1: The Perfect Image',
    sounds: createSceneSounds('Scene 1', 'scene-1', SCENE_1_CUES),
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
    folder: 'scene-3',
    description: 'Koleksi tombol suara untuk Scene 3',
    sounds: createPlaceholderSceneSounds('Scene 3', 'scene-3', 8),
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
