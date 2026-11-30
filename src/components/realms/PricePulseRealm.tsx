import React from 'react';
import RealmLayout from './RealmLayout';

const PricePulseRealm = () => (
  <RealmLayout
    data={{
      title: 'Price Pulse',
      year: '2026',
      role: 'Full Stack Developer',
      tag: 'Price Tracking',
      skin: 'exchange',
      tagline: 'Know the fair price before you buy.',
      description:
        'Price Pulse is a crowdsourced price tracker for Nigeria. Shoppers report what they paid for everyday goods (rice, cement, petrol, phones, transport fares) in their city and market. The app turns those reports into 7- and 30-day averages, flags sudden price spikes, and shows how much to trust each number with a confidence score built from how many people reported, how credible they are, and how recent the reports are.',
      highlights: [
        { value: '15', label: 'States covered' },
        { value: '97', label: 'Cities' },
        { value: '59', label: 'Products · 7 categories' },
        { value: '0–100%', label: 'Confidence per price' },
      ],
      story: {
        brief:
          'Prices for the same bag of rice or bag of cement can differ widely between Lagos, Kano and Port Harcourt, and they move every week. Shoppers have no shared, trustworthy reference for what a fair price is where they live.',
        approach:
          'A NestJS + Prisma API over PostgreSQL models a state → city → market location tree. Every contributor starts at 0.5 credibility and gains +0.01 per report, capped at 1.0. For each product in each city, a metrics job (hourly, and again after every new report) works out 7- and 30-day averages and their change against the previous period, flags a spike when the 7-day average runs 20% above the 30-day one, and scores confidence as 40% report volume, 40% average contributor credibility and 20% recency. A 5-minute cooldown per product and location, plus per-IP rate limiting, keeps spam out.',
        outcome:
          'A working product with accounts and email password reset, a three-step price submission with photo upload, product pages showing averages, 7- and 30-day change, confidence and spike warnings, contributor profiles with a credibility meter, and an admin console. It is not hosted yet.',
      },
      techStack: [
        'React 19',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Framer Motion',
        'Zustand',
        'Recharts',
        'NestJS',
        'Prisma',
        'PostgreSQL',
        'Supabase Storage',
        'JWT auth',
        'Nodemailer',
        '@nestjs/schedule',
      ],
      features: [
        'Coverage of 15 states and 97 cities, with markets under each city',
        '59 products across food, building materials, energy, electronics, household, transport and health',
        'Three-step price report: product, location, then price with an optional photo',
        'Contributor credibility: starts at 0.5, +0.01 per report, capped at 1.0',
        'Confidence score per product and city: 40% volume, 40% credibility, 20% recency',
        'Spike alert when the 7-day average runs 20% above the 30-day average',
        '7- and 30-day averages and change, recomputed hourly and after each report',
        'Price trend chart built only from real reports, with a "not enough data" state',
        'Anti-spam: 5-minute cooldown per product and location, plus per-IP rate limiting',
        'Accounts with registration, login and email password reset',
        'Admin console for products, locations, reports, users, stats and settings',
        'Unit tests for auth, price submission, credibility and analytics',
      ],
      // Not hosted yet — uncomment when live.
      // liveUrl: 'https://pricepulse-demo.vercel.app',
      // repoUrl: 'https://github.com/yourusername/price-pulse',
    }}
  />
);

export default React.memo(PricePulseRealm);
