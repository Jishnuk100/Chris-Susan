import bannerRingsImg from '../assets/images/banner_golden_rings_light_1797025064227.jpg';
import coupleChrisImg from '../assets/images/couple_chris_binzon_portrait_1797023583032.jpg';
import coupleCarolImg from '../assets/images/couple_carol_abilit_portrait_1797023796048.jpg';
import venueSanctuaryImg from '../assets/images/venue_sanctuary_kerala_1796929642178.jpg';
import popupFloralImg from '../assets/images/popup_fairytale_floral_1796937373482.jpg';

export const ASSETS = {
  bannerArch: bannerRingsImg,
  coupleChris: coupleChrisImg,
  coupleCarol: coupleCarolImg,
  venueSanctuary: venueSanctuaryImg,
  popupFloral: popupFloralImg,
  familyPortrait: '/assets/aistudio/image_4d33c6b9.png',
  twinSisters: '/assets/aistudio/image_fcd26fa6.png',
};

export const ENGAGEMENT_DATE_ISO = '2027-01-23T10:30:00+05:30';
export const ENGAGEMENT_DATE_DISPLAY = 'Saturday, 23 January 2027';

export interface CoupleProfile {
  id: string;
  orderLabel: string;
  brideName: string;
  brideShort: string;
  groomName: string;
  groomShort: string;
  monogram: string;
  accentTheme: 'blush' | 'buttercup';
  image: string;
  imageAlt: string;
  groomFather: string;
  groomMother: string;
  groomSiblingLabel: string;
  groomSiblingName: string;
  groomAddress: string;
  poeticLine: string;
}

export const COUPLES: [CoupleProfile, CoupleProfile] = [
  {
    id: 'chris-binzon',
    orderLabel: 'First Union',
    brideName: 'Dr. Chris Susan Joe',
    brideShort: 'Dr. Chris',
    groomName: 'Binzon P Thomas',
    groomShort: 'Binzon',
    monogram: 'C & B',
    accentTheme: 'blush',
    image: ASSETS.coupleChris,
    imageAlt:
      'Watercolor portrait of Dr. Chris Susan Joe in a blush-pink floral gown beside Binzon P Thomas in a tailored grey three-piece suit beneath a pastel floral arch',
    groomFather: 'Mr. T P Thomas',
    groomMother: 'Mrs. Margret Thomas',
    groomSiblingLabel: 'Brother to',
    groomSiblingName: 'Aleena Thomas',
    groomAddress: 'Thannimundackal (H), Melukavumattom',
    poeticLine: 'Two hearts woven in grace beneath a canopy of twilight blossoms.',
  },
  {
    id: 'carol-abilit',
    orderLabel: 'Second Union',
    brideName: 'Dr. Carol Susan Joe',
    brideShort: 'Dr. Carol',
    groomName: 'Abilit Joshy',
    groomShort: 'Abilit',
    monogram: 'C & A',
    accentTheme: 'buttercup',
    image: ASSETS.coupleCarol,
    imageAlt:
      'Watercolor portrait of Dr. Carol Susan Joe in a rose-pink floral gown holding arms with Abilit Joshy in a tailored grey three-piece suit beneath a pastel floral arch',
    groomFather: 'Mr. Joshy Joseph',
    groomMother: 'Mrs. Usha Joshy',
    groomSiblingLabel: 'Brother to',
    groomSiblingName: 'Anit Mariya Joshy',
    groomAddress: 'Kurinjamkulam (H), Vannappuram P.O, Odiyapara',
    poeticLine: 'Stepping into forever guided by lantern light, laughter, and faith.',
  },
];

export const BRIDE_FAMILY = {
  houseName: 'Kochumackel House',
  twins: ['Dr. Chris Susan Joe', 'Dr. Carol Susan Joe'],
  father: 'Late Mr. Joseph Samuel',
  mother: 'Mrs. Sosamma VP',
  brother: 'Mr. Noel Sam Joe',
  sisterInLaw: 'Mrs. Devija B',
  addressLines: [
    'Kochumackel House',
    'Melukavumattom PO',
    'Pala, Kottayam, Kerala',
  ],
  fullAddress: 'Kochumackel House, Melukavumattom PO, Pala, Kottayam',
};

export const TWIN_SISTERS_QUOTE =
  "God blessed this family with two daughters, not just as sisters, but as twins who have shared life's every little moment together. From childhood memories to today's biggest celebration, they have walked side by side. And how beautiful it is that even their engagement day is a shared celebration!";

export const SCRIPTURE_QUOTES = {
  main: {
    verse:
      'Therefore what God has joined together, let no one separate.',
    reference: 'Mark 10:9',
  },
  twinCompanion: {
    verse:
      'Two are better than one, because they have a good return for their labor... Though one may be overpowered, two can defend themselves. A cord of three strands is not quickly broken.',
    reference: 'Ecclesiastes 4:9, 12',
  },
  footer: {
    verse:
      'And now these three remain: faith, hope and love. But the greatest of these is love.',
    reference: '1 Corinthians 13:13',
  },
};

export interface VenueLocation {
  id: 'ceremony' | 'reception';
  role: string;
  name: string;
  place: string;
  timingNote: string;
  description: string;
  defaultMapUrl: string;
}

export const DEFAULT_VENUES: VenueLocation[] = [
  {
    id: 'ceremony',
    role: 'Betrothal Ceremony',
    name: "St. Luke's CSI Church",
    place: 'Caleyland, Melukavumattom, Kottayam',
    timingNote: 'Saturday, 23 January 2027',
    description:
      'Where Dr. Chris & Binzon and Dr. Carol & Abilit exchange their sacred betrothal vows in the presence of God and loved ones.',
    defaultMapUrl:
      'https://www.google.com/maps/search/?api=1&query=St.+Lukes+CSI+Church+Caleyland+Melukavumattom+Kottayam+Kerala',
  },
  {
    id: 'reception',
    role: 'Engagement Reception',
    name: 'HRDT Centre',
    place: 'Melukavumattom, Pala, Kottayam',
    timingNote: 'Following the Church Ceremony',
    description:
      'Join both families for a joyous afternoon of fellowship, celebration, and a festive Kerala feast.',
    defaultMapUrl:
      'https://www.google.com/maps/search/?api=1&query=HRDT+Centre+Melukavumattom+Kottayam+Kerala',
  },
];

export interface ScrollChapter {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
}

export const SCROLL_CHAPTERS: ScrollChapter[] = [
  { id: 'banner', number: '01', title: 'The Twin Banner', shortTitle: 'Banner' },
  { id: 'countdown', number: '02', title: 'The Countdown', shortTitle: 'Countdown' },
  { id: 'story', number: '03', title: 'The Twin Brides & Promise', shortTitle: 'Brides' },
  { id: 'couples', number: '04', title: 'The Two Couples', shortTitle: 'Couples' },
  { id: 'family', number: '05', title: 'Kochumackel Family', shortTitle: 'Family' },
  { id: 'venues', number: '06', title: 'Ceremony & Reception', shortTitle: 'Venues' },
  { id: 'directions', number: '07', title: 'Maps & Blessings', shortTitle: 'Directions' },
];

export function downloadCalendarInvite(): void {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kochumackel Family//Twin Engagement//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:twin-engagement-chris-carol-2027@kochumackel',
    'DTSTAMP:20261210T000000Z',
    'DTSTART:20270123T050000Z',
    'DTEND:20270123T113000Z',
    'SUMMARY:Twin Engagement: Dr. Chris & Binzon | Dr. Carol & Abilit',
    "LOCATION:St. Luke's CSI Church, Caleyland & HRDT Centre, Melukavumattom, Kottayam",
    "DESCRIPTION:Celebrating the engagement of twin sisters Dr. Chris Susan Joe & Binzon P Thomas and Dr. Carol Susan Joe & Abilit Joshy. Ceremony at St. Luke's CSI Church, Caleyland followed by Reception at HRDT Centre, Melukavumattom.",
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Twin-Engagement-23-Jan-2027.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
