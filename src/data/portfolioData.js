/**
 * Centralized Portfolio Data
 * ------------------------------------------------------------------
 * Edit ANY personal info, profile picture, project descriptions,
 * links, skills, education, resume path, or contact endpoint here.
 * Every component reads directly from this single file.
 */

export const portfolioData = {
  /**
   * Public Visibility Controls:
   * Flip `showEditControls` to `true` when you want to edit your profile,
   * picture, links, or resume directly in the browser UI.
   * Flip `showPhone` to `true` to display your phone number publicly.
   */
  settings: {
    showEditControls: false,
    showPhone: false,
  },

  personal: {
    name: 'Vishnu Vardhan P',
    shortName: 'Vishnu',
    monogram: 'VP',
    headline: 'AI/ML Student | Aspiring AI Engineer | Building Intelligent Applications',
    degree: 'B.Tech CSE – Artificial Intelligence and Machine Learning',
    shortIntro:
      'Second-year B.Tech Computer Science and Engineering (AI & ML) student at Vels University, Chennai, focused on building practical software, thoughtful interfaces, and foundational AI-driven applications.',
    availabilityText: 'Open to Internships & Collaborations',
    location: 'Chennai, India',
    email: 'vishnu24prabhu@gmail.com',
    phone: '+91 7904273731',
    /**
     * Profile Picture:
     * Place your photo inside `public/profile.jpg` (or `.png` / `.webp`)
     * and set the path below. Leave as `''` to show the monogram card.
     */
    profileImage: '/profile.jpg',
    profileImageAlt: 'Portrait of Vishnu Vardhan P',
    socials: {
      github: 'https://github.com/codebyvishnu24',
      linkedin: 'https://linkedin.com/in/vishnu-vardhan-028769395',
    },
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    eyebrow: 'About Me',
    title: 'Building a strong foundation at the intersection of AI, code, and design.',
    paragraphs: [
      'I am a second-year B.Tech student specializing in Computer Science and Engineering – Artificial Intelligence & Machine Learning at Vels University, Chennai. My focus is on strengthening core programming fundamentals while exploring how intelligent systems can solve everyday problems.',
      'I enjoy working on practical applications—from organizing data and writing clean logic to designing interfaces that feel clear and effortless to use. As a developing engineer, I value steady learning, honest engineering trade-offs, and shipping well-structured work over shortcuts.',
      'My long-term goal is to grow into an AI/ML Engineer and Software Developer capable of contributing across both intelligent backend systems and polished user-facing products.',
    ],
    focusAreas: [
      {
        title: 'AI & Machine Learning',
        description:
          'Studying foundational AI/ML concepts and applying structured thinking to practical student and personal projects.',
        icon: 'Cpu',
      },
      {
        title: 'Software Development',
        description:
          'Writing clean, maintainable code in Python, C++, JavaScript, and HTML with version control on GitHub.',
        icon: 'Code2',
      },
      {
        title: 'Product & UI/UX Craft',
        description:
          'Caring deeply about layout clarity, accessibility, and responsive experiences that feel intuitive across devices.',
        icon: 'Layers',
      },
    ],
  },

  /**
   * Technical Skills:
   * Strictly factual — core fundamentals plus technologies actually used in
   * EXPENSO.AI (verified from package.json, supabase/, and public/).
   * No invented skill levels, percentages, or certifications.
   */
  skills: {
    eyebrow: 'Technical Skills',
    title: 'Languages, frameworks & tools I use.',
    subtitle:
      'Grounded in coursework and technologies actually shipped in my projects—no inflated ratings or fake badges.',
    groups: [
      {
        category: 'Languages',
        description: 'Core languages used for coursework, problem solving, and full-stack web code.',
        items: [
          { name: 'Python', note: 'Scripting, logic & AI/ML foundations', icon: 'Terminal' },
          { name: 'C++', note: 'Core programming & algorithmic thinking', icon: 'Braces' },
          { name: 'TypeScript', note: 'Type-safe frontend & app logic (EXPENSO AI)', icon: 'FileCode2' },
          { name: 'JavaScript', note: 'Interactive web applications & UI state', icon: 'Code2' },
          { name: 'HTML', note: 'Semantic structure & accessible markup', icon: 'Globe' },
          { name: 'CSS', note: 'Responsive layouts, dark themes & animations', icon: 'Palette' },
        ],
      },
      {
        category: 'Frontend & Libraries',
        description: 'Modern UI frameworks and visualization libraries powering my web projects.',
        items: [
          { name: 'React', note: 'Component architecture, hooks & context', icon: 'Layers' },
          { name: 'Vite', note: 'Fast dev server & optimized builds', icon: 'Zap' },
          { name: 'Tailwind CSS', note: 'Utility-first styling & design tokens', icon: 'Palette' },
          { name: 'Framer Motion', note: 'Smooth transitions & reduced-motion support', icon: 'Sparkles' },
          { name: 'Recharts', note: 'Interactive area, bar & donut charts', icon: 'BarChart3' },
          { name: 'React Router', note: 'Client-side routing & protected routes', icon: 'Route' },
        ],
      },
      {
        category: 'Backend, Data & PWA',
        description: 'Cloud backend, validation, reporting, and offline capabilities in EXPENSO AI.',
        items: [
          { name: 'Supabase', note: 'Auth, database & JWT-guarded Edge Functions', icon: 'Database' },
          { name: 'PostgreSQL', note: 'Schema migrations, constraints & RLS policies', icon: 'ShieldCheck' },
          { name: 'Zod', note: 'Runtime schema & form input validation', icon: 'CheckCircle2' },
          { name: 'jsPDF', note: 'Formatted PDF & CSV report exports', icon: 'FileText' },
          { name: 'PWA / Service Worker', note: 'Web manifest, offline fallback & sync queue', icon: 'WifiOff' },
          { name: 'Gemini / OpenAI APIs', note: 'Server-side AI assistant integration', icon: 'Cpu' },
        ],
      },
      {
        category: 'Tools, Testing & Deploy',
        description: 'Daily workflow, automated testing, and production hosting tools.',
        items: [
          { name: 'GitHub', note: 'Version control, repositories & collaboration', icon: 'GitBranch' },
          { name: 'VS Code', note: 'Primary code editor & debugging environment', icon: 'SquareTerminal' },
          { name: 'Vercel', note: 'Production hosting & live deployments', icon: 'Cloud' },
          { name: 'Vitest', note: 'Unit & UI tests (14/14 passing in EXPENSO AI)', icon: 'FlaskConical' },
        ],
      },
    ],
  },

  /**
   * Projects:
   * Edit descriptions, statuses, images, and links directly here.
   * For `githubUrl` and `liveDemoUrl`, set a real URL string when ready.
   * Empty strings (`''`) display a clean disabled "Link Coming Soon" state
   * so visitors never hit a dead link.
   */
  projects: {
    eyebrow: 'Selected Work',
    title: 'Projects built with intent.',
    subtitle:
      'Every feature is labeled honestly—separating what is implemented from what is still actively in development.',
    items: [
      {
        id: 'expenso-ai',
        title: 'EXPENSO AI',
        category: 'Personal Project',
        tagline: 'Full-stack AI-powered expense tracker (PWA)',
        role: 'Developer',
        status: 'Deployed on Vercel',
        visualType: 'expenso',
        /**
         * Project Image:
         * Drop your own screenshot in `public/images/expenso-ai.png`
         * and set `image: '/images/expenso-ai.png'` to replace the built-in preview.
         */
        image: '',
        imageAlt: 'EXPENSO AI real app screenshots',
        imageCaption: 'Real app screenshots — click to explore gallery',
        screenshots: [
          {
            src: '/images/expenso/dashboard-cashflow.jpg',
            alt: 'EXPENSO AI Dashboard showing Monthly Income vs Expenses 6-month cashflow trajectory',
            caption: 'Dashboard · Monthly Income vs Expenses',
          },
          {
            src: '/images/expenso/dashboard-breakdown.jpg',
            alt: 'EXPENSO AI Dashboard showing Expense Breakdown donut chart by spending category',
            caption: 'Dashboard · Expense Breakdown',
          },
          {
            src: '/images/expenso/analytics-categories.jpg',
            alt: 'EXPENSO AI Analytics showing Category-wise Expenses bar chart',
            caption: 'Analytics · Category-wise Expenses',
          },
          {
            src: '/images/expenso/analytics-savings.jpg',
            alt: 'EXPENSO AI Analytics showing Savings Growth cumulative net savings chart',
            caption: 'Analytics · Savings Growth',
          },
          {
            src: '/images/expenso/dashboard-weekly.jpg',
            alt: 'EXPENSO AI Dashboard showing Weekly Spending last 7 days outflow chart',
            caption: 'Dashboard · Weekly Spending',
          },
        ],
        summary:
          'A full-stack, installable PWA expense tracker built with React, TypeScript, Tailwind CSS, and Supabase. Combines real-time INR (₹) cashflow analytics, smart transaction management, budgets, PDF/CSV reports, and a JWT-protected AI Financial Assistant.',
        implementedFeatures: [
          'Dashboard & Analytics: 5 live KPI cards, 6 Recharts visualizations, timeframe & custom date filters, Month A vs B comparison, and 25%+ anomaly detection',
          'Transactions: Income/expense ledger in INR (₹) with Zod validation, keyword-based auto-category suggestions, search, filters, and sorting',
          'Budgets & Alerts: Monthly overall & per-category limits with 75% / 90% / 100%+ threshold alerts and PostgreSQL duplicate prevention',
          'AI Financial Assistant: Deployed Supabase Edge Function with JWT guard calling Gemini or OpenAI over server-verified financial context',
          'Auth, Security & Reports: Supabase Auth with PostgreSQL Row-Level Security (RLS) on 5 tables, plus UTF-8 BOM CSV & jsPDF report exports',
          'Installable PWA & Tests: Web manifest, service worker, offline fallback, user-scoped offline sync queue, and 14/14 passing Vitest tests',
        ],
        inDevelopmentFeatures: [
          'Ongoing multi-account end-to-end verification of live authenticated AI chat & RLS isolation',
        ],
        tags: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Recharts', 'PWA'],
        // Replace empty strings with your actual repository and deployed demo URLs:
        githubUrl: 'https://github.com/codebyvishnu24/EXPENSO.AI',
        liveDemoUrl: 'https://expenso-ai-eight.vercel.app',
        githubPlaceholderLabel: 'GitHub',
        demoPlaceholderLabel: 'Live Demo',
        accent: 'blue',
      },
      {
        id: 'ai-study-agent',
        title: 'AI STUDY AGENT',
        category: 'Team Project',
        tagline: 'Study Buddy AI — collaborative study assistant',
        role: 'UI/UX Designer',
        status: 'Team Collaboration',
        visualType: 'study-agent',
        screenshotCrop: 'study',
        /**
         * Project Image:
         * Drop your own screenshot in `public/images/ai-study-agent.png`
         * and set `image: '/images/ai-study-agent.png'` to replace the built-in preview.
         */
        image: '',
        imageAlt: 'AI Study Agent (Study Buddy AI) real app screenshots',
        imageCaption: 'Real app screenshots — click to explore gallery',
        screenshots: [
          {
            src: '/images/study-agent/study-tools.jpg',
            alt: 'Study Buddy AI quick tools for summarizing PDFs, generating quizzes, and creating flashcards',
            caption: 'Study Tools · PDF Summary, Quiz & Flashcards',
          },
          {
            src: '/images/study-agent/study-home.jpg',
            alt: 'Study Buddy AI home interface asking What would you like to study today',
            caption: 'Home · Focused Student Prompt Interface',
          },
          {
            src: '/images/study-agent/study-sidebar.jpg',
            alt: 'Study Buddy AI glassmorphic navigation drawer with study materials and tools',
            caption: 'Navigation · Glassmorphic Study Drawer',
          },
        ],
        summary:
          'A collaborative team project creating an AI-based study assistant aimed at supporting student learning. My contribution centered on user experience, interface design, and keeping study workflows calm and approachable.',
        implementedFeatures: [
          'User experience flows tailored for focused student study sessions',
          'Clean interface layout designed for readability and low distraction',
          'Consistent visual hierarchy for navigating learning support features',
        ],
        inDevelopmentFeatures: [
          'Ongoing design refinements based on team feedback',
          'Expanded interactive study-flow states',
        ],
        tags: ['UI/UX Design', 'Team Project', 'Student Learning', 'Interface Design'],
        // Replace empty strings with your actual repository, design file, or demo URLs:
        githubUrl: 'https://github.com/samdani2007/study-buddy-ai',
        liveDemoUrl: 'https://ai.studio/apps/0869b2ca-8b17-4b98-abfc-df453e4c5521?fullscreenApplet=true',
        githubPlaceholderLabel: 'GitHub',
        demoPlaceholderLabel: 'Live Demo',
        accent: 'cyan',
      },
    ],
  },

  education: {
    eyebrow: 'Education',
    title: 'Academic background.',
    entries: [
      {
        degree: 'B.Tech CSE – Artificial Intelligence and Machine Learning',
        specialization: 'Artificial Intelligence & Machine Learning',
        institution: 'Vels University, Chennai',
        period: '2025 – 2029',
        currentYear: 'Second Year',
        cgpa: '8.5',
        location: 'Chennai, Tamil Nadu, India',
        highlights: [
          'Pursuing core computer science fundamentals alongside Artificial Intelligence and Machine Learning coursework.',
          'Building hands-on familiarity with programming, interface design, and collaborative software projects.',
        ],
      },
    ],
  },

  /**
   * Resume:
   * To replace the resume later:
   * 1. Drop your updated PDF into `public/` (e.g., `public/Vishnu_Vardhan_P_Resume.pdf`).
   * 2. If the filename changes, update `filePath` and `downloadFileName` below.
   */
  resume: {
    eyebrow: 'Resume',
    title: 'Concise, factual overview.',
    description:
      'Download a clean single-page PDF resume containing verified academic details, core technical skills, and current project work. No inflated titles or fabricated experience.',
    filePath: '/Vishnu_Vardhan_P_Resume.pdf',
    downloadFileName: 'Vishnu_Vardhan_P_Resume.pdf',
    lastUpdated: 'Second Year · 2025–2029 Cohort',
    includedSections: [
      'Profile & Career Objective',
      'Education — Vels University (CGPA: 8.5)',
      'Languages, Tools & Soft Skills',
      'Projects (EXPENSO AI Live Link, AI Study Agent)',
      'Contact & Profile Links',
    ],
  },

  /**
   * Contact:
   * To enable direct form submissions from the browser with real success/error handling:
   * - Create a free form endpoint (e.g., Formspree, Web3Forms, or your own API).
   * - Paste the POST URL into `formEndpoint` below.
   * When `formEndpoint` is empty, the form still validates every field cleanly and
   * provides honest feedback with one-click Mail App (mailto:) and Copy Message options—
   * never displaying a fake "Message sent!" confirmation.
   */
  contact: {
    eyebrow: 'Contact',
    title: "Let's connect.",
    subtitle:
      'I am open to internship opportunities, collaborative student projects, and conversations around AI/ML and software development.',
    formEndpoint: '',
    formNote:
      'Direct email, GitHub, and LinkedIn links are always live. Connect a form endpoint in src/data/portfolioData.js to enable in-page server delivery.',
  },
};
