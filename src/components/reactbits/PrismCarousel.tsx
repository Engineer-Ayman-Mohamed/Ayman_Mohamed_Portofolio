import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { ProjectItem } from '../../data/portfolioData';
import { SystemArchitectureSvg } from '../diagrams/SystemArchitectureSvg';
import {
  ArchitectureNodesIcon,
  ArrowUpRightIcon,
  GitHubIcon,
  LockBadgeIcon,
} from '../icons/CustomIcons';

interface PrismCarouselProps {
  projects: ProjectItem[];
  onInspectProject: (projectId: string) => void;
}

/**
 * ReactBits Pro 3D PrismCarousel Component (https://pro.reactbits.dev/docs/components/prism-carousel)
 * - Blurs all non-selected side facets (`filter: blur(5.5px)` for ±1, `filter: blur(9px)` for ±2)
 *   and elevates the active center facet on a high-contrast opaque glass surface so the selected
 *   project is 100% crystal clear without side-card text bleeding behind it.
 * - Uses a slower, silky 820ms optical blur-fade rotation and category-change blur transition.
 */
export function PrismCarousel({ projects, onInspectProject }: PrismCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(false);
  const dragStartRef = useRef<{ x: number; time: number } | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const isFirstMount = useRef(true);

  const count = projects.length;
  const projectsKey = projects.map((p) => p.id).join('|');

  useEffect(() => {
    setActiveIndex(0);
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !stageRef.current) return;

    gsap.fromTo(
      stageRef.current,
      { opacity: 0.18, y: 14, scale: 0.975, filter: 'blur(12px)' },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.84,
        ease: 'expo.out',
        clearProps: 'transform,filter',
      }
    );
  }, [projectsKey]);

  const safeIndex = count > 0 ? ((activeIndex % count) + count) % count : 0;

  const rotatePrev = () => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const rotateNext = () => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  };

  useEffect(() => {
    if (!isAutoRotating || count <= 1) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 3800);

    return () => window.clearInterval(timer);
  }, [isAutoRotating, count]);

  const getSignedOffset = (index: number): number => {
    if (count <= 1) return 0;
    let diff = index - safeIndex;
    const half = Math.floor(count / 2);
    if (diff > half) diff -= count;
    if (diff < -half) diff += count;
    return diff;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = { x: e.clientX, time: performance.now() };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || count <= 1) return;
    const deltaX = e.clientX - dragStartRef.current.x;
    const elapsed = Math.max(1, performance.now() - dragStartRef.current.time);
    const velocity = Math.abs(deltaX) / elapsed;
    dragStartRef.current = null;

    if (Math.abs(deltaX) >= 42 || (Math.abs(deltaX) >= 14 && velocity > 0.11)) {
      if (deltaX < 0) {
        rotateNext();
      } else {
        rotatePrev();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      rotatePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      rotateNext();
    }
  };

  if (count === 0) return null;

  const activeProject = projects[safeIndex];

  return (
    <div
      className="w-full select-none"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-roledescription="3D Prism Carousel"
      aria-label="Selected projects 3D prism carousel"
    >
      {/* Top Prism Controls Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="rounded-xl bg-accent px-3 py-1 font-mono text-xs font-bold text-ink-on-dark tabular-nums">
            Facet {String(safeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <span className="font-mono text-xs text-ink-muted hidden sm:inline">
            Drag horizontally, use arrow keys, or click blurred side facets to rotate prism
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsAutoRotating((prev) => !prev)}
            className="frosted-pill pressable rounded-xl px-3 py-1.5 font-mono text-xs font-semibold text-ink cursor-pointer hover:border-accent"
          >
            {isAutoRotating ? 'Pause Prism' : 'Auto-Rotate Prism'}
          </button>

          <button
            type="button"
            onClick={rotatePrev}
            aria-label="Previous project facet"
            className="frosted-pill pressable flex h-9 w-9 items-center justify-center rounded-xl text-ink cursor-pointer hover:border-accent"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="M12.5 5L7.5 10L12.5 15"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={rotateNext}
            aria-label="Next project facet"
            className="frosted-pill pressable flex h-9 w-9 items-center justify-center rounded-xl text-ink cursor-pointer hover:border-accent"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="M7.5 5L12.5 10L7.5 15"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* 3D Prism Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        style={{ perspective: '1400px' }}
        className="relative mx-auto flex min-h-[430px] sm:min-h-[450px] w-full items-center justify-center overflow-hidden py-4 cursor-grab active:cursor-grabbing"
      >
        <div
          style={{ transformStyle: 'preserve-3d' }}
          className="relative flex h-full w-full items-center justify-center"
        >
          {projects.map((project, index) => {
            const offset = getSignedOffset(index);
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const visibleStack = project.techStack.slice(0, 6);
            const extraCount = project.techStack.length - visibleStack.length;

            // Active center facet is 100% sharp (blur(0px)); side facets are blurred so center project stands out clearly
            let transform = 'translate3d(0%, 0px, 0px) rotateY(0deg) scale(1)';
            let opacity = 1;
            let filterBlur = 'blur(0px)';
            let zIndex = 30;
            let pointerEvents: 'auto' | 'none' = 'auto';

            if (offset === -1) {
              transform = 'translate3d(-64%, 0px, -190px) rotateY(36deg) scale(0.83)';
              opacity = 0.44;
              filterBlur = 'blur(5.5px)';
              zIndex = 20;
            } else if (offset === 1) {
              transform = 'translate3d(64%, 0px, -190px) rotateY(-36deg) scale(0.83)';
              opacity = 0.44;
              filterBlur = 'blur(5.5px)';
              zIndex = 20;
            } else if (offset === -2) {
              transform = 'translate3d(-102%, 0px, -350px) rotateY(54deg) scale(0.70)';
              opacity = 0.18;
              filterBlur = 'blur(9px)';
              zIndex = 10;
            } else if (offset === 2) {
              transform = 'translate3d(102%, 0px, -350px) rotateY(-54deg) scale(0.70)';
              opacity = 0.18;
              filterBlur = 'blur(9px)';
              zIndex = 10;
            } else if (absOffset > 2) {
              transform = 'translate3d(0%, 0px, -480px) rotateY(180deg) scale(0.6)';
              opacity = 0;
              filterBlur = 'blur(10px)';
              zIndex = 1;
              pointerEvents = 'none';
            }

            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                aria-hidden={!isActive}
                onClick={() => {
                  if (!isActive) setActiveIndex(index);
                }}
                style={{
                  transform,
                  opacity,
                  filter: filterBlur,
                  zIndex,
                  pointerEvents,
                  transition:
                    'transform 820ms var(--ease-blur-slow), opacity 680ms var(--ease-blur-slow), filter 680ms var(--ease-blur-slow)',
                }}
                className={`${
                  isActive
                    ? 'relative frosted-prism-active ring-2 ring-accent/70'
                    : 'absolute top-4 frosted-widget cursor-pointer hover:opacity-65'
                } w-full max-w-[600px] rounded-3xl p-5 sm:p-6`}
              >
                {/* Top Refractive Prism Bevel Highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent-bright to-transparent opacity-80"
                />

                <div className="flex flex-col justify-between gap-4">
                  <div>
                    {/* Header Badges */}
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink-on-dark">
                          {project.categoryLabel}
                        </span>
                        <span className="font-mono text-xs text-accent-bright">
                          {project.organization} · {project.year}
                        </span>
                      </div>
                      <span className="rounded-full bg-accent/15 border border-accent/35 px-2.5 py-0.5 font-mono text-[11px] font-bold text-accent tabular-nums">
                        {project.metricsBadge}
                      </span>
                    </div>

                    {/* Custom SVG Architecture Diagram */}
                    <div className="mb-3.5">
                      <SystemArchitectureSvg
                        type={project.diagramType}
                        className="h-28 sm:h-32 w-full"
                      />
                    </div>

                    {/* Title & Concise 1-Line Subtitle */}
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-ink mb-1">
                      {project.title}
                    </h3>
                    <p className="mb-3 text-xs sm:text-sm leading-relaxed text-ink-muted">
                      {project.subtitle}
                    </p>

                    {/* 2 Concise Key Bullet Highlights */}
                    <ul className="mb-3.5 space-y-1.5 pl-0 list-none">
                      {project.highlights.slice(0, 2).map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted line-clamp-2"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    {/* Tech Stack Pills */}
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {visibleStack.map((tech) => (
                        <span
                          key={tech}
                          className="frosted-pill rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
                        >
                          {tech}
                        </span>
                      ))}
                      {extraCount > 0 && (
                        <span className="frosted-pill rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold text-accent">
                          +{extraCount}
                        </span>
                      )}
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-between gap-2 border-t border-border-hairline pt-3">
                      {project.isPrivate || !project.repoUrl ? (
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink-muted">
                          <LockBadgeIcon className="h-3.5 w-3.5 text-accent" />
                          <span>{project.repoLabel}</span>
                        </span>
                      ) : (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="frosted-pill pressable inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 font-mono text-xs font-semibold text-ink no-underline hover:border-accent"
                        >
                          <GitHubIcon className="h-3.5 w-3.5 text-accent" />
                          <span>GitHub Repository</span>
                          <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onInspectProject(project.id);
                        }}
                        className="pressable inline-flex items-center gap-1.5 rounded-xl bg-accent px-3.5 py-1.5 font-mono text-xs font-bold text-ink-on-dark hover:bg-accent-bright cursor-pointer"
                      >
                        <ArchitectureNodesIcon className="h-3.5 w-3.5" />
                        <span>Inspect Details</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom Prism Facet Selector Dock */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {projects.map((proj, idx) => {
          const isSelected = idx === safeIndex;
          const shortName = proj.title.split('—')[0].split('(')[0].trim();
          return (
            <button
              key={proj.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Rotate prism to ${proj.title}`}
              aria-current={isSelected ? 'true' : undefined}
              className={`pressable inline-flex items-center gap-2 rounded-xl px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer ${
                isSelected
                  ? 'bg-accent text-ink-on-dark font-bold shadow-md'
                  : 'frosted-pill text-ink-muted hover:text-ink hover:border-accent'
              }`}
            >
              <span className="tabular-nums opacity-75">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="max-w-[155px] truncate">{shortName}</span>
            </button>
          );
        })}
      </div>

      <div className="sr-only" aria-live="polite">
        Showing project {safeIndex + 1} of {count}: {activeProject.title}
      </div>
    </div>
  );
}
