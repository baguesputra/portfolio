export const profile = {
  name: 'Bagues Putra Tawaqqal',
  handle: 'baguesputra',
  role: 'Software Developer — Backend & Full-Stack',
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
  portraits: [
    {
      src: '/profile1.png',
      tag: '01 / Primary',
      title: 'Golden Hour Studio',
      subtitle: 'Bagues Putra Tawaqqal · Banjarmasin, ID',
    },
    {
      src: '/profile2.png',
      tag: '02 / Perspective',
      title: 'Monochrome In Motion',
      subtitle: 'Systems & Architecture Mindset',
    },
    {
      src: '/profile3.png',
      tag: '03 / Focus',
      title: 'Engineering Precision',
      subtitle: 'Backend · Full-Stack · Infrastructure',
    },
  ],
  heroBio:
    'Software Developer with 4+ years of experience designing, building, and operating business-critical web applications and REST APIs across PHP (Laravel), JavaScript/TypeScript (Node.js, React, Next.js), and Python (Django, FastAPI)—backed by hands-on Linux, networking, and production infrastructure ownership.',
  aboutParagraphs: [
    'I am a Software Developer with over 4 years of experience developing and maintaining production web-based applications. My primary focus is Backend and Full-Stack Development using PHP, JavaScript/TypeScript, and Python—with deep hands-on delivery across Laravel, CodeIgniter, Node.js, React, Next.js, Django, Flask, MySQL, PostgreSQL, and Git.',
    'I build software grounded in real business workflows: from analyzing operational requirements and modeling relational schemas to engineering secure APIs, optimizing database performance, and maintaining live systems. Good software is not only clean code—it simplifies complex operations and delivers measurable value.',
    'Alongside software engineering, I bring practical IT infrastructure and system administration expertise across Linux, Windows Server, VLAN, VPN, firewalls, Cisco, and MikroTik—giving me end-to-end perspective on how systems are deployed, secured, and operated reliably in production.',
  ],
  metrics: [
    { value: 4, suffix: '+', label: 'Years Experience', detail: 'Backend, Full-Stack & Infra' },
    { value: 5, suffix: '', label: 'Flagship Platforms', detail: 'Enterprise & Async Systems' },
    { value: 16, suffix: '+', label: 'Public Repositories', detail: 'PHP, TS/JS, Python & Go' },
    { value: 5, suffix: '', label: 'Industries Served', detail: 'Property, Health, HR, Hospitality, Corp' },
  ],
}

export const engineeringPillars = [
  {
    icon: 'Workflow',
    title: 'Business-Process Architecture',
    description:
      'Translating domain-heavy workflows—cooperative accounting, mall tenancy, hospital SIMRS, and Indonesian tax/BPJS payroll—into clean, auditable software.',
  },
  {
    icon: 'Layers',
    title: 'Polyglot Backend & Modern UI',
    description:
      'Shipping maintainable applications across Laravel 13, Node.js/Express, and Python (Django & FastAPI) paired with React 19, Next.js, Inertia.js, and TypeScript.',
  },
  {
    icon: 'Database',
    title: 'Transactional Data & Caching',
    description:
      'Designing normalized PostgreSQL and MySQL schemas, atomic row-locked ledgers, slow-query optimizations, and Redis caching/background task queues.',
  },
  {
    icon: 'Server',
    title: 'Production & Infra Ownership',
    description:
      'Operating Linux & Windows servers, Docker Compose stacks, self-hosted GitLab workflows, automated backups, VLAN/VPN routing, Cisco, and MikroTik.',
  },
]

export const experiences = [
  {
    id: 'tata-optima',
    period: 'August 2026 – Present',
    company: 'PT. Tata Optima Property',
    role: 'IT Programmer',
    location: 'Banjarmasin, Indonesia',
    current: true,
    accent: 'indigo',
    tech: ['Laravel 13', 'Inertia.js', 'React', 'Tailwind CSS', 'MySQL', 'REST API', 'GitLab', 'SSO'],
    linkedProjects: [
      { id: 'koperasi-app', label: 'Koperasi App' },
      { id: 'tenancy-app', label: 'Tenancy App' },
    ],
    points: [
      'Designed and developed internal business applications to support operational processes, including an employee cooperative management system and an internal tenant management system.',
      'Analyzed business requirements and operational workflows to design application features, database structures, and system flows aligned with organizational needs.',
      'Developed web-based applications and REST APIs using modern development technologies with a focus on maintainability, performance, security, and scalability.',
      'Designed and implemented transactional database structures, business logic, and approval workflows for financial and operational operations.',
      'Initiated and configured an internal GitLab environment to centralize source code repositories and streamline team collaboration.',
      'Established engineering standards and workflows including Git-based version control, repository governance, and project organization.',
    ],
  },
  {
    id: 'amanah-medical',
    period: 'January 2025 – August 2026',
    company: 'Rumah Sakit Amanah Medical Centre',
    role: 'IT Coordinator',
    location: 'Banjarmasin, Indonesia',
    current: false,
    accent: 'emerald',
    tech: ['Python', 'Django', 'JavaScript', 'SQL', 'Linux Server', 'IP Device Integration', 'Backup & Recovery'],
    linkedProjects: [],
    points: [
      'Developed, maintained, and enhanced a web-based Hospital Management Information System (SIMRS) using Python (Django), JavaScript, and SQL, including new modules for clinical and operational needs.',
      'Analyzed hospital business processes and architected workflows integrating internal modules with IP-based medical and operational devices.',
      'Performed debugging, error handling, code analysis, and SQL performance optimization to strengthen production stability and responsiveness.',
      'Managed the end-to-end SDLC from requirements analysis and system design through testing, deployment, documentation, and continuous improvement.',
      'Administered application servers and databases—installation, performance tuning, monitoring, troubleshooting, and scheduled backup & recovery procedures.',
      'Collaborated with hospital management, clinical teams, and external vendors on system integrations, digitalization initiatives, and technical evaluations.',
    ],
  },
  {
    id: 'mitra-megah',
    period: 'February 2022 – January 2025',
    company: 'PT. Mitra Megah Profitamas',
    role: 'IT Coordinator',
    location: 'Banjarmasin, Indonesia',
    current: false,
    accent: 'amber',
    tech: ['Laravel', 'CodeIgniter', 'Yii Framework', 'MySQL', 'Linux', 'MikroTik', 'Hikvision CCTV'],
    linkedProjects: [],
    points: [
      'Developed and maintained internal web applications using Laravel, CodeIgniter, and Yii Framework—delivering new features, debugging, and continuous enhancements.',
      'Led modernization and standardization of legacy internal applications by migrating and building new systems on Laravel as the primary framework.',
      'Managed and optimized MySQL/SQL databases including schema design, complex query authoring, and query tuning for production reliability.',
      'Handled the full software lifecycle from requirements gathering and solution architecture to deployment, server monitoring, and maintenance.',
      'Managed MikroTik network infrastructure and Hikvision CCTV systems across head office and branch locations.',
    ],
  },
  {
    id: 'freelance',
    period: 'February 2022 – Present',
    company: 'Freelance Programmer',
    role: 'Full-Stack Web Developer',
    location: 'Banjarmasin, Indonesia',
    current: true,
    accent: 'sky',
    tech: ['Laravel', 'React', 'Next.js', 'Node.js', 'REST API', 'MySQL', 'PostgreSQL'],
    linkedProjects: [],
    points: [
      'Delivered custom web applications and high-converting landing pages tailored to client specifications and operational requirements.',
      'Engineered web-based systems featuring role-based authentication, structured data management, and third-party API integrations.',
      'Provided technical consulting and architectural guidance for web development projects and academic engineering builds.',
      'Performed website optimization, troubleshooting, and ongoing maintenance to keep client applications fast and dependable.',
    ],
  },
  {
    id: 'lpu-batangas',
    period: 'September 2019',
    company: 'Lyceum of the Philippines University Batangas',
    role: 'Front-End Website Internship',
    location: 'Batangas, Philippines',
    current: false,
    accent: 'violet',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Deployment'],
    linkedProjects: [],
    points: [
      'Designed and built a responsive website for the Faculty of Law—owning the complete front-end workflow from planning to deployment.',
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
    tech: ['Laravel 13', 'PHP 8.3', 'Inertia.js', 'React', 'Tailwind CSS', 'MySQL', 'Spatie RBAC', 'Corporate SSO', 'Pest'],
    summary:
      'Production employee cooperative savings and loan management system featuring tiered loan approvals, dual-pocket atomic cash ledgers, SHU profit sharing, and a dedicated SSO-ready member portal.',
    architecture:
      'Built on Laravel 13 + Inertia.js + React with Spatie 13-permission RBAC (Admin, Bendahara, Ketua, Anggota), custom NIP/NIK & Socialite corporate SSO, and Pest automated test suites.',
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
    accent: 'sky',
    previewType: 'tenancy-ui',
    images: [],
    tech: ['Laravel 13', 'Inertia.js', 'React', 'Tailwind CSS', 'MySQL', 'SAML / Gate SSO', 'Queue Workers'],
    summary:
      'Comprehensive mall tenant lifecycle platform managing lease contracts, tenant compliance documents, interactive FloorPlan lot mapping, and field inspection (Sidak) workflows.',
    architecture:
      'Monolith Laravel 13 + Inertia React architecture with production SAML/Gate SSO integration, break-glass local emergency auth protocol, scheduled cron runners, and background queue processing.',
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
    accent: 'emerald',
    previewType: 'payroll-ui',
    images: [],
    tech: ['Laravel 13', 'PHP 8.4', 'React 19', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'PostgreSQL', 'Redis', 'Docker', 'GitHub Actions'],
    summary:
      'Full-stack HRIS and automated Indonesian payroll engine built with Laravel 13 and React 19 + TypeScript, automating multi-shift attendance, UU Ketenagakerjaan overtime, PPh 21 tax, and BPJS.',
    architecture:
      'Clean Service + Action + FormRequest + DTO backend architecture paired with a React 19 + shadcn/ui SPA, Scramble OpenAPI docs, PostgreSQL, Redis, Docker Compose, and GitHub Actions CI.',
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
    category: 'Fullstack',
    badge: 'Open Source · Full-Stack TypeScript',
    accent: 'teal',
    previewType: 'klinik-ui',
    images: [],
    tech: ['Node.js 24', 'Express', 'TypeScript', 'React', 'PostgreSQL 16', 'Prisma', 'Redis 7', 'JWT + OAuth2', 'Swagger / ReDoc', 'Jest'],
    summary:
      'Production-grade Clinic & Pharmacy platform covering patient registration, doctor schedules, queue state machines, EMR prescriptions, drug stock mutations, and two-stage BPJS/private insurance billing.',
    architecture:
      'Node.js 24 + Express + Prisma (PostgreSQL 16) + Redis 7 backend with React TypeScript frontend, dual Swagger UI & ReDoc documentation, Jest test suite, and GitHub Actions CI/CD.',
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
    category: 'Backend',
    badge: 'Open Source · FastAPI + Celery',
    accent: 'amber',
    previewType: 'hotel-ui',
    images: [],
    tech: ['Python', 'FastAPI', 'PostgreSQL 16', 'SQLAlchemy 2.0', 'Alembic', 'Celery 5', 'Redis 7', 'Flower', 'Docker Compose'],
    summary:
      'High-throughput Hotel Management backend engineered with Python FastAPI and Celery 5 distributed task queues for non-blocking booking confirmations, waitlist alerts, invoicing, and monthly reports.',
    architecture:
      'Async FastAPI service backed by SQLAlchemy 2.0 + Alembic migrations on PostgreSQL 16, orchestrated with Celery 5 workers, Redis 7 broker, Flower monitoring dashboard, and containerized Docker Compose.',
    highlights: [
      'Non-blocking booking, check-in, payment receipt, and refund pipelines offloaded to Celery 5 workers',
      'Automated HTML transactional template engine for booking reminders, waitlists & monthly reporting',
      'SQLAlchemy 2.0 ORM with versioned Alembic schema migrations on PostgreSQL 16',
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
    tech: ['CodeIgniter 3', 'JavaScript', 'MySQL'],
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
    title: 'Programming Languages',
    icon: 'Code2',
    items: ['JavaScript (ES6+)', 'TypeScript', 'PHP 8.x', 'Python', 'Go', 'SQL'],
  },
  {
    title: 'Backend & APIs',
    icon: 'ServerCog',
    items: ['Laravel 13', 'CodeIgniter', 'Node.js', 'Express.js', 'Django', 'FastAPI', 'Flask', 'REST API Architecture'],
  },
  {
    title: 'Frontend & Modern UI',
    icon: 'LayoutGrid',
    items: ['React 19', 'Next.js', 'Inertia.js', 'Tailwind CSS', 'shadcn/ui', 'Responsive UI'],
  },
  {
    title: 'Databases & Caching',
    icon: 'Database',
    items: ['PostgreSQL', 'MySQL', 'Redis', 'Prisma ORM', 'SQLAlchemy 2.0', 'Eloquent ORM'],
  },
  {
    title: 'DevOps & Workflow',
    icon: 'GitBranch',
    items: ['Docker & Compose', 'Git', 'GitHub Actions CI/CD', 'Self-Hosted GitLab', 'Celery 5', 'Linux Deployment'],
  },
  {
    title: 'IT Infrastructure & Network',
    icon: 'ShieldCheck',
    items: ['Linux & Windows Server', 'VLAN & VPN', 'Firewalls', 'Cisco', 'MikroTik', 'Backup & Recovery'],
  },
]

export const marqueeRowOne = [
  'Laravel 13',
  'React 19',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Express.js',
  'Python',
  'Django',
  'FastAPI',
  'PostgreSQL',
  'MySQL',
  'Redis',
]

export const marqueeRowTwo = [
  'Docker Compose',
  'GitHub Actions',
  'Self-Hosted GitLab',
  'Prisma ORM',
  'Inertia.js',
  'Celery 5',
  'Golang (Gin)',
  'Linux Server',
  'Cisco & MikroTik',
  'VLAN & VPN',
  'JWT & OAuth2',
  'SAML SSO',
]

export const socials = [
  { label: 'GitHub', url: 'https://github.com/baguesputra', icon: 'github' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/baguesputra', icon: 'linkedin' },
  { label: 'Twitter / X', url: 'https://twitter.com/baguesputra', icon: 'twitter' },
  { label: 'Instagram', url: 'https://instagram.com/baguesputra_', icon: 'instagram' },
]

export const techSphereItems = [
  'Laravel 13',
  'React 19',
  'Next.js',
  'Node.js',
  'TypeScript',
  'PHP 8.4',
  'Python',
  'Django',
  'FastAPI',
  'PostgreSQL',
  'MySQL',
  'Redis',
  'Docker',
  'Celery 5',
  'Prisma',
  'Inertia.js',
  'Golang',
  'GitLab CI',
  'Linux',
  'MikroTik',
  'Cisco',
  'SAML SSO',
]
