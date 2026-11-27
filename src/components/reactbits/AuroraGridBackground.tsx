import React from 'react';
import GradientASCII from './GradientASCII';

interface AuroraGridBackgroundProps {
  isPaused?: boolean;
  isBlurred?: boolean;
}

const DARK_LIME_ASCII_COLORS = [
  '#244a0c',
  '#84cc16',
  '#4d7c0f',
  '#a3e635',
];

/**
 * Official ReactBits GradientASCII WebGL Background:
 * - Restored to the previous Dark Lime color palette (#244a0c, #84cc16, #4d7c0f, #a3e635)
 * - Unblurred crisp ASCII glyphs during normal browsing; smoothly blurs when any modal window opens
 * - Automatically pauses when CV/Project modal is open or during active scroll for 0% lag.
 */
export function AuroraGridBackground({
  isPaused = false,
  isBlurred = false,
}: AuroraGridBackgroundProps) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #0b1605 0%, #091204 40%, #020501 72%, #000000 100%)',
        filter: isBlurred ? 'blur(14px) brightness(0.75)' : 'none',
        transform: isBlurred ? 'scale(1.03)' : 'none',
        transition:
          'filter 460ms var(--ease-blur-slow), transform 460ms var(--ease-blur-slow)',
      }}
      aria-hidden="true"
    >
      <GradientASCII
        colors={DARK_LIME_ASCII_COLORS}
        shape="horizon"
        characters=" =+xX0S8#@"
        cellSize={22}
        density={0.78}
        glyphOpacity={0.82}
        glow={0}
        depthOfField={0}
        flicker={0.14}
        softness={0.55}
        scale={1}
        flow={0.5}
        speed={isPaused ? 0 : 0.85}
        gradientOpacity={0.52}
        grain={0.03}
        mouseInteraction={!isPaused}
        scrambleRadius={0.14}
        clickEffect="wave"
        intro={false}
        lightMode={false}
        fontFamily='"JetBrains Mono", ui-monospace, monospace'
        dpr={0.65}
      />

      {/* Top-to-bottom gradient fading smoothly into deep black from the bottom */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8, 17, 4, 0.12) 0%, rgba(4, 9, 2, 0.48) 44%, rgba(1, 2, 0, 0.86) 74%, #000000 100%)',
        }}
      />
    </div>
  );
}
