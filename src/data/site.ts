export type NavItem = {
  id: string
  label: string
  index: string
  depth: string
}

export const navItems: NavItem[] = [
  { id: 'artist', label: 'ARTIST', index: '01', depth: '−0140' },
  { id: 'music', label: 'MUSIC', index: '02', depth: '−0380' },
  { id: 'collective', label: 'COLLECTIVE', index: '03', depth: '−0620' },
  { id: 'events', label: 'EVENTS', index: '04', depth: '−0790' },
  { id: 'archive', label: 'ARCHIVE', index: '05', depth: '−0910' },
  { id: 'contact', label: 'CONTACT', index: '06', depth: '−1200' },
]

export const links = {
  instagramArtist: 'https://www.instagram.com/psi.aiff/',
  instagramCollective: 'https://www.instagram.com/subschematic.collective/',
  threads: 'https://www.threads.com/@psi.aiff',
  soundcloud: 'https://soundcloud.com/mehdi-kassori-895289668',
  whatsapp: 'https://chat.whatsapp.com/GQe5VuzFlT9DG4VQazq6pm',
  instagramArtistDM: 'https://ig.me/m/psi.aiff',
  instagramCollectiveDM: 'https://ig.me/m/subschematic.collective',
  soundcloudPlayer:
    'https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fmehdi-kassori-895289668&color=%23d8575e&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false',
}

export type Track = {
  id: string
  index: string
  title: string
  displayTitle: string
  type: string
  duration: string
  date: string
  genre: string
  description: string
  url: string
  note?: string
  waveform: number[]
}

export const tracks: Track[] = [
  {
    id: 'apophenia',
    index: '01',
    title: "APOPHENIA: MIND'S FALSE CONSTELLATION",
    displayTitle: 'APOPHENIA',
    type: 'LONG-FORM MIX',
    duration: '1:53:24',
    date: '24.08.26',
    genre: 'TECHNO',
    description:
      "“This isn't a set, it's a possession.” A two-hour descent through dub techno, mechanical trance and broken texture. Twenty-nine tracks logged. Headphones, not a phone speaker.",
    url: 'https://soundcloud.com/mehdi-kassori-895289668/apophenia-minds-false-2',
    waveform: [12, 22, 18, 34, 28, 44, 38, 62, 48, 72, 56, 88, 64, 98, 74, 84, 60, 92, 70, 100, 66, 86, 52, 76, 45, 62, 38, 54, 30, 42, 24, 34, 18, 26, 14, 20],
  },
  {
    id: 'moorish-tambours',
    index: '02',
    title: 'PSI Ψ & XANAKS — THE MOORISH TAMBOURS',
    displayTitle: 'THE MOORISH TAMBOURS',
    type: 'COLLABORATION / PRE-MASTER',
    duration: '1:21',
    date: '21.10.26',
    genre: 'STUDIO',
    description:
      'A snippet and pre-master. PSI Ψ and XANAKS trading percussion, low-end pressure and space. Not a released record — a working document.',
    url: 'https://soundcloud.com/mehdi-kassori-895289668/psi-ps-xanaks-the-moorish',
    note: 'SNIPPET',
    waveform: [40, 62, 48, 76, 54, 88, 36, 70, 58, 92, 44, 68, 30, 52, 34, 60, 26, 48, 32, 56, 22, 44, 18, 36],
  },
  {
    id: 'kala',
    index: '03',
    title: 'PSI Ψ — THE COSMIC FORM.. KĀLA 11:32',
    displayTitle: 'KĀLA 11:32',
    type: 'PRE-MASTER / MIX',
    duration: '6:17',
    date: '27.09.26',
    genre: 'DEEP HOUSE',
    description:
      '“Dark, cavernous, minimal.. space left for dread to breathe.” A slow-burning six-minute pre-master built on groove, tension and hypnotic repetition.',
    url: 'https://soundcloud.com/mehdi-kassori-895289668/psi-ps-the-cosmic-form-k-la-11',
    note: 'PRE-MASTER',
    waveform: [18, 32, 26, 44, 34, 58, 42, 66, 48, 74, 52, 62, 40, 56, 36, 68, 44, 80, 50, 70, 38, 58, 30, 48, 26, 40, 20, 34],
  },
  {
    id: 'covered',
    index: '04',
    title: 'PSI Ψ — COVERED N MONEY',
    displayTitle: 'COVERED N MONEY',
    type: 'PRE-MASTER',
    duration: '4:28',
    date: '19.09.26',
    genre: 'ELECTRONIC',
    description:
      'A four-and-a-half-minute pre-master. Stripped percussion, a stubborn hook, and the kind of low end that arrives before the kick does.',
    url: 'https://soundcloud.com/mehdi-kassori-895289668/psi-ps-covered-n-money-pre',
    note: 'PRE-MASTER',
    waveform: [30, 48, 36, 64, 42, 58, 28, 72, 38, 92, 50, 80, 34, 60, 26, 46, 32, 54, 22, 44, 28, 38, 20, 30],
  },
]

export type EventEntry = {
  id: string
  date: string
  dateLong: string
  title: string
  venue: string
  city: string
  time: string
  role: string
  status: string
  description: string
  poster: string
  source: string
  sourceLabel: string
}

export const events: EventEntry[] = [
  {
    id: 'velasco',
    date: '29.10.26',
    dateLong: '29 OCTOBER 2026',
    title: 'VELASCO × SUBSCHEMATIC',
    venue: "L'ENVERS",
    city: 'MARRAKECH',
    time: '20:30 — 01:30',
    role: 'SUBSCHEMATIC WARM-UP',
    status: 'ARCHIVED',
    description:
      "The collective's first official collaboration. SUBSCHEMATIC on warm-up duties; VELASCO taking the room on the journey. Recapped as “the sounds, faces and moments that made it happen.”",
    poster: '/posters/velasco.svg',
    source: 'https://www.instagram.com/subschematic.collective/p/DfVCITCgtll/',
    sourceLabel: 'COLLECTIVE RECAP',
  },
  {
    id: 'lenvers',
    date: '08.10.26',
    dateLong: '08 OCTOBER 2026',
    title: 'PSI.AIFF AT L’ENVERS',
    venue: "L'ENVERS",
    city: 'MARRAKECH',
    time: 'FROM 18:00',
    role: 'LVR CULTURE WEEK',
    status: 'ARCHIVED',
    description:
      'A four-to-five-hour set at the room PSI calls “the Sanctuary, our second home.” Deep dub, microhouse, ro-minimal and 90s minimal, closing on early tech house, techno and Gang Starr.',
    poster: '/posters/lenvers.svg',
    source: 'https://www.instagram.com/lenversmarrakech/p/DeO7h5-jQK0/',
    sourceLabel: 'VENUE LINEUP',
  },
  {
    id: 'sanes',
    date: 'SEP 2026',
    dateLong: 'SEPTEMBER 2026',
    title: 'PSI.AIFF B2B SANES',
    venue: 'BEYTT MOGADOR',
    city: 'ESSAOUIRA',
    time: 'DATE NOT PUBLISHED',
    role: 'BACK-TO-BACK',
    status: 'ARCHIVED',
    description:
      'Back-to-back with SANES on the Essaouira coast. House and minimal, photographed by @marrakech_black_and_white. The exact date was not stated publicly; the archive records the month only.',
    poster: '/posters/sanes.svg',
    source: 'https://www.instagram.com/psi.aiff/p/DdXSW-Kso-P/',
    sourceLabel: 'ARTIST POST',
  },
]

export type ArchiveItem = {
  id: string
  src: string
  srcSet: string
  width: number
  height: number
  alt: string
  label: string
  caption: string
  credit: string
  kind: 'PHOTOGRAPH' | 'PLATE'
}

const media = (name: string, widths = [480, 800, 1200]) =>
  widths.map((w) => `/media/${name}-${w}.webp ${w}w`).join(', ')

export const archiveItems: ArchiveItem[] = [
  {
    id: 'red-room',
    src: '/media/red-room-800.webp',
    srcSet: media('red-room', [480, 800]),
    width: 1111,
    height: 1416,
    alt: 'Mehdi Kassori standing in a black outfit against a deep red studio backdrop.',
    label: 'PORTRAIT / RED ROOM',
    caption: 'Portrait study. Red room, black kit.',
    credit: 'PSI.AIFF archive',
    kind: 'PHOTOGRAPH',
  },
  {
    id: 'velasco-poster',
    src: '/posters/velasco.svg',
    srcSet: '/posters/velasco.svg',
    width: 1200,
    height: 1600,
    alt: 'Archive plate for VELASCO × SUBSCHEMATIC at L’Envers, 29 October 2026.',
    label: 'PLATE / 29.10.26',
    caption: 'VELASCO × SUBSCHEMATIC. L’Envers, Marrakech. 20:30–01:30.',
    credit: 'Site archive plate',
    kind: 'PLATE',
  },
  {
    id: 'teal-orange',
    src: '/media/teal-orange-800.webp',
    srcSet: media('teal-orange', [480, 800]),
    width: 1111,
    height: 1416,
    alt: 'Double-exposure portrait of PSI.AIFF in teal and amber light, head bowed.',
    label: 'MOTION STUDY / 02',
    caption: 'Double exposure. Teal, amber, a body in transit.',
    credit: 'PSI.AIFF archive',
    kind: 'PHOTOGRAPH',
  },
  {
    id: 'apophenia-poster',
    src: '/posters/apophenia.svg',
    srcSet: '/posters/apophenia.svg',
    width: 1200,
    height: 1600,
    alt: 'Archive plate for APOPHENIA: Mind’s False Constellation, a 1 hour 53 minute mix.',
    label: 'PLATE / APOPHENIA',
    caption: 'APOPHENIA. 1:53:24. A possession in twenty-nine tracks.',
    credit: 'Site archive plate',
    kind: 'PLATE',
  },
  {
    id: 'studio-blue',
    src: '/media/studio-blue-800.webp',
    srcSet: media('studio-blue', [480, 800, 1200]),
    width: 1254,
    height: 1254,
    alt: 'Studio portrait of PSI.AIFF in sunglasses with blue motion trails behind him.',
    label: 'PORTRAIT / BLUE STUDIO',
    caption: 'Studio portrait. Four exposures, one body.',
    credit: 'PSI.AIFF archive',
    kind: 'PHOTOGRAPH',
  },
  {
    id: 'lenvers-poster',
    src: '/posters/lenvers.svg',
    srcSet: '/posters/lenvers.svg',
    width: 1200,
    height: 1600,
    alt: 'Archive plate for PSI.AIFF at L’Envers, 8 October 2026.',
    label: 'PLATE / 08.10.26',
    caption: 'PSI.AIFF at L’Envers. LVR Culture week, Marrakech.',
    credit: 'Site archive plate',
    kind: 'PLATE',
  },
  {
    id: 'crowd-teal',
    src: '/media/crowd-teal-800.webp',
    srcSet: media('crowd-teal', [480, 800, 1200]),
    width: 1254,
    height: 1254,
    alt: 'PSI.AIFF standing still inside a blurred teal and gold crowd.',
    label: 'CROWD STUDY / 01',
    caption: 'Still centre. The room moves around him.',
    credit: 'PSI.AIFF archive',
    kind: 'PHOTOGRAPH',
  },
  {
    id: 'red-silhouette',
    src: '/media/red-silhouette-800.webp',
    srcSet: media('red-silhouette', [480, 800, 1200]),
    width: 1535,
    height: 1024,
    alt: 'Red-lit silhouette behind a low wall with hanging lanterns in the background.',
    label: 'VENUE STUDY / 03AM',
    caption: 'Behind the wall. Lanterns, red wash, a figure in silhouette.',
    credit: 'PSI.AIFF archive',
    kind: 'PHOTOGRAPH',
  },
]

export const contactIntents = [
  'BOOKING / EVENT',
  'MUSIC COLLABORATION',
  'SUBSCHEMATIC COLLECTIVE',
  'PRESS / INTERVIEW',
  'OTHER',
] as const
