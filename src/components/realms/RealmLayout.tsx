import { useState, type CSSProperties, type ReactElement, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Github, X } from 'lucide-react';
import { realmThemes, type RealmSkin, type RealmTheme } from './realmThemes';

export interface RealmStory {
  brief?: string;
  approach?: string;
  outcome?: string;
}

export interface RealmImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface RealmHighlight {
  value: string;
  label: string;
}

export interface RealmData {
  title: string;
  year: string;
  role: string;
  tag?: string;
  skin: RealmSkin;
  /** One-line hook shown in the hero. */
  tagline?: string;
  image?: { src: string; alt: string };
  description: string;
  /** Hard facts about the build (counts, limits), shown under the hero. */
  highlights?: RealmHighlight[];
  techStack: string[];
  features: string[];
  story?: RealmStory;
  quote?: string;
  gallery?: RealmImage[];
  liveUrl?: string;
  repoUrl?: string;
}

/* Colour helpers: every skin sets the same CSS variables on the page root. */
const c = {
  bg: 'bg-[var(--r-bg)]',
  surface: 'bg-[var(--r-surface)]',
  surface2: 'bg-[var(--r-surface2)]',
  accentBg: 'bg-[var(--r-accent)]',
  accent2Bg: 'bg-[var(--r-accent2)]',
  ink: 'text-[color:var(--r-ink)]',
  soft: 'text-[color:var(--r-soft)]',
  muted: 'text-[color:var(--r-muted)]',
  accent: 'text-[color:var(--r-accent)]',
  accent2: 'text-[color:var(--r-accent2)]',
  onAccent: 'text-[color:var(--r-on-accent)]',
  line: 'border-[color:var(--r-line)]',
};

const themeVars = (t: RealmTheme) =>
  ({
    '--r-bg': t.vars.bg,
    '--r-surface': t.vars.surface,
    '--r-surface2': t.vars.surface2,
    '--r-ink': t.vars.ink,
    '--r-soft': t.vars.soft,
    '--r-muted': t.vars.muted,
    '--r-line': t.vars.line,
    '--r-accent': t.vars.accent,
    '--r-on-accent': t.vars.onAccent,
    '--r-accent2': t.vars.accent2,
  }) as CSSProperties;

const buttonShape: Record<RealmSkin, string> = {
  terminal: 'rounded-none font-mono text-sm',
  storefront: 'rounded-full font-semibold',
  hotel: 'rounded-none uppercase tracking-[0.18em] text-xs font-semibold',
  salon: 'rounded-full uppercase tracking-[0.2em] text-xs font-medium',
  editorial: 'rounded-none font-semibold',
  exchange: 'rounded-lg font-semibold',
};

/* ------------------------------------------------------------------ */

const Actions = ({
  skin,
  t,
  liveUrl,
  repoUrl,
  center,
}: {
  skin: RealmSkin;
  t: RealmTheme;
  liveUrl?: string;
  repoUrl?: string;
  center?: boolean;
}) => {
  if (!liveUrl && !repoUrl) return null;
  const base = `inline-flex items-center justify-center gap-2 px-6 py-3 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--r-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--r-bg)] ${buttonShape[skin]}`;
  const wrap = (s: string) => (skin === 'terminal' ? `[ ${s} ]` : s);
  return (
    <div className={`flex flex-wrap gap-3 ${center ? 'justify-center' : ''}`}>
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} ${c.accentBg} ${c.onAccent} hover:shadow-lg ${
            skin === 'terminal' ? 'hover:shadow-[0_0_24px_rgba(0,255,65,0.45)]' : ''
          }`}
        >
          {wrap(t.labels.live)} <ArrowUpRight size={16} />
        </a>
      )}
      {repoUrl && (
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} border ${c.line} ${c.ink} hover:border-[color:var(--r-accent)]`}
        >
          <Github size={16} /> {wrap(t.labels.repo)}
        </a>
      )}
    </div>
  );
};

const SectionTitle = ({ skin, t, children }: { skin: RealmSkin; t: RealmTheme; children: ReactNode }) => {
  if (skin === 'terminal') {
    return (
      <h2 className={`font-mono text-base sm:text-lg mb-6 ${c.ink}`}>
        <span className={c.accent}>$</span> {children}
      </h2>
    );
  }
  if (skin === 'editorial') {
    return (
      <h2 className={`border-t-2 border-[color:var(--r-ink)] pt-3 mb-8 ${t.label} ${c.ink}`}>{children}</h2>
    );
  }
  if (skin === 'exchange') {
    return (
      <h2 className={`mb-6 flex items-center gap-3 ${t.label} ${c.accent}`}>
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--r-accent)]" /> {children}
      </h2>
    );
  }
  if (skin === 'salon') {
    return (
      <h2 className={`mb-8 text-center ${t.display} text-3xl sm:text-4xl ${c.accent}`}>
        <span className={`block not-italic text-sm mb-2 ${c.accent2}`}>✦</span>
        {children}
      </h2>
    );
  }
  if (skin === 'hotel') {
    return (
      <h2 className={`mb-8 flex items-center gap-4 ${t.display} text-3xl sm:text-4xl ${c.ink}`}>
        <span className="h-px w-10 bg-[var(--r-accent2)]" />
        {children}
      </h2>
    );
  }
  return <h2 className={`mb-6 ${t.display} text-3xl sm:text-4xl ${c.ink}`}>{children}</h2>;
};

/* ----------------------------- Heroes ------------------------------ */

interface HeroProps {
  data: RealmData;
  t: RealmTheme;
}

const metaLine = (d: RealmData) => [d.role, d.tag, d.year].filter(Boolean) as string[];

const TerminalHero = ({ data, t }: HeroProps) => (
  <div className={`border ${c.line} ${c.surface} shadow-[0_0_80px_-30px_rgba(0,255,65,0.45)]`}>
    <div className={`flex items-center gap-2 px-4 py-2.5 border-b ${c.line}`}>
      <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
      <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
      <span className="h-3 w-3 rounded-full bg-[#28C840]" />
      <span className={`ml-3 truncate ${t.label} ${c.muted}`}>ghost-code — bash — {data.year}</span>
    </div>
    <div className="p-5 sm:p-8 md:p-10">
      <p className={`${t.label} ${c.muted}`}>{t.labels.kicker}</p>
      <p className={`${t.label} ${c.soft} mt-1`}>
        &gt; booting memory core ........ <span className={c.accent}>ok</span>
      </p>
      <h1
        className={`realm-glitch ${t.display} ${c.accent} mt-6 text-5xl sm:text-7xl md:text-8xl leading-none`}
        data-text={data.title}
      >
        {data.title}
      </h1>
      {data.tagline && (
        <p className={`mt-5 text-base sm:text-lg ${c.ink}`}>
          &gt; {data.tagline}
          <span className={`realm-cursor ${c.accent}`} aria-hidden />
        </p>
      )}
      <p className={`mt-5 ${t.label} ${c.muted} break-words`}>
        role=<span className={c.soft}>"{data.role}"</span> type=<span className={c.soft}>"{data.tag}"</span> year=
        <span className={c.soft}>{data.year}</span>
      </p>
      <div className="mt-8">
        <Actions skin="terminal" t={t} liveUrl={data.liveUrl} repoUrl={data.repoUrl} />
      </div>
      {data.image && (
        <figure className={`mt-10 border ${c.line}`}>
          <img src={data.image.src} alt={data.image.alt} className="w-full opacity-90" />
        </figure>
      )}
    </div>
  </div>
);

const StorefrontHero = ({ data, t }: HeroProps) => (
  <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14 items-center">
    <div>
      <span className={`inline-flex rounded-full border ${c.line} px-3.5 py-1.5 ${t.label} ${c.accent}`}>
        {t.labels.kicker}
      </span>
      <h1 className={`${t.display} ${c.accent} mt-5 text-5xl sm:text-6xl md:text-7xl leading-[0.95]`}>{data.title}</h1>
      {data.tagline && <p className={`mt-5 text-lg sm:text-xl ${c.soft} max-w-md`}>{data.tagline}</p>}
      <ul className="mt-6 flex flex-wrap gap-2">
        {metaLine(data).map((m) => (
          <li key={m} className={`rounded-full ${c.surface2} px-3.5 py-1.5 text-sm font-semibold ${c.ink}`}>
            {m}
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Actions skin="storefront" t={t} liveUrl={data.liveUrl} repoUrl={data.repoUrl} />
      </div>
    </div>
    {data.image && (
      <div className="relative">
        <div className={`rounded-[2rem] overflow-hidden border ${c.line} ${c.surface} shadow-[0_30px_60px_-30px_rgba(74,52,18,0.45)]`}>
          <img src={data.image.src} alt={data.image.alt} className="w-full" />
        </div>
        {data.liveUrl && (
          <div
            className={`absolute -top-5 -right-1 sm:-right-5 grid h-24 w-24 rotate-12 place-items-center rounded-full ${c.accent2Bg} text-[#2A1E0E] text-center text-xs font-bold uppercase leading-tight tracking-wider shadow-lg`}
          >
            Live
            <br />
            store
          </div>
        )}
      </div>
    )}
  </div>
);

const HotelHero = ({ data, t }: HeroProps) => (
  <div>
    <div className={`rounded-2xl ${c.accentBg} ${c.onAccent} px-6 sm:px-12 pt-14 sm:pt-20 ${data.image ? 'pb-36 sm:pb-56' : 'pb-16'} text-center`}>
      <p className={`${t.label} ${c.accent2}`}>✦ {t.labels.kicker} ✦</p>
      <h1 className={`${t.display} mt-6 text-5xl sm:text-7xl md:text-8xl leading-[0.95]`}>{data.title}</h1>
      {data.tagline && (
        <p className="mt-6 font-display italic text-lg sm:text-2xl opacity-80 max-w-2xl mx-auto">{data.tagline}</p>
      )}
      <p className={`mt-8 flex flex-wrap justify-center gap-x-4 gap-y-1 ${t.label} opacity-80`}>
        {metaLine(data).map((m, i) => (
          <span key={m} className="inline-flex items-center gap-4">
            {i > 0 && <span className={c.accent2}>◆</span>}
            {m}
          </span>
        ))}
      </p>
    </div>
    {data.image && (
      <figure className={`relative -mt-28 sm:-mt-44 mx-auto max-w-4xl p-2 sm:p-3 ${c.surface} rounded-xl border ${c.line} shadow-2xl`}>
        <img src={data.image.src} alt={data.image.alt} className="w-full rounded-lg" />
      </figure>
    )}
    <div className="mt-10">
      <Actions skin="hotel" t={t} liveUrl={data.liveUrl} repoUrl={data.repoUrl} center />
    </div>
  </div>
);

const SalonHero = ({ data, t }: HeroProps) => (
  <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-12 md:gap-16 items-center">
    <div>
      <p className={`${t.label} ${c.accent}`}>{t.labels.kicker}</p>
      <h1 className={`${t.display} ${c.accent} mt-5 text-5xl sm:text-7xl lg:text-8xl leading-[0.95] break-words`}>
        {data.title}
      </h1>
      <div className="mt-7 h-px w-16 bg-[var(--r-accent2)]" />
      {data.tagline && <p className={`mt-7 text-lg sm:text-xl ${c.soft} max-w-md`}>{data.tagline}</p>}
      <p className={`mt-6 ${t.label} ${c.muted}`}>{metaLine(data).join('  ·  ')}</p>
      <div className="mt-9">
        <Actions skin="salon" t={t} liveUrl={data.liveUrl} repoUrl={data.repoUrl} />
      </div>
    </div>
    {data.image && (
      <div className="relative mx-auto w-full max-w-sm md:max-w-md">
        <div className={`absolute inset-0 translate-x-4 translate-y-4 rounded-t-full ${c.surface2}`} />
        <div className={`relative aspect-[4/5] rounded-t-full overflow-hidden border ${c.line} ${c.surface}`}>
          <img src={data.image.src} alt={data.image.alt} className="h-full w-full object-cover object-[88%_center]" />
        </div>
      </div>
    )}
  </div>
);

const EditorialHero = ({ data, t }: HeroProps) => (
  <header>
    <div className={`flex flex-wrap justify-between gap-x-6 gap-y-1 border-y-2 border-[color:var(--r-ink)] py-2.5 ${t.label} ${c.ink}`}>
      <span>{t.labels.kicker}</span>
      <span className="hidden sm:inline">{data.tag}</span>
      <span>{data.year}</span>
    </div>
    <h1 className={`${t.display} ${c.ink} mt-8 text-[clamp(3rem,10vw,8.5rem)] leading-[0.88]`}>{data.title}</h1>
    <div className={`mt-10 grid md:grid-cols-[1fr_2fr] gap-8 md:gap-12 border-t ${c.line} pt-8`}>
      <div>
        {data.tagline && <p className={`text-xl sm:text-2xl font-medium leading-snug ${c.ink}`}>{data.tagline}</p>}
        <p className={`mt-5 ${t.label} ${c.accent}`}>By Kayode Ogbetah · {data.role}</p>
        <div className="mt-8">
          <Actions skin="editorial" t={t} liveUrl={data.liveUrl} repoUrl={data.repoUrl} />
        </div>
      </div>
      {data.image && (
        <figure>
          <img src={data.image.src} alt={data.image.alt} className={`w-full border ${c.line}`} />
          <figcaption className={`mt-2 text-xs ${c.muted}`}>{data.image.alt}</figcaption>
        </figure>
      )}
    </div>
  </header>
);

const PulseChart = ({ t }: { t: RealmTheme }) => {
  const reduce = useReducedMotion();
  const pts = [62, 58, 64, 55, 57, 49, 52, 44, 47, 40, 43, 36, 39, 33];
  const step = 400 / (pts.length - 1);
  const line = pts.map((y, i) => `${(i * step).toFixed(1)},${(100 - y) * 2}`).join(' ');
  return (
    <div className={`rounded-xl border ${c.line} ${c.surface} p-5 sm:p-6`}>
      <div className="flex items-center justify-between">
        <span className={`${t.label} ${c.muted}`}>Price trend · illustration</span>
        <span className={`inline-flex items-center gap-1.5 ${t.label} ${c.accent}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--r-accent)] animate-pulse" /> Live data in app
        </span>
      </div>
      <svg viewBox="0 0 400 160" className="mt-5 w-full h-auto" role="img" aria-label="Illustrative falling price line">
        <defs>
          <linearGradient id="pp-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={t.vars.accent} stopOpacity="0.28" />
            <stop offset="100%" stopColor={t.vars.accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[40, 80, 120].map((y) => (
          <line key={y} x1="0" x2="400" y1={y} y2={y} stroke={t.vars.line} strokeDasharray="3 5" />
        ))}
        <polygon points={`0,160 ${line} 400,160`} fill="url(#pp-fill)" />
        <motion.polyline
          points={line}
          fill="none"
          stroke={t.vars.accent}
          strokeWidth="2.5"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />
      </svg>
    </div>
  );
};

const ExchangeHero = ({ data, t }: HeroProps) => {
  const tickerItems = [...(data.highlights ?? []).map((h) => `${h.label} ${h.value}`), ...data.techStack];
  return (
    <div>
      <div className={`overflow-hidden border-y ${c.line} py-2.5`} aria-hidden>
        <div className="realm-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0">
              {tickerItems.map((item, i) => (
                <span key={`${dup}-${i}`} className={`mx-6 whitespace-nowrap ${t.label} ${c.soft}`}>
                  <span className={i % 3 === 1 ? c.accent2 : c.accent}>{i % 3 === 1 ? '▼' : '▲'}</span> {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-12 grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-center">
        <div>
          <p className={`${t.label} ${c.accent}`}>{t.labels.kicker}</p>
          <h1 className={`${t.display} ${c.ink} mt-4 text-5xl sm:text-7xl leading-[0.95]`}>{data.title}</h1>
          {data.tagline && <p className={`mt-5 text-lg sm:text-xl ${c.soft} max-w-lg`}>{data.tagline}</p>}
          <dl className={`mt-7 grid grid-cols-3 gap-px overflow-hidden rounded-xl border ${c.line} bg-[var(--r-line)]`}>
            {[
              ['Role', data.role],
              ['Type', data.tag ?? '—'],
              ['Year', data.year],
            ].map(([k, v]) => (
              <div key={k} className={`${c.surface} p-3 sm:p-4`}>
                <dt className={`${t.label} ${c.muted}`}>{k}</dt>
                <dd className={`mt-1 text-sm font-semibold ${c.ink}`}>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8">
            <Actions skin="exchange" t={t} liveUrl={data.liveUrl} repoUrl={data.repoUrl} />
          </div>
        </div>
        {data.image ? (
          <img src={data.image.src} alt={data.image.alt} className={`w-full rounded-xl border ${c.line}`} />
        ) : (
          <PulseChart t={t} />
        )}
      </div>
    </div>
  );
};

const heroes: Record<RealmSkin, (p: HeroProps) => ReactElement> = {
  terminal: TerminalHero,
  storefront: StorefrontHero,
  hotel: HotelHero,
  salon: SalonHero,
  editorial: EditorialHero,
  exchange: ExchangeHero,
};

/* --------------------------- Body blocks --------------------------- */

const Highlights = ({ skin, t, items }: { skin: RealmSkin; t: RealmTheme; items: RealmHighlight[] }) => (
  <dl className={`grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4`}>
    {items.map((h) => (
      <div
        key={h.label}
        className={
          skin === 'editorial'
            ? `border-t-2 border-[color:var(--r-accent)] pt-4`
            : skin === 'hotel'
            ? `border-t ${c.line} pt-5 text-center`
            : `${c.surface} border ${c.line} ${t.radius} p-5`
        }
      >
        <div className="flex flex-col-reverse">
          <dt className={`mt-2.5 ${t.label} ${c.muted}`}>{h.label}</dt>
          <dd className={`${t.display} ${c.accent} text-3xl sm:text-4xl leading-none`}>
            {skin === 'terminal' ? `[${h.value}]` : h.value}
          </dd>
        </div>
      </div>
    ))}
  </dl>
);

const Story = ({ skin, t, story }: { skin: RealmSkin; t: RealmTheme; story: RealmStory }) => {
  const parts = [story.brief, story.approach, story.outcome]
    .map((text, i) => ({ text, heading: t.labels.story[i], index: t.storyIndex(i) }))
    .filter((p): p is { text: string; heading: string; index: string } => !!p.text);
  if (!parts.length) return null;
  const cols = parts.length === 3 ? 'md:grid-cols-3' : parts.length === 2 ? 'md:grid-cols-2' : '';
  return (
    <div className={`grid gap-5 ${cols}`}>
      {parts.map((p) => (
        <article
          key={p.heading}
          className={
            skin === 'editorial'
              ? 'border-t-2 border-[color:var(--r-ink)] pt-4'
              : skin === 'hotel'
              ? `text-center px-2`
              : `${c.surface} border ${c.line} ${t.radius} p-6`
          }
        >
          <span
            className={
              skin === 'hotel'
                ? `block ${t.display} text-4xl ${c.accent2}`
                : skin === 'salon'
                ? `block text-lg ${c.accent2}`
                : `${t.label} ${c.accent}`
            }
          >
            {p.index}
          </span>
          <h3
            className={`mt-3 ${skin === 'terminal' ? 'font-mono text-base' : `${t.display} text-2xl`} ${
              skin === 'salon' ? c.accent : c.ink
            }`}
          >
            {skin === 'terminal' ? `> ${p.heading}` : p.heading}
          </h3>
          <p className={`mt-3 leading-relaxed ${c.soft} ${skin === 'terminal' ? 'text-sm' : 'text-[0.9375rem]'}`}>
            {p.text}
          </p>
        </article>
      ))}
    </div>
  );
};

const Features = ({ skin, t, items }: { skin: RealmSkin; t: RealmTheme; items: string[] }) => {
  if (skin === 'terminal') {
    return (
      <ul className={`border ${c.line} ${c.surface} p-5 sm:p-6 space-y-2.5 text-sm`}>
        {items.map((f) => (
          <li key={f} className="flex gap-3">
            <span className={`${c.accent} shrink-0`}>[✓]</span>
            <span className={c.soft}>{f}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (skin === 'storefront') {
    return (
      <ul className="grid sm:grid-cols-2 gap-3">
        {items.map((f) => (
          <li key={f} className={`flex gap-3 ${c.surface} border ${c.line} rounded-2xl p-4`}>
            <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${c.accentBg} ${c.onAccent}`}>
              <Check size={14} strokeWidth={3} />
            </span>
            <span className={`text-[0.9375rem] leading-snug ${c.ink}`}>{f}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (skin === 'editorial') {
    return (
      <ol className="grid sm:grid-cols-2 gap-x-10">
        {items.map((f, i) => (
          <li key={f} className={`flex gap-5 border-b ${c.line} py-4`}>
            <span className={`${t.display} ${c.accent} text-2xl leading-none w-8 shrink-0`}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className={`leading-snug ${c.ink}`}>{f}</span>
          </li>
        ))}
      </ol>
    );
  }
  if (skin === 'exchange') {
    return (
      <ul className={`overflow-hidden rounded-xl border ${c.line} divide-y divide-[color:var(--r-line)]`}>
        {items.map((f, i) => (
          <li key={f} className={`flex items-start gap-4 ${c.surface} px-4 sm:px-5 py-3.5`}>
            <span className={`font-mono text-xs ${c.muted} pt-0.5 w-6 shrink-0`}>{String(i + 1).padStart(2, '0')}</span>
            <span className={`flex-1 text-[0.9375rem] leading-snug ${c.ink}`}>{f}</span>
            <span className={`hidden sm:inline-flex items-center gap-1.5 font-mono text-[0.6875rem] uppercase ${c.accent}`}>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--r-accent)]" /> Built
            </span>
          </li>
        ))}
      </ul>
    );
  }
  // hotel + salon: refined ruled lists
  return (
    <ul className={`grid ${skin === 'hotel' ? 'sm:grid-cols-2 gap-x-10' : 'max-w-2xl mx-auto'}`}>
      {items.map((f) => (
        <li key={f} className={`flex gap-4 border-b ${c.line} py-4`}>
          <span className={`${c.accent2} shrink-0 ${skin === 'hotel' ? 'text-[0.6rem] pt-1.5' : 'text-sm pt-0.5'}`}>
            {skin === 'hotel' ? '◆' : '✦'}
          </span>
          <span className={`leading-snug ${c.ink}`}>{f}</span>
        </li>
      ))}
    </ul>
  );
};

const Stack = ({ skin, items, title }: { skin: RealmSkin; items: string[]; title: string }) => {
  if (skin === 'terminal') {
    return (
      <pre className={`border ${c.line} ${c.surface} p-5 sm:p-6 text-sm leading-relaxed overflow-x-auto`}>
        <code>
          <span className={c.muted}>{'{'}</span>
          {'\n'}
          {'  '}
          <span className={c.accent}>"stack"</span>
          <span className={c.muted}>: [</span>
          {'\n'}
          {items.map((s, i) => (
            <span key={s}>
              {'    '}
              <span className={c.ink}>"{s}"</span>
              <span className={c.muted}>{i < items.length - 1 ? ',' : ''}</span>
              {'\n'}
            </span>
          ))}
          {'  '}
          <span className={c.muted}>]</span>
          {'\n'}
          <span className={c.muted}>{'}'}</span>
        </code>
      </pre>
    );
  }
  if (skin === 'storefront') {
    return (
      <div className={`${c.surface} border-2 border-dashed ${c.line} p-6 font-mono text-sm ${c.ink}`}>
        <p className="text-center font-bold tracking-[0.2em] uppercase">{title}</p>
        <p className={`text-center text-xs ${c.muted} mt-1`}>Case study · Build receipt</p>
        <div className={`my-4 border-t border-dashed ${c.line}`} />
        <ul className="space-y-1.5">
          {items.map((s) => (
            <li key={s} className="flex items-baseline gap-2">
              <span className="truncate">{s}</span>
              <span className={`flex-1 border-b border-dotted ${c.line} translate-y-[-3px]`} />
              <span className={c.muted}>x1</span>
            </li>
          ))}
        </ul>
        <div className={`my-4 border-t border-dashed ${c.line}`} />
        <p className="flex justify-between font-bold">
          <span>TOTAL</span>
          <span>{items.length} items</span>
        </p>
        <p className={`mt-4 text-center text-xs ${c.muted}`}>*** Thank you for shopping ***</p>
      </div>
    );
  }
  const chip =
    skin === 'editorial'
      ? `border ${c.line} px-3 py-1.5 text-sm ${c.ink}`
      : skin === 'exchange'
      ? `rounded-md border ${c.line} ${c.surface} px-3 py-1.5 font-mono text-xs ${c.ink}`
      : skin === 'hotel'
      ? `border ${c.line} ${c.surface} px-3.5 py-1.5 text-sm ${c.ink}`
      : `rounded-full ${c.surface2} px-4 py-1.5 text-sm ${c.ink}`;
  return (
    <ul className={`flex flex-wrap gap-2 ${skin === 'salon' ? 'justify-center' : ''}`}>
      {items.map((s) => (
        <li key={s} className={chip}>
          {s}
        </li>
      ))}
    </ul>
  );
};

/* ------------------------------ Page ------------------------------- */

const RealmLayout = ({ data }: { data: RealmData }) => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { skin, description, techStack, features, story, quote, gallery, highlights } = data;
  const t = realmThemes[skin];
  const Hero = heroes[skin];
  const centeredHeads = skin === 'salon';

  const reveal = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-80px' },
        transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <div
      style={themeVars(t)}
      className={`relative min-h-screen overflow-hidden ${c.bg} ${c.ink} ${t.body} pt-20 md:pt-24 pb-24 selection:bg-[var(--r-accent)] selection:text-[color:var(--r-on-accent)]`}
    >
      {skin === 'terminal' && <div aria-hidden className="realm-scanlines pointer-events-none fixed inset-0 z-[1]" />}
      {skin === 'exchange' && <div aria-hidden className="realm-grid pointer-events-none absolute inset-0" />}

      <div className="page relative z-[2]">
        <button
          onClick={() => navigate('/')}
          className={`group mb-8 inline-flex items-center gap-2 ${t.label} ${c.muted} hover:text-[color:var(--r-accent)] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--r-accent)] rounded`}
        >
          <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
          {t.labels.back}
        </button>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <Hero data={data} t={t} />
        </motion.div>

        {highlights && highlights.length > 0 && (
          <motion.section {...reveal} className="mt-16 sm:mt-20" aria-label="Highlights">
            <Highlights skin={skin} t={t} items={highlights} />
          </motion.section>
        )}

        <motion.section
          {...reveal}
          className={`mt-20 sm:mt-28 grid gap-6 ${centeredHeads ? 'text-center max-w-3xl mx-auto' : 'md:grid-cols-[14rem_1fr] md:gap-12'}`}
        >
          <SectionTitle skin={skin} t={t}>
            {t.labels.overview}
          </SectionTitle>
          <div>
            <p className={`text-lg sm:text-xl leading-relaxed ${c.soft} ${skin === 'terminal' ? 'text-base sm:text-lg' : ''}`}>
              {description}
            </p>
            {quote && (
              <blockquote
                className={`mt-8 border-l-4 border-[color:var(--r-accent)] pl-5 ${t.display} text-xl sm:text-2xl ${c.accent}`}
              >
                “{quote}”
              </blockquote>
            )}
          </div>
        </motion.section>

        {story && (
          <motion.section {...reveal} className="mt-20 sm:mt-28">
            <Story skin={skin} t={t} story={story} />
          </motion.section>
        )}

        <motion.section {...reveal} className="mt-20 sm:mt-28">
          <SectionTitle skin={skin} t={t}>
            {t.labels.features}
          </SectionTitle>
          <Features skin={skin} t={t} items={features} />
        </motion.section>

        <motion.section {...reveal} className={`mt-20 sm:mt-28 ${skin === 'storefront' ? 'max-w-md' : ''}`}>
          <SectionTitle skin={skin} t={t}>
            {t.labels.stack}
          </SectionTitle>
          <Stack skin={skin} items={techStack} title={data.title} />
        </motion.section>

        {gallery && gallery.length > 0 && (
          <motion.section {...reveal} className="mt-20 sm:mt-28">
            <SectionTitle skin={skin} t={t}>
              {t.labels.gallery}
            </SectionTitle>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {gallery.map((shot, i) => (
                <motion.button
                  key={shot.src}
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  className="group text-left outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--r-accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[color:var(--r-bg)]"
                  whileHover={shouldReduceMotion ? {} : { y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                >
                  <div className={`overflow-hidden border ${c.line} ${c.surface} ${t.radius === 'rounded-3xl' ? 'rounded-2xl' : t.radius}`}>
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      className="w-full aspect-[16/10] object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      onError={(e) => {
                        (e.currentTarget.closest('button') as HTMLElement | null)?.style.setProperty('display', 'none');
                      }}
                    />
                  </div>
                  {shot.caption && (
                    <p className={`mt-3 flex items-baseline gap-2 text-sm ${c.ink}`}>
                      <span className={`${t.label} ${c.accent}`}>
                        {skin === 'terminal' ? `./0${i + 1}` : String(i + 1).padStart(2, '0')}
                      </span>
                      {shot.caption}
                    </p>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.section>
        )}

        {(data.liveUrl || data.repoUrl) && (
          <motion.section {...reveal} className={`mt-20 sm:mt-28 border-t ${c.line} pt-12 text-center`}>
            <p className={`${t.display} text-3xl sm:text-4xl ${skin === 'salon' ? c.accent : c.ink}`}>
              {skin === 'terminal' ? '> ready when you are_' : `See ${data.title} for yourself`}
            </p>
            <div className="mt-8">
              <Actions skin={skin} t={t} liveUrl={data.liveUrl} repoUrl={data.repoUrl} center />
            </div>
          </motion.section>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {gallery && lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Close screenshot preview"
            >
              <X size={22} />
            </button>

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + gallery.length) % gallery.length));
                  }}
                  className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-white"
                  aria-label="Previous screenshot"
                >
                  <ArrowLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % gallery.length));
                  }}
                  className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-white"
                  aria-label="Next screenshot"
                >
                  <ArrowLeft size={22} className="rotate-180" />
                </button>
              </>
            )}

            <motion.div
              key={lightboxIndex}
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={gallery[lightboxIndex].src}
                alt={gallery[lightboxIndex].alt}
                className="w-full h-auto max-h-[80vh] object-contain rounded-xl shadow-2xl"
              />
              {gallery[lightboxIndex].caption && (
                <p className="text-center text-white/80 text-sm mt-4">{gallery[lightboxIndex].caption}</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RealmLayout;
