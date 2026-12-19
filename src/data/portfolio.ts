// Single source of truth for all portfolio content.
// Everything here comes from the CV (Supun Sulakshana - Resume.pdf) and public GitHub profile.
// To add articles or a Medium profile, fill in `profile.links.medium` and `articles` below —
// the related UI only renders when data exists.

export const profile = {
  name: "Supun Sulakshana",
  shortName: "Supun",
  role: "Senior Mobile Software Engineer",
  roleAccent: "Android Team Lead",
  location: "Mathugama, Sri Lanka",
  email: "supunsulak20@gmail.com",
  cvPath: "/Supun-Sulakshana-Resume.pdf",
  links: {
    github: "https://github.com/99SupunSulakshana",
    linkedin: "https://www.linkedin.com/in/supun-sulakshana99",
    medium: "", // e.g. "https://medium.com/@your-handle"
  },
  tagline:
    "5+ years building and shipping native Android and cross-platform apps — from a 10M+ download banking app to e-government apps used in 180+ countries.",
  taglineSecondary:
    "I own architecture end to end and lead the Android team at Treinetic through code review, mentoring and automated delivery.",
  summary:
    "Senior Mobile Software Engineer specialized in Kotlin, Jetpack Compose, Clean Architecture (MVVM) and Modular Architecture, with a strong focus on UI/UX, app optimization, security and automated testing.",
};

export const metrics = [
  { value: "5+", label: "Years of experience", detail: "Shipping mobile apps since 2021" },
  { value: "11+", label: "Production apps delivered", detail: "Fintech & e-government at Treinetic" },
  { value: "92", label: "Public GitHub repos", detail: "github.com/99SupunSulakshana" },
  { value: "10", label: "Certifications", detail: "Anthropic, Coursera, KodeKloud" },
];

export const philosophy = [
  {
    title: "Hands-on mobile engineering",
    body: "Native Android with Kotlin and Jetpack Compose is my core — Clean Architecture, MVVM, modular codebases, Coroutines & Flow. I also ship and explore cross-platform with Flutter, Kotlin Multiplatform, React Native and Swift.",
  },
  {
    title: "Leadership & delivery",
    body: "I lead the Android team at Treinetic: owning architecture decisions, sprint planning, code review standards, mentoring and knowledge-transfer sessions, plus CI/CD pipelines in Azure DevOps and Play Console releases.",
  },
  {
    title: "Security & scalable architecture",
    body: "Banking and e-government apps demand it: data encryption, R8/ProGuard obfuscation, app hardening and JWT auth — backed by reusable JSON server-driven UI and form-builder frameworks that scale across products.",
  },
  {
    title: "Quality you can measure",
    body: "Stability tracked in Firebase Crashlytics, leaks caught by LeakCanary, startup measured with Macrobenchmark and improved with Baseline Profiles — supported by unit, UI and Compose tests.",
  },
];

export type Experience = {
  title: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    title: "Senior Software Engineer – Android Team Lead",
    company: "Treinetic (Private) Limited",
    location: "Battaramulla, Sri Lanka",
    period: "Mar 2022 – Present",
    current: true,
    highlights: [
      "Led the Android team to deliver 11+ production apps for fintech and e-government clients, available in 180+ countries, owning architecture decisions, sprint planning and end-to-end delivery.",
      "Improved app stability (tracked with Firebase Crashlytics) by introducing unit and UI testing, LeakCanary memory-leak checks and strict code review standards.",
      "Improved app startup performance (measured with Macrobenchmark) by adding Baseline Profiles and optimizing Jetpack Compose UI rendering.",
      "Automated build and release workflows with CI/CD pipelines in Azure DevOps, reducing manual release effort.",
      "Sped up feature delivery across multiple apps by designing reusable JSON server-driven UI and JSON form-builder frameworks, and trained the team through demos and knowledge-transfer sessions.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "MVVM", "Dagger Hilt", "Retrofit", "Firebase", "Azure DevOps", "AWS"],
  },
  {
    title: "Software Engineer Intern",
    company: "Auradot (Private) Limited",
    location: "Colombo, Sri Lanka",
    period: "May 2021 – Nov 2021",
    highlights: [
      "Led mobile app development and maintenance as the main mobile engineer, releasing the Flutter-based iCheck app on Google Play in 180+ countries.",
      "Built an AI attendance system with face recognition by developing the Python and OpenCV machine-learning backend, deployed with Docker on AWS Elastic Beanstalk and S3.",
      "Delivered internal and external project features on time by turning design specifications into code and working closely with stakeholders.",
      "Supported the team and clients through demonstrations, presentations and knowledge-transfer sessions.",
    ],
    stack: ["Flutter", "Python", "OpenCV", "Docker", "AWS S3", "Elastic Beanstalk"],
  },
];

export const education = [
  {
    degree: "BSc (Hons) in Software Engineering — First Class",
    school: "Cardiff Metropolitan University, United Kingdom",
    year: "2022",
  },
  {
    degree: "Higher Diploma in Computing and Software Engineering — Second Upper Class",
    school: "International College of Business and Technology, Sri Lanka",
    year: "2021",
  },
];

export type ProjectCategory = "android" | "cross" | "backend";

export type Project = {
  name: string;
  category: ProjectCategory;
  summary: string;
  role?: string;
  company: string;
  stack: string[];
  highlights: string[];
  links: { playStore?: string; live?: string; github?: string };
  featured?: boolean;
  status?: string;
  caseStudy: { architecture: string; challenges: string[]; outcome: string };
};

export const projectFilters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "android", label: "Native Android" },
  { id: "cross", label: "Cross-Platform / iOS" },
  { id: "backend", label: "Backend / Cloud" },
];

export const projects: Project[] = [
  {
    name: "Commercial Bank of Ethiopia",
    category: "android",
    featured: true,
    company: "Treinetic",
    role: "Contributor",
    summary:
      "Official mobile banking app for the Commercial Bank of Ethiopia, with 10M+ downloads.",
    stack: ["Kotlin", "Java", "MVVM", "Dagger Hilt", "Retrofit"],
    highlights: ["10M+ downloads", "Fund transfers & loans", "Banking-grade app"],
    links: { playStore: "https://play.google.com/store/apps/details?id=com.combanketh.mobilebanking" },
    caseStudy: {
      architecture: "Native Android app built with Kotlin and Java on an MVVM architecture, using Dagger Hilt for dependency injection and Retrofit for REST API networking.",
      challenges: [
        "Real-time account balance and statements",
        "Fund transfers and beneficiary management",
        "Loan services within the mobile banking flow",
      ],
      outcome: "Live on Google Play as the bank's official mobile banking app, with 10M+ downloads.",
    },
  },
  {
    name: "Telesign",
    category: "android",
    featured: true,
    company: "Treinetic",
    summary:
      "Digital signature and e-signature app for individuals and businesses, with national digital ID integration.",
    stack: ["Kotlin", "Jetpack Compose", "MVVM", "Dagger Hilt", "Retrofit", "Firebase"],
    highlights: ["Fayda national digital ID", "Biometric liveness verification", "Multi-party signing"],
    links: { playStore: "https://play.google.com/store/apps/details?id=com.viditure.telesign" },
    caseStudy: {
      architecture: "Jetpack Compose UI on MVVM, with Dagger Hilt for DI, Retrofit for networking and Firebase services.",
      challenges: [
        "Integrating the Fayda national digital ID",
        "Biometric liveness verification during identity checks",
        "Multi-party signing workflows for businesses",
      ],
      outcome: "Published on Google Play for individuals and businesses.",
    },
  },
  {
    name: "Unified MESOB",
    category: "android",
    featured: true,
    company: "Treinetic",
    summary:
      "E-government platform bringing multiple government services into one app, with secure digital payments and digital signatures.",
    stack: ["Kotlin", "Java", "Firebase", "Dagger Hilt", "FastAPI", "AWS"],
    highlights: ["10K+ downloads", "Secure digital payments", "Digital signatures"],
    links: { playStore: "https://play.google.com/store/apps/details?id=com.viditure.unifiedmesob" },
    caseStudy: {
      architecture: "Native Android app (Kotlin/Java) with Dagger Hilt, Firebase, and a FastAPI backend hosted on AWS.",
      challenges: [
        "Consolidating multiple government services into a single app",
        "Secure digital payments",
        "Digital signature flows",
      ],
      outcome: "Live on Google Play with 10K+ downloads.",
    },
  },
  {
    name: "Unite.et",
    category: "android",
    featured: true,
    company: "Treinetic",
    summary:
      "Diaspora banking platform built with the National Bank of Ethiopia, letting Non-Resident Ethiopians open foreign currency accounts and manage investments across multiple banks remotely.",
    stack: ["Kotlin", "Jetpack Compose", "MVVM", "Dagger Hilt", "Retrofit", "Firebase"],
    highlights: ["National Bank of Ethiopia", "Multi-bank accounts", "Remote onboarding"],
    links: { playStore: "https://play.google.com/store/apps/details?id=com.viditure.uniteet" },
    caseStudy: {
      architecture: "Jetpack Compose + MVVM with Dagger Hilt, Retrofit and Firebase.",
      challenges: [
        "Remote foreign-currency account opening for Non-Resident Ethiopians",
        "Managing investments across multiple Ethiopian banks in one app",
      ],
      outcome: "Published on Google Play in partnership with the National Bank of Ethiopia.",
    },
  },
  {
    name: "Weleta",
    category: "android",
    company: "Treinetic",
    role: "Led development",
    summary: "Document signing and authentication app for individuals and businesses.",
    stack: ["Kotlin", "Jetpack Compose", "MVVM", "Dagger Hilt", "Retrofit", "Firebase", "AWS"],
    highlights: ["Led development", "180+ countries", "Document authentication"],
    links: { playStore: "https://play.google.com/store/apps/details?id=com.viditure.weleta" },
    caseStudy: {
      architecture: "Jetpack Compose + MVVM with Dagger Hilt, Retrofit, Firebase and AWS.",
      challenges: ["Document signing for individuals and businesses", "Document authentication"],
      outcome: "Released on Google Play in 180+ countries.",
    },
  },
  {
    name: "Digital Invia",
    category: "android",
    company: "Treinetic",
    role: "Led development",
    summary: "The Ethiopian passport and origin ID request app.",
    stack: ["Kotlin", "Java", "Firebase", "Dagger Hilt", "FastAPI", "AWS"],
    highlights: ["Led development", "39K+ users", "180+ countries"],
    links: { playStore: "https://play.google.com/store/apps/details?id=com.viditure.invia.app" },
    caseStudy: {
      architecture: "Native Android (Kotlin/Java) with Dagger Hilt and Firebase, backed by a FastAPI service on AWS.",
      challenges: ["Passport and origin ID request flows for a government service"],
      outcome: "Serving 39K+ users in 180+ countries.",
    },
  },
  {
    name: "Digital MOFA",
    category: "android",
    company: "Treinetic",
    role: "Led development",
    summary: "The Ethiopian government's document certification app.",
    stack: ["Kotlin", "Java", "Firebase", "Dagger Hilt", "FastAPI", "AWS"],
    highlights: ["Led development", "10K+ users", "180+ countries"],
    links: { playStore: "https://play.google.com/store/apps/details?id=com.viditure.mofa" },
    caseStudy: {
      architecture: "Native Android (Kotlin/Java) with Dagger Hilt and Firebase, backed by a FastAPI service on AWS.",
      challenges: ["Government document certification delivered through mobile"],
      outcome: "Serving 10K+ users in 180+ countries.",
    },
  },
  {
    name: "NEXO",
    category: "android",
    company: "Treinetic",
    role: "Led development",
    summary:
      "Employee performance and asset management app for companies.",
    stack: ["Kotlin", "Jetpack Compose", "MVVM", "Dagger Hilt", "Retrofit", "Firebase"],
    highlights: ["Led development", "Role-based access", "Asset lifecycle tracking"],
    links: { playStore: "https://play.google.com/store/apps/details?id=com.treinetic.nexo_android_core" },
    caseStudy: {
      architecture: "Jetpack Compose + MVVM with Dagger Hilt, Retrofit and Firebase.",
      challenges: [
        "Automated performance reviews",
        "Asset tracking from allocation to disposal",
        "Automated notifications and role-based access",
      ],
      outcome: "Published on Google Play.",
    },
  },
  {
    name: "XORA",
    category: "android",
    company: "Treinetic",
    role: "Led development",
    summary:
      "Employee performance management app for monthly evaluations, task tracking and performance insights.",
    stack: ["Kotlin", "Jetpack Compose", "MVVM", "Dagger Hilt", "Retrofit", "Firebase"],
    highlights: ["Led development", "Performance insights", "Real-time reminders"],
    links: { playStore: "https://play.google.com/store/apps/details?id=com.treinetic.xora" },
    caseStudy: {
      architecture: "Jetpack Compose + MVVM with Dagger Hilt, Retrofit and Firebase.",
      challenges: [
        "Monthly evaluations and task tracking",
        "Real-time reminders for employees and reporting managers",
      ],
      outcome: "Published on Google Play.",
    },
  },
  {
    name: "Gurulugomi",
    category: "android",
    company: "Treinetic",
    summary: "eBook store app serving 100K+ users.",
    stack: ["Kotlin", "Java", "Firebase", "Dagger Hilt", "FastAPI", "AWS"],
    highlights: ["100K+ users", "eBook store"],
    links: { playStore: "https://play.google.com/store/apps/details?id=com.treinetic.whiteshark" },
    caseStudy: {
      architecture: "Native Android (Kotlin/Java) with Dagger Hilt and Firebase, backed by FastAPI on AWS.",
      challenges: ["eBook store experience for a large reader base"],
      outcome: "Serving 100K+ users.",
    },
  },
  {
    name: "Poth",
    category: "android",
    company: "Treinetic",
    summary: "eBook store app.",
    stack: ["Kotlin", "Java", "Firebase", "Dagger Hilt", "FastAPI", "AWS"],
    highlights: ["eBook store", "Google Play"],
    links: { playStore: "https://play.google.com/store/apps/details?id=com.treinetic.poth" },
    caseStudy: {
      architecture: "Native Android (Kotlin/Java) with Dagger Hilt and Firebase, backed by FastAPI on AWS.",
      challenges: ["eBook store experience"],
      outcome: "Published on Google Play.",
    },
  },
  {
    name: "Digital CAR",
    category: "android",
    company: "Treinetic",
    status: "In development",
    summary: "Native Android app currently in development.",
    stack: ["Kotlin", "Jetpack Compose", "Dagger Hilt", "Retrofit"],
    highlights: ["Ongoing", "Jetpack Compose"],
    links: {},
    caseStudy: {
      architecture: "Native Android with Jetpack Compose, Dagger Hilt and Retrofit.",
      challenges: ["Currently in active development."],
      outcome: "Ongoing.",
    },
  },
  {
    name: "iCheck",
    category: "cross",
    featured: true,
    company: "Auradot",
    role: "Led development",
    summary: "AI-based attendance checking app, built cross-platform with Flutter.",
    stack: ["Flutter", "Dart"],
    highlights: ["Led development", "Face recognition", "180+ countries"],
    links: { playStore: "https://play.google.com/store/apps/details?id=com.aura.icheckapp" },
    caseStudy: {
      architecture: "Cross-platform Flutter client talking to a Python/OpenCV face-recognition backend deployed with Docker on AWS.",
      challenges: [
        "Main mobile engineer responsible for development and maintenance",
        "Integrating AI face-recognition attendance into the mobile flow",
      ],
      outcome: "Released on Google Play in 180+ countries.",
    },
  },
  {
    name: "iCheck Backend",
    category: "backend",
    company: "Auradot",
    role: "Contributor",
    summary: "Backend and facial-recognition AI module powering the iCheck attendance system.",
    stack: ["Python", "Machine Learning", "OpenCV", "Docker", "AWS S3", "Elastic Beanstalk"],
    highlights: ["Face recognition", "Dockerized", "AWS deployment"],
    links: {},
    caseStudy: {
      architecture: "Python machine-learning service using OpenCV, containerized with Docker and deployed on AWS Elastic Beanstalk with S3 storage.",
      challenges: ["Building the facial-recognition AI module", "Containerized cloud deployment"],
      outcome: "Powers the AI attendance system behind the iCheck app.",
    },
  },
  {
    name: "Smaboo",
    category: "backend",
    company: "Treinetic",
    summary: "Full-stack restaurant appointment management web platform.",
    stack: ["Laravel"],
    highlights: ["Full-stack", "Web platform"],
    links: { live: "https://smaboo.com" },
    caseStudy: {
      architecture: "Full-stack Laravel web application.",
      challenges: ["Restaurant appointment management"],
      outcome: "Live at smaboo.com.",
    },
  },
  {
    name: "Auradocs",
    category: "backend",
    company: "Auradot",
    summary: "Document management web platform.",
    stack: ["Java", "jQuery", "HTML", "CSS", "Bootstrap"],
    highlights: ["Document management", "Web platform"],
    links: { live: "https://auradot.auradocs.com" },
    caseStudy: {
      architecture: "Java web platform with a jQuery/Bootstrap front end.",
      challenges: ["Document management for teams"],
      outcome: "Live web platform.",
    },
  },
];

export const skills: { category: string; icon: string; items: string[] }[] = [
  {
    category: "Mobile & Android",
    icon: "android",
    items: [
      "Kotlin", "Java", "Android SDK", "Jetpack Compose", "XML Views", "Coroutines & Flow",
      "Dagger Hilt", "Koin", "Room", "Retrofit", "Firebase", "Google Play Console",
    ],
  },
  {
    category: "Cross-Platform & iOS",
    icon: "layers",
    items: ["Kotlin Multiplatform (KMP)", "Flutter", "Dart", "Riverpod", "Provider", "React Native", "iOS", "Swift"],
  },
  {
    category: "Cloud & DevOps",
    icon: "cloud",
    items: [
      "Azure DevOps", "GitHub Actions", "Automated Pipelines", "Gradle", "Git", "GitHub", "Bitbucket",
      "Docker", "AWS S3", "AWS Elastic Beanstalk", "Spring Boot",
    ],
  },
  {
    category: "Security & Architecture",
    icon: "shield",
    items: [
      "Clean Architecture", "MVVM", "Modular Architecture", "JSON Server-Driven UI", "RESTful APIs",
      "Data Encryption", "R8 / ProGuard Obfuscation", "App Hardening", "JWT Authentication",
      "Data Structures & Algorithms", "OOP",
    ],
  },
  {
    category: "Testing & Performance",
    icon: "gauge",
    items: [
      "JUnit", "Mockito", "MockK", "Robolectric", "Espresso", "UI Automator", "Compose UI Testing",
      "Flutter Test", "Firebase Test Lab", "LeakCanary", "Android Studio Profiler", "Macrobenchmark",
      "Baseline Profiles", "Firebase Performance", "Firebase Crashlytics",
    ],
  },
  {
    category: "AI-Assisted Workflows & Tooling",
    icon: "spark",
    items: [
      "Claude Code", "Anthropic Claude", "Claude Skills", "GitHub Copilot", "OpenAI Codex",
      "Google Antigravity", "Prompt Engineering", "AI Fluency",
    ],
  },
  {
    category: "Leadership & Process",
    icon: "users",
    items: [
      "Team Leadership", "Code Review", "Mentoring", "Cross-functional Collaboration", "Agile / Scrum",
      "JIRA", "Technical Documentation", "Knowledge Transfer",
    ],
  },
];

export const certifications = [
  { name: "AI Capabilities and Limitations", issuer: "Anthropic", date: "Sep 2026", tag: "AI" },
  { name: "AI Fluency: Framework & Foundations", issuer: "Anthropic", date: "Aug 2026", tag: "AI" },
  { name: "Claude Code 101", issuer: "Anthropic", date: "Jun 2026", tag: "AI" },
  { name: "Claude 101", issuer: "Anthropic", date: "Jun 2026", tag: "AI" },
  { name: "Google Prompting Essentials", issuer: "Coursera", date: "Dec 2025", tag: "Prompting" },
  { name: "Speed Up Data Analysis and Presentation Building", issuer: "Coursera", date: "Dec 2025", tag: "Prompting" },
  { name: "Use AI as a Creative or Expert Partner", issuer: "Coursera", date: "Dec 2025", tag: "Prompting" },
  { name: "Design Prompts for Everyday Work Tasks", issuer: "Coursera", date: "Nov 2025", tag: "Prompting" },
  { name: "Kubernetes and Cloud-Native Associate (KCNA)", issuer: "KodeKloud", date: "Feb 2025", tag: "Cloud" },
  { name: "AWS S3 Certificate", issuer: "Coursera", date: "Sep 2023", tag: "Cloud" },
];

// Add your Medium / technical articles here; the section appears automatically when non-empty.
export const articles: { title: string; url: string; date: string; summary: string; tags: string[] }[] = [];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: articles.length ? "Articles" : "Certifications" },
  { href: "#contact", label: "Contact" },
];
