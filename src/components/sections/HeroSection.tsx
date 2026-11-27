import React from 'react';
import { PROFILE_DATA } from '../../data/portfolioData';
import {
  ArrowUpRightIcon,
  DocumentDossierIcon,
  GitHubIcon,
  LinkedInIcon,
  LocationPinIcon,
  MailIcon,
  PhoneIcon,
} from '../icons/CustomIcons';
import { BlurText } from '../reactbits/BlurText';
import { MagnetButton } from '../reactbits/MagnetButton';
import { VaporType } from '../reactbits/VaporType';

interface HeroSectionProps {
  onOpenCvModal: () => void;
  onNavigateSection?: (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    targetSelector: string
  ) => void;
}

const VAPOR_ROLE_PHRASES = [
  'Senior Software Engineer.',
  'Full-Stack .NET & React/Next.js Engineer.',
  'ASP.NET Core & Clean Architecture Engineer.',
];

/**
 * Full-Screen (100dvh) Open Horizontal Hero Section:
 * - Desktop (lg:grid-cols-12): Left 7 Cols (Identity + VaporType + Bio + CTAs), Right 5 Cols (Direct Social & Contact Widgets)
 * - Mobile & Tablet (<1024px): Fits 100% inside the single screen (100dvh) with balanced vertical spacing.
 */
export function HeroSection({
  onOpenCvModal,
  onNavigateSection,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="mx-auto flex min-h-[calc(100dvh-4.25rem)] w-full max-w-[1320px] flex-col justify-center px-3.5 py-3 sm:px-6 sm:py-6 lg:px-8"
    >
      <div className="grid w-full grid-cols-1 items-center gap-4 sm:gap-7 lg:grid-cols-12 lg:gap-12">
        {/* LEFT COLUMN (7 Cols on Desktop): Badges, Name, VaporType Role, Summary Paragraph, and Primary CTAs */}
        <div className="flex flex-col items-start text-left lg:col-span-7">
          {/* Status & Location Badges — fits on 1 single line even on 375px-390px mobile */}
          <div className="gsap-blur-fade-hero mb-2.5 sm:mb-3.5 flex flex-wrap items-center gap-1.5 sm:gap-2.5">
            <span className="frosted-pill inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-2.5 py-1 sm:px-3.5 sm:py-1.5 font-mono text-[10.5px] sm:text-xs font-semibold text-accent-bright">
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent ring-2 sm:ring-4 ring-accent/30" />
              <span>Back-End .NET Engineer @ Enexabit</span>
            </span>

            <span className="frosted-pill inline-flex items-center gap-1 rounded-full px-2.5 py-1 sm:px-3.5 sm:py-1.5 font-mono text-[10.5px] sm:text-xs text-ink-muted">
              <LocationPinIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-accent shrink-0" />
              <span>{PROFILE_DATA.location}</span>
            </span>
          </div>

          {/* Large Display Name (BlurText) */}
          <div className="gsap-blur-fade-hero mb-1 sm:mb-1.5">
            <BlurText
              as="h1"
              text={PROFILE_DATA.name}
              className="font-display font-extrabold tracking-tight text-ink leading-[1.04] text-[clamp(1.85rem,1.3rem+3vw,4.35rem)]"
              delayStepMs={45}
            />
          </div>

          {/* Animated Engineering Role (VaporType with locked height) */}
          <div className="gsap-blur-fade-hero mb-2.5 sm:mb-4 font-display font-bold tracking-tight text-accent text-[clamp(1.05rem,0.85rem+1.15vw,1.8rem)]">
            <VaporType phrases={VAPOR_ROLE_PHRASES} holdMs={4800} />
          </div>

          {/* Personal Engineering Summary placed directly under the name & role */}
          <p className="gsap-blur-fade-hero prose-measure mb-3.5 sm:mb-6 text-xs sm:text-base lg:text-[16.5px] leading-relaxed text-ink-muted">
            Full-Stack Engineer with hands-on experience in{' '}
            <strong className="text-ink">
              .NET (C#, ASP.NET Core 8–10, OOP, SOLID Principles)
            </strong>{' '}
            on the back end and <strong className="text-ink">React 19 / Next.js 15</strong> on the
            front end. Skilled in building RESTful APIs, modular monoliths, real-time SignalR hubs,
            SQL databases, and responsive web interfaces.
          </p>

          {/* Primary Action Buttons — fits on 1 single row on mobile, tablet, and desktop */}
          <div className="gsap-blur-fade-hero flex flex-wrap items-center gap-2 sm:gap-3">
            <MagnetButton
              id="hero-primary-cta"
              href="#work"
              onClick={(e) => onNavigateSection?.(e, '#work')}
              className="rounded-xl sm:rounded-2xl bg-accent px-4 py-2.5 sm:px-7 sm:py-4 font-display text-xs sm:text-base font-bold text-ink-on-dark shadow-lg hover:bg-accent-bright"
            >
              <span>Explore 9 Projects</span>
              <ArrowUpRightIcon className="ml-1 sm:ml-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </MagnetButton>

            <button
              type="button"
              onClick={onOpenCvModal}
              className="frosted-pill pressable inline-flex items-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl px-3.5 py-2.5 sm:px-6 sm:py-4 font-display text-xs sm:text-base font-semibold text-ink cursor-pointer hover:border-accent"
            >
              <DocumentDossierIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent" />
              <span>View Full CV</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => onNavigateSection?.(e, '#contact')}
              className="frosted-pill pressable inline-flex items-center gap-1.5 rounded-xl sm:rounded-2xl px-3.5 py-2.5 sm:px-5 sm:py-4 font-mono text-xs sm:text-sm font-semibold text-ink-muted no-underline hover:text-ink hover:border-accent"
            >
              <span>Contact Me</span>
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN (5 Cols on Desktop): Direct Social Media & Contact Channels (#hero-thesis) */}
        <div
          id="hero-thesis"
          className="flex flex-col justify-center gap-2.5 sm:gap-3.5 text-left lg:col-span-5"
        >
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
            <a
              href={PROFILE_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gsap-blur-fade-pillar frosted-pill frosted-pill-interactive pressable flex flex-col justify-between gap-2 rounded-2xl p-3.5 sm:p-4 text-ink no-underline hover:border-accent"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-xs sm:text-sm font-bold text-ink">
                  <GitHubIcon className="h-4 w-4 text-accent shrink-0" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 text-ink-subtle shrink-0" />
              </div>
              <span className="truncate font-mono text-[11px] text-ink-muted">
                Engineer-Ayman-Mohamed
              </span>
            </a>

            <a
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gsap-blur-fade-pillar frosted-pill frosted-pill-interactive pressable flex flex-col justify-between gap-2 rounded-2xl p-3.5 sm:p-4 text-ink no-underline hover:border-accent"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-xs sm:text-sm font-bold text-ink">
                  <LinkedInIcon className="h-4 w-4 text-accent shrink-0" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 text-ink-subtle shrink-0" />
              </div>
              <span className="truncate font-mono text-[11px] text-ink-muted">
                aymanmohamed363562309
              </span>
            </a>

            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="gsap-blur-fade-pillar frosted-pill frosted-pill-interactive pressable flex flex-col justify-between gap-2 rounded-2xl p-3.5 sm:p-4 text-ink no-underline hover:border-accent"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-xs sm:text-sm font-bold text-ink">
                  <MailIcon className="h-4 w-4 text-accent shrink-0" />
                  <span>Email</span>
                </span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 text-ink-subtle shrink-0" />
              </div>
              <span className="truncate font-mono text-[11px] text-ink-muted">
                {PROFILE_DATA.email}
              </span>
            </a>

            <a
              href={PROFILE_DATA.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gsap-blur-fade-pillar frosted-pill frosted-pill-interactive pressable flex flex-col justify-between gap-2 rounded-2xl p-3.5 sm:p-4 text-ink no-underline hover:border-accent"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-xs sm:text-sm font-bold text-ink">
                  <PhoneIcon className="h-4 w-4 text-accent shrink-0" />
                  <span>WhatsApp</span>
                </span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 text-ink-subtle shrink-0" />
              </div>
              <span className="truncate font-mono text-[11px] text-ink-muted tabular-nums">
                {PROFILE_DATA.phoneFormatted}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
