import React, { useState } from 'react';
import { PROFILE_DATA } from '../../data/portfolioData';
import {
  CloseIcon,
  DocumentDossierIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MonogramIcon,
  PhoneIcon,
} from '../icons/CustomIcons';

interface NavbarProps {
  onOpenCvModal: () => void;
  isBgPaused: boolean;
  onToggleBgPause: () => void;
  onNavigateSection: (e: React.MouseEvent<HTMLAnchorElement>, targetSelector: string) => void;
}

/**
 * Clean, minimal, fully responsive Navbar with GSAP section-travel triggers.
 */
export function Navbar({
  onOpenCvModal,
  isBgPaused,
  onToggleBgPause,
  onNavigateSection,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#work', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#contact', label: 'Contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(e, href);
  };

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-semibold focus:text-ink-on-dark"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary navigation"
        className="frosted-navbar flex items-center justify-between rounded-2xl px-3.5 py-2 sm:px-5 sm:py-2.5"
      >
        {/* Minimal Brand Mark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="pressable flex items-center gap-2.5 text-ink no-underline"
        >
          <MonogramIcon className="h-8 w-8 shrink-0" />
          <span className="font-display text-base font-bold tracking-tight text-ink">
            Ayman Sharaf Eldin
          </span>
        </a>

        {/* Clean 4-item Desktop Navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="pressable rounded-xl px-4 py-1.5 text-sm font-medium text-ink-muted no-underline hover:bg-accent/20 hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Actions: CV button + Mobile Hamburger */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleBgPause}
            className="frosted-pill pressable hidden rounded-xl px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink-muted xl:inline-flex cursor-pointer"
          >
            {isBgPaused ? 'Play ASCII' : 'Pause ASCII'}
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenCvModal();
            }}
            className="pressable inline-flex items-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 font-mono text-xs font-bold text-ink-on-dark shadow-xs hover:bg-accent-bright cursor-pointer"
          >
            <DocumentDossierIcon className="h-3.5 w-3.5" />
            <span>Open CV</span>
          </button>

          {/* Mobile Hamburger Button (<768px) */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="frosted-pill pressable inline-flex h-9 w-9 items-center justify-center rounded-xl text-ink md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <CloseIcon className="h-4 w-4" />
            ) : (
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M4 7H20M4 12H20M4 17H14"
                  stroke="currentColor"
                  strokeWidth="1.85"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-menu-enter frosted-widget mt-2 rounded-2xl p-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="pressable rounded-xl px-3.5 py-2.5 font-display text-sm font-semibold text-ink no-underline hover:bg-accent/20 hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-border-hairline pt-3">
            <div className="flex items-center gap-2">
              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="frosted-pill pressable flex h-9 w-9 items-center justify-center rounded-xl text-ink"
              >
                <GitHubIcon className="h-4 w-4 text-accent" />
              </a>
              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="frosted-pill pressable flex h-9 w-9 items-center justify-center rounded-xl text-ink"
              >
                <LinkedInIcon className="h-4 w-4 text-accent" />
              </a>
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                aria-label="Email"
                className="frosted-pill pressable flex h-9 w-9 items-center justify-center rounded-xl text-ink"
              >
                <MailIcon className="h-4 w-4 text-accent" />
              </a>
              <a
                href={PROFILE_DATA.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="frosted-pill pressable flex h-9 w-9 items-center justify-center rounded-xl text-ink"
              >
                <PhoneIcon className="h-4 w-4 text-accent" />
              </a>
            </div>

            <button
              type="button"
              onClick={onToggleBgPause}
              className="frosted-pill pressable rounded-xl px-3 py-1.5 font-mono text-xs text-ink-muted cursor-pointer"
            >
              {isBgPaused ? 'Play ASCII' : 'Pause ASCII'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
