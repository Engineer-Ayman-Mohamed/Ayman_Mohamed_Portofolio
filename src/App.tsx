import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PROJECTS_DATA } from './data/portfolioData';
import { AuroraGridBackground } from './components/reactbits/AuroraGridBackground';
import { Navbar } from './components/sections/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ExperienceEducationSection } from './components/sections/ExperienceEducationSection';
import { ContactFooterSection } from './components/sections/ContactFooterSection';
import {
  CvDossierModal,
  ProjectDossierModal,
} from './components/modals/DossierModals';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function App() {
  const appRef = useRef<HTMLDivElement>(null);
  const [selectedSkillFilter, setSelectedSkillFilter] = useState<string | null>(null);
  const [inspectedProjectId, setInspectedProjectId] = useState<string | null>(null);
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [isBgPaused, setIsBgPaused] = useState(false);

  const isAnyModalOpen = isCvModalOpen || inspectedProjectId !== null;

  // Lock background page scroll when CV or Project modal is open so only the modal scrolls
  useEffect(() => {
    if (isAnyModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isAnyModalOpen]);

  // Professional GSAP travel animation from Navbar / Hero anchors to lower sections
  const handleNavigateSection = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    targetSelector: string
  ) => {
    const targetEl = document.querySelector<HTMLElement>(targetSelector);
    if (!targetEl) return;
    e.preventDefault();

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const headerOffset = 78;
    const startY = window.scrollY;
    const destY = Math.max(
      0,
      targetEl.getBoundingClientRect().top + window.scrollY - headerOffset
    );

    if (prefersReducedMotion) {
      window.scrollTo(0, destY);
      return;
    }

    const scrollProxy = { y: startY };
    gsap.to(scrollProxy, {
      y: destY,
      duration: 1.05,
      ease: 'power3.inOut',
      onUpdate: () => {
        window.scrollTo(0, scrollProxy.y);
      },
      onComplete: () => {
        const heading = targetEl.querySelector('h1, h2');
        const cards = targetEl.querySelectorAll('.gsap-scroll-card');
        if (heading) {
          gsap.fromTo(
            heading,
            { x: -14, opacity: 0.35, filter: 'blur(8px)' },
            {
              x: 0,
              opacity: 1,
              filter: 'blur(0px)',
              duration: 0.78,
              ease: 'expo.out',
              clearProps: 'transform,filter',
            }
          );
        }
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 18, scale: 0.975, filter: 'blur(8px)' },
            {
              y: 0,
              scale: 1,
              filter: 'blur(0px)',
              duration: 0.84,
              stagger: 0.06,
              ease: 'expo.out',
              clearProps: 'transform,filter',
            }
          );
        }
      },
    });
  };

  // Slow, Luxurious GSAP "Blur Fade In" Component Loading & Scroll-Triggered Entrance Choreography
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      // 1. Initial Page Load Slow GSAP Blur Fade In (Navbar + Hero Left Column + Hero Right Pillars/Socials)
      const loadTl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      loadTl
        .fromTo(
          'header nav',
          { y: -16, opacity: 0.15, filter: 'blur(12px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.88,
            clearProps: 'transform,filter',
          }
        )
        .fromTo(
          '.gsap-blur-fade-hero',
          { y: 22, opacity: 0.15, scale: 0.96, filter: 'blur(14px)' },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.92,
            stagger: 0.06,
            clearProps: 'transform,filter',
          },
          0.02
        )
        .fromTo(
          '.gsap-blur-fade-pillar',
          { y: 18, opacity: 0.15, scale: 0.96, filter: 'blur(12px)' },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.92,
            stagger: 0.05,
            clearProps: 'transform,filter',
          },
          0.08
        );

      // 2. Section Headers Slow GSAP Blur Fade In on Scroll
      ScrollTrigger.batch('.gsap-section-header', {
        start: 'top 91%',
        onEnter: (elements) => {
          gsap.fromTo(
            elements,
            { y: 26, opacity: 0, scale: 0.965, filter: 'blur(14px)' },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              filter: 'blur(0px)',
              duration: 1.05,
              stagger: 0.09,
              ease: 'expo.out',
              overwrite: true,
              clearProps: 'transform,filter',
            }
          );
        },
        once: true,
      });

      // 3. Primary Section Widgets & Cards Slow GSAP Blur Fade In on Scroll
      ScrollTrigger.batch('.gsap-scroll-card', {
        start: 'top 91%',
        onEnter: (elements) => {
          gsap.fromTo(
            elements,
            { y: 32, scale: 0.955, opacity: 0, filter: 'blur(16px)' },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              filter: 'blur(0px)',
              duration: 1.18,
              stagger: 0.13,
              ease: 'expo.out',
              overwrite: true,
              clearProps: 'transform,filter',
            }
          );
        },
        once: true,
      });

      // 4. Inner Content Items (Education, Certifications, Contact Channels) Slow GSAP Blur Fade Cascade
      ScrollTrigger.batch('.gsap-blur-fade-item', {
        start: 'top 93%',
        onEnter: (elements) => {
          gsap.fromTo(
            elements,
            { y: 16, scale: 0.965, opacity: 0, filter: 'blur(10px)' },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              filter: 'blur(0px)',
              duration: 0.94,
              stagger: 0.055,
              ease: 'power3.out',
              overwrite: true,
              clearProps: 'transform,filter',
            }
          );
        },
        once: true,
      });
    },
    { scope: appRef }
  );

  const handleSelectSkill = (skillName: string) => {
    setSelectedSkillFilter((prev) => (prev === skillName ? null : skillName));
  };

  const inspectedProject =
    PROJECTS_DATA.find((p) => p.id === inspectedProjectId) || null;

  return (
    <div
      ref={appRef}
      className="relative isolate min-h-[100dvh] selection:bg-accent selection:text-ink-on-dark"
    >
      {/* Official ReactBits Dark Lime GradientASCII WebGL Background at z-0 (auto-pauses and blurs when any modal window is open) */}
      <AuroraGridBackground
        isPaused={isBgPaused || isAnyModalOpen}
        isBlurred={isAnyModalOpen}
      />

      {/* Foreground Content Layer at relative z-10 above GradientASCII (blurs smoothly when any modal window is open) */}
      <div
        aria-hidden={isAnyModalOpen || undefined}
        style={{
          filter: isAnyModalOpen ? 'blur(12px) brightness(0.68)' : 'none',
          transition: 'filter 460ms var(--ease-blur-slow), opacity 460ms var(--ease-blur-slow)',
        }}
        className={`relative z-10 ${
          isAnyModalOpen ? 'pointer-events-none select-none opacity-55' : 'opacity-100'
        }`}
      >
        <Navbar
          onOpenCvModal={() => setIsCvModalOpen(true)}
          isBgPaused={isBgPaused}
          onToggleBgPause={() => setIsBgPaused((prev) => !prev)}
          onNavigateSection={handleNavigateSection}
        />

        <main id="main-content">
          <HeroSection
            onOpenCvModal={() => setIsCvModalOpen(true)}
            onNavigateSection={handleNavigateSection}
          />

          <ProjectsSection
            selectedSkillFilter={selectedSkillFilter}
            onClearSkillFilter={() => setSelectedSkillFilter(null)}
            onInspectProject={(id) => setInspectedProjectId(id)}
          />

          <SkillsSection
            activeSkill={selectedSkillFilter}
            onSelectSkill={handleSelectSkill}
          />

          <ExperienceEducationSection
            onOpenCvModal={() => setIsCvModalOpen(true)}
          />
        </main>

        <ContactFooterSection onOpenCvModal={() => setIsCvModalOpen(true)} />
      </div>

      {/* Independently Scrollable Modals */}
      <ProjectDossierModal
        project={inspectedProject}
        onClose={() => setInspectedProjectId(null)}
      />
      <CvDossierModal
        isOpen={isCvModalOpen}
        onClose={() => setIsCvModalOpen(false)}
      />
    </div>
  );
}

export default App;
