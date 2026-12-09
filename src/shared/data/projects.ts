export interface ProjectLink {
  /** 1–40 chars, unique within entry */
  label: string;
  /** Absolute URL */
  url: string;
}

export interface ProjectImage {
  /** Path relative to public/ */
  src: string;
  /** 1–125 chars */
  alt: string;
}

export interface DemoCredentialGroup {
  /** e.g. "Patient Portal" */
  portalLabel: string;
  portalLinkLabel: string;
  email: string;
  password: string;
}

export interface ProjectEntry {
  /** Unique identifier */
  id: string;
  /** 1–120 chars */
  title: string;
  /** 1–600 chars */
  description: string;
  /** Exactly one tag value */
  tag: string;
  /** 1–15 items */
  technologies: string[];
  /** 0–5 links */
  links?: ProjectLink[];
  /** 0–6 images */
  images?: ProjectImage[];
  demoCredentials?: DemoCredentialGroup[];
}

export const projects: ProjectEntry[] = [
  {
    id: "pleks",
    title: "Pleks",
    description:
      "A mobile-first PWA closing the loop between physical therapy clinic visits and home recovery. Pleks gives patients real-time form feedback on home exercises, gives therapists a live view of how recovery is actually going between sessions, and auto-drafts PT Notes from clinic audio so therapists spend time on patients instead of paperwork.",
    tag: "Health Tech",
    technologies: [
      "PWA",
      "Computer Vision",
      "Mobile-First",
      "React",
      "TypeScript",
      "Cloudflare Pages",
    ],
    links: [
      { label: "Live Patient Portal", url: "https://pleks.pages.dev/" },
      { label: "Live Therapist Portal", url: "https://pleks.pages.dev/therapist" },
    ],
    images: [
      {
        src: "/img/project images/Pleks/Pleks.jpeg",
        alt: "Pleks patient home screen in Cebuano with a quick pain check-in slider and upcoming appointments",
      },
    ],
    demoCredentials: [
      {
        portalLabel: "Patient Portal",
        portalLinkLabel: "Live Patient Portal",
        email: "patient1@pleks.app",
        password: "12345",
      },
      {
        portalLabel: "Therapist Portal",
        portalLinkLabel: "Live Therapist Portal",
        email: "therapist1@pleks.app",
        password: "12345",
      },
    ],
  },
  {
    id: "high-concurrency-event-platform",
    title: "High-Concurrency Event Platform",
    description:
      "Built at Eulap. Event platform that sustained 10,000 concurrent users in k6 load tests by pairing Aurora Serverless v2 with RDS Proxy, moving non-blocking work to SQS, and caching availability reads in ElastiCache. Full stack defined in AWS CDK, with Amazon Textract as a fallback for failing partner APIs.",
    tag: "Client Work",
    technologies: ["AWS CDK", "Lambda", "Aurora Serverless v2", "RDS Proxy", "SQS", "ElastiCache", "k6"],
  },
  {
    id: "federated-intrusion-detection",
    title: "Federated Intrusion Detection on Extreme-Edge Microcontrollers",
    description:
      "Undergraduate thesis: a hybrid pipeline of TESPAR time-domain features, an INT8-quantized CNN, and FedAvg federated learning that runs on-device inference on ESP32 microcontrollers to detect forest intrusion audio.",
    tag: "Data, Machine Learning, and AI",
    technologies: ["Python", "Machine Learning", "ESP32", "SageMaker", "Federated Learning"],
    links: [
      { label: "GitHub", url: "https://github.com/JanDexter/forest-intrusion-detection-esp32" },
    ],
  },
  {
    id: "dengue-warning",
    title: "Dengue Early Warning Predictor",
    description:
      "Predicts weekly dengue cases per province using a LightGBM model trained on historical cases and weather data, then publishes 8-week forecasts with confidence intervals in a Nuxt 3 dashboard.",
    tag: "Data, Machine Learning, and AI",
    technologies: ["Python", "LightGBM", "ETL", "NASA POWER", "Time Series", "Nuxt 3", "Chart.js"],
    links: [
      { label: "Live Site", url: "https://dengue-warning-region12-philippines.vercel.app" },
    ],
    images: [
      {
        src: "/img/project images/denguewarning/Screenshot (9333).png",
        alt: "Dengue Early Warning Predictor dashboard",
      },
    ],
  },
  {
    id: "mapping-academic-dishonesty",
    title: "Mapping Academic Dishonesty",
    description:
      "Interactive Streamlit data analytics project for exploring and visualizing academic dishonesty patterns and related data.",
    tag: "Data, Machine Learning, and AI",
    technologies: ["Streamlit", "Python", "Data Visualization"],
    links: [
      { label: "Live Site", url: "https://mappingacademicdishonesty.streamlit.app" },
    ],
    images: [
      {
        src: "/img/project images/Mapping/Screenshot (9314).png",
        alt: "Mapping Academic Dishonesty analytics dashboard",
      },
    ],
  },
  {
    id: "qcsp-lms",
    title: "QCSP Learning Management System",
    description:
      "Learning management system for the Quantum Computing Society of the Philippines Lecture Series. I led 10 developers to build, audit, and test it for about 100 users, with role-based access control, input sanitization, automated penetration tests, and load simulations.",
    tag: "Client Work",
    technologies: ["LMS", "RBAC", "Security Testing", "Web"],
    links: [
      { label: "Live Site", url: "https://learn.qcsp.ph" },
    ],
    images: [
      {
        src: "/img/project images/QCSP LMS/Screenshot (9318).png",
        alt: "QCSP Learning Management System interface",
      },
    ],
  },
  {
    id: "decus",
    title: "Decus",
    description:
      "Gamified microcredential platform built with Flutter and the Sui ecosystem, architected for scalable badge issuance and on-chain verification. 2nd place, Sui Builders Program.",
    tag: "Personal Project",
    technologies: ["Flutter", "Sui", "Web3"],
    links: [
      { label: "GitHub", url: "https://github.com/JanDexter/Decus" },
    ],
    images: [
      {
        src: "/img/project images/decus/fe56e0d0-f11e-4aab-a899-531d2f4d7d3b.jfif",
        alt: "Decus microcredential platform",
      },
    ],
  },
  {
    id: "samahan-sysdev",
    title: "SAMAHAN SYSDEV Website",
    description:
      "Official website for SAMAHAN Systems Development. Designed end-to-end UI/UX design.",
    tag: "Client Work",
    technologies: ["Figma", "UI/UX"],
    links: [
      { label: "Live Site", url: "https://samahan.addu.edu.ph/sysdev" },
    ],
    images: [
      {
        src: "/img/project images/sysdev/Screenshot (9317).png",
        alt: "SAMAHAN SYSDEV website design",
      },
    ],
  },
  {
    id: "access-archive",
    title: "ACCESS Academic Archive",
    description:
      "Academic archive website for ACCESS (Ateneo Circle of Computer Enthusiasts for Study and Success).",
    tag: "Client Work",
    technologies: ["Web", "Archive", "Academic", "AWS"],
    images: [
      {
        src: "/img/project images/access/Frame 14.png",
        alt: "ACCESS Academic Archive interface",
      },
    ],
  },
  {
    id: "papyr",
    title: "Papyr",
    description:
      "Desktop app in Rust for researchers that combines note-taking, citation management, and a LaTeX editor, with real-time collaboration, bidirectional reference lookup, and optional local or cloud AI summaries. Multi-threaded background workers keep large LaTeX documents fast.",
    tag: "Personal Project",
    technologies: ["Rust", "WebSockets", "LaTeX", "AI", "In Progress"],
    links: [
      { label: "Live Site", url: "https://papyr.jandexter.me" },
      { label: "GitHub", url: "https://github.com/JanDexter/papyr/" },
    ],
    images: [
      {
        src: "/img/project images/Papyr/latex-editor.png",
        alt: "Papyr desktop application for researchers",
      },
    ],
  },
  {
    id: "autotech-redesign",
    title: "AutoTech Redesign",
    description:
      "Complete UI/UX redesign of an automotive platform, focusing on modern aesthetics and improved user experience.",
    tag: "UI/UX",
    technologies: ["Figma", "UI Design", "UX Research"],
    links: [
      {
        label: "Figma Prototype",
        url: "https://www.figma.com/design/h8LNYZGNU4dioTohQEZDjn/AutoTech?node-id=1-236&t=xKg6DCoIliRVbqgb-1",
      },
    ],
    images: [
      {
        src: "/img/project images/AutoTech/AutoTech Dashboard.png",
        alt: "AutoTech redesigned dashboard",
      },
    ],
  },
  {
    id: "co-z",
    title: "Co-Z",
    description:
      "Design system and user interface for a collaborative workspace platform, emphasizing intuitive navigation and modern design patterns.",
    tag: "UI/UX",
    technologies: ["Figma", "UI Design", "Design Systems"],
    links: [
      {
        label: "Figma Prototype",
        url: "https://www.figma.com/design/l4y9AdatUEuo3qbfOlxMen/Co-Z-Design?node-id=298-6839&t=jElQTgqorfPwk48s-1",
      },
    ],
    images: [
      {
        src: "/img/project images/Co-Workspace and Study Hub Reservation System/Screenshot (8921).png",
        alt: "Co-Z collaborative workspace design",
      },
    ],
  },
  {
    id: "pg-rebrand",
    title: "P&G Rebrand and Redesign",
    description:
      "Comprehensive rebranding and redesign project featuring modern visual identity and enhanced user experience. This is a project for my Event-Driven Programming class.",
    tag: "UI/UX",
    technologies: ["Figma", "Branding", "UI Design"],
    links: [
      {
        label: "Figma Prototype",
        url: "https://www.figma.com/design/wZJiMcNDfI7XAlp1qXxvqH/PG?node-id=161-328&t=Dy37BZO3qyrsYG8n-1",
      },
    ],
    images: [
      {
        src: "/img/project images/PG/PG-HOME-hero.png",
        alt: "P&G rebrand homepage design",
      },
    ],
  },
  {
    id: "demilked-redesign",
    title: "DeMilked Website Redesign",
    description:
      "High-fidelity Figma redesign focused on improved visual hierarchy, cleaner layouts, and intuitive flow.",
    tag: "UI/UX",
    technologies: ["Figma", "Branding"],
    images: [
      {
        src: "/img/project images/demilked/Desktop - 1.png",
        alt: "DeMilked website redesign",
      },
    ],
  },
  {
    id: "co-workspace-reservation",
    title: "Co-Workspace and Study Hub Reservation System",
    description:
      "Custom reservation platform for a co-working space client with payment gateway, Google sign-in, MFA, analytics, Wi-Fi credential issuance, and admin dashboards. Deployed on GCP e2-micro and built to handle concurrent bookings.",
    tag: "Client Work",
    technologies: ["Laravel", "Vue", "MySQL", "Tailwind", "GCP"],
    images: [
      {
        src: "/img/project images/Co-Workspace and Study Hub Reservation System/Screenshot (8752).png",
        alt: "Co-Workspace reservation system dashboard",
      },
    ],
  },
  {
    id: "univents",
    title: "UniVents",
    description:
      "All-in-one university events platform with attendance tracking, event registration, and an integrated attendance system deployed on the university's own server infrastructure.",
    tag: "Client Work",
    technologies: ["Flutter", "Multiplatform", "Full-Stack", "Server"],
    images: [
      {
        src: "/img/project images/UniVents/Screenshot (9094).png",
        alt: "UniVents university events platform",
      },
    ],
  },
  {
    id: "tina-wellness",
    title: "Tina's Wellness Service Web App",
    description:
      "Client-facing web application for an aesthetics and wellness service, featuring appointment booking and management tools.",
    tag: "Client Work",
    technologies: ["Full-Stack", "Web", "Next.js", "AWS"],
    images: [
      {
        src: "/img/project images/tinaaesthetics/Screenshot (9319).png",
        alt: "Tina's Wellness Service booking interface",
      },
    ],
  },
  {
    id: "istorya",
    title: "istorya",
    description:
      "A local-first AI chatbot powered by open-source LLMs that runs entirely on-device for full privacy. Currently in development.",
    tag: "Data, Machine Learning, and AI",
    technologies: ["Flutter", "LLMs"],
    images: [
      {
        src: "/img/project images/istorya/85760453-3f0c-46bb-b51d-ea6c14a6aed8.jfif",
        alt: "istorya AI chatbot interface",
      },
    ],
  },
  {
    id: "week0",
    title: "Week0 Weekly Schedule Designer",
    description:
      "Transforms calendar data into aesthetic, high-resolution wallpapers and exports layouts that reflow across devices.",
    tag: "Personal Project",
    technologies: ["React", "Tailwind CSS", "HTML5 Canvas"],
    links: [
      { label: "Live Site", url: "https://week0-design.vercel.app" },
    ],
    images: [
      {
        src: "/img/project images/Week0/Screenshot 2025-12-08 220717.png",
        alt: "Week0 schedule designer interface",
      },
    ],
  },
  {
    id: "odoo-hotel",
    title: "Odoo Hotel Addon",
    description:
      "Developed an Odoo module covering reservations, billing, inventory, and customer success workflows with custom dashboards.",
    tag: "Open Source",
    technologies: ["Python", "Odoo", "PostgreSQL"],
    links: [
      { label: "GitHub", url: "https://github.com/JanDexter/Odoo-hotel-addon" },
    ],
  },
  {
    id: "odoo-invoice-extractor",
    title: "Odoo AI Invoice Extractor",
    description:
      "Odoo ERP module that uses AI to automatically extract and populate invoice data from uploaded documents.",
    tag: "Automation",
    technologies: ["Python", "Odoo", "PostgreSQL"],
  },
  {
    id: "auto-invoice-generator",
    title: "Automatic Invoice Generator",
    description:
      "Automated invoice creation and email dispatch for tournaments using Google Workspace automations.",
    tag: "Automation",
    technologies: ["Apps Script", "Gmail API", "Next.js"],
  },
];
