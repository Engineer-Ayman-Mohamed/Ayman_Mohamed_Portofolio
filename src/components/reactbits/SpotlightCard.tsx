import React from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'frosted' | 'lime' | 'obsidian';
  enableTilt?: boolean;
  onClick?: () => void;
  id?: string;
}

/**
 * Static, Glassy & Blurry Container Card.
 * Zero pointer-move listeners or 3D tilt transforms so scrolling is 100% lag-free
 * while the animated Dark Lime Gradient-ASCII background shines through the frosted glass.
 */
export function SpotlightCard({
  children,
  className = '',
  variant = 'frosted',
  onClick,
  id,
}: SpotlightCardProps) {
  const variantBase =
    variant === 'obsidian'
      ? 'frosted-widget-obsidian'
      : variant === 'lime'
      ? 'frosted-widget-lime'
      : 'frosted-widget';

  return (
    <div
      id={id}
      onClick={onClick}
      className={`relative overflow-hidden rounded-3xl ${variantBase} ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
