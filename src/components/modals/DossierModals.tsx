import React, { useEffect } from 'react';
import {
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  PROFILE_DATA,
  PROJECTS_DATA,
  SKILL_WIDGETS_DATA,
  type ProjectItem,
} from '../../data/portfolioData';
import { SystemArchitectureSvg } from '../diagrams/SystemArchitectureSvg';
import {
  ArrowUpRightIcon,
  CheckVerifiedIcon,
  CloseIcon,
  GitHubIcon,
  LockBadgeIcon,
} from '../icons/CustomIcons';

interface ProjectDossierModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Translucent Blurry Glass Modals (Zero lag because WebGL background pauses while open).
 * Backdrop uses .frosted-modal-backdrop (translucent blurry lime glass, NOT black!)
 * and modal container uses .frosted-modal-window.
 */
export function ProjectDossierModal({ project, onClose }: ProjectDossierModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      {/* Translucent Blurry Glass Backdrop */}
      <div
        onClick={onClose}
        className="modal-backdrop-enter frosted-modal-backdrop fixed inset-0"
        aria-hidden="true"
      />
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-panel frosted-modal-window relative z-10 flex max-h-[86dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl"
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border-hairline bg-[#1D370F]/70 px-5 py-4 sm:px-7">
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink-on-dark">
                {project.categoryLabel}
              </span>
              <span className="font-mono text-xs text-accent-bright">
                {project.organization} · {project.status}
              </span>
            </div>
            <h2
              id="modal-project-title"
              className="font-display text-xl font-extrabold text-ink sm:text-2xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="frosted-pill pressable flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-ink cursor-pointer"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-7">
          <SystemArchitectureSvg type={project.diagramType} className="mb-4 h-36 w-full" />

          <div className="mb-4 rounded-2xl bg-[#182E0D]/75 p-3.5 border border-border-hairline font-mono text-xs leading-relaxed text-ink">
            <span className="text-accent font-bold">Architecture Flow: </span>
            <span>{project.architectureSummary}</span>
          </div>

          <div className="mb-5">
            <h3 className="font-display text-base font-bold text-ink mb-2.5">
              Key highlights
            </h3>
            <ul className="space-y-2 pl-0 list-none">
              {project.highlights.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-ink-muted"
                >
                  <CheckVerifiedIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-5">
            <h3 className="font-display text-sm font-bold text-ink mb-2">
              Tech stack
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="frosted-pill rounded-lg px-2.5 py-1 font-mono text-xs font-semibold text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-hairline pt-4">
            {project.isPrivate || !project.repoUrl ? (
              <span className="frosted-pill inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs font-semibold text-ink-muted">
                <LockBadgeIcon className="h-4 w-4 text-accent" />
                <span>{project.repoLabel}</span>
              </span>
            ) : (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 font-mono text-xs font-bold text-ink-on-dark no-underline hover:bg-accent-bright"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>Open GitHub Repository</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              className="frosted-pill pressable rounded-xl px-4 py-2 font-mono text-xs font-semibold text-ink cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CvDossierModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CvDossierModal({ isOpen, onClose }: CvDossierModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-dossier-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      {/* Translucent Blurry Glass Backdrop */}
      <div
        onClick={onClose}
        className="modal-backdrop-enter frosted-modal-backdrop fixed inset-0"
        aria-hidden="true"
      />
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-panel frosted-modal-window relative z-10 flex max-h-[88dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
      >
        {/* Fixed Header inside CV Modal */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-border-hairline bg-[#1D370F]/75 px-5 py-3.5 sm:px-8">
          <span className="rounded-full bg-accent px-3 py-1 font-mono text-xs font-bold text-ink-on-dark">
            Complete CV — {PROFILE_DATA.shortName}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="pressable rounded-xl bg-accent px-3.5 py-1.5 font-mono text-xs font-bold text-ink-on-dark hover:bg-accent-bright cursor-pointer"
            >
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV window"
              className="frosted-pill pressable flex h-8 w-8 items-center justify-center rounded-xl text-ink cursor-pointer"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Dedicated GPU-smooth Scrollable CV Body */}
        <div
          tabIndex={0}
          className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8"
        >
          <div className="mb-5 text-center border-b border-border-hairline pb-5">
            <h2
              id="cv-dossier-title"
              className="font-display text-2xl sm:text-3xl font-extrabold text-ink"
            >
              {PROFILE_DATA.name}
            </h2>
            <p className="mt-1 font-display text-base font-bold text-accent">
              {PROFILE_DATA.roleSecondary} ({PROFILE_DATA.rolePrimary})
            </p>
            <p className="mt-1.5 font-mono text-xs text-ink-muted">
              {PROFILE_DATA.phone} | {PROFILE_DATA.email} | {PROFILE_DATA.location} |{' '}
              {PROFILE_DATA.linkedinHandle} | {PROFILE_DATA.githubHandle}
            </p>
          </div>

          <div className="mb-5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-accent border-b border-border-hairline pb-1 mb-2">
              Summary
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-ink-muted">
              {PROFILE_DATA.summary}
            </p>
          </div>

          <div className="mb-5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-accent border-b border-border-hairline pb-1 mb-2">
              Technical Skills
            </h3>
            <div className="space-y-1.5 text-xs sm:text-sm">
              {SKILL_WIDGETS_DATA.map((group) => (
                <div key={group.id}>
                  <strong className="font-semibold text-ink">{group.title}: </strong>
                  <span className="text-ink-muted">
                    {group.skills.map((s) => s.name).join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-accent border-b border-border-hairline pb-1 mb-2.5">
              Experience
            </h3>
            <div className="space-y-3.5">
              {EXPERIENCE_DATA.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap justify-between font-semibold text-ink text-xs sm:text-sm">
                    <span>
                      {exp.role}, {exp.company} ({exp.employmentType})
                    </span>
                    <span className="font-mono text-xs text-accent">{exp.period}</span>
                  </div>
                  <ul className="mt-1 list-disc pl-5 space-y-1 text-xs text-ink-muted">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-accent border-b border-border-hairline pb-1 mb-2.5">
              Projects ({PROJECTS_DATA.length})
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROJECTS_DATA.map((proj) => (
                <div key={proj.id} className="frosted-pill rounded-xl p-3">
                  <div className="font-semibold text-ink text-xs sm:text-sm">
                    {proj.title}
                  </div>
                  <div className="font-mono text-[11px] text-accent mb-1">
                    {proj.techStack.slice(0, 6).join(', ')}
                  </div>
                  <p className="text-xs text-ink-muted mb-1">{proj.subtitle}</p>
                  {proj.repoUrl ? (
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-accent underline"
                    >
                      {proj.repoLabel}
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-ink-subtle">
                      {proj.repoLabel}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-accent border-b border-border-hairline pb-1 mb-2">
                Education
              </h3>
              <div className="space-y-2 text-xs">
                {EDUCATION_DATA.map((edu) => (
                  <div key={edu.id}>
                    <div className="font-bold text-ink">
                      {edu.institution} — {edu.degree}
                    </div>
                    <div className="text-ink-muted">
                      {edu.meta} ({edu.period})
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-accent border-b border-border-hairline pb-1 mb-2">
                Certifications & Languages
              </h3>
              <ul className="list-disc pl-4 space-y-1 text-xs text-ink-muted mb-2.5">
                {CERTIFICATIONS_DATA.map((c) => (
                  <li key={c.id}>
                    <strong className="text-ink">{c.title}</strong> — {c.issuer} ({c.date})
                  </li>
                ))}
              </ul>
              <div className="font-mono text-xs text-ink">
                <strong>Languages: </strong>
                {PROFILE_DATA.languages
                  .map((l) => `${l.language} (${l.proficiency})`)
                  .join(' | ')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
