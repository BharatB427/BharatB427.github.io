/**
 * Centralized Portfolio Profile Data
 * ----------------------------------
 * Populated from Bharat Bahadur's LinkedIn profile (linkedin.com/in/bharatb427).
 * Includes full Experience, all 3 Education entries, and all 29 LinkedIn Skills.
 */
window.PORTFOLIO_DATA = {
  meta: {
    siteTitle: "Bharat Bahadur — Senior Java & Full-Stack Engineer",
    description:
      "Senior Engineer Java Developer at X-FAB in Paris, France. Specializing in Java, Spring Boot, Angular, TypeScript, CI/CD, Jenkins, and Grafana.",
    author: "Bharat Bahadur",
    brandMark: "Bharat Bahadur",
    availabilityBadge: "Open to work · Paris (On-site · Hybrid)",
    githubUsername: "BharatB427",
    avatarUrl:
      "https://media.licdn.com/dms/image/v2/D4E03AQFLdnc1QL6bng/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1672779339704?e=1798675200&v=beta&t=kBssgWGjES5U7YyoNRELqj5YXrv_ersBcsmIPVupZh4",
    initials: "BB",
  },

  hero: {
    eyebrow: "Senior Engineer Java Developer at X-FAB · Paris, France",
    headlineLine1: "Engineering clarity.",
    headlineLine2: "Built to scale in production.",
    subheadline:
      "4+ years at X-FAB building enterprise Java & Spring Boot backends, Angular & TypeScript web apps, Jenkins CI/CD pipelines, and Grafana observability.",
    primaryCta: {
      label: "Explore Experience",
      href: "#experience",
    },
    secondaryCta: {
      label: "LinkedIn Profile",
      href: "https://www.linkedin.com/in/bharatb427/",
    },
    quickFacts: [
      { label: "Current Role", value: "Senior Java Dev @ X-FAB" },
      { label: "Core Stack", value: "Java · Spring Boot · Angular" },
      { label: "Location", value: "Paris, Île-de-France" },
    ],
  },

  /**
   * Sticky scroll-choreographed showcase ("Engineering Philosophy").
   */
  pillars: [
    {
      id: "architecture",
      tag: "01 / Java & Spring Boot",
      title: "Engineered for industrial reliability.",
      summary:
        "From semiconductor manufacturing environments at X-FAB to full-stack services, clean Java, Spring Boot, Node.js, and SQL architectures keep mission-critical systems dependable.",
      visualTitle: "Production Continuity",
      visualMetric: "4+ yrs",
      visualCaption: "Progressive ownership at X-FAB from Intern to Senior Engineer",
    highlights: [
        "Java, Spring Boot & Spring Framework services",
        "SQL data modeling & Postman API contracts",
        "Built for high-precision manufacturing & SPC",
      ],
      pipelineActive: [0, 1],
      pipelineNodes: [
        { label: "Spring Boot", status: "ACTIVE", detail: "Domain services & REST APIs" },
        { label: "SQL + Contracts", status: "VERIFIED", detail: "Schema integrity & Postman specs" },
        { label: "Jenkins CI", status: "READY", detail: "Automated build gates" },
        { label: "Grafana", status: "LIVE", detail: "Production telemetry" },
      ],
    },
    {
      id: "automation",
      tag: "02 / CI/CD & Observability",
      title: "Automated confidence before every release.",
      summary:
        "Starting with automated software validation environments and scaling into Jenkins CI/CD and Grafana monitoring, quality and visibility are built right into delivery.",
      visualTitle: "Delivery & Validation",
      visualMetric: "CI/CD",
      visualCaption: "Jenkins pipelines, Grafana telemetry & automated software validation",
      highlights: [
        "Continuous Integration & Delivery with Jenkins",
        "Grafana observability & Statistical Process Control",
        "Automated Software Validation environments",
      ],
      pipelineActive: [2, 3],
      pipelineNodes: [
        { label: "Java Suite", status: "PASS", detail: "Automated validation checks" },
        { label: "SPC Gates", status: "IN SPEC", detail: "Statistical process thresholds" },
        { label: "Jenkins CI", status: "RUNNING", detail: "Zero-touch release pipelines" },
        { label: "Grafana", status: "OBSERVED", detail: "Real-time latency & error alerts" },
      ],
    },
    {
      id: "craft",
      tag: "03 / Full-Stack Craft",
      title: "Intuitive interfaces meet solid backends.",
      summary:
        "Combining Angular, TypeScript, HTML5/CSS, and Android/Firebase roots across three computer science degrees with 4+ years of production engineering.",
      visualTitle: "End-to-End Perspective",
      visualMetric: "29",
      visualCaption: "Verified technical, engineering & leadership skills on LinkedIn",
      highlights: [
        "Angular, AngularJS, TypeScript & HTML5/CSS",
        "Cross-functional communication & leadership",
        "3 CS degrees across France and India",
      ],
      pipelineActive: [0, 3],
      pipelineNodes: [
        { label: "Angular / TS", status: "UI LAYER", detail: "Typed reactive interfaces" },
        { label: "Spring API", status: "SYNCED", detail: "Versioned backend endpoints" },
        { label: "CI Validation", status: "GREEN", detail: "End-to-end test confidence" },
        { label: "End Users", status: "DELIVERED", detail: "Fast, clear manufacturing workflows" },
      ],
    },
  ],

  /**
   * Bento grid metrics & personal snapshot.
   */
  bento: {
    heading: "Precision in every layer.",
    subheading:
      "Senior Java & Full-Stack Engineer based in Paris, combining degrees from ISEP Paris, Manipal Institute of Technology, and J.S.S Dharwad with 4+ years at X-FAB.",
    aboutTitle: "Bharat Bahadur",
    aboutBody:
      "Senior Engineer Java Developer at X-FAB in Paris, Île-de-France. Over four years at X-FAB—progressing from Software Engineer Intern to Engineer Java Developer and Senior Engineer—I have built full-stack applications with Java, Spring Boot, Angular, TypeScript, SQL, Node.js, Jenkins CI/CD, and Grafana.",
    stats: [
      {
        value: 4,
        suffix: "+ yrs",
        label: "Experience at X-FAB",
        detail: "Permanent (4 yrs 4 mos) plus 6-month engineering internship",
      },
      {
        value: 3,
        suffix: " Degrees",
        label: "CS & Software Eng.",
        detail: "MSc ISEP Paris · MCA Manipal · BCA Dharwad",
      },
      {
        value: 29,
        suffix: "",
        label: "LinkedIn Skills",
        detail: "Java, Spring Boot, Angular, TypeScript, Jenkins, Grafana & more",
      },
    ],
    focusAreas: [
      "Java, Spring Boot & Node.js",
      "Angular, TypeScript & HTML5/CSS",
      "Jenkins CI/CD & Grafana",
      "Software Validation & SPC",
    ],
  },

  /**
   * Experience, Education & Certifications from LinkedIn.
   */
  experience: [
    {
      role: "Senior Engineer Java Développer",
      company: "X-FAB",
      period: "May 2025 — Present · 1 yr 8 mos",
      location: "Paris, Île-de-France, France · Permanent",
      summary:
        "Leading Java and full-stack software development initiatives at X-FAB, advancing CI/CD automation and resilient production engineering.",
      bullets: [
        "Architecting and delivering scalable full-stack software solutions in a permanent senior engineering role.",
        "Driving Continuous Integration and Continuous Delivery (CI/CD) practices across engineering teams.",
      ],
      tags: [
        "Java",
        "Full-Stack Development",
        "Software Development",
        "CI/CD",
      ],
    },
    {
      role: "Engineer Java Developer",
      company: "X-FAB",
      period: "Sep 2022 — Jun 2025 · 2 yrs 10 mos",
      location: "France · Permanent",
      summary:
        "Engineered full-stack enterprise applications and DevOps tooling at X-FAB using Java, Spring Boot, Angular, TypeScript, SQL, Jenkins, and Grafana.",
      bullets: [
        "Built backend APIs and services with Java, Spring Boot, Spring Framework, Node.js, and SQL.",
        "Developed modern web frontends using Angular, AngularJS, TypeScript, and JavaScript.",
        "Automated delivery and operational visibility with Jenkins pipelines and Grafana dashboards.",
      ],
      tags: [
        "Java",
        "Spring Boot",
        "Spring Framework",
        "Angular",
        "AngularJS",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "SQL",
        "Jenkins",
        "Grafana",
      ],
    },
    {
      role: "Software Engineer (Internship)",
      company: "X-FAB",
      period: "Sep 2021 — Feb 2022 · 6 mos",
      location: "Corbeil-Essonnes, Île-de-France, France",
      summary:
        "Implementing Automated Software Validation Environment.",
      bullets: [
        "Designed and implemented an automated software validation environment using Java and Postman API testing.",
        "Applied Statistical Process Control (SPC) and software validation practices prior to joining permanently.",
      ],
      tags: [
        "Java",
        "Software Validation",
        "Postman API",
        "Statistical Process Control (SPC)",
        "Software Development",
      ],
    },
  ],

  education: [
    {
      degree: "Master's degree, Computer Software Engineering",
      institution: "ISEP - École d'ingénieurs du numérique",
      period: "2020 — 2021",
      details:
        "Graduate engineering program in Paris, France focused on computer software engineering. LinkedIn skills: Java, Communication.",
    },
    {
      degree: "Master of Computer Applications - MCA, Computer Science",
      institution: "Manipal Institute of Technology",
      period: "2018 — 2020",
      details:
        "Postgraduate degree in computer science, algorithms, and enterprise software development. LinkedIn skills: Java, Communication.",
    },
    {
      degree: "BCA - Bachelor of Computer Application, Computer Programming, Specific Applications",
      institution: "Janata Shikshna Samitis J.S.S Shri. Manjunatheshwar B.Ed College, Dharwad",
      period: "2015 — 2018",
      details:
        "Undergraduate foundation in computer programming and application development. LinkedIn skills: Android Development, Firebase, Java, Communication.",
    },
  ],

  certifications: [
    {
      name: "Full Profile & Credentials on LinkedIn",
      issuer: "linkedin.com/in/bharatb427",
      year: "Verified",
      credentialUrl: "https://www.linkedin.com/in/bharatb427/",
    },
  ],

  /**
   * Featured Work & Case Studies (click any card to open the detail sheet).
   */
  projects: [
    {
      id: "automated-validation",
      category: "Quality & Automation",
      year: "2021 — 2022",
      title: "Automated Software Validation Environment",
      tagline:
        "Java-based automated validation suite with Postman API & SPC workflows built at X-FAB (Corbeil-Essonnes).",
      gradient: "linear-gradient(135deg, #0a84ff 0%, #5e5ce6 100%)",
      accent: "#2997ff",
      problem:
        "Manual validation of software builds slows down release cycles and risks regressions in manufacturing software.",
      solution:
        "Implemented an automated software validation environment in Java integrating Postman API checks and Statistical Process Control (SPC) principles.",
      impact: [
        "Replaced manual verification steps with repeatable automated validation runs",
        "Directly led to a permanent Java Developer & Senior Engineer career at X-FAB",
      ],
      stack: ["Java", "Software Validation", "Postman API", "SPC"],
      githubUrl: "https://github.com/BharatB427",
      liveUrl: "",
    },
    {
      id: "fullstack-cicd",
      category: "Enterprise Full-Stack",
      year: "2022 — Present",
      title: "Full-Stack Java, Angular & CI/CD Platform",
      tagline:
        "Production Spring Boot & Angular applications backed by SQL, Jenkins CI/CD, and Grafana monitoring at X-FAB.",
      gradient: "linear-gradient(135deg, #30d158 0%, #0a84ff 100%)",
      accent: "#30d158",
      problem:
        "Industrial software teams require responsive web interfaces paired with dependable Java microservices, automated builds, and clear runtime telemetry.",
      solution:
        "Built full-stack features using Java, Spring Boot, Angular, TypeScript, Node.js, and SQL—automated via Jenkins CI/CD and monitored with Grafana.",
      impact: [
        "Progressed from Engineer Java Developer to Senior Engineer Java Développer",
        "Unified frontend usability, backend reliability, and CI/CD delivery",
      ],
      stack: ["Java", "Spring Boot", "Angular", "TypeScript", "SQL", "Jenkins", "Grafana"],
      githubUrl: "https://github.com/BharatB427",
      liveUrl: "",
    },
    {
      id: "github-showcase",
      category: "Open Source & Personal",
      year: "2026",
      title: "GitHub Repositories & Side Projects",
      tagline:
        "Personal builds, developer tools, and experiments hosted on github.com/BharatB427.",
      gradient: "linear-gradient(135deg, #ff9f0a 0%, #ff375f 100%)",
      accent: "#ff9f0a",
      problem:
        "Showcase personal engineering builds alongside enterprise X-FAB experience in one clean portfolio.",
      solution:
        "Connected directly to github.com/BharatB427 with modular case-study cards that can be updated anytime in js/profile-data.js.",
      impact: [
        "Direct link to GitHub profile @BharatB427",
        "Ready to feature public repositories and live demos",
      ],
      stack: ["Java", "TypeScript", "Node.js", "HTML5", "CSS"],
      githubUrl: "https://github.com/BharatB427",
      liveUrl: "",
    },
  ],

  /**
   * Brief showcase of vibecoded side projects & AI-assisted builds
   */
  vibecoded: {
    eyebrow: "Vibecoded Labs",
    heading: "Rapid AI-assisted builds.",
    subheading: "Quick, high-leverage tools and experiments shipped in brief.",
    items: [
      {
        id: "lab-agent-tollbooth",
        title: "AgentTollbooth",
        tag: "AI Agent Oracle",
        year: "2026",
        summary:
          "Token-optimized FastAPI & MCP micro-data suite for AI agents—LLM JSON repair, prompt guardrail scans, and tech-stack fingerprinting.",
        stack: ["Python", "FastAPI", "MCP"],
        gradient: "linear-gradient(135deg, #0a84ff 0%, #30d158 100%)",
        problem:
          "AI coding agents frequently waste context tokens on broken JSON responses, unvalidated prompts, and repetitive project fingerprinting.",
        solution:
          "Built a compact FastAPI and Model Context Protocol (MCP) utility server exposing deterministic JSON repair, guardrail validation, and stack detection endpoints.",
        impact: [
          "Repairs malformed LLM JSON outputs deterministically without another model call",
          "Provides fast MCP tool endpoints for agent workflows",
        ],
        githubUrl: "https://github.com/BharatB427",
      },
      {
        id: "lab-etf-analyzer",
        title: "ETF Analyzer",
        tag: "Market Automation",
        year: "2026",
        summary:
          "Automated daily analyzer scoring 27 major ETFs across momentum, RSI, and moving averages with morning HTML email scorecards.",
        stack: ["Python", "Multi-Factor", "Automation"],
        gradient: "linear-gradient(135deg, #5e5ce6 0%, #0a84ff 100%)",
        problem:
          "Tracking cross-asset momentum, RSI regimes, and trend signals manually across dozens of ETFs is slow and inconsistent.",
        solution:
          "Automated a scheduled multi-factor scoring pipeline across 27 ETFs that computes technical indicators and dispatches clean HTML scorecards.",
        impact: [
          "Scores 27 major ETFs automatically every market day",
          "Delivers mobile-readable HTML summary scorecards",
        ],
        githubUrl: "https://github.com/BharatB427",
      },
      {
        id: "lab-viral-shorts",
        title: "Viral Shorts Generator",
        tag: "Video Pipeline",
        year: "2026",
        summary:
          "Automated short-form video pipeline pairing Gemini scripts, Edge-TTS narration, word-synced subtitles, and YouTube Data API uploads.",
        stack: ["Python", "Gemini", "Edge-TTS", "FFmpeg"],
        gradient: "linear-gradient(135deg, #ff9f0a 0%, #ff375f 100%)",
        problem:
          "Producing vertical short-form videos end-to-end—script, narration, captions, thumbnails, B-roll, and upload—normally takes hours per clip.",
        solution:
          "Engineered an automated Python + FFmpeg pipeline with Gemini scripting, word-level karaoke ASS captions, custom thumbnails, and GitHub Actions scheduling.",
        impact: [
          "Automates script, voiceover, B-roll, HUD animations, thumbnails, and YouTube upload",
          "Enforces strict zero-reuse topic and media tracking across runs",
        ],
        githubUrl: "https://github.com/BharatB427",
      },
      {
        id: "lab-portfolio",
        title: "Editorial WebGL Portfolio",
        tag: "Web & WebGL",
        year: "2026",
        summary:
          "Zero-build GitHub Pages portfolio featuring editorial typography, WebGL liquid shader, Web Audio micro-SFX, and a ⌘K command palette.",
        stack: ["HTML / CSS", "Vanilla JS", "WebGL", "Web Audio"],
        gradient: "linear-gradient(135deg, #32ade6 0%, #5e5ce6 100%)",
        problem:
          "Static developer portfolios often ship heavy JS frameworks or generic AI templates with sluggish loads and no keyboard ergonomics.",
        solution:
          "Crafted a zero-build static site with custom GLSL shader visuals, synthesized Web Audio feedback, live GitHub telemetry, and automated headless gate checks.",
        impact: [
          "Zero build dependencies—deploys straight to GitHub Pages",
          "Full keyboard Command Palette (⌘K) and ATS-ready print stylesheet",
        ],
        githubUrl: "https://github.com/BharatB427/BharatB427.github.io",
      },
    ],
  },

  /**
   * Filterable Skills Matrix — All 29 LinkedIn Skills
   */
  skills: [
    // Backend & Data
    { name: "Java", category: "Backend & Data", level: "Senior · X-FAB & 3 Degrees" },
    { name: "Spring Boot", category: "Backend & Data", level: "X-FAB · Production" },
    { name: "Spring Framework", category: "Backend & Data", level: "X-FAB · Production" },
    { name: "Node.js", category: "Backend & Data", level: "X-FAB · Engineering" },
    { name: "SQL", category: "Backend & Data", level: "X-FAB · Data & Queries" },
    { name: "Postman API", category: "Backend & Data", level: "X-FAB · API Testing" },

    // Frontend & Mobile
    { name: "TypeScript", category: "Frontend & Mobile", level: "X-FAB · Web Apps" },
    { name: "JavaScript", category: "Frontend & Mobile", level: "X-FAB · 2 Roles" },
    { name: "Angular", category: "Frontend & Mobile", level: "X-FAB · Frontend" },
    { name: "AngularJS", category: "Frontend & Mobile", level: "X-FAB · Legacy & Migration" },
    { name: "HTML5", category: "Frontend & Mobile", level: "Web Standards" },
    { name: "Cascading Style Sheets (CSS)", category: "Frontend & Mobile", level: "UI & Responsive Design" },
    { name: "Android Development", category: "Frontend & Mobile", level: "BCA · Mobile Apps" },
    { name: "Firebase", category: "Frontend & Mobile", level: "BCA · Realtime & Auth" },

    // DevOps & Quality
    { name: "Continuous Integration & Delivery (CI/CD)", category: "DevOps & Quality", level: "Senior Engineer · X-FAB" },
    { name: "Jenkins", category: "DevOps & Quality", level: "X-FAB · Build Pipelines" },
    { name: "Grafana", category: "DevOps & Quality", level: "X-FAB · Observability" },
    { name: "Software Validation", category: "DevOps & Quality", level: "X-FAB · Automation" },
    { name: "Statistical Process Control (SPC)", category: "DevOps & Quality", level: "X-FAB · Manufacturing QA" },

    // Industry Knowledge
    { name: "Full-Stack Development", category: "Engineering", level: "Senior Engineer · X-FAB" },
    { name: "Software Development", category: "Engineering", level: "3 Roles at X-FAB" },

    // Leadership, Interpersonal & Languages
    { name: "Communication", category: "Leadership & Tools", level: "X-FAB & 3 Degrees" },
    { name: "Teamwork", category: "Leadership & Tools", level: "Cross-Functional Agile" },
    { name: "Project Management", category: "Leadership & Tools", level: "Delivery & Planning" },
    { name: "Leadership", category: "Leadership & Tools", level: "Senior Engineering" },
    { name: "Public Speaking", category: "Leadership & Tools", level: "Presentations & Demos" },
    { name: "English", category: "Leadership & Tools", level: "Professional Fluency" },
    { name: "Microsoft Office", category: "Leadership & Tools", level: "Documentation & Specs" },
    { name: "Microsoft PowerPoint", category: "Leadership & Tools", level: "Technical Presentations" },
  ],

  contact: {
    eyebrow: "Let's Connect",
    headline: "Looking for a Senior Java & Full-Stack Engineer in Paris or Hybrid?",
    subheadline:
      "Open to impactful engineering roles and conversations around Java, Spring Boot, Angular, CI/CD, and resilient system design.",
    email: "bharatbahadur97@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/bharatb427/",
    githubUrl: "https://github.com/BharatB427",
  },
};
