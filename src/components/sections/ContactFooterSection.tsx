import React, { useState } from 'react';
import { PROFILE_DATA } from '../../data/portfolioData';
import {
  ArrowUpRightIcon,
  CheckVerifiedIcon,
  CopyIcon,
  DocumentDossierIcon,
  GitHubIcon,
  LinkedInIcon,
  LocationPinIcon,
  MailIcon,
  MonogramIcon,
  PhoneIcon,
} from '../icons/CustomIcons';
import { MagnetButton } from '../reactbits/MagnetButton';
import { SpotlightCard } from '../reactbits/SpotlightCard';

interface ContactFooterSectionProps {
  onOpenCvModal: () => void;
}

export function ContactFooterSection({ onOpenCvModal }: ContactFooterSectionProps) {
  const [copiedState, setCopiedState] = useState<'idle' | 'copying' | 'copied'>('idle');

  const handleCopyEmail = async () => {
    setCopiedState('copying');
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
    } catch {
      // Fallback
    }
    window.setTimeout(() => {
      setCopiedState('copied');
      window.setTimeout(() => setCopiedState('idle'), 2400);
    }, 140);
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto w-full max-w-[1320px] px-4 pt-12 pb-12 sm:px-6 lg:px-8"
    >
      <SpotlightCard variant="lime" className="gsap-scroll-card p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-3 py-1 font-mono text-xs font-semibold text-accent">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span>Available for Senior Software Engineer & .NET / React roles</span>
            </div>

            <h2
              id="contact-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-4xl mb-3"
            >
              Let’s build clean .NET systems & React applications together.
            </h2>

            <p className="prose-measure mb-5 text-sm sm:text-base text-ink-muted">
              Reach out directly for Senior Software Engineer, Back-End .NET, or Full-Stack React /
              Next.js positions in Alexandria, Cairo, or remote.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <MagnetButton
                href={`mailto:${PROFILE_DATA.email}?subject=Engineering%20Role%20Inquiry%20for%20Ayman%20Sharaf%20Eldin`}
                strength={0.18}
                className="rounded-2xl bg-accent px-5 py-3 font-display text-sm sm:text-base font-bold text-ink-on-dark shadow-md hover:bg-accent-bright"
              >
                <MailIcon className="mr-2 h-4 w-4" />
                <span>Email Ayman</span>
              </MagnetButton>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="frosted-pill frosted-pill-interactive pressable inline-flex items-center gap-2 rounded-2xl px-4 py-3 font-mono text-xs font-semibold text-ink cursor-pointer"
              >
                <span
                  className={`state-crossfade inline-flex items-center gap-2 ${
                    copiedState === 'copying' ? 'state-crossfade-blur' : ''
                  }`}
                >
                  {copiedState === 'copied' ? (
                    <>
                      <CheckVerifiedIcon className="h-4 w-4 text-accent" />
                      <span className="text-accent">Copied Email</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-4 w-4 text-accent" />
                      <span>Copy Email</span>
                    </>
                  )}
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenCvModal}
                className="frosted-pill frosted-pill-interactive pressable inline-flex items-center gap-2 rounded-2xl px-4 py-3 font-mono text-xs font-semibold text-ink cursor-pointer"
              >
                <DocumentDossierIcon className="h-4 w-4 text-accent" />
                <span>Open CV</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            <a
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gsap-blur-fade-item frosted-pill frosted-pill-interactive pressable group flex flex-col justify-between rounded-2xl p-3.5 text-ink no-underline"
            >
              <div className="mb-2 flex items-center justify-between">
                <LinkedInIcon className="h-5 w-5 text-accent" />
                <ArrowUpRightIcon className="h-4 w-4 text-ink-muted group-hover:text-accent" />
              </div>
              <div className="font-display text-sm font-bold">LinkedIn</div>
              <div className="truncate font-mono text-[11px] text-ink-muted">
                aymanmohamed363562309
              </div>
            </a>

            <a
              href={PROFILE_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gsap-blur-fade-item frosted-pill frosted-pill-interactive pressable group flex flex-col justify-between rounded-2xl p-3.5 text-ink no-underline"
            >
              <div className="mb-2 flex items-center justify-between">
                <GitHubIcon className="h-5 w-5 text-accent" />
                <ArrowUpRightIcon className="h-4 w-4 text-ink-muted group-hover:text-accent" />
              </div>
              <div className="font-display text-sm font-bold">GitHub</div>
              <div className="truncate font-mono text-[11px] text-ink-muted">
                Engineer-Ayman-Mohamed
              </div>
            </a>

            <a
              href={PROFILE_DATA.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gsap-blur-fade-item frosted-pill frosted-pill-interactive pressable group flex flex-col justify-between rounded-2xl p-3.5 text-ink no-underline"
            >
              <div className="mb-2 flex items-center justify-between">
                <PhoneIcon className="h-5 w-5 text-accent" />
                <ArrowUpRightIcon className="h-4 w-4 text-ink-muted group-hover:text-accent" />
              </div>
              <div className="font-display text-sm font-bold">WhatsApp / Phone</div>
              <div className="font-mono text-[11px] text-ink-muted tabular-nums">
                {PROFILE_DATA.phoneFormatted}
              </div>
            </a>

            <div className="gsap-blur-fade-item frosted-pill flex flex-col justify-between rounded-2xl p-3.5 text-ink">
              <div className="mb-2 flex items-center justify-between">
                <LocationPinIcon className="h-5 w-5 text-accent" />
                <span className="font-mono text-[10px] text-accent">UTC+2</span>
              </div>
              <div className="font-display text-sm font-bold">Location</div>
              <div className="font-mono text-[11px] text-ink-muted">
                {PROFILE_DATA.location}
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>

      <div className="mt-6 flex flex-col items-center justify-between gap-3 px-2 font-mono text-xs text-ink-muted sm:flex-row">
        <div className="flex items-center gap-2">
          <MonogramIcon className="h-6 w-6" />
          <span>© {new Date().getFullYear()} {PROFILE_DATA.name}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a href={`mailto:${PROFILE_DATA.email}`} className="text-ink hover:text-accent">
            {PROFILE_DATA.email}
          </a>
          <a
            href={PROFILE_DATA.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={PROFILE_DATA.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink hover:text-accent"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
