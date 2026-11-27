import React from 'react';
import GradientASCII from './GradientASCII';

interface AuroraGridBackgroundProps {
  isPaused?: boolean;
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
 * - Unblurred crisp ASCII glyphs
 * - Automatically pauses when CV/Project modal is open or during active scroll for 0% lag.
 */
export function AuroraGridBackground({ isPaused = false }: AuroraGridBackgroundProps) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0b1605 0%, #122309 55%, #0c1806 100%)',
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

      {/* Subtle contrast vignette (no blur on background!) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(10, 21, 6, 0.28) 0%, rgba(9, 19, 5, 0.56) 100%)',
        }}
      />
    </div>
  );
}
