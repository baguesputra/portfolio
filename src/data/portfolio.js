export const profile = {
  name: 'Bagues Putra Tawaqqal',
  handle: 'baguesputra',
  role: 'Software Developer & IT Infrastructure',
  status: 'Open to Full-Time & Remote Engineering Roles',
  location: 'Banjarmasin, Indonesia',
  workMode: 'Full-Time · Remote / Hybrid / On-Site',
  timezone: 'UTC+7 (WIB)',
  currentCompany: 'PT. Tata Optima Property',
  email: 'baguesputratawaqqal@gmail.com',
  phone: '+62 822-5157-7759',
  whatsappUrl: 'https://wa.me/6282251577759',
  githubUrl: 'https://github.com/baguesputra',
  linkedinUrl: 'https://www.linkedin.com/in/baguesputra',
  resumeUrl: '/Resume-Bagues-Putra-Tawaqqal.pdf',
  avatar: '/profile1.png',
  studioCutout: {
    src: '/profile-cutout.png',
    alt: 'Bagues Putra Tawaqqal, Software Developer & IT Infrastructure',
  },
  heroLead:
    'Building reliable web applications and managing the servers, networks, and IT infrastructure behind them.',
  identityThesis:
    'I build web applications that solve real operational problems, and handle the servers, networks, security, and IT support needed to keep them running.',
  metrics: [
    { value: 4, suffix: '+', label: 'Years Experience' },
    { value: 5, suffix: '', label: 'Flagship Systems' },
    { value: 16, suffix: '+', label: 'Public Repos' },
    { value: 6, suffix: '', label: 'Dev & IT Domains' },
  ],
}

export const engineeringPillars = [
  {
    domain: 'dev',
    icon: 'Workflow',
    title: 'Web & Backend Apps',
    description: 'Custom business apps, APIs, and modern web interfaces.',
  },
  {
    domain: 'dev',
    icon: 'Database',
    title: 'Database & Auth',
    description: 'Clean SQL schemas, query tuning, caching, and SSO login.',
  },
  {
    domain: 'infra',
    icon: 'Server',
    title: 'Servers & Deployment',
    description: 'Linux and Windows servers, Docker, and GitLab workflows.',
  },
  {
    domain: 'infra',
    icon: 'ShieldCheck',
    title: 'Network, CCTV & Support',
    description: 'MikroTik, Cisco, firewalls, CCTV, and daily IT support.',
  },
]

export const experiences = [
  {
    id: 'tata-optima',
    period: 'Aug 2026 - Present',
    company: 'PT. Tata Optima Property',
    role: 'IT Programmer',
    location: 'Banjarmasin, Indonesia',
    current: true,
    accent: 'indigo',
    summary:
      'Employee cooperative & mall tenancy platforms, corporate SSO, and internal GitLab governance.',
    tech: ['Laravel', 'Inertia.js', 'React', 'Tailwind CSS', 'MySQL', 'REST API', 'GitLab', 'SSO'],
    linkedProjects: [
      { id: 'koperasi-app', label: 'Koperasi App' },
      { id: 'tenancy-app', label: 'Tenancy App' },
    ],
    points: [
      'Designed and developed internal business applications including an employee cooperative management system and an internal tenant management system.',
      'Analyzed business requirements and operational workflows to design application features, database structures, and transactional approval flows.',
      'Developed web-based applications and REST APIs focusing on maintainability, performance, security, and scalability.',
      'Initiated and configured an internal GitLab environment to centralize repositories and enforce Git-based engineering standards.',
    ],
  },
  {
    id: 'amanah-medical',
    period: 'Jan 2025 - Aug 2026',
    company: 'Rumah Sakit Amanah Medical Centre',
    role: 'IT Coordinator',
    location: 'Banjarmasin, Indonesia',
    current: false,
    accent: 'emerald',
    summary:
      'Hospital SIMRS engineering in Django, IP medical device integration, SQL tuning, and server ops.',
    tech: ['Python', 'Django', 'JavaScript', 'SQL', 'Linux Server', 'IP Device Integration'],
    linkedProjects: [],
    points: [
      'Developed, maintained, and enhanced a web-based Hospital Management Information System (SIMRS) using Python (Django), JavaScript, and SQL.',
      'Architected workflows integrating clinical modules with IP-based medical and operational devices.',
      'Handled SQL tuning, debugging, server monitoring, and system maintenance.',
      'Managed end-to-end SDLC and collaborated with clinical teams and external vendors on digitalization initiatives.',
    ],
  },
  {
    id: 'mitra-megah',
    period: 'Feb 2022 - Jan 2025',
    company: 'PT. Mitra Megah Profitamas',
    role: 'IT Coordinator',
    location: 'Banjarmasin, Indonesia',
    current: false,
    accent: 'amber',
    summary:
      'Modernized legacy PHP systems to Laravel, tuned MySQL, and managed multi-branch MikroTik infra.',
    tech: ['Laravel', 'CodeIgniter', 'Yii Framework', 'MySQL', 'Linux', 'MikroTik', 'CCTV'],
    linkedProjects: [],
    points: [
      'Developed and maintained internal web applications using Laravel, CodeIgniter, and Yii Framework.',
      'Led modernization of legacy systems by standardizing and migrating applications onto Laravel.',
      'Designed and tuned MySQL schemas and complex queries for production reliability.',
      'Managed MikroTik networks and CCTV systems across head office and branch locations.',
    ],
  },
  {
    id: 'freelance',
    period: 'Feb 2022 - Present',
    company: 'Freelance Programmer',
    role: 'Full-Stack Web Developer',
    location: 'Banjarmasin, Indonesia',
    current: true,
    accent: 'sky',
    summary:
      'Custom full-stack web apps, RBAC portals, third-party API integrations, and performance tuning.',
    tech: ['Laravel', 'React', 'Next.js', 'Node.js', 'REST API', 'MySQL', 'PostgreSQL'],
    linkedProjects: [],
    points: [
      'Delivered custom web applications and high-converting landing pages tailored to client operational requirements.',
      'Engineered web-based systems with role-based authentication, structured data management, and third-party API integrations.',
      'Provided technical consulting, optimization, and ongoing maintenance for dependable client production systems.',
    ],
  },
  {
    id: 'lpu-batangas',
    period: 'Sep 2019',
    company: 'Lyceum of the Philippines University Batangas',
    role: 'Front-End Website Internship',
    location: 'Batangas, Philippines',
    current: false,
    accent: 'violet',
    summary:
      'Built responsive Faculty of Law website from design to deployment alongside campus IT support.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Deployment'],
    linkedProjects: [],
    points: [
      'Designed and built a responsive website for the Faculty of Law, owning the complete front-end workflow from planning to deployment.',
      'Completed academic coursework while providing hands-on campus IT support across university activities.',
    ],
  },
]

export const flagshipProjects = [
  {
    id: 'koperasi-app',
    title: 'Koperasi App',
    subtitle: 'Employee Cooperative Savings, Multi-Tier Loan & SHU Platform',
    repo: 'https://github.com/baguesputra/koperasi-app',
    category: 'Fullstack',
    badge: 'Enterprise Internal · Corporate SSO',
    previewHost: 'koperasi.internal',
    accent: 'indigo',
    previewType: 'screenshots',
    images: [
      {
        src: '/projects/koperasi/dashboard-admin.png',
        label: 'Admin Dashboard',
        caption: 'Real-time overview of member savings, dual cash pockets, and loan disbursements.',
        portrait: false,
      },
      {
        src: '/projects/koperasi/loan-pipeline.png',
        label: 'Loan Pipeline',
        caption: 'Multi-stage Bendahara verification & Ketua final authorization queue.',
        portrait: false,
      },
      {
        src: '/projects/koperasi/shu-calculation.png',
        label: 'SHU Distribution',
        caption: 'Automated annual surplus (SHU) calculation based on member capital & transaction share.',
        portrait: false,
      },
      {
        src: '/projects/koperasi/member-portal.png',
        label: 'Member Portal',
        caption: 'Mobile-friendly self-service portal for NIP/NIK SSO login, tenure limit checks & loan wizard.',
        portrait: true,
      },
    ],
    tech: ['Laravel', 'PHP', 'Inertia.js', 'React', 'Tailwind CSS', 'MySQL', 'Spatie RBAC', 'Corporate SSO', 'Pest'],
    summary:
      'Production employee cooperative savings and loan management system featuring tiered loan approvals, dual-pocket atomic cash ledgers, SHU profit sharing, and a dedicated SSO-ready member portal.',
    architecture:
      'Built on Laravel + Inertia.js + React with Spatie 13-permission RBAC (Admin, Bendahara, Ketua, Anggota), custom NIP/NIK & Socialite corporate SSO, and Pest automated test suites.',
    highlights: [
      'Multi-tier approval pipeline: 3-step Member Wizard → Bendahara review → Ketua final sign-off → Disbursement',
      'Atomic 2-pocket cash ledger (Loan Fund & Social Fund) guarded by MySQL lockForUpdate transactions',
      'Dynamic tenure-based borrowing caps, 1% declining-balance interest snapshots & privilege reloan controls',
      'Automated Excel import/export, forced first-login password rotation & full AuditLog trail',
    ],
  },
  {
    id: 'tenancy-app',
    title: 'Tenancy App',
    subtitle: 'Mall Tenant Administration, Interactive FloorPlan & Sidak System',
    repo: 'https://github.com/baguesputra/Tenancy-app',
    category: 'Fullstack',
    badge: 'Enterprise Internal · SAML / Gate SSO',
    previewHost: 'tenancy.internal',
    accent: 'sky',
    previewType: 'screenshots',
    images: [
      {
        src: '/projects/tenant/dashboard.png',
        label: 'Operational Dashboard',
        caption: 'Multi-branch operational command center tracking mall occupancy, active tenants, LOO, lease contracts, floor plans, and Sidak audits.',
        portrait: false,
      },
    ],
    tech: ['Laravel', 'Inertia.js', 'React', 'Tailwind CSS', 'MySQL', 'SAML / Gate SSO', 'Queue Workers'],
    summary:
      'Comprehensive mall tenant lifecycle platform managing lease contracts, tenant compliance documents, interactive FloorPlan lot mapping, and field inspection (Sidak) workflows.',
    architecture:
      'Monolith Laravel + Inertia React architecture with production SAML/Gate SSO integration, break-glass local emergency auth protocol, scheduled cron runners, and background queue processing.',
    highlights: [
      'Interactive FloorPlan Editor & viewer mapping mall units, occupancy status, and tenant categories',
      'End-to-end contract, document compliance, and field inspection (Sidak) tracking workflows',
      'Hardened production auth with SAML/Gate SSO, HTTPS secure cookies & break-glass failover toggle',
      'Decoupled background job queues and cron scheduler for high-responsiveness HTTP handling',
    ],
  },
  {
    id: 'hr-payroll-system',
    title: 'HR & Payroll System',
    subtitle: 'Enterprise HRIS, Multi-Shift Roster & Automated PPh 21 / BPJS Payroll',
    repo: 'https://github.com/baguesputra/hr-payroll-system',
    category: 'Fullstack',
    badge: 'Open Source · CI/CD Verified',
    previewHost: 'hr-payroll.app',
    accent: 'emerald',
    previewType: 'screenshots',
    images: [
      {
        src: '/projects/hr/dashboard.png',
        label: 'HR & Payroll Center',
        caption: 'Executive HRIS command center featuring payroll THP overview, rapid approval triage inbox (leave, overtime, claims), and PKWT contract radar.',
        portrait: false,
      },
    ],
    tech: ['Laravel', 'PHP', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'PostgreSQL', 'Redis', 'Docker', 'GitHub Actions'],
    summary:
      'Full-stack HRIS and automated Indonesian payroll engine built with Laravel and React + TypeScript, automating multi-shift attendance, UU Ketenagakerjaan overtime, PPh 21 tax, and BPJS.',
    architecture:
      'Clean Service + Action + FormRequest + DTO backend architecture paired with a React + shadcn/ui SPA, Scramble OpenAPI docs, PostgreSQL, Redis, Docker Compose, and GitHub Actions CI.',
    highlights: [
      'Automated payroll calculation supporting Indonesian PPh 21 tax brackets, BPJS & statutory overtime',
      'Multi-shift roster scheduling, self check-in / CSV attendance import, and leave carry-over/encashment',
      'Automated PDF payslip generation with Mailpit/SMTP email dispatch and full salary history tracking',
      '4-role RBAC (Super Admin, HR Manager, Finance, Employee) with sensitive-operation audit trails',
    ],
  },
  {
    id: 'klinik-management-system',
    title: 'Klinik Management System',
    subtitle: 'Full-Stack Clinic Workflow, Pharmacy Inventory & Split BPJS Billing',
    repo: 'https://github.com/baguesputra/klinik-management-system',
    demoUrl: 'https://klinik.baguesputra.my.id',
    category: 'Fullstack',
    badge: 'Open Source · Full-Stack TypeScript',
    previewHost: 'klinik.baguesputra.my.id',
    accent: 'teal',
    previewType: 'screenshots',
    images: [
      {
        src: '/projects/klinik/klinik%20dashboard.png',
        label: 'Executive Dashboard',
        caption: 'Clinic operations dashboard integrating live patient queues, low-stock pharmacy alerts, BPJS & SATUSEHAT modules, and real-time API/PostgreSQL/Redis server health.',
        portrait: false,
      },
    ],
    tech: ['Node.js', 'Express', 'TypeScript', 'React', 'PostgreSQL', 'Prisma', 'Redis', 'JWT + OAuth2', 'Swagger / ReDoc', 'Jest'],
    summary:
      'Production-grade Clinic & Pharmacy platform covering patient registration, doctor schedules, queue state machines, EMR prescriptions, drug stock mutations, and two-stage BPJS/private insurance billing.',
    architecture:
      'Node.js + Express + Prisma (PostgreSQL) + Redis backend with React TypeScript frontend, dual Swagger UI & ReDoc documentation, Jest test suite, and GitHub Actions CI/CD.',
    highlights: [
      '6-role RBAC (Super Admin, Clinic Admin, Doctor, Pharmacist, Cashier, Patient) with JWT + Google OAuth2',
      'Redis-backed token blacklisting and per-endpoint rate limiting with full critical audit logging',
      'Complete prescription dispensing lifecycle with partial fills, stock mutations, low-stock & expiry alerts',
      'Automated two-stage billing (consultation + pharmacy) with BPJS, private insurance & PDFKit invoices',
    ],
  },
  {
    id: 'hotel-management-system',
    title: 'Hotel Management System',
    subtitle: 'Async Hotel Operations, Waitlist & Distributed Task Queue Engine',
    repo: 'https://github.com/baguesputra/hotel-management-system',
    demoUrl: 'https://hotel.baguesputra.my.id',
    category: 'Backend',
    badge: 'Open Source · FastAPI + Celery',
    previewHost: 'hotel.baguesputra.my.id',
    accent: 'amber',
    previewType: 'screenshots',
    images: [
      {
        src: '/projects/hotel/public%20dashboard.png',
        label: 'Guest Booking Portal',
        caption: 'Luxury resort guest booking storefront with live room availability search, privilege promo codes, and async FastAPI + Celery reservation processing.',
        portrait: false,
      },
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Celery', 'Redis', 'Flower', 'Docker Compose'],
    summary:
      'High-throughput Hotel Management backend engineered with Python FastAPI and Celery distributed task queues for non-blocking booking confirmations, waitlist alerts, invoicing, and monthly reports.',
    architecture:
      'Async FastAPI service backed by SQLAlchemy + Alembic migrations on PostgreSQL, orchestrated with Celery workers, Redis broker, Flower monitoring dashboard, and containerized Docker Compose.',
    highlights: [
      'Non-blocking booking, check-in, payment receipt, and refund pipelines offloaded to Celery workers',
      'Automated HTML transactional template engine for booking reminders, waitlists & monthly reporting',
      'SQLAlchemy ORM with versioned Alembic schema migrations on PostgreSQL',
      'Real-time distributed worker observability and queue health monitoring via Flower',
    ],
  },
]

export const archiveProjects = [
  {
    id: 'enterprise-auth-service-go',
    title: 'Enterprise Auth Service (Go)',
    repo: 'https://github.com/baguesputra/enterprise-auth-service-go',
    category: 'Backend',
    tech: ['Go', 'Gin', 'PostgreSQL', 'Redis', 'Docker'],
    description:
      'High-concurrency authentication microservice written in Golang with Gin, JWT access/refresh rotation, Redis session & rate limiting, and multi-stage Docker builds.',
  },
  {
    id: 'finance-tracker',
    title: 'Finance Tracker',
    repo: 'https://github.com/baguesputra/finance-tracker',
    category: 'Fullstack',
    tech: ['React', 'Node.js', 'Express', 'MySQL', 'Excel/PDF'],
    description:
      'Full-stack personal finance analytics app with category cash-flow charts, transaction filtering, and customizable Excel/PDF report exports.',
  },
  {
    id: 'metricflow',
    title: 'MetricFlow SaaS',
    repo: 'https://github.com/baguesputra/metricflow',
    category: 'Fullstack',
    tech: ['Laravel', 'React', 'React Native', 'Analytics'],
    description:
      'Cross-platform social media analytics dashboard architecture uniting a Laravel API with React web and React Native mobile clients.',
  },
  {
    id: 'company-profile',
    title: 'Company Profile CMS',
    repo: 'https://github.com/baguesputra/company-profile',
    category: 'Fullstack',
    tech: ['Laravel', 'PHP', 'MySQL', 'SEO'],
    description:
      'Modular Laravel CMS powering dynamic pages, articles, services, galleries, and SEO metadata through a role-based admin panel.',
  },
  {
    id: 'Journal-Publishing',
    title: 'Journal Publishing Platform',
    repo: 'https://github.com/baguesputra/Journal-Publishing',
    category: 'Fullstack',
    tech: ['Laravel', 'Blade', 'MySQL'],
    description:
      'Multi-role academic publishing workflow managing manuscript submission, peer review comments, editorial decisions, and publication.',
  },
  {
    id: 'IT-Asset-Management',
    title: 'IT Asset Management',
    repo: 'https://github.com/baguesputra/IT-Asset-Management',
    category: 'Fullstack',
    tech: ['Python', 'Flask', 'SQLite', 'Bootstrap'],
    description:
      'Lifecycle IT inventory tracker featuring straight-line & declining-balance depreciation, warranty alerts, and asset borrowing logs.',
  },
  {
    id: 'realtime-chat-app',
    title: 'Real-Time Chat App',
    repo: 'https://github.com/baguesputra/realtime-chat-app',
    category: 'Fullstack',
    tech: ['Next.js', 'Node.js', 'Socket.io', 'MySQL'],
    description:
      'Bidirectional messaging platform combining Next.js App Router, Socket.io WebSocket rooms, HTTP-only JWT auth, and MySQL persistence.',
  },
  {
    id: 'Weather-App',
    title: 'Weather Forecast App',
    repo: 'https://github.com/baguesputra/Weather-App',
    category: 'Frontend',
    tech: ['JavaScript', 'REST API', 'Charts'],
    description:
      'Responsive 7-day forecast dashboard with OpenWeatherMap integration, temperature trend charts, and local search history.',
  },
  {
    id: 'Sistem-Manajemen-Layanan-Jasa-Pengiriman',
    title: 'Delivery Service Management',
    repo: 'https://github.com/baguesputra/Sistem-Manajemen-Layanan-Jasa-Pengiriman',
    category: 'Fullstack',
    tech: ['JavaScript', 'MySQL', 'Web'],
    description:
      'Logistics management application covering order intake, driver assignment, shipment tracking, and payment reconciliation.',
  },
  {
    id: 'Sistem-Manajemen-Body-Repair',
    title: 'Body Repair Management',
    repo: 'https://github.com/baguesputra/Sistem-Manajemen-Body-Repair',
    category: 'Fullstack',
    tech: ['CodeIgniter', 'JavaScript', 'MySQL'],
    description:
      'Workshop job-card management system tracking vehicle intake, repair milestones, parts usage, and customer status updates.',
  },
  {
    id: 'Sistem-Informasi-Dukcapil',
    title: 'Civil Registry Info System',
    repo: 'https://github.com/baguesputra/Sistem-Informasi-Dukcapil',
    category: 'Fullstack',
    tech: ['PHP', 'JavaScript', 'MySQL'],
    description:
      'Population registry application in native PHP/MySQL handling NIK validation, document verification workflows, and demographic reporting.',
  },
]

export const skillCategories = [
  {
    id: 'languages',
    tag: 'Core',
    title: 'Languages',
    icon: 'Code2',
    items: ['JavaScript', 'TypeScript', 'PHP', 'Python', 'Go', 'SQL'],
  },
  {
    id: 'backend',
    tag: 'Server',
    title: 'Backend',
    icon: 'ServerCog',
    items: ['Laravel', 'CodeIgniter', 'Node.js', 'Express', 'Django', 'FastAPI', 'Flask'],
  },
  {
    id: 'frontend',
    tag: 'Interface',
    title: 'Frontend',
    icon: 'LayoutGrid',
    items: ['React', 'Next.js', 'Inertia.js', 'Tailwind CSS', 'shadcn/ui'],
  },
  {
    id: 'data',
    tag: 'Storage',
    title: 'Data & Queue',
    icon: 'Database',
    items: ['PostgreSQL', 'MySQL', 'Redis', 'Prisma', 'SQLAlchemy', 'Celery'],
  },
  {
    id: 'devops',
    tag: 'Ops',
    title: 'Servers & DevOps',
    icon: 'GitBranch',
    items: ['Linux', 'Windows Server', 'Docker', 'GitLab', 'GitHub Actions'],
  },
  {
    id: 'network',
    tag: 'Infra',
    title: 'Network & IT Ops',
    icon: 'ShieldCheck',
    items: ['MikroTik', 'Cisco', 'VLAN & VPN', 'Firewalls', 'CCTV', 'IT Support'],
  },
]

export const socials = [
  { label: 'GitHub', url: 'https://github.com/baguesputra', icon: 'github' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/baguesputra', icon: 'linkedin' },
  { label: 'Twitter / X', url: 'https://twitter.com/baguesputra', icon: 'twitter' },
  { label: 'Instagram', url: 'https://instagram.com/baguesputra_', icon: 'instagram' },
]
