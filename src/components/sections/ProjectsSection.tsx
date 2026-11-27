import React, { useEffect, useRef, useState } from 'react';
import { PROJECTS_DATA, type ProjectItem } from '../../data/portfolioData';
import { CheckVerifiedIcon } from '../icons/CustomIcons';
import { PrismCarousel } from '../reactbits/PrismCarousel';

interface ProjectsSectionProps {
  selectedSkillFilter: string | null;
  onClearSkillFilter: () => void;
  onInspectProject: (projectId: string) => void;
}

type CategoryTab = 'all' | 'backend' | 'frontend' | 'architecture';

const CATEGORIES: {
  id: CategoryTab;
  label: string;
  description: string;
  count: number;
}[] = [
  {
    id: 'all',
    label: 'All Projects',
    description: 'Complete portfolio across .NET, React/Next.js & testing labs',
    count: PROJECTS_DATA.length,
  },
  {
    id: 'backend',
    label: 'Back-End & Production (.NET)',
    description: 'Modular monoliths, Clean Architecture APIs & SignalR hubs',
    count: PROJECTS_DATA.filter((p) => p.category === 'backend').length,
  },
  {
    id: 'frontend',
    label: 'Front-End (React / Next.js)',
    description: 'SSR e-commerce, NextAuth, Stripe & 3D GSAP motion sites',
    count: PROJECTS_DATA.filter((p) => p.category === 'frontend').length,
  },
  {
    id: 'architecture',
    label: 'Architecture & Testing Labs',
    description: '92-test verification suite, Docker microservices & WebSockets',
    count: PROJECTS_DATA.filter((p) => p.category === 'architecture').length,
  },
];

/**
 * Selected Projects Section featuring the ReactBits Pro 3D PrismCarousel
 * and the Modern Blurry Glass Dropdown List category filter.
 */
export function ProjectsSection({
  selectedSkillFilter,
  onClearSkillFilter,
  onInspectProject,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryTab>('all');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedCategoryObj =
    CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];

  // Close dropdown on click outside or Escape key
  useEffect(() => {
    if (!dropdownOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen]);

  const handleSelectCategory = (catId: CategoryTab) => {
    setDropdownOpen(false);
    setActiveCategory(catId);
  };

  const filteredProjects: ProjectItem[] = PROJECTS_DATA.filter((project) => {
    const matchesCat =
      activeCategory === 'all' || project.category === activeCategory;
    if (!selectedSkillFilter) return matchesCat;
    const normFilter = selectedSkillFilter.toLowerCase();
    const matchesSkill = project.techStack.some(
      (t) =>
        t.toLowerCase().includes(normFilter) ||
        normFilter.includes(t.toLowerCase())
    );
    return matchesCat && matchesSkill;
  });

  return (
    <section
      id="work"
      aria-labelledby="projects-heading"
      className="mx-auto w-full max-w-[1320px] px-4 pt-16 pb-12 sm:px-6 lg:px-8"
    >
      <div className="gsap-section-header mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2
            id="projects-heading"
            className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-4xl mb-2"
          >
            Selected projects & production systems
          </h2>
          <p className="prose-measure text-sm sm:text-base text-ink-muted">
            Interactive 3D Prism Carousel of all 9 CV projects across Enexabit production .NET
            systems, React / Next.js applications, and architecture testing labs.
          </p>
        </div>

        {/* Modern Blurry Glass Dropdown List */}
        <div ref={dropdownRef} className="relative z-40 w-full sm:w-auto self-start sm:self-auto">
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            aria-label="Filter projects by engineering category"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="frosted-dropdown pressable flex w-full sm:w-auto sm:min-w-[290px] items-center justify-between gap-3 rounded-2xl px-4 py-3 font-mono text-xs font-semibold text-ink cursor-pointer hover:border-accent"
          >
            <div className="flex items-center gap-2.5 truncate">
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
              <span className="truncate">{selectedCategoryObj.label}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="rounded-lg bg-accent px-2 py-0.5 text-[11px] font-bold text-ink-on-dark tabular-nums">
                {selectedCategoryObj.count}
              </span>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className={`h-4 w-4 text-accent transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              >
                <path
                  d="M5 7.5L10 12.5L15 7.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </button>

          {dropdownOpen && (
            <div
              role="listbox"
              aria-label="Project categories"
              className="dropdown-menu-enter frosted-dropdown absolute left-0 sm:left-auto sm:right-0 mt-2 w-full sm:w-[335px] rounded-2xl p-2"
            >
              {CATEGORIES.map((cat) => {
                const isSelected = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    role="option"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`pressable flex w-full items-start justify-between gap-3 rounded-xl p-3 text-left cursor-pointer ${
                      isSelected
                        ? 'bg-accent text-ink-on-dark'
                        : 'text-ink hover:bg-accent/15'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 font-mono text-xs font-bold">
                        <span>{cat.label}</span>
                        {isSelected && (
                          <CheckVerifiedIcon className="h-3.5 w-3.5 shrink-0" />
                        )}
                      </div>
                      <p
                        className={`mt-0.5 text-[11px] leading-snug ${
                          isSelected ? 'text-ink-on-dark/80' : 'text-ink-muted'
                        }`}
                      >
                        {cat.description}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-lg px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
                        isSelected
                          ? 'bg-bg/20 text-ink-on-dark'
                          : 'bg-accent/15 text-accent'
                      }`}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {selectedSkillFilter && (
        <div className="frosted-widget-lime mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-2.5">
          <span className="font-mono text-xs font-semibold text-ink">
            Filtered by skill:{' '}
            <strong className="rounded-lg bg-accent px-2 py-0.5 text-ink-on-dark">
              {selectedSkillFilter}
            </strong>
          </span>
          <button
            type="button"
            onClick={onClearSkillFilter}
            className="pressable rounded-xl bg-accent px-3 py-1 font-mono text-xs font-bold text-ink-on-dark cursor-pointer"
          >
            Show all ({PROJECTS_DATA.length})
          </button>
        </div>
      )}

      {/* ReactBits Pro 3D PrismCarousel */}
      <div className="gsap-scroll-card">
        <PrismCarousel
          projects={filteredProjects}
          onInspectProject={onInspectProject}
        />
      </div>
    </section>
  );
}
