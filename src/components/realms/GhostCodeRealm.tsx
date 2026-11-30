import React from 'react';
import RealmLayout from './RealmLayout';

const GhostCodeRealm = () => (
  <RealmLayout
    data={{
      title: 'Ghost Code',
      year: '2026',
      role: 'Lead Developer',
      tag: 'Game',
      skin: 'terminal',
      tagline: 'Memorise the code. Survive the noise. Recall it.',
      image: { src: '/images/Ghostcode.png', alt: 'Ghost Code game interface' },
      description:
        'Ghost Code is a psychological memory game. You get a few seconds to memorise a random code, then a run of mini-games tries to knock it out of your head before you have to type it back. It is a full-stack build with accounts, server-side scoring, a leaderboard and an admin view.',
      highlights: [
        { value: '3', label: 'Difficulty tiers' },
        { value: '6–12', label: 'Characters to memorise' },
        { value: '5', label: 'Distraction mini-games' },
        { value: '60–120s', label: 'Recall window' },
      ],
      story: {
        brief:
          'Most memory games test recall in a quiet room. Ghost Code asks a harder question: can you hold a code in your head while something is actively trying to scramble it?',
        approach:
          'Every round runs memorise → distract → recall. A distraction engine shuffles five self-contained mini-games (mental maths, pattern match, glitch flashes, reaction time, reverse typing), so adding a new one is a one-line change. Codes are generated and scored on the NestJS server, character by character, so the browser never decides its own score.',
        outcome:
          'A playable game with three difficulty tiers, sound design, player profiles, an all-time / daily / weekly leaderboard, and an admin dashboard for users and game sessions.',
      },
      techStack: [
        'React 19',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Framer Motion',
        'Zustand',
        'Howler.js',
        'NestJS',
        'Prisma',
        'PostgreSQL',
      ],
      features: [
        'Easy, medium and hard modes: 6, 9 or 12-character codes',
        'Distraction phase built from five shuffled mini-games',
        'Server-side scoring: base points, time bonus and positional accuracy',
        'One submission per game, enforced on the server',
        'Leaderboard with all-time, daily and weekly filters',
        'Player profiles and game history',
        'Admin dashboard for users and sessions',
        'Sound design with Howler.js and glitch effects',
      ],
      gallery: [
        { src: '/images/ghostcode-hero.png', alt: 'Ghost Code landing screen', caption: 'Landing screen' },
        { src: '/images/ghostcode-rules.png', alt: 'Ghost Code how-to-play rules panel', caption: 'How to play' },
        { src: '/images/ghostcode-register.png', alt: 'Ghost Code registration form', caption: 'Account registration' },
      ],
      liveUrl: 'https://ghost-code.vercel.app',
      repoUrl: 'https://github.com/Devkay579/Ghost-code',
    }}
  />
);

export default React.memo(GhostCodeRealm);
