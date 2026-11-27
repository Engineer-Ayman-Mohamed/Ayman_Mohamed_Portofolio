import React, { useEffect, useState } from 'react';

interface BlurTextProps {
  text: string;
  className?: string;
  delayStepMs?: number;
  as?: 'h1' | 'h2' | 'p' | 'span';
  highlightWords?: string[];
}

/**
 * ReactBits BlurText component enhanced with a slow, cinematic optical blur-fade
 * entrance (880ms per word, 72ms stagger, starting from scale(0.95) and blur(14px)),
 * automatically releasing GPU filter layers once settled for maximum runtime performance.
 */
export function BlurText({
  text,
  className = '',
  delayStepMs = 72,
  as: Tag = 'h1',
  highlightWords = [],
}: BlurTextProps) {
  const [mounted, setMounted] = useState(false);
  const [settled, setSettled] = useState(false);

  const words = text.split(' ');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) {
      setMounted(true);
      setSettled(true);
      return;
    }

    const rafId = window.requestAnimationFrame(() => setMounted(true));
    const totalDurationMs = words.length * delayStepMs + 960;
    const settleTimer = window.setTimeout(() => {
      setSettled(true);
    }, totalDurationMs);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
    };
  }, [words.length, delayStepMs]);

  return (
    <Tag className={className}>
      {words.map((word, index) => {
        const cleanWord = word.replace(/[.,—]/g, '');
        const isHighlighted =
          highlightWords.includes(cleanWord) || highlightWords.includes(word);

        return (
          <span
            key={`${word}-${index}`}
            className="inline-block"
            style={
              settled
                ? {
                    marginRight: index === words.length - 1 ? '0' : '0.27em',
                  }
                : {
                    marginRight: index === words.length - 1 ? '0' : '0.27em',
                    opacity: mounted ? 1 : 0,
                    filter: mounted ? 'blur(0px)' : 'blur(14px)',
                    transform: mounted
                      ? 'translate3d(0, 0, 0) scale(1)'
                      : 'translate3d(0, 14px, 0) scale(0.95)',
                    transitionProperty: 'opacity, filter, transform',
                    transitionDuration: '880ms',
                    transitionTimingFunction: 'var(--ease-blur-slow)',
                    transitionDelay: `${index * delayStepMs}ms`,
                  }
            }
          >
            {isHighlighted ? (
              <span className="inline-block rounded-xl bg-accent/55 px-2.5 py-0.5 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                {word}
              </span>
            ) : (
              word
            )}
          </span>
        );
      })}
    </Tag>
  );
}
