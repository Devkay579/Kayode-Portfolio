import SectionWrapper from '../ui/SectionWrapper';
import SectionHeading from '../ui/SectionHeading';
import { MapPin } from 'lucide-react';

interface Role {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack?: string[];
  current?: boolean;
}

const experiences: Role[] = [
  {
    company: 'Dorman Long Engineering',
    role: 'IT Personnel',
    period: 'Present',
    location: 'Lagos, Nigeria',
    summary:
      'Building internal business applications for the company’s IT and medical teams, from the database up to the interface staff use every day.',
    highlights: [
      'Built an IT service desk covering support tickets, asset management and visitor management, with staff sign-in by employee code and surname, and email notifications.',
      'Built a clinic management app for the company clinic: employee medical records, daily treatment logs, drug inventory, and alcohol & drug test results.',
      'Designed the REST APIs and data models behind them in NestJS, TypeORM and PostgreSQL, with role-protected routes and JWT auth.',
      'Built dashboards with React Query and Recharts, and joined the team’s code reviews and performance work.',
    ],
    stack: ['React', 'TypeScript', 'NestJS', 'TypeORM', 'PostgreSQL', 'Tailwind CSS', 'React Query'],
    current: true,
  },
  {
    company: 'ULeval',
    role: 'Frontend Engineer Intern',
    period: '06/2024 – 10/2024 & 08/2025 – 11/2025',
    location: 'Lagos, Nigeria',
    summary: 'Two stints on the frontend team, shipping responsive product interfaces.',
    highlights: [
      'Built and maintained responsive web interfaces in React, JavaScript, HTML and Tailwind CSS.',
      'Translated UI/UX designs into working frontend code.',
      'Took part in code reviews, testing and debugging with the development team.',
    ],
    stack: ['React', 'JavaScript', 'HTML', 'Tailwind CSS'],
  },
  {
    company: 'Digital Autonomy IT',
    role: 'Networking Intern',
    period: '06/2023 – 10/2023',
    location: 'Lagos, Nigeria',
    summary: 'Hands-on network infrastructure work for office and client sites.',
    highlights: [
      'Configured and deployed Cisco switches to optimise network infrastructure.',
      'Installed and tested Ethernet connections for office and client environments.',
      'Assisted with routine network troubleshooting and maintenance.',
    ],
  },
];

const Experience = () => (
  <section id="experience" className="section">
    <div className="page">
      <SectionHeading index="03" label="Experience" title="Work chronicle" />

      <ol className="relative border-l border-forest/25 ml-1.5 md:ml-0 md:border-l-0">
        {experiences.map((exp, index) => (
          <SectionWrapper key={exp.company} delay={index * 0.08}>
            <li className="relative pl-8 md:pl-0 pb-12 md:grid md:grid-cols-[14rem_1fr] md:gap-12 md:border-t md:border-ink/10 md:pt-8 md:pb-10">
              {/* Timeline dot (mobile) */}
              <span
                className={`absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full border-[3px] border-paper md:hidden ${
                  exp.current ? 'bg-forest' : 'bg-forest/40'
                }`}
              />

              <div className="mb-3 md:mb-0">
                <p className="font-mono text-xs text-ink-muted leading-relaxed">{exp.period}</p>
                {exp.current && (
                  <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-forest/10 px-2.5 py-0.5 text-xs font-semibold text-forest">
                    <span className="h-1.5 w-1.5 rounded-full bg-forest" /> Current
                  </span>
                )}
              </div>

              <div className="max-w-2xl">
                <h3 className="font-display text-2xl md:text-[1.75rem] leading-tight text-ink">{exp.role}</h3>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem]">
                  <span className="font-semibold text-forest">{exp.company}</span>
                  <span className="flex items-center gap-1 text-ink-muted">
                    <MapPin size={13} /> {exp.location}
                  </span>
                </p>
                <p className="mt-4 text-ink leading-relaxed">{exp.summary}</p>
                <ul className="mt-4 space-y-2.5">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-ink-soft leading-relaxed">
                      <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-forest/60" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                {exp.stack && (
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${exp.company} tech stack`}>
                    {exp.stack.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-ink/10 bg-white/60 px-2.5 py-0.5 font-mono text-[0.6875rem] text-ink-soft"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          </SectionWrapper>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
