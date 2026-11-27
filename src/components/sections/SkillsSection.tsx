import React from 'react';
import { SKILL_WIDGETS_DATA, type SkillWidgetGroup } from '../../data/portfolioData';
import {
  ContainerClusterIcon,
  DatabaseStackIcon,
  FrontendLayersIcon,
  PulseShieldIcon,
  TerminalToolsIcon,
} from '../icons/CustomIcons';
import { SpotlightCard } from '../reactbits/SpotlightCard';

interface SkillsSectionProps {
  activeSkill: string | null;
  onSelectSkill: (skillName: string, relatedProjectIds: string[]) => void;
}

/**
 * Dark-Lime Blurry Frosted Widgets for Technical Skills.
 */
export function SkillsSection({ activeSkill, onSelectSkill }: SkillsSectionProps) {
  const renderCategoryIcon = (iconId: SkillWidgetGroup['iconId']) => {
    switch (iconId) {
      case 'backend':
        return <DatabaseStackIcon className="h-5 w-5" />;
      case 'frontend':
        return <FrontendLayersIcon className="h-5 w-5" />;
      case 'devops':
        return <ContainerClusterIcon className="h-5 w-5" />;
      case 'security':
        return <PulseShieldIcon className="h-5 w-5" />;
      case 'tools':
        return <TerminalToolsIcon className="h-5 w-5" />;
    }
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto w-full max-w-[1320px] px-4 pt-16 pb-12 sm:px-6 lg:px-8"
    >
      <div className="gsap-section-header mb-7 flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
        <div>
          <h2
            id="skills-heading"
            className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-4xl mb-2"
          >
            Technical skills
          </h2>
          <p className="prose-measure text-sm sm:text-base text-ink-muted">
            Full-stack .NET, React/Next.js, DevOps, and networking toolkit. Click any skill pill to
            filter matching projects above.
          </p>
        </div>
      </div>

      {/* Gapless Bento Grid (7+5 top, 4+4+4 bottom) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:grid-flow-dense">
        {SKILL_WIDGETS_DATA.map((group) => (
          <SpotlightCard
            key={group.id}
            variant={group.accentTone === 'lime' ? 'lime' : 'frosted'}
            enableTilt
            className={`gsap-scroll-card ${group.colSpan} p-5 sm:p-6`}
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-ink-on-dark">
                  {renderCategoryIcon(group.iconId)}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">
                    {group.title}
                  </h3>
                  <p className="text-xs text-ink-muted">{group.subtitle}</p>
                </div>
              </div>

              <span className="shrink-0 whitespace-nowrap rounded-full bg-accent/15 border border-accent/30 px-2.5 py-1 font-mono text-[11px] font-bold text-accent tabular-nums">
                {group.skills.length} skills
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => {
                const isSelected = activeSkill === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => onSelectSkill(skill.name, skill.relatedProjects)}
                    className={`pressable inline-flex items-center gap-2 rounded-xl px-3 py-2 font-mono text-xs font-semibold cursor-pointer ${
                      isSelected
                        ? 'bg-accent text-ink-on-dark ring-2 ring-accent-bright shadow-md'
                        : 'frosted-pill frosted-pill-interactive text-ink'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSelected ? 'bg-ink-on-dark' : 'bg-accent'
                      }`}
                    />
                    <span>{skill.name}</span>
                  </button>
                );
              })}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
