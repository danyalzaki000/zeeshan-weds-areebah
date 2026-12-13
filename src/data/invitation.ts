export type ScreenId =
  | 'cover'
  | 'welcome'
  | 'nikah'
  | 'walima'
  | 'final-welcome'
  | 'end-card';

export const SCREEN_ORDER: ScreenId[] = [
  'cover',
  'welcome',
  'nikah',
  'walima',
  'final-welcome',
  'end-card',
];

export const INVITATION_DATA = {
  couple: {
    groomShort: 'Zeeshan',
    brideShort: 'Areebah',
    groomFull: 'Zeeshan Neyaz',
    groomRelation: 's/o SK. SARJU',
    groomAddress: '2, Pemantle Street, Kolkata 700016',
    brideFull: 'Areebah Ahmed',
    brideRelation: 'D/o Mushtaque Ahmed',
    brideAddress: 'Palm Avenue, Kolkata 700019',
  },
  bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  cover: {
    kicker: 'Wedding invitation',
    subtitle: 'With love and blessings',
    actionLabel: 'Tap to open',
  },
  welcome: {
    kicker: 'Bismillahir Rahmanir Raheem',
    heading: 'With joyful hearts',
    intro: 'We would be delighted to have you with us as we celebrate the Nikah of',
    verse: '"And He placed between you affection and mercy."',
    verseRef: 'Surah Ar-Rum (30:21)',
    closing: 'Your presence and blessings will make our special moments even more memorable.',
    cta: 'Continue to Nikah',
  },
  nikah: {
    kicker: 'The first celebration',
    title: 'Nikah Ceremony',
    verse: '"Our Lord, grant us from among our spouses and offspring comfort to our eyes."',
    verseRef: 'Surah Al-Furqan (25:74)',
    date: '29 December 2026',
    scratchPrompt: 'Scratch gently to reveal the date',
    time: 'Tuesday · After Asr Jamat',
    venueLabel: 'Venue',
    venue: 'Rajabazar Jama Masjid',
    receptionTargetIso: '2027-01-01T20:00:00+05:30',
    countdownCaption: 'Countdown to our reception',
    cta: 'Turn the page · Walima',
    progress: '01 / 03',
  },
  walima: {
    kicker: 'And a beautiful evening together',
    title: 'Dawat-e-Walima',
    verse: '"They are clothing for you, and you are clothing for them."',
    verseRef: 'Surah Al-Baqarah (2:187)',
    day: 'Friday',
    date: '1 January 2027',
    time: 'Dinner · 8:00 PM onwards',
    venueLabel: 'Venue',
    venueLine1: 'OJAS BANQUET HALL',
    venueLine2: '',
    addressLine1: '86A, JBS Haldane Ave, Seal Lane,',
    addressLine2: 'Topsia, Kolkata 700046',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Ojas+Banquet+Hall%2C+86A+JBS+Haldane+Ave%2C+Seal+Lane%2C+Topsia%2C+Kolkata+700046',
    regardsLine1: 'With warm regards and duas,',
    regardsLine2: 'All Relatives & Friends',
    cta: 'A note for you',
    progress: '02 / 03',
  },
  finalWelcome: {
    kicker: 'A heartfelt note to our loved ones',
    heading: 'With open hearts',
    copy: 'We cannot wait to welcome you and share these beautiful moments together.',
    dua: 'May Allah bless our union with love, mercy and barakah, and make these celebrations joyful memories for us all.',
    duaRef: 'With duas and gratitude',
    closing:
      'Your presence, duas and blessings mean the world to us. We look forward to celebrating with you!',
    signOff: 'With love,',
    cta: 'End invitation',
    progress: '03 / 03 · A CELEBRATION TO REMEMBER',
  },
  endCard: {
    heading: 'Until we meet',
    copy: 'Thank you for being part of our celebration.',
    dua: 'May Allah keep you and your loved ones in His care, and bless you with happiness, peace and barakah.',
    closing:
      'This invitation has now come to an end. We look forward to welcoming you in person.',
    signOff: 'With love and duas,',
    footer: 'THE END',
  },
} as const;
