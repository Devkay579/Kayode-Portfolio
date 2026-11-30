/**
 * Each case study gets its own "skin": colours lifted from the real product,
 * its own type voice, and its own section labels. RealmLayout reads these and
 * switches a few structural pieces (hero, feature list, stack) per skin.
 */
export type RealmSkin = 'terminal' | 'storefront' | 'hotel' | 'salon' | 'editorial' | 'exchange';

export interface RealmTheme {
  dark: boolean;
  /** CSS custom properties applied to the page root. */
  vars: {
    bg: string;
    surface: string;
    surface2: string;
    ink: string;
    soft: string;
    muted: string;
    line: string;
    accent: string;
    onAccent: string;
    accent2: string;
  };
  /** Tailwind classes for the display face (titles, section headings). */
  display: string;
  /** Tailwind classes for small labels / eyebrows. */
  label: string;
  /** Tailwind classes for the body text face. */
  body: string;
  /** Card corner radius. */
  radius: string;
  labels: {
    back: string;
    kicker: string;
    overview: string;
    story: [string, string, string];
    stack: string;
    features: string;
    gallery: string;
    live: string;
    repo: string;
  };
  storyIndex: (i: number) => string;
}

export const realmThemes: Record<RealmSkin, RealmTheme> = {
  // Ghost Code: the game's own black + phosphor-green terminal look.
  terminal: {
    dark: true,
    vars: {
      bg: '#050705',
      surface: '#0A0F0B',
      surface2: '#0F1711',
      ink: '#D9FBE3',
      soft: '#9CCBA9',
      muted: '#5F8A6B',
      line: 'rgba(0, 255, 65, 0.18)',
      accent: '#00FF41',
      onAccent: '#021405',
      accent2: '#FF3B5C',
    },
    display: 'font-mono font-bold uppercase tracking-[-0.02em]',
    label: 'font-mono text-[0.75rem] tracking-[0.08em]',
    body: 'font-mono',
    radius: 'rounded-none',
    labels: {
      back: 'cd ..',
      kicker: '$ ./ghost-code --case-study',
      overview: '// mission_brief',
      story: ['brief.log', 'build.log', 'result.log'],
      stack: 'cat stack.json',
      features: 'ls ./features',
      gallery: 'open ./screenshots',
      live: 'run --live',
      repo: 'git clone',
    },
    storyIndex: (i) => `0x0${i + 1}`,
  },

  // UpNorth Treats: the store's cream, cocoa-brown and gold.
  storefront: {
    dark: false,
    vars: {
      bg: '#F2EDE6',
      surface: '#FBF8F3',
      surface2: '#EAE2D6',
      ink: '#2A1E0E',
      soft: '#5C4A30',
      muted: '#8A7454',
      line: '#DCCFBE',
      accent: '#7A5A1F',
      onAccent: '#FFF8EC',
      accent2: '#D9A93F',
    },
    display: 'font-sans font-bold tracking-[-0.035em]',
    label: 'font-sans text-[0.75rem] font-semibold uppercase tracking-[0.14em]',
    body: 'font-sans',
    radius: 'rounded-2xl',
    labels: {
      back: 'Back to all work',
      kicker: 'Case study · E-commerce',
      overview: 'About the store',
      story: ['The problem', 'How it was built', 'What shipped'],
      stack: 'On the receipt',
      features: "What's in the box",
      gallery: 'Shelf shots',
      live: 'Visit the store',
      repo: 'View source',
    },
    storyIndex: (i) => `Step ${i + 1}`,
  },

  // Alafia Suites: the hotel's deep green, cream and copper.
  hotel: {
    dark: false,
    vars: {
      bg: '#F8F4EC',
      surface: '#FFFFFF',
      surface2: '#EFE7D8',
      ink: '#143D33',
      soft: '#3F5A52',
      muted: '#7C8B84',
      line: '#E2D8C6',
      accent: '#143D33',
      onAccent: '#F8F4EC',
      accent2: '#D4894A',
    },
    display: 'font-display font-normal tracking-[-0.02em]',
    label: 'font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.24em]',
    body: 'font-sans',
    radius: 'rounded-xl',
    labels: {
      back: 'Back to the lobby',
      kicker: 'Case study · Hospitality',
      overview: 'Welcome',
      story: ['The brief', 'Behind the front desk', 'Checkout'],
      stack: 'House systems',
      features: 'Amenities',
      gallery: 'Take the tour',
      live: 'Visit the hotel',
      repo: 'View source',
    },
    storyIndex: (i) => ['I', 'II', 'III'][i] ?? String(i + 1),
  },

  // THENAILHIVE: the studio's burgundy, blush and ivory.
  salon: {
    dark: false,
    vars: {
      bg: '#FDF9F3',
      surface: '#FFFDF9',
      surface2: '#F7E3E0',
      ink: '#1A1512',
      soft: '#4B3D38',
      muted: '#8C7B75',
      line: '#F0D2CD',
      accent: '#6D2231',
      onAccent: '#FDF9F3',
      accent2: '#EEC1BA',
    },
    display: 'font-display italic font-normal tracking-[-0.02em]',
    label: 'font-sans text-[0.6875rem] font-medium uppercase tracking-[0.28em]',
    body: 'font-sans',
    radius: 'rounded-3xl',
    labels: {
      back: 'Back to the portfolio',
      kicker: 'Lagos · By appointment',
      overview: 'The studio',
      story: ['Before', 'The set', 'After'],
      stack: 'Tools of the trade',
      features: 'The menu',
      gallery: 'Lookbook',
      live: 'Book an appointment',
      repo: 'View source',
    },
    storyIndex: () => '✦',
  },

  // Aletan Folaranmi: the site's clean white, navy ink and royal blue.
  editorial: {
    dark: false,
    vars: {
      bg: '#FFFFFF',
      surface: '#F6F8FD',
      surface2: '#EAF1FF',
      ink: '#0B1324',
      soft: '#334155',
      muted: '#64748B',
      line: '#E4EAF3',
      accent: '#2563EB',
      onAccent: '#FFFFFF',
      accent2: '#0B1324',
    },
    display: 'font-sans font-semibold tracking-[-0.045em]',
    label: 'font-sans text-[0.6875rem] font-bold uppercase tracking-[0.2em]',
    body: 'font-sans',
    radius: 'rounded-none',
    labels: {
      back: 'Back to the portfolio',
      kicker: 'The personal brand issue',
      overview: 'The feature',
      story: ['The brief', 'The build', 'The result'],
      stack: 'Credits',
      features: 'In this issue',
      gallery: 'The spread',
      live: 'Read the live site',
      repo: 'View source',
    },
    storyIndex: (i) => `0${i + 1}`,
  },

  // Price Pulse: the app's own "Night Exchange" palette.
  exchange: {
    dark: true,
    vars: {
      bg: '#0E1614',
      surface: '#16211D',
      surface2: '#1C2A24',
      ink: '#ECF2EE',
      soft: '#A9BDB2',
      muted: '#6F8479',
      line: 'rgba(236, 242, 238, 0.09)',
      accent: '#4FE0B3',
      onAccent: '#06231A',
      accent2: '#FAB219',
    },
    display: 'font-sans font-bold tracking-[-0.035em]',
    label: 'font-mono text-[0.6875rem] uppercase tracking-[0.16em]',
    body: 'font-sans',
    radius: 'rounded-xl',
    labels: {
      back: 'Back to the portfolio',
      kicker: 'Market report · Case study',
      overview: 'Summary',
      story: ['The gap', 'The build', 'The signal'],
      stack: 'Infrastructure',
      features: 'Indicators',
      gallery: 'Charts',
      live: 'Open the app',
      repo: 'View source',
    },
    storyIndex: (i) => `Q${i + 1}`,
  },
};
