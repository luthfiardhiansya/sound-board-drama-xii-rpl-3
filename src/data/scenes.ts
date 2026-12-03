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
  return `${baseUrl}sounds/${sceneFolder}/${fileName}`
}

interface SceneOneCueSeed {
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
}

const SCENE_1_CUES: SceneOneCueSeed[] = [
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

function createSceneOneSounds(): SoundItem[] {
  return SCENE_1_CUES.map((cue) => ({
    id: cue.id,
    name: cue.name,
    category: cue.category,
    character: cue.character,
    audioInfo: cue.audioInfo,
    description: cue.description,
    audioPath: cue.fileName ? resolveAudioPath('scene-1', cue.fileName) : undefined,
    fileName: cue.fileName,
    scene: 'Scene 1',
    color: cue.color,
    hexColor: COLOR_MAP[cue.color],
    dialogue: cue.dialogue,
    allowOverlay: cue.allowOverlay,
    stopButtonOnly: cue.stopButtonOnly,
    hasVolumeControl: cue.hasVolumeControl,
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
    sounds: createSceneOneSounds(),
  },
  {
    id: 'scene-2',
    name: 'Scene 2',
    folder: 'scene-2',
    description: 'Koleksi tombol suara untuk Scene 2',
    sounds: [
      {
        id: 'scene-2-gojin-jajanan',
        name: 'Gojin — Jajanan',
        category: 'Dialog Pemain',
        character: 'Gojin',
        audioInfo: 'Dialog Gojin (gojin_jajanan.mp4).',
        description: 'Dialog karakter Gojin pada Scene 2 (gojin_jajanan.mp4).',
        audioPath: resolveAudioPath('scene-2', 'gojin_jajanan.mp4'),
        fileName: 'gojin_jajanan.mp4',
        scene: 'Scene 2',
        color: 'cyan',
        hexColor: COLOR_MAP.cyan,
      },
      ...createPlaceholderSceneSounds('Scene 2', 'scene-2', 4),
    ],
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
