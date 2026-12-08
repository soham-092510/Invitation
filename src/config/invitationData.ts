export interface ProgramEvent {
  id: string;
  name: string;
  dateLabel: string;
  timeLabel: string;
  date: string;
  time: string;
  icon: 'utensils' | 'flame' | 'sparkles' | 'home';
  subtitle?: string;
}

export interface CountdownTarget {
  id: string;
  label: string;
  subtitle: string;
  eventDate: string; // YYYY-MM-DD
  eventTime: string; // HH:mm
}

export interface PhotoMoment {
  id: string;
  src: string;
  caption: string;
}

export interface InvitationConfig {
  familyAttribution: string;
  hostSignature: string;
  theme: {
    pureWhite: string;
    softIvory: string;
    warmGoldLight: string;
    champagneGold: string;
    antiqueGold: string;
    metallicGold: string;
    inkPrimary: string;
    inkSecondary: string;
    inkMuted: string;
  };
  opening: {
    residenceMarathi: string;
    title: string;
    subtitle: string;
    tapPrompt: string;
    loadingLabel: string;
  };
  hero: {
    eyebrow: string;
    leadText: string;
    residenceMarathi: string;
    familyLine: string;
    blessingText: string;
    scrollHint: string;
  };
  openingInvitation: {
    heading: string;
    message: string;
  };
  scratchReveal: {
    heading: string;
    instruction: string;
    foilTitle: string;
    foilSubtitle: string;
    revealedBadge: string;
    saveTheDateLabel: string;
    formattedDate: string;
    formattedDay: string;
    formattedTime: string;
  };
  countdown: {
    heading: string;
    eventDate: string;
    eventTime: string;
    timezone: string;
    targets: CountdownTarget[];
    startedTitle: string;
    startedMessage: string;
  };
  timeline: {
    heading: string;
    dateHeading: string;
    events: ProgramEvent[];
  };
  venue: {
    heading: string;
    name: string;
    address: string;
    mapsUrl: string;
    directionsLabel: string;
    copyAddressLabel: string;
    copiedLabel: string;
  };
  gifts: {
    heading: string;
    message: string;
  };
  rsvp: {
    heading: string;
    subtitle: string;
    hostPhoneDisplay: string;
    hostWhatsappDigits: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    attendanceLabel: string;
    yesOption: string;
    noOption: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    submittingLabel: string;
    successTitle: string;
    whatsappCtaLabel: string;
    demoNote: string;
  };
  closing: {
    residenceMarathi: string;
    familyLine: string;
    message: string;
    replayLabel: string;
    footerCreditPrefix: string;
    footerAuthorName: string;
    footerSubtext: string;
  };
  music: {
    enabled: boolean;
    audioSrc: string; // Replace with e.g. "/audio/song.mp3" when ready
    trackTitle: string;
  };
  photos: PhotoMoment[];
}

export const invitationData: InvitationConfig = {
  familyAttribution: 'From Gaikwad Family',
  hostSignature: 'Soham Haridas Gaikwad',
  theme: {
    pureWhite: '#ffffff',
    softIvory: '#fffcf7',
    warmGoldLight: '#f5ebd4',
    champagneGold: '#e8d5a3',
    antiqueGold: '#c6a15b',
    metallicGold: '#b08d45',
    inkPrimary: '#2c2317',
    inkSecondary: '#544530',
    inkMuted: '#7c6b51',
  },
  opening: {
    residenceMarathi: 'रामशेव',
    title: 'Housewarming Invitation',
    subtitle: 'From Gaikwad Family',
    tapPrompt: 'Tap to Open',
    loadingLabel: 'Preparing…',
  },
  hero: {
    eyebrow: 'WELCOME TO OUR HOUSEWARMING CEREMONY',
    leadText: 'The grand opening of',
    residenceMarathi: 'रामशेव',
    familyLine: 'From Gaikwad Family',
    blessingText:
      'With the blessings of God and our loved ones, we are delighted to invite you to the Housewarming Ceremony of our new home.',
    scrollHint: 'Scroll gently to explore',
  },
  openingInvitation: {
    heading: 'OPENING INVITATION',
    message:
      'A new home, a new beginning, and countless memories waiting to be made. We would be honored to celebrate this special occasion with your presence.',
  },
  scratchReveal: {
    heading: 'Scratch to Reveal',
    instruction: 'Gently rub the antique gold heart with your finger or cursor',
    foilTitle: 'Reveal the Date',
    foilSubtitle: 'Royal Gold Seal',
    revealedBadge: "You're Invited!",
    saveTheDateLabel: 'Save the Date',
    formattedDate: 'January 30, 2027',
    formattedDay: 'Saturday',
    formattedTime: '12:00 PM Onwards',
  },
  countdown: {
    heading: 'Counting down',
    eventDate: '2027-01-30',
    eventTime: '12:00',
    timezone: 'Asia/Kolkata',
    targets: [
      {
        id: 'jan-30',
        label: 'Saturday, 30th January 2027',
        subtitle: '12:00 PM · Pooja & Celebrations',
        eventDate: '2027-01-30',
        eventTime: '12:00',
      },
    ],
    startedTitle: 'The Celebration Has Begun!',
    startedMessage: 'We are delighted to welcome you to रामशेव — From Gaikwad Family.',
  },
  timeline: {
    heading: 'Program Timeline',
    dateHeading: 'Saturday, 30th January 2027',
    events: [
      {
        id: 'home-pooja',
        dateLabel: '12:00 PM',
        timeLabel: '12:00 PM',
        name: 'Pooja & Ceremony',
        subtitle: 'Home Puja, Ganesh Pooja & Havan',
        date: '2027-01-30',
        time: '12:00',
        icon: 'flame',
      },
      {
        id: 'lunch-blessings',
        dateLabel: '12:30 PM',
        timeLabel: '12:30 PM',
        name: 'Lunch and blessings',
        subtitle: 'Warm Feasting & Family Blessings',
        date: '2027-01-30',
        time: '12:30',
        icon: 'utensils',
      },
    ],
  },
  venue: {
    heading: 'Venue',
    name: 'रामशेव — From Gaikwad Family',
    address: 'Location pinned on Google Maps — Tap Get Directions below',
    mapsUrl: 'https://goo.gl/maps/m1E4pnoupvV42giU6?g_st=ac',
    directionsLabel: 'Get Directions',
    copyAddressLabel: 'Copy Location Link',
    copiedLabel: 'Location Link Copied!',
  },
  gifts: {
    heading: 'Gifts',
    message: 'Your blessings and presens is the best gift',
  },
  rsvp: {
    heading: 'RSVP & Queries',
    subtitle: 'Confirm your presence or send a message directly to +91 8788156563',
    hostPhoneDisplay: '+91 8788156563',
    hostWhatsappDigits: '918788156563',
    nameLabel: 'Your Name*',
    namePlaceholder: 'Enter your full name',
    phoneLabel: 'Your Phone / WhatsApp Number*',
    phonePlaceholder: 'e.g. +91 98XXXXXXXX',
    attendanceLabel: 'Will you be attending?*',
    yesOption: "Yes, I'll be there!",
    noOption: "Sorry, I can't make it",
    messageLabel: 'Your Message',
    messagePlaceholder: 'Write your blessings, arrival note, or any query…',
    submitLabel: 'Send via WhatsApp',
    submittingLabel: 'Preparing WhatsApp…',
    successTitle: 'Ready to send to Gaikwad Family!',
    whatsappCtaLabel: 'Send on WhatsApp (+91 8788156563)',
    demoNote: 'Your RSVP opens a pre-filled WhatsApp message directly to +91 8788156563.',
  },
  closing: {
    residenceMarathi: 'रामशेव',
    familyLine: 'From Gaikwad Family',
    message: "We can't wait to celebrate with you!",
    replayLabel: 'Replay Opening',
    footerCreditPrefix: 'Created by',
    footerAuthorName: 'Soham Haridas Gaikwad',
    footerSubtext: 'रामशेव · From Gaikwad Family',
  },
  music: {
    enabled: true,
    // Replace with your authorized instrumental MP3 path, e.g. '/audio/heat-waves-instrumental.mp3'
    audioSrc: '',
    trackTitle: 'Heat Waves Mood — Atmospheric Instrumental (Preview)',
  },
  photos: [],
};
