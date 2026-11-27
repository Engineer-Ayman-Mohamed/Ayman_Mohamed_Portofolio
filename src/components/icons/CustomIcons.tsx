import React from 'react';

interface IconProps {
  className?: string;
}

export function MonogramIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="8" fill="#0C120C" />
      <path
        d="M9.5 22L14.2 10H16.8L21.5 22M11.3 18.2H19.7"
        stroke="#A3E635"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="23.5" cy="10.5" r="2" fill="#A3E635" />
    </svg>
  );
}

export function GitHubIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M15 21V17.5C15.1 16.5 14.8 15.6 14 15C17 14.6 20 13.5 20 9.5C20 8.3 19.5 7.2 18.7 6.3C19.1 5.2 19 3.9 18.5 2.9C18.5 2.9 17.4 2.6 15 4.2C13.1 3.7 10.9 3.7 9 4.2C6.6 2.6 5.5 2.9 5.5 2.9C5 3.9 4.9 5.2 5.3 6.3C4.5 7.2 4 8.3 4 9.5C4 13.5 7 14.6 10 15C9.3 15.6 9 16.5 9 17.5V21M9 18C5.5 19.4 5 16 3.5 15.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M8 11V16.5M8 7.8V7.9M12 16.5V11M12 13C12 11.6 13.1 10.8 14.4 10.8C15.8 10.8 16.5 11.7 16.5 13.2V16.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MailIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M4 7L10.8 12.1C11.5 12.6 12.5 12.6 13.2 12.1L20 7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PhoneIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M6.8 4.2H9.6L11 8L8.9 9.5C9.9 11.7 11.6 13.5 13.9 14.5L15.4 12.4L19.2 13.8V16.6C19.2 17.8 18.2 18.8 17 18.8C10.1 18.4 5 13.3 4.6 6.4C4.6 5.2 5.6 4.2 6.8 4.2Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LocationPinIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 20.5C12 20.5 18 14.9 18 10C18 6.7 15.3 4 12 4C8.7 4 6 6.7 6 10C6 14.9 12 20.5 12 20.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 17L17 7M17 7H8.5M17 7V15.5"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArchitectureNodesIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="6.5" height="6.5" rx="1.8" stroke="currentColor" strokeWidth="1.75" />
      <rect x="14.5" y="3" width="6.5" height="6.5" rx="1.8" stroke="currentColor" strokeWidth="1.75" />
      <rect x="8.75" y="14.5" width="6.5" height="6.5" rx="1.8" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M9.5 6.25H14.5M6.25 9.5V12C6.25 13.4 7.3 14.5 8.75 14.5M17.75 9.5V12C17.75 13.4 16.7 14.5 15.25 14.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DatabaseStackIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M4.5 5.5V12C4.5 13.5 7.8 14.8 12 14.8C16.2 14.8 19.5 13.5 19.5 12V5.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M4.5 12V18.5C4.5 20 7.8 21.3 12 21.3C16.2 21.3 19.5 20 19.5 18.5V12"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </svg>
  );
}

export function FrontendLayersIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3.5L20 8L12 12.5L4 8L12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M4 12.2L12 16.7L20 12.2M4 16.2L12 20.7L20 16.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ContainerClusterIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.8L19.5 7.1V15.8L12 20.1L4.5 15.8V7.1L12 2.8Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M12 11.4V20.1M12 11.4L19.5 7.1M12 11.4L4.5 7.1"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PulseShieldIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3L19 6V11.8C19 16.4 16 19.8 12 21.2C8 19.8 5 16.4 5 11.8V6L12 3Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M8 12.2H10.2L11.4 9.5L12.8 14.8L14 12.2H16"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TerminalToolsIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M7.5 9.5L10.5 12L7.5 14.5M12.5 14.5H16.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LockBadgeIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M8 10.5V7.5C8 5.3 9.8 3.5 12 3.5C14.2 3.5 16 5.3 16 7.5V10.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CheckVerifiedIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 12.5L9.5 17L19 7.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CopyIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2.2" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M6 15H5.2C4.2 15 3.5 14.3 3.5 13.3V5.2C3.5 4.2 4.2 3.5 5.2 3.5H13.3C14.3 3.5 15 4.2 15 5.2V6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DocumentDossierIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 3.5H14.2L18.5 7.8V18.5C18.5 19.6 17.6 20.5 16.5 20.5H7C5.9 20.5 5 19.6 5 18.5V5.5C5 4.4 5.9 3.5 7 3.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M14 3.5V8H18.5M8.5 12H15.5M8.5 15.5H13.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloseIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AwardMedalIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="9.5" r="5.5" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M8.8 14L7.5 20.5L12 18.2L16.5 20.5L15.2 14"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
