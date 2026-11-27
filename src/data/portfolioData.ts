export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: 'backend' | 'frontend' | 'architecture';
  categoryLabel: string;
  organization: string;
  status: string;
  year: string;
  isPrivate: boolean;
  repoUrl: string | null;
  repoLabel: string;
  techStack: string[];
  highlights: string[];
  architectureSummary: string;
  diagramType:
    | 'modular-monolith'
    | 'clinic-rbac'
    | 'ssr-ecommerce'
    | 'webgl-motion'
    | 'signalr-hub'
    | 'clean-layers'
    | 'test-pyramid'
    | 'microservices-docker'
    | 'websocket-stream';
  metricsBadge: string;
  featuredSpan: string;
}

export interface SkillWidgetGroup {
  id: string;
  title: string;
  subtitle: string;
  colSpan: string;
  rowSpan: string;
  accentTone: 'lime' | 'frosted' | 'obsidian';
  iconId: 'backend' | 'frontend' | 'devops' | 'security' | 'tools';
  skills: {
    name: string;
    tier: 'core' | 'advanced' | 'ecosystem';
    relatedProjects: string[];
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyContext: string;
  employmentType: string;
  period: string;
  location: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  department: string;
  period: string;
  meta: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  track: '.NET & C#' | 'JavaScript & Web' | 'Computer Science & SQL' | 'Languages & Core';
  featured?: boolean;
}

export const PROFILE_DATA = {
  name: 'Ayman Mohamed Sharaf Eldin',
  shortName: 'Ayman Sharaf Eldin',
  rolePrimary: 'Junior Software Engineer',
  roleSecondary: 'Full-Stack .NET & React/Next.js Engineer',
  location: 'Alexandria, Egypt',
  phone: '01552326055',
  phoneFormatted: '+20 155 232 6055',
  whatsappUrl: 'https://wa.me/201552326055',
  email: 'aymanmohamed.programmer@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/aymanmohamed363562309',
  linkedinHandle: 'linkedin.com/in/aymanmohamed363562309',
  githubUrl: 'https://github.com/Engineer-Ayman-Mohamed',
  githubHandle: 'github.com/Engineer-Ayman-Mohamed',
  availability: 'Available for Junior Software Engineer & Full-Stack .NET / React roles',
  summary:
    'Full-Stack Engineer with hands-on experience in .NET (C#, ASP.NET Core, OOP, SOLID Principles) on the back end and React 19 / Next.js on the front end. Skilled in building RESTful APIs, working with SQL databases, and delivering responsive web interfaces. Committed to clean architecture, best practices, and continuous learning.',
  softSkills: [
    {
      title: 'Collaborative Teamwork',
      description:
        'Experienced working within cross-functional teams, contributing to shared goals, and supporting peers in fast-paced environments.',
    },
    {
      title: 'Problem Solving',
      description:
        'Strong analytical thinking with a structured approach to debugging, algorithm design, and breaking down complex technical challenges.',
    },
    {
      title: 'Fast Learning',
      description:
        'Quickly grasps and applies new technologies, frameworks, and tools with minimal ramp-up time.',
    },
  ],
  languages: [
    { language: 'English', proficiency: 'C1 Advanced', cert: 'EF SET Certified' },
    { language: 'French', proficiency: 'A2 Elementary', cert: 'Conversational' },
    { language: 'German', proficiency: 'A1 Beginner', cert: 'Foundational' },
  ],
};

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'dealpulse-crm',
    slug: 'dealpulse-crm-modular-monolith',
    title: 'DealPulse CRM — Egyptian SMB Platform',
    subtitle: '13-Module Clean Architecture Modular Monolith with AI Lead Scoring & DuckDB Analytics',
    category: 'backend',
    categoryLabel: 'Back-End & Production',
    organization: 'Enexabit',
    status: 'Under Development · Production',
    year: '2026',
    isPrivate: true,
    repoUrl: null,
    repoLabel: 'Private repository — Enexabit',
    techStack: [
      'ASP.NET Core 8',
      'C#',
      'Entity Framework Core',
      'PostgreSQL',
      'Angular 17+',
      'Angular Material',
      'Redis',
      'Hangfire',
      'Docker',
      'Nginx',
      'DuckDB',
      'Metabase',
    ],
    highlights: [
      'Developing a full-featured CRM for Egyptian SMBs as a modular monolith following Clean Architecture, organized into 13 independent business modules (Leads, Customers, Campaigns, Workflows, Payments, Analytics, Audit, and more).',
      'Building the core sales pipeline: customizable pipeline stages, lead management, customer profiles with activity timelines, high-performance search, and calendar/scheduling with reminders.',
      'Implementing AI-powered lead scoring, smart workflow automation, and payment gateway integration to streamline the sales process.',
      'Adding a global audit log, notifications system, and an analytics dashboard backed by DuckDB and Metabase; containerized with Docker and served behind Nginx, with Hangfire handling background jobs.',
    ],
    architectureSummary:
      'Nginx Reverse Proxy -> ASP.NET Core 8 Modular Monolith (13 Isolated Domain Modules) -> PostgreSQL + Redis Cache + Hangfire Workers + DuckDB/Metabase OLAP Analytics.',
    diagramType: 'modular-monolith',
    metricsBadge: '13 Business Modules',
    featuredSpan: 'lg:col-span-7',
  },
  {
    id: 'clinicloyal-api',
    slug: 'clinicloyal-dental-clinic-api',
    title: 'ClinicLoyal API — Dental Clinic Management System',
    subtitle: '.NET 10 Multi-Branch Platform with Dynamic RBAC, Conflict Detection & Billing Handover Queue',
    category: 'backend',
    categoryLabel: 'Back-End & Production',
    organization: 'Enexabit',
    status: 'Under Development · Production',
    year: '2026',
    isPrivate: true,
    repoUrl: null,
    repoLabel: 'Private repository — Enexabit',
    techStack: [
      '.NET 10',
      'ASP.NET Core',
      'C#',
      'Entity Framework Core',
      'PostgreSQL',
      'Clean Architecture',
      'JWT',
      'Dynamic RBAC',
    ],
    highlights: [
      'Developing the REST API for an integrated dental clinic platform covering appointments, patient files, dental chart, billing, prescriptions, lab orders, inventory, reports, and multi-branch management, with patient loyalty as a core pillar.',
      'Designing a "Billing Handover Queue" that lets doctors send a payment request to reception in one click, removing billing interruptions during examinations; collection triggers an automatic PDF invoice sent via WhatsApp or email.',
      'Building appointment conflict detection (room, doctor, time) with nearest-slot suggestions, and a multi-channel reminders engine (WhatsApp -> SMS -> email) with delivery-status logging.',
      'Enforcing server-side dynamic role-based access control with JWT authentication, permission caching, and per-branch data isolation; adding a configurable loyalty-points engine and an in-app sponsored placements module.',
    ],
    architectureSummary:
      'Dynamic RBAC + Branch Isolation Middleware -> .NET 10 Clean Architecture API -> Conflict Engine + One-Click Billing Handover Queue -> Automated PDF Invoice (WhatsApp / SMS / Email).',
    diagramType: 'clinic-rbac',
    metricsBadge: '.NET 10 + Dynamic RBAC',
    featuredSpan: 'lg:col-span-5',
  },
  {
    id: 'ecommerce-lamonadevs',
    slug: 'e-commerce-web-application-nextjs',
    title: 'E-Commerce Web Application (React / Next.js)',
    subtitle: 'Server-Side Rendered Storefront with NextAuth Sessions, TanStack Query & Stripe Payments',
    category: 'frontend',
    categoryLabel: 'Front-End Systems',
    organization: 'Open Source',
    status: 'Shipped',
    year: '2025',
    isPrivate: false,
    repoUrl: 'https://github.com/Engineer-Ayman-Mohamed/e-commerce-lamonadevs',
    repoLabel: 'github.com/Engineer-Ayman-Mohamed/e-commerce-lamonadevs',
    techStack: [
      'TypeScript',
      'Next.js',
      'React',
      'NextAuth.js',
      'Hero UI',
      'shadcn/ui',
      'TanStack Query',
      'Stripe',
    ],
    highlights: [
      'Secure authentication and authorization protecting user data and sessions.',
      'Real-time wishlist and shopping cart with instant add, remove, and quantity updates.',
      'User profile management, including saved addresses, password updates, and personal info.',
      'Dedicated orders page with full purchase history and integrated online payments via Stripe.',
      'Fully responsive, modern UI built with server-side rendering for optimized performance.',
    ],
    architectureSummary:
      'Next.js SSR App Router + NextAuth Session Guard -> Optimistic TanStack Query Cart/Wishlist State -> Stripe Checkout & Orders Persistence.',
    diagramType: 'ssr-ecommerce',
    metricsBadge: 'SSR + Stripe Checkout',
    featuredSpan: 'lg:col-span-6',
  },
  {
    id: 'realtime-chat-signalr',
    slug: 'realtime-chat-system-signalr',
    title: 'Real-Time Chat System (WebSockets / SignalR)',
    subtitle: '.NET 10 Minimal API & SignalR Hub with Dual-Mode JWT Rotation, XSS Sanitizer & CI/CD',
    category: 'backend',
    categoryLabel: 'Back-End & Production',
    organization: 'Enexabit / Open Source',
    status: 'Deployed via CI/CD',
    year: '2026',
    isPrivate: false,
    repoUrl: 'https://github.com/Engineer-Ayman-Mohamed/Enexabit-WebSocket-Project',
    repoLabel: 'github.com/Engineer-Ayman-Mohamed/Enexabit-WebSocket-Project',
    techStack: [
      '.NET 10',
      'ASP.NET Core Minimal API',
      'SignalR',
      'Entity Framework Core 10',
      'SQL Server',
      'JWT',
      'BCrypt',
      'Flutter Web',
      'GitHub Actions CI/CD',
    ],
    highlights: [
      'Real-time messaging via an authorize-protected SignalR hub with channel-based group broadcasting.',
      'Dual-mode JWT authentication (cookie for web, header/body for mobile) with refresh token rotation and theft detection.',
      'XSS protection through a custom HTML sanitizer applied to all message text.',
      'REST API with Swagger/OpenAPI documentation secured with Bearer JWT.',
      'Automated CI/CD pipeline via GitHub Actions deploying to Monster ASP.NET, with Flutter Web and React client support.',
    ],
    architectureSummary:
      'React & Flutter Clients -> Dual-Mode JWT Guard (Token Rotation + Theft Detection) -> Custom XSS HTML Sanitizer -> SignalR Channel Hub & EF Core 10 SQL Server.',
    diagramType: 'signalr-hub',
    metricsBadge: 'SignalR + JWT Theft Guard',
    featuredSpan: 'lg:col-span-6',
  },
  {
    id: 'graphic-designer-portfolio',
    slug: 'graphic-designer-portfolio-website',
    title: 'Graphic Designer Portfolio Website',
    subtitle: 'Interactive 3D & Motion Showcase with Next.js 15, React 19, Three.js / R3F & GSAP',
    category: 'frontend',
    categoryLabel: 'Front-End Systems',
    organization: 'Client / Creative',
    status: 'Shipped',
    year: '2025',
    isPrivate: false,
    repoUrl: 'https://github.com/Engineer-Ayman-Mohamed/abdallah_creatives_website',
    repoLabel: 'github.com/Engineer-Ayman-Mohamed/abdallah_creatives_website',
    techStack: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Radix UI',
      'GSAP',
      'Framer Motion',
      'Three.js / React Three Fiber',
    ],
    highlights: [
      'Animated, visually driven portfolio site showcasing a graphic designer’s work.',
      'Interactive 3D and motion elements built with Three.js/React Three Fiber and GSAP.',
      'Component-driven UI using Radix primitives, class-variance-authority, and Tailwind CSS.',
    ],
    architectureSummary:
      'Next.js 15 + React 19 -> React Three Fiber WebGL Scene & GSAP Timelines -> Radix UI Primitives with CVA Design Tokens.',
    diagramType: 'webgl-motion',
    metricsBadge: 'Next.js 15 + R3F / GSAP',
    featuredSpan: 'lg:col-span-5',
  },
  {
    id: 'minimal-library-testing',
    slug: 'minimal-library-system-testing',
    title: 'Minimal Library System — Testing Project',
    subtitle: '92 Automated Test Methods Across 5 Projects Covering Unit, Integration, Load, Stress & NetArchTest',
    category: 'architecture',
    categoryLabel: 'Architecture & Learning Labs',
    organization: 'Engineering Lab',
    status: 'Verified Suite',
    year: '2026',
    isPrivate: false,
    repoUrl: 'https://github.com/Engineer-Ayman-Mohamed/Minimal-Library-System-Testing-Project',
    repoLabel: 'github.com/Engineer-Ayman-Mohamed/Minimal-Library-System-Testing-Project',
    techStack: ['.NET 10', 'Clean Architecture', 'Entity Framework Core', 'NetArchTest'],
    highlights: [
      '92 test methods across 5 projects covering unit, integration, load, stress, spike, and architecture testing disciplines.',
    ],
    architectureSummary:
      '.NET 10 Clean Architecture Target -> 5 Verification Suites (Unit, Integration, Load, Stress/Spike, NetArchTest Dependency Rules) -> 92 Passing Assertions.',
    diagramType: 'test-pyramid',
    metricsBadge: '92 Automated Tests',
    featuredSpan: 'lg:col-span-7',
  },
  {
    id: 'gym-management-clean-arch',
    slug: 'gym-management-system-clean-architecture',
    title: 'Gym Management System (Clean Architecture)',
    subtitle: 'Layered Enterprise .NET Solution with Dedicated Business & Presentation Test Suites',
    category: 'backend',
    categoryLabel: 'Back-End & Production',
    organization: 'Open Source',
    status: 'Shipped',
    year: '2025',
    isPrivate: false,
    repoUrl: 'https://github.com/Engineer-Ayman-Mohamed/GymManagementSystem',
    repoLabel: 'github.com/Engineer-Ayman-Mohamed/GymManagementSystem',
    techStack: ['ASP.NET Core', 'C#', 'Entity Framework', 'Clean Architecture'],
    highlights: [
      'Structured into Presentation, Business, and Data layers following Clean Architecture principles.',
      'Dedicated business-layer and presentation-layer testing projects for unit and integration coverage.',
    ],
    architectureSummary:
      'Presentation Layer -> Business Domain Layer -> EF Core Data Layer, verified by isolated Business & Presentation Test Projects.',
    diagramType: 'clean-layers',
    metricsBadge: 'Layered Clean Arch',
    featuredSpan: 'lg:col-span-4',
  },
  {
    id: 'students-grades-microservices',
    slug: 'students-grades-microservices-project',
    title: 'Students & Grades Microservices Project',
    subtitle: 'Database-per-Service .NET 9 Microservices Orchestrated with Docker Compose',
    category: 'architecture',
    categoryLabel: 'Architecture & Learning Labs',
    organization: 'Engineering Lab',
    status: 'Containerized',
    year: '2025',
    isPrivate: false,
    repoUrl: 'https://github.com/Engineer-Ayman-Mohamed/Students_Grades_Microservices_Learning_Project',
    repoLabel: 'github.com/Engineer-Ayman-Mohamed/Students_Grades_Microservices_Learning_Project',
    techStack: ['.NET 9', 'ASP.NET Core MVC', 'Entity Framework Core', 'SQL Server', 'Docker Compose'],
    highlights: [
      'Two independent microservices (Students, Grades), each with its own database, communicating via REST and orchestrated with Docker Compose.',
    ],
    architectureSummary:
      'Docker Compose Network -> Students Service (Isolated SQL DB) <-> REST Inter-Service Contract <-> Grades Service (Isolated SQL DB).',
    diagramType: 'microservices-docker',
    metricsBadge: '.NET 9 + Docker Compose',
    featuredSpan: 'lg:col-span-4',
  },
  {
    id: 'signalr-mini-project',
    slug: 'signalr-mini-project',
    title: 'SignalR Mini Project',
    subtitle: 'Real-Time Broadcasting Hub with Automatic Reconnection & WebSocket Transport Negotiation',
    category: 'architecture',
    categoryLabel: 'Architecture & Learning Labs',
    organization: 'Engineering Lab',
    status: 'Completed',
    year: '2025',
    isPrivate: false,
    repoUrl: 'https://github.com/Engineer-Ayman-Mohamed/SignalR-Mini-Project',
    repoLabel: 'github.com/Engineer-Ayman-Mohamed/SignalR-Mini-Project',
    techStack: ['ASP.NET Core', 'SignalR'],
    highlights: [
      'Minimal real-time broadcasting app demonstrating SignalR hubs, automatic reconnection, and WebSocket transport negotiation.',
    ],
    architectureSummary:
      'Client Connection -> SignalR Transport Negotiation (WebSockets / SSE) -> Auto-Reconnect Policy & Broadcast Hub.',
    diagramType: 'websocket-stream',
    metricsBadge: 'WebSocket Negotiation',
    featuredSpan: 'lg:col-span-4',
  },
];

export const SKILL_WIDGETS_DATA: SkillWidgetGroup[] = [
  {
    id: 'backend-widget',
    title: 'Back-End .NET & Systems Architecture',
    subtitle: 'Enterprise API design, modular monoliths, ORM query optimization & background processing',
    colSpan: 'lg:col-span-7',
    rowSpan: 'lg:row-span-2',
    accentTone: 'lime',
    iconId: 'backend',
    skills: [
      { name: 'C# & Advanced C#', tier: 'core', relatedProjects: ['dealpulse-crm', 'clinicloyal-api', 'realtime-chat-signalr', 'gym-management-clean-arch'] },
      { name: 'ASP.NET Core (.NET 8 / 9 / 10)', tier: 'core', relatedProjects: ['dealpulse-crm', 'clinicloyal-api', 'realtime-chat-signalr', 'students-grades-microservices'] },
      { name: 'Clean Architecture & Modular Monoliths', tier: 'core', relatedProjects: ['dealpulse-crm', 'clinicloyal-api', 'minimal-library-testing', 'gym-management-clean-arch'] },
      { name: 'OOP & SOLID Principles', tier: 'core', relatedProjects: ['dealpulse-crm', 'clinicloyal-api', 'gym-management-clean-arch'] },
      { name: 'Entity Framework Core', tier: 'core', relatedProjects: ['dealpulse-crm', 'clinicloyal-api', 'realtime-chat-signalr', 'minimal-library-testing'] },
      { name: 'SQL & Advanced SQL (PostgreSQL / SQL Server)', tier: 'core', relatedProjects: ['dealpulse-crm', 'clinicloyal-api', 'realtime-chat-signalr', 'students-grades-microservices'] },
      { name: 'RESTful APIs & Minimal APIs', tier: 'core', relatedProjects: ['clinicloyal-api', 'realtime-chat-signalr', 'students-grades-microservices'] },
      { name: 'Redis Caching & Hangfire Jobs', tier: 'advanced', relatedProjects: ['dealpulse-crm'] },
      { name: 'DuckDB & Metabase Analytics', tier: 'advanced', relatedProjects: ['dealpulse-crm'] },
      { name: 'Nginx Reverse Proxy', tier: 'advanced', relatedProjects: ['dealpulse-crm'] },
      { name: 'Node.js & Express.js', tier: 'ecosystem', relatedProjects: [] },
      { name: 'HTTP Networking', tier: 'core', relatedProjects: ['clinicloyal-api', 'realtime-chat-signalr', 'students-grades-microservices'] },
    ],
  },
  {
    id: 'frontend-widget',
    title: 'Front-End React 19, Next.js & Motion UI',
    subtitle: 'Server-side rendering, state management, component primitives & choreographed WebGL/GSAP animation',
    colSpan: 'lg:col-span-5',
    rowSpan: 'lg:row-span-2',
    accentTone: 'frosted',
    iconId: 'frontend',
    skills: [
      { name: 'React 19', tier: 'core', relatedProjects: ['ecommerce-lamonadevs', 'graphic-designer-portfolio'] },
      { name: 'Next.js 15 (SSR & App Router)', tier: 'core', relatedProjects: ['ecommerce-lamonadevs', 'graphic-designer-portfolio'] },
      { name: 'TypeScript & JavaScript (ES6+)', tier: 'core', relatedProjects: ['ecommerce-lamonadevs', 'graphic-designer-portfolio'] },
      { name: 'TanStack Query & Redux', tier: 'core', relatedProjects: ['ecommerce-lamonadevs'] },
      { name: 'Tailwind CSS & SASS', tier: 'core', relatedProjects: ['ecommerce-lamonadevs', 'graphic-designer-portfolio'] },
      { name: 'shadcn/ui, Radix UI & Hero UI', tier: 'advanced', relatedProjects: ['ecommerce-lamonadevs', 'graphic-designer-portfolio'] },
      { name: 'GSAP, Framer Motion & Three.js / R3F', tier: 'advanced', relatedProjects: ['graphic-designer-portfolio'] },
      { name: 'React Router DOM & AJAX', tier: 'ecosystem', relatedProjects: [] },
      { name: 'HTML5, CSS3, Bootstrap 5 & Material-UI', tier: 'ecosystem', relatedProjects: [] },
    ],
  },
  {
    id: 'devops-widget',
    title: 'DevOps, Containers & Cloud',
    subtitle: 'Containerized deployments, multi-service orchestration & automated CI/CD pipelines',
    colSpan: 'lg:col-span-4',
    rowSpan: 'lg:row-span-1',
    accentTone: 'obsidian',
    iconId: 'devops',
    skills: [
      { name: 'Docker & Docker Compose', tier: 'core', relatedProjects: ['dealpulse-crm', 'students-grades-microservices'] },
      { name: 'Kubernetes', tier: 'advanced', relatedProjects: [] },
      { name: 'CI/CD (GitHub Actions)', tier: 'core', relatedProjects: ['realtime-chat-signalr'] },
      { name: 'Microsoft Azure', tier: 'advanced', relatedProjects: [] },
      { name: 'Monster ASP.NET, Vercel & Netlify', tier: 'ecosystem', relatedProjects: ['realtime-chat-signalr', 'ecommerce-lamonadevs'] },
    ],
  },
  {
    id: 'security-networking-widget',
    title: 'Networking, Real-Time & Security',
    subtitle: 'Bi-directional hubs, vulnerability scanning, dynamic RBAC & token theft mitigation',
    colSpan: 'lg:col-span-4',
    rowSpan: 'lg:row-span-1',
    accentTone: 'frosted',
    iconId: 'security',
    skills: [
      { name: 'WebSockets & SignalR Hubs', tier: 'core', relatedProjects: ['realtime-chat-signalr', 'signalr-mini-project'] },
      { name: 'ZAP (OWASP ZAP Security Testing)', tier: 'advanced', relatedProjects: ['realtime-chat-signalr'] },
      { name: 'Dual-Mode JWT & Dynamic RBAC', tier: 'core', relatedProjects: ['clinicloyal-api', 'realtime-chat-signalr'] },
      { name: 'NetArchTest & 5-Discipline Testing', tier: 'advanced', relatedProjects: ['minimal-library-testing', 'gym-management-clean-arch'] },
    ],
  },
  {
    id: 'tools-platforms-widget',
    title: 'Engineering Tools & Platforms',
    subtitle: 'Daily development environment, API verification, design handoff & team collaboration',
    colSpan: 'lg:col-span-4',
    rowSpan: 'lg:row-span-1',
    accentTone: 'frosted',
    iconId: 'tools',
    skills: [
      { name: 'Git & GitHub', tier: 'core', relatedProjects: ['ecommerce-lamonadevs', 'realtime-chat-signalr', 'minimal-library-testing'] },
      { name: 'Visual Studio & VS Code', tier: 'core', relatedProjects: ['dealpulse-crm', 'clinicloyal-api'] },
      { name: 'Postman & Swagger/OpenAPI', tier: 'core', relatedProjects: ['clinicloyal-api', 'realtime-chat-signalr'] },
      { name: 'Vite, Figma & Slack', tier: 'ecosystem', relatedProjects: ['graphic-designer-portfolio'] },
    ],
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'enexabit-dotnet',
    role: 'Back-End .NET Engineer',
    company: 'Enexabit',
    companyContext: 'Software house delivering custom software solutions',
    employmentType: 'Part-time',
    period: 'May 2026 – Present',
    location: 'Alexandria, Egypt',
    highlights: [
      'Develop and maintain RESTful APIs and back-end services using ASP.NET Core and C#, following OOP and SOLID principles.',
      'Design and optimize SQL database schemas and queries with Entity Framework to support scalable application features.',
      'Collaborate with cross-functional teams in an agile environment to deliver client software solutions on schedule.',
      'Currently developing two large-scale products for Enexabit: DealPulse CRM (13-module modular monolith) and ClinicLoyal (.NET 10 dental clinic management platform).',
    ],
    stack: ['ASP.NET Core 8 / 10', 'C#', 'Entity Framework Core', 'PostgreSQL', 'Clean Architecture', 'Redis', 'Hangfire', 'Docker'],
  },
  {
    id: 'mlsa-microsoft',
    role: 'Front-End Developer',
    company: 'MLSA (Microsoft Learn Student Ambassadors)',
    companyContext: 'Microsoft student developer community & technical chapter',
    employmentType: 'Team Member',
    period: 'October 2024 – December 2024',
    location: 'Alexandria, Egypt',
    highlights: [
      'Built a fully responsive e-commerce web interface from scratch.',
      'Delivered assigned tasks consistently on time while maintaining productivity under pressure.',
      'Assisted with management and administrative coordination within the team.',
    ],
    stack: ['React', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Responsive UI'],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'anu-ais',
    institution: 'Alexandria National University',
    degree: 'B.Sc. Accounting Information Systems',
    department: 'Faculty of Business, English Department',
    period: '2024 – Present',
    meta: 'GPA: 3.3',
  },
  {
    id: 'route-it-diploma',
    institution: 'Route IT Training Center',
    degree: 'Full Stack React/.NET Diploma',
    department: 'Intensive Full-Stack Software Engineering Track',
    period: 'July 2025 – July 2026',
    meta: 'Named Back-End .NET Top Performer (April 2026)',
  },
  {
    id: 'koraeem-highschool',
    institution: 'Mohamed Koraeem Language School',
    degree: 'High School Diploma',
    department: 'Language Track',
    period: 'Graduated 2024',
    meta: 'Alexandria, Egypt',
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'cert-top-performer',
    title: 'Back-End .NET Top Performer — Back-End .NET Diploma',
    issuer: 'Route IT Training Center',
    date: 'April 2026',
    track: '.NET & C#',
    featured: true,
  },
  {
    id: 'cert-route-fullstack',
    title: 'Full-Stack Development Track (.NET & React)',
    issuer: 'Route IT Center',
    date: 'July 2026',
    track: '.NET & C#',
    featured: true,
  },
  {
    id: 'cert-cs50',
    title: 'CS50 2025 — Introduction to Computer Science',
    issuer: 'Harvard University',
    date: 'Completed 2025',
    track: 'Computer Science & SQL',
    featured: true,
  },
  {
    id: 'cert-adv-sql',
    title: 'Advanced SQL Certification',
    issuer: 'HackerRank',
    date: 'April 2026',
    track: 'Computer Science & SQL',
    featured: true,
  },
  {
    id: 'cert-fcc-csharp',
    title: 'Foundational C# with Microsoft',
    issuer: 'freeCodeCamp & Microsoft',
    date: 'January 2025',
    track: '.NET & C#',
  },
  {
    id: 'cert-fcc-js',
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    date: 'February 2025',
    track: 'JavaScript & Web',
  },
  {
    id: 'cert-hr-ps',
    title: 'Problem Solving (Basic & Intermediate)',
    issuer: 'HackerRank',
    date: 'May 2025',
    track: 'Computer Science & SQL',
  },
  {
    id: 'cert-hr-ps-int',
    title: 'Intermediate Problem Solving',
    issuer: 'HackerRank',
    date: 'May 2025',
    track: 'Computer Science & SQL',
  },
  {
    id: 'cert-hr-js',
    title: 'JavaScript (Intermediate)',
    issuer: 'HackerRank',
    date: 'May 2025',
    track: 'JavaScript & Web',
  },
  {
    id: 'cert-hr-csharp',
    title: 'C# (Basic)',
    issuer: 'HackerRank',
    date: 'May 2025',
    track: '.NET & C#',
  },
  {
    id: 'cert-efset',
    title: 'EF SET Certificate — C1 Advanced English',
    issuer: 'EF Standard English Test',
    date: 'January 2023',
    track: 'Languages & Core',
  },
  {
    id: 'cert-icdl',
    title: 'International Computer Driving License (ICDL)',
    issuer: 'ICDL Foundation',
    date: 'December 2020',
    track: 'Languages & Core',
  },
];
