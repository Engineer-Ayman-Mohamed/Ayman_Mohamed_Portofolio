import React from 'react';

interface MagnetButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  strength?: number;
  ariaLabel?: string;
  id?: string;
  type?: 'button' | 'submit';
}

/**
 * Lightweight, high-performance CTA Button with instant CSS press feedback.
 */
export function MagnetButton({
  children,
  className = '',
  href,
  target,
  rel,
  onClick,
  ariaLabel,
  id,
  type = 'button',
}: MagnetButtonProps) {
  if (href) {
    return (
      <a
        id={id}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={ariaLabel}
        className={`pressable inline-flex items-center justify-center ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      id={id}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`pressable inline-flex items-center justify-center cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}
