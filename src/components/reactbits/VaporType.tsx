import React, { useEffect, useState } from 'react';

interface VaporTypeProps {
  phrases: string[];
  holdMs?: number;
  className?: string;
}

/**
 * ReactBits Pro VaporType Component (https://pro.reactbits.dev/docs/components/vapor-type)
 * - Uses a 1x1 CSS Grid stack with an invisible longest-phrase sizer so the container height
 *   and vertical spacing NEVER shift when cycling between shorter and longer phrases.
 * - Tuned for a slower, liquid optical blur-fade transition (640ms evaporate, 760ms condense).
 */
export function VaporType({
  phrases,
  holdMs = 3800,
  className = '',
}: VaporTypeProps) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<'condensing' | 'solid' | 'evaporating'>('solid');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || phrases.length <= 1) return;

    const cycleTimer = window.setInterval(() => {
      setPhase('evaporating');

      window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % phrases.length);
        setPhase('condensing');

        window.setTimeout(() => {
          setPhase('solid');
        }, 110);
      }, 640);
    }, holdMs);

    return () => window.clearInterval(cycleTimer);
  }, [phrases, holdMs]);

  const currentPhrase = phrases[index] || phrases[0];
  const longestPhrase = phrases.reduce(
    (longest, candidate) => (candidate.length > longest.length ? candidate : longest),
    phrases[0] || ''
  );
  const words = currentPhrase.split(' ');
  let charCounter = 0;

  return (
    <span className={`inline-grid items-center text-left ${className}`}>
      {/* Invisible sizer locks the exact box height to the longest phrase across all screen widths */}
      <span
        aria-hidden="true"
        className="invisible pointer-events-none select-none col-start-1 row-start-1 leading-[1.22]"
      >
        {longestPhrase}
      </span>

      {/* Active animated VaporType phrase occupying the same grid cell */}
      <span
        className="col-start-1 row-start-1 inline-flex flex-wrap items-center gap-x-[0.26em] leading-[1.22]"
        aria-live="polite"
      >
        {words.map((word, wIdx) => (
          <span key={`${index}-w-${wIdx}`} className="inline-flex whitespace-nowrap">
            {word.split('').map((char, cIdx) => {
              const globalIdx = charCounter++;
              const delayMs = globalIdx * 19;
              const horizontalDrift = ((globalIdx % 5) - 2) * 3;

              let transform = 'translate3d(0px, 0px, 0) scale(1)';
              let opacity = 1;
              let blur = 'blur(0px)';

              if (phase === 'evaporating') {
                transform = `translate3d(${horizontalDrift}px, -11px, 0) scale(1.04)`;
                opacity = 0;
                blur = 'blur(10px)';
              } else if (phase === 'condensing') {
                transform = `translate3d(${-horizontalDrift}px, 11px, 0) scale(0.95)`;
                opacity = 0;
                blur = 'blur(12px)';
              }

              return (
                <span
                  key={`${index}-c-${cIdx}`}
                  className="inline-block"
                  style={{
                    transform,
                    opacity,
                    filter: blur,
                    transitionProperty: 'transform, opacity, filter',
                    transitionDuration: phase === 'evaporating' ? '600ms' : '760ms',
                    transitionTimingFunction: 'var(--ease-blur-slow)',
                    transitionDelay: `${delayMs}ms`,
                  }}
                >
                  {char}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </span>
  );
}
