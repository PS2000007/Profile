/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║          PORTFOLIO CONFIG — EDIT EVERYTHING HERE         ║
 * ║   All sections, skills, projects, colors — one file.     ║
 * ║   Content sourced from Prasad Suryavanshi's résumé.      ║
 * ╚══════════════════════════════════════════════════════════╝
 */

const CONFIG = {

  /* ── CONTACT DELIVERY ───────────────────────────────────────
   |  The contact form lets the visitor send their message via
   |  WhatsApp or Email — no API keys or accounts required.
   |    • WhatsApp goes to  personal.phone   (below)
   |    • Email goes to      personal.email   (below)
   |  Change those two values to redirect where messages land.
   ─────────────────────────────────────────────────────────── */

  /* ── THEME ─────────────────────────────────────────────── */
  theme: {
    defaultMode: 'dark',          // 'dark' | 'light'
    accentColor:  '#7c3aed',      // primary violet
    accentColor2: '#06b6d4',      // secondary cyan
    accentColor3: '#f59e0b',      // highlight amber
    particleCount: 80,            // background particles (lower = better perf)
    enableCursor:  true,          // custom animated cursor
    enableParticles: true,        // particle network background
    enableTilt: true,             // 3D card tilt on hover
  },

  /* ── PERSONAL INFO ──────────────────────────────────────── */
  personal: {
    name:       'Prasad Suryavanshi',
    careerStart: '2022-05-01',   // first day of professional work — experience is calculated from this automatically
    nameShort:  'PS',
    title:      '.NET Full Stack Developer · C# · ASP.NET Core · Angular · Microsoft Azure · Gen AI & LLM',
    tagline:    'Full Stack .NET Developer with {years} years building enterprise insurance-claims platforms with C#, ASP.NET Core, Angular, SQL Server, and Microsoft Azure, plus production Azure AI features.',
    bio: [
      'I\'m a <strong>Full Stack .NET Developer</strong> with <strong>{years} years</strong> of experience building enterprise insurance-claims platforms with <strong>C#, ASP.NET Core, Angular, SQL Server</strong>, and <strong>Microsoft Azure</strong>. I\'m strong in <strong>REST APIs</strong>, microservices, <strong>event-driven Azure architecture</strong>, and <strong>SQL Server performance tuning</strong>.',
      'I deliver production AI features: a custom <strong>Azure AI Document Intelligence</strong> model that cut data entry by <strong>~70%</strong>, and <strong>Azure OpenAI</strong> image analysis that cut damage entry by <strong>~60%</strong>. I also build LLM apps with <strong>RAG, Semantic Kernel</strong>, and <strong>Text-to-SQL</strong>.',
      '<strong>Scale:</strong> 100+ REST API endpoints across 2 enterprise products serving 5+ insurance clients. <strong>AI impact:</strong> ~70% less manual data entry and ~60% faster damage entry with Azure AI. <strong>Reliability:</strong> ~30% faster SQL queries, near-zero failed imports, and 100+ production issues resolved.',
    ],
    // Rotating typewriter roles
    roles: [
      'Full Stack .NET Developer',
      'ASP.NET Core Web API Engineer',
      'Azure Cloud Developer',
      'Angular Frontend Developer',
      'Gen AI & LLM Developer',
      'SQL Server Performance Tuner',
    ],
    // Contact & social
    email:    'suryavanshiprasad007@gmail.com',
    phone:    '+91 89756 74089',
    location: 'Pune, Maharashtra, India',
    linkedin: 'https://linkedin.com/in/prasad-suryavanshi007',
    github:   'https://github.com/PS2000007',
    twitter:  '',               // leave blank to hide
    website:  'https://ps2000007.github.io/Profile',
    resume:   'Prasad_Suryavanshi_Resume.pdf?v=2026121808',  // drop the PDF in this folder to enable download
    // Avatar: use a URL to a photo, or leave '' for the SVG placeholder
    avatar:   'prasad-portrait.jpg?v=2026121808',
  },

  /* ── STATS (hero counters) ──────────────────────────────── */
  /* value may be a decimal; suffix is appended after the count-up.
     value 'auto' on Technologies = number of entries in techBadges below */
  stats: [
    { label: 'Years Experience',          value: 'years', suffix: '+' },   // auto from careerStart
    { label: 'REST API Endpoints Built',  value: 100, suffix: '+' },
    { label: 'Insurance Clients Served',  value: 5,   suffix: '+' },
    { label: 'Less Manual Data Entry (Azure AI)', value: 70, suffix: '%' },
  ],

  /* ── SKILLS ─────────────────────────────────────────────── */
  /* level: 0-100  |  color: a 6-digit hex (e.g. '#22d3ee'); 'accent' / 'accent2' also work */
  skillCategories: [
    {
      icon:  '🤖',
      title: 'Generative AI & LLM',
      skills: [
        { name: 'Azure OpenAI · Prompt Engineering · Structured Output', level: 85, color: '#a78bfa' },
        { name: 'Azure AI Document Intelligence · OCR', level: 86, color: '#a78bfa' },
        { name: 'RAG · Embeddings · Vector Search · Azure AI Search', level: 80, color: '#a78bfa' },
        { name: 'Semantic Kernel · LangChain · Text-to-SQL', level: 78, color: '#a78bfa' },
        { name: 'Ollama · Qwen LLM · AI Agents · MCP', level: 75, color: '#a78bfa' },
        { name: 'Python',                    level: 65, color: '#a78bfa' },
      ],
    },
    {
      icon:  '🔷',
      title: 'Backend · .NET',
      skills: [
        { name: 'C# / OOP / SOLID',          level: 92, color: '#60a5fa' },
        { name: 'ASP.NET Core Web API · .NET 10', level: 92, color: '#60a5fa' },
        { name: 'ASP.NET Web API · .NET Framework', level: 88, color: '#60a5fa' },
        { name: 'Entity Framework Core',     level: 88, color: '#60a5fa' },
        { name: 'Dapper · LINQ',             level: 87, color: '#60a5fa' },
        { name: 'DI · Middleware · async/await', level: 86, color: '#60a5fa' },
        { name: 'Serilog · SignalR · Caching · Redis', level: 78, color: '#60a5fa' },
      ],
    },
    {
      icon:  '🅰️',
      title: 'Frontend · Angular',
      skills: [
        { name: 'Angular 21 (6 to 21)',      level: 88, color: '#f87171' },
        { name: 'TypeScript',                level: 87, color: '#f87171' },
        { name: 'RxJS · Observables',        level: 84, color: '#f87171' },
        { name: 'Reactive Forms',            level: 85, color: '#f87171' },
        { name: 'JavaScript · HTML5 · CSS3 · SCSS', level: 86, color: '#f87171' },
      ],
    },
    {
      icon:  '☁️',
      title: 'Cloud · Microsoft Azure',
      skills: [
        { name: 'Azure Functions (HTTP · Timer · Service Bus)', level: 87, color: '#22d3ee' },
        { name: 'Azure Service Bus',         level: 85, color: '#22d3ee' },
        { name: 'Azure Blob Storage',        level: 88, color: '#22d3ee' },
        { name: 'Azure App Service',         level: 80, color: '#22d3ee' },
        { name: 'Microsoft Graph API',       level: 76, color: '#22d3ee' },
        { name: 'Azure SQL · Application Insights', level: 80, color: '#22d3ee' },
      ],
    },
    {
      icon:  '🗄️',
      title: 'Database & Reporting',
      skills: [
        { name: 'SQL Server / T-SQL',        level: 90, color: '#34d399' },
        { name: 'Stored Procedures',         level: 88, color: '#34d399' },
        { name: 'Execution Plans & Indexing', level: 84, color: '#34d399' },
        { name: 'Query Optimization · Database Design', level: 86, color: '#34d399' },
        { name: 'iText 7 · ABCpdf · Telerik', level: 82, color: '#34d399' },
      ],
    },
    {
      icon:  '🏛️',
      title: 'Architecture & Security',
      skills: [
        { name: 'Clean / N-Tier Architecture', level: 87, color: '#f59e0b' },
        { name: 'Repository & Unit of Work', level: 88, color: '#f59e0b' },
        { name: 'Microservices · Modular Monolith', level: 78, color: '#f59e0b' },
        { name: 'JWT · RBAC',                level: 88, color: '#f59e0b' },
        { name: 'OAuth 2.0',                 level: 76, color: '#f59e0b' },
      ],
    },
    {
      icon:  '🛠️',
      title: 'Tools, Testing & DevOps',
      skills: [
        { name: 'Git · GitHub · SourceTree',  level: 88, color: '#f472b6' },
        { name: 'Postman · Swagger',          level: 88, color: '#f472b6' },
        { name: 'Debugging & Root Cause Analysis', level: 88, color: '#f472b6' },
        { name: 'xUnit · Moq · Regression Testing', level: 80, color: '#f472b6' },
        { name: 'Agile / Scrum · JIRA · Code Reviews', level: 86, color: '#f472b6' },
        { name: 'Azure DevOps · CI/CD · Docker · Kubernetes', level: 70, color: '#f472b6' },
      ],
    },
  ],

  /* ── TECH BADGES (pill row) ─────────────────────────────── */
  techBadges: [
    'C#', '.NET', '.NET Framework', 'ASP.NET Core Web API', 'ASP.NET Web API', 'EF Core', 'Dapper', 'LINQ',
    '.NET 10', '.NET Core', 'Serilog', 'SignalR', 'Redis', 'Angular', 'TypeScript', 'JavaScript', 'RxJS', 'HTML5', 'CSS3', 'SCSS',
    'SQL Server', 'T-SQL', 'Azure SQL', 'Azure Functions', 'Azure Service Bus', 'Azure Blob Storage',
    'Azure App Service', 'Application Insights', 'Microsoft Graph API',
    'Azure OpenAI', 'Azure AI Document Intelligence', 'Azure AI Search', 'RAG', 'Embeddings', 'Vector Search',
    'Semantic Kernel', 'LangChain', 'Text-to-SQL', 'Ollama', 'Qwen LLM', 'MCP', 'Python',
    'JWT', 'RBAC', 'OAuth 2.0', 'Clean Architecture', 'Microservices', 'Repository Pattern',
    'iText 7', 'ABCpdf', 'Telerik Reporting', 'xUnit', 'Moq', 'Git', 'GitHub', 'Azure DevOps', 'CI/CD', 'Docker', 'Kubernetes',
    'Visual Studio', 'VS Code', 'Sourcetree', 'Postman', 'Swagger', 'SSMS', 'JIRA', 'Service Bus Explorer',
    'GitHub Copilot', 'Claude', 'ChatGPT',
  ],

  /* ── EXPERIENCE ─────────────────────────────────────────── */
  /* highlights: shown as bullets; projects: optional per-project bullet groups */
  experience: [
    {
      role:    'Programmer Analyst — Full Stack .NET Developer',
      company: 'Rheal Software Pvt. Ltd.',
      period:  'May 2022 — Present',
      type:    'Pune, India · Full-time',
      logo:    '',   // URL to company logo (optional)
      highlights: [
        'Own full-stack delivery of two insurance-claims products used by <strong>5+ clients</strong>, from requirements to production support.',
        'Built and enhanced <strong>100+ REST API endpoints</strong> with C# and ASP.NET Core in Agile sprints, documented with Swagger and secured with JWT and RBAC.',
        'Designed event-driven background jobs with <strong>Azure Functions</strong> and <strong>Service Bus</strong>, moving long-running work off user-facing APIs to improve response times.',
        'Integrated <strong>3 insurance platforms</strong>, XactAnalysis, Xactimate, and Symbility, with retries and audit logging.',
        'Tuned SQL Server queries, indexes, and stored procedures, and optimized EF Core and Dapper data access.',
        'Led AI features from proof of concept to production: OCR with <strong>Azure AI Document Intelligence</strong> and photo damage analysis with <strong>Azure OpenAI</strong>.',
        'Resolved <strong>100+ production issues</strong> through root cause analysis using Application Insights and logging.',
        'Mentored 2 junior developers, led code reviews, gathered client requirements, wrote xUnit tests, and supported CI/CD releases.',
      ],
      projects: [
        {
          name: 'Clear Point Claims — Insurance Claims Management System',
          stack: 'C# · .NET Framework 4.7.2 · ASP.NET Web API · Angular · Dapper · SQL Server · Azure Functions · Service Bus · Azure AI Document Intelligence · Telerik Reporting',
          highlights: [
            'Enterprise claims platform with <strong>15 business modules</strong> and <strong>120+ API controllers</strong> that handles the full claim lifecycle for insurance clients, from first notice of loss to inspection, invoicing, and reporting.',
            '<strong>AI Document Processing:</strong> Trained a custom <strong>Azure AI Document Intelligence</strong> model on labelled handwritten inspection forms; uploaded forms are read automatically and fields are saved to the claim and database, cutting manual entry by <strong>~70%</strong>.',
            'Developed and enhanced REST APIs across claims, administration, invoicing, call center, payout deduction, reports, time log, and a mobile field-adjuster API, in an <strong>N-tier architecture</strong> secured with JWT and RBAC.',
            'Integrated <strong>XactAnalysis, Xactimate, and Symbility</strong> for claim and FNOL imports, estimates, status updates, notes, and documents, with retry handling, message redelivery, and audit logging, reducing failed imports to <strong>near zero</strong>.',
            'Automated claim imports, email and SMS notifications, and inspection-report and photo-sheet PDFs with <strong>iText 7 and ABCpdf</strong>, running as Azure Functions triggered by Service Bus queues.',
            'Optimized SQL Server queries, indexes, and stored procedures, reducing query time by <strong>~30%</strong> on heavy claim screens.',
          ],
        },
        {
          name: 'Grip — Claim Inspection & Document Management Platform',
          stack: 'C# · .NET 10 · ASP.NET Core Web API · Angular 21 · EF Core · SQL Server · Azure Functions · Blob Storage · Azure OpenAI',
          highlights: [
            'A modern cloud platform used by insurance carriers and field adjusters to manage claim inspections, photos, documents, and invoicing from a single web application.',
            '<strong>AI Damage Analysis:</strong> Integrated <strong>Azure OpenAI</strong> vision models to analyse inspection photos and auto-fill damage details into the claim; designed prompts that return structured output mapped to claim fields, cutting damage-entry time by <strong>~60%</strong>.',
            'Built claim, inspection, document management, and invoicing modules with reusable <strong>Angular 21</strong> components, services, and reactive forms, including automated invoice generation from inspection and estimate data.',
            'Designed the data layer with <strong>EF Core Code First</strong>, covering entities, relationships, migrations, and LINQ queries, and optimized database queries and API payloads for faster page loads.',
            'Engineered <strong>Azure Functions</strong> that stream large inspection photo sets from Blob Storage directly into ZIP archives, reducing memory use and speeding up bulk exports.',
          ],
        },
        {
          name: 'Party Space Management System — Venue Booking & Event Scheduling',
          stack: 'ASP.NET Core Web API · EF Core (Code First) · Angular · SQL Server',
          highlights: [
            'Delivered RESTful APIs for booking management, real-time availability checking, user registration, and payment history.',
            'Applied <strong>Repository and Unit of Work</strong> patterns with DI; managed migrations, data seeding, and transactions for data consistency.',
            'Used LINQ for efficient filtering across venues, booking history, and payment records; improved API response times by tuning EF Core change tracking and loading strategies (AsNoTracking, eager vs. lazy loading).',
          ],
        },
      ],
      tags: ['C#', '.NET 10', 'ASP.NET Core', 'Web API 2', 'Angular', 'Azure Functions', 'Service Bus', 'Blob Storage', 'Azure OpenAI', 'Azure AI Document Intelligence', 'EF Core', 'Dapper', 'SQL Server', 'JWT / RBAC', 'xUnit', 'Telerik Reporting'],
    },
  ],

  /* ── AI SECTION ─────────────────────────────────────────── */
  /* impact: production AI results  |  project: personal Gen AI showcase */
  ai: {
    impact: [
      {
        value: '~70%',
        title: 'Less manual data entry',
        desc:  'Custom Azure AI Document Intelligence model trained on labelled handwritten inspection forms. Uploaded forms are read automatically and the fields are saved to the claim.',
        meta:  'Clear Point Claims · Azure AI Document Intelligence · OCR',
        color: 'linear-gradient(to bottom,#7c3aed,#6366f1)',
      },
      {
        value: '~60%',
        title: 'Faster damage entry',
        desc:  'Azure OpenAI vision models analyse inspection photos and auto-fill damage details, using prompts that return structured output mapped to claim fields.',
        meta:  'Grip · Azure OpenAI · Prompt Engineering · Structured Output',
        color: 'linear-gradient(to bottom,#06b6d4,#0ea5e9)',
      },
    ],
    project: {
      icon:    '🧠',
      kicker:  'Personal project · Generative AI',
      title:   'ClaimSenseAI — Generative AI Claims Assistant',
      lead:    'A private AI assistant that lets claim handlers query claim documents and claim data in plain English.',
      highlights: [
        'Built a <strong>RAG pipeline</strong> where uploaded claim PDFs are split into chunks, converted to <strong>embeddings</strong>, and searched with <strong>vector search</strong>, so the LLM answers from the relevant passages instead of guessing.',
        'Used <strong>Semantic Kernel</strong> and <strong>Text-to-SQL</strong> to turn plain-English questions into SQL queries over a claims database and answer them with live claim data.',
        'Connected the LLM to claim data through <strong>MCP (Model Context Protocol)</strong> tools that call secured APIs to access the database, with <strong>JWT authentication</strong> and <strong>role-based authorization</strong> so each user can only reach the claims they are permitted to see.',
        'Runs fully on a locally hosted <strong>Qwen LLM via Ollama</strong> with no external AI API, keeping sensitive claim data private.',
      ],
      flow: [
        'Claim PDFs uploaded',
        'Chunked & converted to embeddings',
        'Vector search finds relevant passages',
        'Semantic Kernel picks MCP tools · Text-to-SQL builds the query',
        'MCP tools call secured APIs (JWT + RBAC) to read the database',
        'Local Qwen LLM (Ollama) answers in plain English',
      ],
      tags:    ['C#', 'Ollama', 'Qwen LLM', 'Semantic Kernel', 'MCP', 'RAG', 'Embeddings', 'Vector Search', 'Text-to-SQL', 'JWT / RBAC', 'SQL Server'],
      github:  'https://github.com/PS2000007/ClaimSenseAI',
    },
  },

  /* ── PROJECTS ───────────────────────────────────────────── */
  /* color: any CSS gradient or hex  |  github/live: '' to hide button */
  projects: [
    {
      icon:    '📋',
      title:   'Clear Point Claims — Insurance Claims Management System',
      desc:    'Enterprise claims platform with 15 business modules and 120+ API controllers, covering the full claim lifecycle from FNOL to inspection, invoicing, and reporting. Custom Azure AI Document Intelligence model reads handwritten inspection forms (~70% less manual entry). Event-driven Azure Functions + Service Bus processing, integrations with XactAnalysis, Xactimate, and Symbility, retry/redelivery with audit logging, and tenant-aware JWT + RBAC security.',
      tags:    ['.NET Framework 4.7.2', 'ASP.NET Web API', 'Angular', 'Dapper', 'SQL Server', 'Azure Functions', 'Service Bus', 'Azure AI', 'Telerik'],
      color:   'linear-gradient(135deg,#7c3aed,#6366f1)',
      github:  '',
      live:    '',
      featured: true,
    },
    {
      icon:    '🔍',
      title:   'Grip — Claim Inspection & Document Platform',
      desc:    'Inspection, document management, and invoicing platform on .NET 10 and Angular 21. Azure OpenAI vision analyzes inspection photos and auto-fills damage details (~60% faster damage entry). EF Core Code-First data layer, streaming Azure Functions that build ZIP archives of large photo sets straight from Blob Storage, and automated PDF reports and photo sheets with iText 7 and ABCpdf.',
      tags:    ['.NET 10', 'Angular 21', 'EF Core', 'Azure OpenAI', 'Azure Blob', 'Azure Functions', 'iText 7'],
      color:   'linear-gradient(135deg,#06b6d4,#0ea5e9)',
      github:  '',
      live:    '',
      featured: true,
    },
    {
      icon:    '🎉',
      title:   'Party Space Management System',
      desc:    'Venue booking and event scheduling platform with real-time availability checks, user registration, and payment history. Repository and Unit of Work patterns with DI, EF Core migrations, seeding, and transactions; faster API responses through AsNoTracking and tuned loading strategies.',
      tags:    ['ASP.NET Core', 'Angular', 'EF Core', 'SQL Server', 'Repository / UoW', 'LINQ'],
      color:   'linear-gradient(135deg,#f59e0b,#f97316)',
      github:  '',
      live:    '',
      featured: true,
    },
    {
      icon:    '📈',
      title:   'Logger Platform',
      desc:    'Centralized logging platform that captures system logs, tracks exceptions, monitors application errors, and helps find solutions.',
      tags:    ['.NET', 'SQL Server', 'Logging'],
      color:   'linear-gradient(135deg,#8b5cf6,#6366f1)',
      github:  'https://github.com/PS2000007',
      live:    '',
      featured: false,
    },
    {
      icon:    '🏗️',
      title:   'Construction Management System',
      desc:    'Web-based project tracking and resource management application built with ASP.NET and SQL Server.',
      tags:    ['ASP.NET', 'SQL Server', 'C#'],
      color:   'linear-gradient(135deg,#10b981,#059669)',
      github:  'https://github.com/PS2000007',
      live:    '',
      featured: false,
    },
    {
      icon:    '⌨️',
      title:   'Typing Institute Management System',
      desc:    'Student enrolment, batch scheduling, and progress tracking system with role-based access.',
      tags:    ['.NET', 'SQL Server', 'RBAC'],
      color:   'linear-gradient(135deg,#ec4899,#a855f7)',
      github:  'https://github.com/PS2000007',
      live:    '',
      featured: false,
    },
    {
      icon:    '📇',
      title:   'Contacts Management System',
      desc:    'CRUD-based contact organizer with search, filtering, and categorization.',
      tags:    ['C#', '.NET', 'CRUD'],
      color:   'linear-gradient(135deg,#f43f5e,#e11d48)',
      github:  'https://github.com/PS2000007',
      live:    '',
      featured: false,
    },
  ],

  /* ── EDUCATION ──────────────────────────────────────────── */
  education: [
    {
      icon:    '🎓',
      degree:  'Master of Computer Applications (MCA)',
      school:  'Sinhgad Institute of Management & Computer Application · Savitribai Phule Pune University',
      place:   'Pune, India',
      period:  'Nov 2020 — Oct 2022',
      score:   'CGPA 8.85 / 10',
    },
    {
      icon:    '📘',
      degree:  'Bachelor of Business Administration — Computer Applications (BBA-CA)',
      school:  'Dada Patil College · Savitribai Phule Pune University',
      place:   'Karjat, India',
      period:  'Jun 2017 — Nov 2020',
      score:   'Score 71.67%',
    },
  ],

  /* ── CERTIFICATIONS ─────────────────────────────────────── */
  certifications: [
    {
      badge: '☁️',
      code:  'AZ-900',
      title: 'Microsoft Certified — Azure Fundamentals',
      org:   'Microsoft',
      year:  'In Progress',
      color: '#06b6d4',
    },
    {
      badge: '🏅',
      code:  'GCC-TBC',
      title: 'Computer Typing — English, 30 & 40 WPM',
      org:   'Govt. of Maharashtra',
      year:  'Certified',
      color: '#7c3aed',
    },
    {
      badge: '🏅',
      code:  'GCC-TBC',
      title: 'Computer Typing — Marathi, 30 & 40 WPM',
      org:   'Govt. of Maharashtra',
      year:  'Certified',
      color: '#f59e0b',
    },
  ],

  /* ── ABOUT TAGS ─────────────────────────────────────────── */
  aboutTags: [
    'RESTful API Development', 'Event-Driven Architecture', 'Clean Architecture',
    'SOLID & Design Patterns', 'Third-Party Integrations', 'SQL Performance Tuning',
    'JWT & RBAC Security', 'Production Support', 'Generative AI & LLM Apps',
    'RAG & Vector Search', 'AI-Assisted Development',
  ],

  /* ── NAV LINKS ──────────────────────────────────────────── */
  navLinks: [
    { label: 'About',     href: '#about'    },
    { label: 'Skills',    href: '#skills'   },
    { label: 'Experience', href: '#experience' },
    { label: 'AI',        href: '#ai'       },
    { label: 'Projects',  href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Certs',     href: '#certifications' },
    { label: 'Contact',   href: '#contact'  },
  ],

};

// Keep the Technologies counter in sync with the tech badge list
CONFIG.stats.forEach(s => { if (s.value === 'auto') s.value = CONFIG.techBadges.length; });

/* ── EXPERIENCE — calculated, never edited by hand ─────────
   Years since personal.careerStart, rounded DOWN to one decimal
   (so it never overstates): 4.6 → 4.7 → … → 5 on 1 May 2027.
   Fills the hero counter and every "{years}" in tagline / bio. */
const EXPERIENCE_YEARS = (() => {
  const start = new Date(CONFIG.personal.careerStart + 'T00:00:00');
  const years = (Date.now() - start) / (365.25 * 24 * 3600 * 1000);
  return Math.max(0, Math.floor(years * 10) / 10);
})();
const EXPERIENCE_TEXT = EXPERIENCE_YEARS + '+';
CONFIG.stats.forEach(s => { if (s.value === 'years') s.value = EXPERIENCE_YEARS; });
CONFIG.personal.tagline = CONFIG.personal.tagline.replace(/\{years\}/g, EXPERIENCE_TEXT);
CONFIG.personal.bio = CONFIG.personal.bio.map(p => p.replace(/\{years\}/g, EXPERIENCE_TEXT));
