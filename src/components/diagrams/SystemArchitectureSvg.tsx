import React from 'react';
import type { ProjectItem } from '../../data/portfolioData';

interface SystemArchitectureSvgProps {
  type: ProjectItem['diagramType'];
  className?: string;
}

/**
 * Dark-Lime & Obsidian architectural SVG schematics.
 */
export function SystemArchitectureSvg({ type, className = 'w-full h-28' }: SystemArchitectureSvgProps) {
  return (
    <svg viewBox="0 0 420 130" fill="none" className={className} aria-hidden="true">
      <defs>
        <pattern id={`hatch-${type}`} width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#A3E635" strokeOpacity="0.08" strokeWidth="1" />
        </pattern>
        <linearGradient id={`lime-wash-${type}`} x1="0" y1="0" x2="420" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A3E635" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#0D170D" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="416" height="126" rx="14" fill={`url(#lime-wash-${type})`} stroke="#A3E635" strokeOpacity="0.22" />
      <rect x="8" y="8" width="404" height="114" rx="10" fill={`url(#hatch-${type})`} />

      {type === 'modular-monolith' && (
        <g>
          <rect x="18" y="36" width="68" height="58" rx="9" fill="#0D170D" stroke="#A3E635" strokeOpacity="0.45" strokeWidth="1.4" />
          <text x="52" y="62" textAnchor="middle" fill="#F2F7EC" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">NGINX</text>
          <text x="52" y="76" textAnchor="middle" fill="#A3E635" fontSize="8" fontFamily="JetBrains Mono">Docker</text>

          <path d="M86 65H114" stroke="#A3E635" strokeWidth="1.4" strokeDasharray="3 3" />

          <rect x="114" y="18" width="168" height="94" rx="11" fill="#060B06" stroke="#A3E635" strokeWidth="1.6" />
          <text x="198" y="36" textAnchor="middle" fill="#A3E635" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">ASP.NET CORE 8 MONOLITH</text>
          <rect x="126" y="45" width="44" height="24" rx="5" fill="#122012" stroke="#A3E635" strokeOpacity="0.4" />
          <text x="148" y="60" textAnchor="middle" fill="#F2F7EC" fontSize="8" fontFamily="JetBrains Mono">Leads</text>
          <rect x="176" y="45" width="44" height="24" rx="5" fill="#122012" stroke="#A3E635" strokeOpacity="0.4" />
          <text x="198" y="60" textAnchor="middle" fill="#F2F7EC" fontSize="8" fontFamily="JetBrains Mono">AI Score</text>
          <rect x="226" y="45" width="44" height="24" rx="5" fill="#122012" stroke="#A3E635" strokeOpacity="0.4" />
          <text x="248" y="60" textAnchor="middle" fill="#F2F7EC" fontSize="8" fontFamily="JetBrains Mono">Pipeline</text>
          <rect x="126" y="75" width="144" height="26" rx="5" fill="#A3E635" fillOpacity="0.16" stroke="#A3E635" strokeOpacity="0.45" />
          <text x="198" y="91" textAnchor="middle" fill="#BEF264" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="600">13 Clean Arch Modules</text>

          <path d="M282 42H310M282 65H310M282 88H310" stroke="#A3E635" strokeWidth="1.4" />

          <rect x="310" y="20" width="92" height="26" rx="6" fill="#0D170D" stroke="#A3E635" strokeOpacity="0.4" strokeWidth="1.3" />
          <text x="356" y="36" textAnchor="middle" fill="#F2F7EC" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="600">PostgreSQL</text>
          <rect x="310" y="52" width="92" height="26" rx="6" fill="#122012" stroke="#A3E635" strokeOpacity="0.5" strokeWidth="1.3" />
          <text x="356" y="68" textAnchor="middle" fill="#BEF264" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="600">Redis+Hangfire</text>
          <rect x="310" y="84" width="92" height="26" rx="6" fill="#A3E635" stroke="#060B06" strokeWidth="1.3" />
          <text x="356" y="100" textAnchor="middle" fill="#060B06" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">DuckDB OLAP</text>
        </g>
      )}

      {type === 'clinic-rbac' && (
        <g>
          <rect x="18" y="26" width="86" height="78" rx="9" fill="#060B06" stroke="#A3E635" strokeWidth="1.5" />
          <text x="61" y="52" textAnchor="middle" fill="#A3E635" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">DYNAMIC RBAC</text>
          <text x="61" y="68" textAnchor="middle" fill="#F2F7EC" fontSize="8" fontFamily="JetBrains Mono">JWT + Cache</text>
          <text x="61" y="84" textAnchor="middle" fill="#A6B89E" fontSize="7.5" fontFamily="JetBrains Mono">Branch Guard</text>

          <path d="M104 65H132" stroke="#A3E635" strokeWidth="1.5" />

          <rect x="132" y="20" width="146" height="90" rx="11" fill="#0D170D" stroke="#A3E635" strokeOpacity="0.5" strokeWidth="1.5" />
          <text x="205" y="38" textAnchor="middle" fill="#F2F7EC" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">.NET 10 CLINIC API</text>
          <rect x="144" y="46" width="122" height="24" rx="5" fill="#A3E635" fillOpacity="0.2" stroke="#A3E635" strokeOpacity="0.5" />
          <text x="205" y="61" textAnchor="middle" fill="#BEF264" fontSize="8" fontFamily="JetBrains Mono" fontWeight="600">Billing Handover Queue</text>
          <rect x="144" y="76" width="122" height="24" rx="5" fill="#122012" stroke="#A3E635" strokeOpacity="0.3" />
          <text x="205" y="91" textAnchor="middle" fill="#F2F7EC" fontSize="8" fontFamily="JetBrains Mono">Slot Conflict Engine</text>

          <path d="M278 56H306M278 86H306" stroke="#A3E635" strokeWidth="1.4" />

          <rect x="306" y="30" width="96" height="32" rx="7" fill="#A3E635" stroke="#060B06" strokeWidth="1.3" />
          <text x="354" y="50" textAnchor="middle" fill="#060B06" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">WhatsApp PDF</text>
          <rect x="306" y="70" width="96" height="32" rx="7" fill="#0D170D" stroke="#A3E635" strokeOpacity="0.45" strokeWidth="1.3" />
          <text x="354" y="90" textAnchor="middle" fill="#F2F7EC" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="600">Loyalty Engine</text>
        </g>
      )}

      {type === 'ssr-ecommerce' && (
        <g>
          <rect x="20" y="28" width="96" height="74" rx="9" fill="#0D170D" stroke="#A3E635" strokeOpacity="0.45" strokeWidth="1.4" />
          <text x="68" y="56" textAnchor="middle" fill="#F2F7EC" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">NEXT.JS SSR</text>
          <text x="68" y="72" textAnchor="middle" fill="#A3E635" fontSize="8" fontFamily="JetBrains Mono">NextAuth.js</text>
          <text x="68" y="86" textAnchor="middle" fill="#A6B89E" fontSize="7.5" fontFamily="JetBrains Mono">shadcn + HeroUI</text>

          <path d="M116 65H152" stroke="#A3E635" strokeWidth="1.5" />

          <rect x="152" y="28" width="120" height="74" rx="9" fill="#060B06" stroke="#A3E635" strokeWidth="1.5" />
          <text x="212" y="54" textAnchor="middle" fill="#A3E635" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">TANSTACK QUERY</text>
          <text x="212" y="70" textAnchor="middle" fill="#F2F7EC" fontSize="8" fontFamily="JetBrains Mono">Real-Time Cart</text>
          <text x="212" y="84" textAnchor="middle" fill="#A6B89E" fontSize="8" fontFamily="JetBrains Mono">& Live Wishlist</text>

          <path d="M272 65H306" stroke="#A3E635" strokeWidth="1.5" />

          <rect x="306" y="28" width="94" height="74" rx="9" fill="#A3E635" stroke="#060B06" strokeWidth="1.4" />
          <text x="353" y="58" textAnchor="middle" fill="#060B06" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">STRIPE API</text>
          <text x="353" y="76" textAnchor="middle" fill="#1A2E05" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">Orders & Auth</text>
        </g>
      )}

      {type === 'signalr-hub' && (
        <g>
          <rect x="18" y="24" width="88" height="82" rx="9" fill="#0D170D" stroke="#A3E635" strokeOpacity="0.45" strokeWidth="1.4" />
          <text x="62" y="48" textAnchor="middle" fill="#F2F7EC" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">DUAL JWT</text>
          <text x="62" y="64" textAnchor="middle" fill="#A3E635" fontSize="8" fontFamily="JetBrains Mono">Cookie / Token</text>
          <text x="62" y="82" textAnchor="middle" fill="#A6B89E" fontSize="7.5" fontFamily="JetBrains Mono">Theft Guard</text>

          <path d="M106 65H136" stroke="#A3E635" strokeWidth="1.5" />

          <rect x="136" y="24" width="144" height="82" rx="11" fill="#060B06" stroke="#A3E635" strokeWidth="1.6" />
          <text x="208" y="48" textAnchor="middle" fill="#A3E635" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">.NET 10 SIGNALR HUB</text>
          <rect x="150" y="56" width="116" height="20" rx="5" fill="#122012" stroke="#A3E635" strokeOpacity="0.45" />
          <text x="208" y="69" textAnchor="middle" fill="#F2F7EC" fontSize="8" fontFamily="JetBrains Mono">XSS HTML Sanitizer</text>
          <text x="208" y="92" textAnchor="middle" fill="#BEF264" fontSize="8" fontFamily="JetBrains Mono">Channel Broadcast</text>

          <path d="M280 65H308" stroke="#A3E635" strokeWidth="1.5" />

          <rect x="308" y="24" width="94" height="36" rx="7" fill="#A3E635" stroke="#060B06" strokeWidth="1.3" />
          <text x="355" y="46" textAnchor="middle" fill="#060B06" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">EF Core 10 DB</text>
          <rect x="308" y="70" width="94" height="36" rx="7" fill="#0D170D" stroke="#A3E635" strokeOpacity="0.45" strokeWidth="1.3" />
          <text x="355" y="92" textAnchor="middle" fill="#F2F7EC" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="600">CI/CD Actions</text>
        </g>
      )}

      {type === 'webgl-motion' && (
        <g>
          <rect x="22" y="28" width="108" height="74" rx="9" fill="#060B06" stroke="#A3E635" strokeWidth="1.5" />
          <text x="76" y="56" textAnchor="middle" fill="#A3E635" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">THREE.JS / R3F</text>
          <text x="76" y="74" textAnchor="middle" fill="#F2F7EC" fontSize="8" fontFamily="JetBrains Mono">Interactive 3D</text>

          <path d="M130 65H162" stroke="#A3E635" strokeWidth="1.5" />

          <rect x="162" y="28" width="106" height="74" rx="9" fill="#A3E635" stroke="#060B06" strokeWidth="1.4" />
          <text x="215" y="58" textAnchor="middle" fill="#060B06" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">GSAP + MOTION</text>
          <text x="215" y="74" textAnchor="middle" fill="#1A2E05" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">Scroll Timelines</text>

          <path d="M268 65H298" stroke="#A3E635" strokeWidth="1.5" />

          <rect x="298" y="28" width="100" height="74" rx="9" fill="#0D170D" stroke="#A3E635" strokeOpacity="0.45" strokeWidth="1.4" />
          <text x="348" y="56" textAnchor="middle" fill="#F2F7EC" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">NEXT.JS 15</text>
          <text x="348" y="74" textAnchor="middle" fill="#A3E635" fontSize="8" fontFamily="JetBrains Mono">React 19 + Radix</text>
        </g>
      )}

      {type === 'test-pyramid' && (
        <g>
          <rect x="20" y="22" width="132" height="86" rx="11" fill="#060B06" stroke="#A3E635" strokeWidth="1.6" />
          <text x="86" y="56" textAnchor="middle" fill="#A3E635" fontSize="22" fontFamily="Bricolage Grotesque" fontWeight="800">92</text>
          <text x="86" y="74" textAnchor="middle" fill="#F2F7EC" fontSize="9" fontFamily="JetBrains Mono" fontWeight="600">TEST METHODS</text>
          <text x="86" y="90" textAnchor="middle" fill="#A6B89E" fontSize="8" fontFamily="JetBrains Mono">5 Test Projects</text>

          <path d="M152 65H180" stroke="#A3E635" strokeWidth="1.5" />

          <rect x="180" y="22" width="106" height="38" rx="7" fill="#0D170D" stroke="#A3E635" strokeOpacity="0.45" strokeWidth="1.3" />
          <text x="233" y="45" textAnchor="middle" fill="#F2F7EC" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">Unit + Integration</text>

          <rect x="180" y="70" width="106" height="38" rx="7" fill="#122012" stroke="#A3E635" strokeOpacity="0.45" strokeWidth="1.3" />
          <text x="233" y="93" textAnchor="middle" fill="#BEF264" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">Load + Stress/Spike</text>

          <rect x="296" y="22" width="104" height="86" rx="9" fill="#A3E635" stroke="#060B06" strokeWidth="1.4" />
          <text x="348" y="58" textAnchor="middle" fill="#060B06" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">NetArchTest</text>
          <text x="348" y="76" textAnchor="middle" fill="#1A2E05" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">Clean Arch Rules</text>
        </g>
      )}

      {(type === 'clean-layers' || type === 'microservices-docker' || type === 'websocket-stream') && (
        <g>
          <rect x="20" y="28" width="108" height="74" rx="9" fill="#0D170D" stroke="#A3E635" strokeOpacity="0.45" strokeWidth="1.4" />
          <text x="74" y="60" textAnchor="middle" fill="#F2F7EC" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">
            {type === 'clean-layers'
              ? 'PRESENTATION'
              : type === 'microservices-docker'
              ? 'STUDENTS API'
              : 'CLIENT STREAM'}
          </text>
          <text x="74" y="76" textAnchor="middle" fill="#A3E635" fontSize="8" fontFamily="JetBrains Mono">
            {type === 'clean-layers'
              ? '+ UI Tests'
              : type === 'microservices-docker'
              ? 'SQL DB #1'
              : 'Auto-Reconnect'}
          </text>

          <path d="M128 65H158" stroke="#A3E635" strokeWidth="1.5" />

          <rect x="158" y="28" width="106" height="74" rx="9" fill="#060B06" stroke="#A3E635" strokeWidth="1.5" />
          <text x="211" y="60" textAnchor="middle" fill="#A3E635" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">
            {type === 'clean-layers'
              ? 'BUSINESS CORE'
              : type === 'microservices-docker'
              ? 'DOCKER COMPOSE'
              : 'SIGNALR HUB'}
          </text>
          <text x="211" y="76" textAnchor="middle" fill="#F2F7EC" fontSize="8" fontFamily="JetBrains Mono">
            {type === 'clean-layers'
              ? '+ Unit Tests'
              : type === 'microservices-docker'
              ? 'REST Bridge'
              : 'Transport Neg.'}
          </text>

          <path d="M264 65H294" stroke="#A3E635" strokeWidth="1.5" />

          <rect x="294" y="28" width="106" height="74" rx="9" fill="#A3E635" stroke="#060B06" strokeWidth="1.4" />
          <text x="347" y="60" textAnchor="middle" fill="#060B06" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">
            {type === 'clean-layers'
              ? 'EF CORE DATA'
              : type === 'microservices-docker'
              ? 'GRADES API'
              : 'BROADCAST'}
          </text>
          <text x="347" y="76" textAnchor="middle" fill="#1A2E05" fontSize="8" fontFamily="JetBrains Mono" fontWeight="700">
            {type === 'clean-layers'
              ? 'SQL Persistence'
              : type === 'microservices-docker'
              ? 'SQL DB #2'
              : 'WebSockets'}
          </text>
        </g>
      )}
    </svg>
  );
}
