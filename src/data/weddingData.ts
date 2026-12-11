export interface ScheduleEvent {
  id: string;
  title: string;
  time: string;
  venue: string;
  city: string;
  addressNote: string;
  mapsUrl: string;
}

export interface TimelineMilestone {
  id: string;
  time: string;
  label: string;
  description: string;
  icon: 'arrival' | 'ceremony' | 'toast' | 'dinner' | 'party';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  layout: 'banner' | 'grid';
}

export const WEDDING_CONFIG = {
  coupleNames: 'Clara & Julian',
  heroSubtitle: "WE'RE GETTING MARRIED",
  displayDate: '18.09.2027',
  targetIsoDate: '2027-09-18T16:30:00+02:00',
  locationSummary: 'Siena, Tuscany',
  musicSrc: '/audio/wedding-theme.wav',
  whatsappPhone: 'YOUR_PHONE_NUMBER',
  visitorNote: {
    heading: 'A NOTE FOR YOU',
    paragraphs: [
      'As autumn softens the Tuscan hills, we cannot imagine beginning this next chapter without the family and dearest friends who have shaped our lives.',
      'Your presence, warmth, and laughter are the greatest gifts we could ask for. Come ready to slow down, share a table beneath the olive trees, and celebrate love with us.',
    ],
    signature: 'With all our love, Clara & Julian',
  },
  ceremony: {
    id: 'ceremony',
    title: 'Ceremony',
    time: '4:30 PM',
    venue: 'San Galgano Abbey Chapel',
    city: 'Chiusdino, Siena',
    addressNote: 'Open-air stone nave · Garden attire',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Abbazia+di+San+Galgano+Chiusdino+Siena',
  } satisfies ScheduleEvent,
  reception: {
    id: 'reception',
    title: 'Reception',
    time: '6:30 PM',
    venue: 'Tenuta di Monaciano',
    city: 'Castelnuovo Berardenga, Siena',
    addressNote: 'Courtyard aperitivo & candlelit dinner',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tenuta+di+Monaciano+Siena',
  } satisfies ScheduleEvent,
  timeline: [
    {
      id: 'arrival',
      time: '4:00 PM',
      label: 'Arrival',
      description: 'Welcome lemonade & acoustic strings in the cypress courtyard',
      icon: 'arrival',
    },
    {
      id: 'ceremony',
      time: '4:30 PM',
      label: 'Ceremony',
      description: 'Exchange of vows beneath the sunlit limestone arches',
      icon: 'ceremony',
    },
    {
      id: 'toast',
      time: '6:00 PM',
      label: 'Toast',
      description: 'Franciacorta & antipasti on the olive terrace at golden hour',
      icon: 'toast',
    },
    {
      id: 'dinner',
      time: '7:30 PM',
      label: 'Dinner',
      description: 'Seasonal Tuscan feast by candlelight under the stars',
      icon: 'dinner',
    },
    {
      id: 'party',
      time: '10:00 PM',
      label: 'Party',
      description: 'First dance, espresso martinis & music late into the night',
      icon: 'party',
    },
  ] satisfies TimelineMilestone[],
  heroImage: '/images/hero-couple.jpg',
  gallery: [
    {
      id: 'banner-1',
      src: '/images/gallery-banner-1.jpg',
      alt: 'Clara and Julian walking hand in hand along a sunlit limestone garden path lined with olive trees',
      caption: 'Morning walk through the olive grove — Siena',
      layout: 'banner',
    },
    {
      id: 'detail-1',
      src: '/images/gallery-detail-1.jpg',
      alt: 'Close-up of clasped hands with gold rings and a bouquet of white garden roses and olive sprigs',
      caption: 'Garden roses & olive branches',
      layout: 'grid',
    },
    {
      id: 'detail-2',
      src: '/images/gallery-detail-2.jpg',
      alt: 'Two crystal champagne coupes clinking in candlelight beside an antique stone arch',
      caption: 'A toast before dusk',
      layout: 'grid',
    },
    {
      id: 'detail-3',
      src: '/images/gallery-detail-3.jpg',
      alt: 'Bride and groom laughing together beside a weathered stone archway in warm afternoon sunlight',
      caption: 'Golden hour at the stone arch',
      layout: 'grid',
    },
    {
      id: 'detail-4',
      src: '/images/gallery-detail-4.jpg',
      alt: 'Deckle-edge cotton wedding stationery with olive sprig, sage silk ribbon, and brass wax seal',
      caption: 'Handmade cotton paper & wax seal',
      layout: 'grid',
    },
    {
      id: 'banner-2',
      src: '/images/gallery-banner-2.jpg',
      alt: 'Candlelit outdoor long reception table dressed in alabaster linen and olive garlands at twilight',
      caption: 'Where we will gather at twilight',
      layout: 'banner',
    },
  ] satisfies GalleryPhoto[],
} as const;
