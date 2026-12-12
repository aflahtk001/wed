export interface PersonDetails {
  name: string;
  parents: string;
}

export interface ScheduleEvent {
  id: string;
  title: string;
  time: string;
  venue: string;
  city?: string;
  addressNote?: string;
  mapsUrl?: string;
}

export interface TimelineMilestone {
  id: string;
  time: string;
  label: string;
  description: string;
  icon: 'arrival' | 'ceremony' | 'toast' | 'dinner' | 'party';
}

export const WEDDING_CONFIG = {
  coupleNames: 'Fathima & Ijas',
  sealInitials: 'F&I',
  heroSubtitle: 'NIKKAH & RECEPTION',
  displayDate: '',
  targetIsoDate: '',
  locationSummary: 'Perumbavoor · Alapuzha',
  musicSrc: '/audio/foldex-209_pMnApfBm.mp3',
  whatsappPhone: 'YOUR_PHONE_NUMBER',
  bride: {
    name: 'Fathima Salim',
    parents: 'D/o Salim E P & Soudha Salim',
  } satisfies PersonDetails,
  groom: {
    name: 'Ijas Iqbal',
    parents: 'S/o Muhammed kunj iqbal & Sheeja Iqbal',
  } satisfies PersonDetails,
  ceremony: {
    id: 'nikkah',
    title: 'Nikkah',
    time: '12:00',
    venue: 'KMJ Auditorium',
    city: 'Kandanthara, Allapra, Perumbavoor',
    mapsUrl: 'https://maps.app.goo.gl/ERAXUASUmxgxbu4k7?g_st=ic',
  } satisfies ScheduleEvent,
  reception: {
    id: 'reception',
    title: 'Reception',
    time: '12:00',
    venue: 'Alapuzha',
  } satisfies ScheduleEvent,
  timeline: [] as TimelineMilestone[],
  heroImage: '/images/Foldex-210.webp',
} as const;
