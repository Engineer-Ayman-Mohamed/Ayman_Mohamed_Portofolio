import React from 'react';
import {
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  PROFILE_DATA,
} from '../../data/portfolioData';
import {
  AwardMedalIcon,
  CheckVerifiedIcon,
  DocumentDossierIcon,
} from '../icons/CustomIcons';
import { SpotlightCard } from '../reactbits/SpotlightCard';

interface ExperienceEducationSectionProps {
  onOpenCvModal: () => void;
}

/**
 * Summarized Experience, Education, Certifications & Languages Section.
 */
export function ExperienceEducationSection({
  onOpenCvModal,
}: ExperienceEducationSectionProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto w-full max-w-[1320px] px-4 pt-16 pb-12 sm:px-6 lg:px-8"
    >
      <div className="gsap-section-header mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2
            id="experience-heading"
            className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-4xl mb-2"
          >
            Experience, education & certifications
          </h2>
          <p className="prose-measure text-sm sm:text-base text-ink-muted">
            Production .NET engineering at Enexabit, front-end development at MLSA (Microsoft),
            academic degree, and 12 verified credentials.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCvModal}
          className="pressable self-start sm:self-auto inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 font-mono text-xs font-bold text-ink-on-dark hover:bg-accent-bright cursor-pointer"
        >
          <DocumentDossierIcon className="h-4 w-4" />
          <span>Open Full 3-Page CV</span>
        </button>
      </div>

      {/* Experience & Education Grid */}
      <div className="mb-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Experience (7 cols) */}
        <div className="flex flex-col gap-5 lg:col-span-7">
          {EXPERIENCE_DATA.map((exp, idx) => (
            <SpotlightCard
              key={exp.id}
              variant={idx === 0 ? 'lime' : 'frosted'}
              className="gsap-scroll-card p-5 sm:p-6"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-xs font-bold text-ink-on-dark">
                    {exp.company}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {exp.employmentType}
                  </span>
                </div>
                <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                  {exp.period}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-ink mb-2">
                {exp.role}
              </h3>

              <ul className="mb-4 space-y-1.5 pl-0 list-none">
                {exp.highlights.slice(0, 3).map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-ink-muted"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="frosted-pill rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Education & Languages (5 cols) */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-5">
          <SpotlightCard variant="frosted" className="gsap-scroll-card p-5 sm:p-6">
            <h3 className="font-display text-xl font-bold text-ink mb-4">
              Education & diplomas
            </h3>
            <div className="space-y-3.5">
              {EDUCATION_DATA.map((edu) => (
                <div key={edu.id} className="gsap-blur-fade-item frosted-pill rounded-xl p-3.5">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-accent tabular-nums">
                      {edu.period}
                    </span>
                    <span className="rounded-md bg-accent/20 px-2 py-0.5 font-mono text-[10px] font-bold text-accent">
                      {edu.meta}
                    </span>
                  </div>
                  <h4 className="font-display text-sm font-bold text-ink">
                    {edu.institution}
                  </h4>
                  <p className="text-xs text-ink-muted">{edu.degree}</p>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Spoken Languages & Soft Skills Compact Widget */}
          <SpotlightCard variant="frosted" className="gsap-scroll-card p-5 sm:p-6">
            <h3 className="font-display text-lg font-bold text-ink mb-3">
              Languages & core strengths
            </h3>
            <div className="mb-3 grid grid-cols-3 gap-2">
              {PROFILE_DATA.languages.map((lang) => (
                <div key={lang.language} className="frosted-pill rounded-xl p-2.5 text-center">
                  <div className="font-display text-sm font-bold text-ink">
                    {lang.language}
                  </div>
                  <div className="font-mono text-[11px] text-accent">
                    {lang.proficiency}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PROFILE_DATA.softSkills.map((s) => (
                <span
                  key={s.title}
                  className="frosted-pill inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs font-semibold text-ink"
                >
                  <CheckVerifiedIcon className="h-3.5 w-3.5 text-accent" />
                  <span>{s.title}</span>
                </span>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>

      {/* Compact 12 Certifications Grid */}
      <SpotlightCard variant="frosted" className="gsap-scroll-card p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-ink-on-dark">
              <AwardMedalIcon className="h-5 w-5" />
            </span>
            <h3 className="font-display text-lg sm:text-xl font-bold text-ink">
              Verified certifications ({CERTIFICATIONS_DATA.length})
            </h3>
          </div>
          <span className="rounded-full bg-accent/20 border border-accent/40 px-3 py-1 font-mono text-xs font-bold text-accent">
            Top Performer · Route IT Back-End .NET
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS_DATA.map((cert) => (
            <div
              key={cert.id}
              className={`gsap-blur-fade-item rounded-xl p-3 ${
                cert.featured
                  ? 'bg-accent/15 border border-accent/40'
                  : 'frosted-pill'
              }`}
            >
              <div className="mb-1 flex items-center justify-between gap-1 font-mono text-[10px]">
                <span className="text-accent font-semibold">{cert.issuer}</span>
                <span className="text-ink-muted tabular-nums">{cert.date}</span>
              </div>
              <div className="font-display text-xs font-bold text-ink">
                {cert.title}
              </div>
            </div>
          ))}
        </div>
      </SpotlightCard>
    </section>
  );
}
