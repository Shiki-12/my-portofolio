export interface WebsiteLink {
  label: string;
  url: string;
  icon?: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  ready?: boolean;
}

export interface DashboardCard {
  title: string;
  artist: string;
  src: string;
  tags: string[];
  likes: number;
  ready: boolean;
}

export interface GalleryExtra {
  title: string;
  artist?: string;
  src: string;
}

export interface HeroSlide {
  badge: string;
  title: string;
  role: string;
  desc: string;
  ctaLabel: string;
  ctaTarget: string;
}

export interface QuickSearchItem {
  label: string;
  query: string;
  bg: string;
  darkText: boolean;
  border?: boolean;
}

export interface InfoBoxItem {
  label: string;
  value: string;
}

export interface SkillGroup {
  track: string;
  category: string;
  subtitle: string;
  sizeClass: string;
  accent: string;
  items: { name: string; icon: string }[];
}

export interface RepoItem {
  name: string;
  description: string | null;
  preferFallbackDescription?: boolean;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  html_url: string;
  homepage?: string | null;
  fork: boolean;
  techTags?: string[];
  screenshot?: string;
}

export interface JourneyItem {
  period: string;
  title: string;
  subtitle: string;
  description: string;
  isPlaceholder: boolean;
}

export type CertificateGroup = "Red Hat" | "ADINUSA" | "Dicoding" | "Others";
export type CertificateFilterGroup = "ALL" | CertificateGroup;

export interface CertificateItem {
  id: string;
  group: CertificateGroup;
  title: string;
  issuer: string;
  file: string;
  pages?: string[];
  fileType: "image";
  tags: string[];
  credentialId?: string;
  credentialUrl?: string;
  credentialLabel?: string;
}

export const CERTIFICATE_GROUPS: { id: CertificateGroup; label: string; tagline: string }[] = [
  { id: "Red Hat", label: "Red Hat", tagline: "Red Hat Academy & Enterprise Linux Credentials" },
  { id: "ADINUSA", label: "ADINUSA", tagline: "DevOps, Automation & Observability Certificates" },
  { id: "Dicoding", label: "Dicoding", tagline: "DevOps & Linux System Administration Tracks" },
  { id: "Others", label: "Others", tagline: "Hackathons, National Competitions & STEM Programs" },
];

export const CERTIFICATE_ALL_TAGLINE =
  "Featured highlights across Red Hat, ADINUSA & Dicoding — pick a track to filter";

export const CERTIFICATES: CertificateItem[] = [
  // Group 1: Red Hat (05)
  {
    id: "rh-do188",
    group: "Red Hat",
    title: "Red Hat OpenShift Development I: Introduction to Containers with Podman (DO188)",
    issuer: "Red Hat Academy",
    file: "/assets/img/certificate/red-hat-openshift-development-i-introduction-to-con.5.png",
    fileType: "image",
    credentialUrl: "https://www.credly.com/badges/c75ce706-c65d-4f95-b9dc-cbd373d39627/public_url",
    credentialLabel: "Verify on Credly",
    tags: ["OpenShift", "Podman", "Containers"],
  },
  {
    id: "rh-rh124",
    group: "Red Hat",
    title: "Red Hat System Administration I (RH124 - RHA) — Ver. 10",
    issuer: "Red Hat Academy",
    file: "/assets/img/certificate/red-hat-system-administration-i-rh124-rha-ver-10.png",
    fileType: "image",
    credentialUrl: "https://www.credly.com/badges/c51d2033-d5f9-4a4b-9123-30ff193fc025/public_url",
    credentialLabel: "Verify on Credly",
    tags: ["RHEL 10", "Linux", "SysAdmin"],
  },
  {
    id: "rh-rh134",
    group: "Red Hat",
    title: "Red Hat System Administration II (RH134 - RHA) — Ver. 10",
    issuer: "Red Hat Academy",
    file: "/assets/img/certificate/red-hat-system-administration-ii-rh134-rha-ver-10.png",
    fileType: "image",
    credentialUrl: "https://www.credly.com/badges/55b975ab-01e7-48be-bc2f-ea8ba47842b9/public_url",
    credentialLabel: "Verify on Credly",
    tags: ["RHEL 10", "Linux", "SysAdmin"],
  },
  {
    id: "rh-do180",
    group: "Red Hat",
    title: "Red Hat OpenShift Administration I: Operating a Production Cluster (DO180)",
    issuer: "Red Hat Academy",
    file: "/assets/img/certificate/red-hat-openshift-administration-i-operating-a-prod.7.png",
    fileType: "image",
    credentialUrl: "https://www.credly.com/badges/26651ea5-5b18-49e3-8f20-59d6580f1d30/public_url",
    credentialLabel: "Verify on Credly",
    tags: ["OpenShift", "Kubernetes", "Cluster Ops"],
  },
  {
    id: "rh-rh294",
    group: "Red Hat",
    title: "Red Hat Enterprise Linux Automation with Ansible (RH294)",
    issuer: "Red Hat Academy",
    file: "/assets/img/certificate/red-hat-enterprise-linux-automation-with-ansible-rh.2.png",
    fileType: "image",
    credentialUrl: "https://www.credly.com/badges/a9e0f43c-2437-4693-a72e-54d3e6a6248b/public_url",
    credentialLabel: "Verify on Credly",
    tags: ["Ansible", "Automation", "RHEL"],
  },

  // Group 2: ADINUSA (02)
  {
    id: "adinusa-ansible",
    group: "ADINUSA",
    title: "Automation with Ansible",
    issuer: "ADINUSA",
    file: "/assets/img/certificate/certificate_adinusa_automation_ansible.png",
    fileType: "image",
    credentialUrl: "https://adinusa.id/course/publisher/show/88577875-11f0-4748-b827-0e2f3eaee070",
    credentialLabel: "Verify on ADINUSA",
    tags: ["Ansible", "Automation", "DevOps"],
  },
  {
    id: "adinusa-monitoring",
    group: "ADINUSA",
    title: "DevOps Fundamental: Monitoring & Logging",
    issuer: "ADINUSA",
    file: "/assets/img/certificate/certificate_adinusa_devops_fundamental_monitoring_logging.png",
    fileType: "image",
    credentialUrl: "https://adinusa.id/course/publisher/show/9442f100-66ed-4cb2-b635-97337564ee5b",
    credentialLabel: "Verify on ADINUSA",
    tags: ["Monitoring", "Logging", "DevOps"],
  },

  // Group 3: Dicoding (02) — multi-page WebP slides (no PDF download)
  {
    id: "dicoding-devops",
    group: "Dicoding",
    title: "Belajar Dasar-Dasar DevOps",
    issuer: "Dicoding Indonesia",
    file: "/assets/img/certificate/dicoding-devops-p1.webp",
    pages: [
      "/assets/img/certificate/dicoding-devops-p1.webp",
      "/assets/img/certificate/dicoding-devops-p2.webp",
    ],
    fileType: "image",
    credentialId: "07Z6Q7KYMZQR",
    credentialUrl: "https://www.dicoding.com/certificates/07Z6Q7KYMZQR",
    credentialLabel: "Verify on Dicoding",
    tags: ["DevOps", "CI/CD", "Cloud"],
  },
  {
    id: "dicoding-linux",
    group: "Dicoding",
    title: "Menjadi Linux System Administrator",
    issuer: "Dicoding Indonesia",
    file: "/assets/img/certificate/dicoding-linux-p1.webp",
    pages: [
      "/assets/img/certificate/dicoding-linux-p1.webp",
      "/assets/img/certificate/dicoding-linux-p2.webp",
    ],
    fileType: "image",
    credentialId: "NVP7WNYDRZR0",
    credentialUrl: "https://www.dicoding.com/certificates/NVP7WNYDRZR0",
    credentialLabel: "Verify on Dicoding",
    tags: ["Linux", "Shell Scripting", "SysAdmin"],
  },

  // Group 4: Others (03)
  {
    id: "others-clevio",
    group: "Others",
    title: "Lomba Cipta Game 2026 Nasional — Game Development & AI",
    issuer: "Clevio Innovator Camp",
    file: "/assets/img/certificate/clevio_certificate.jpeg",
    fileType: "image",
    credentialId: "047/CIC-LCGN/V/2026",
    tags: ["Game Dev", "AI", "National"],
  },
  {
    id: "others-ja-raise",
    group: "Others",
    title: "JA RAISE: Robotics & Artificial Intelligence in STEM Education (30 Hours)",
    issuer: "JA RAISE",
    file: "/assets/img/certificate/ja_raise_certificate.jpeg",
    fileType: "image",
    credentialId: "050/PJI-JKT/CERT-XII/25",
    tags: ["Robotics", "AI", "STEM"],
  },
  {
    id: "others-garuda-hacks",
    group: "Others",
    title: "Garuda Hacks 7.0 — Certificate of Participation",
    issuer: "Garuda Hacks",
    file: "/assets/img/certificate/garuda-hacks-7.webp",
    fileType: "image",
    tags: ["Hackathon", "Innovation", "Teamwork"],
  },
];

export const PORTFOLIO_DATA = {
  profile: {
    name: "Fatar Gaza",
    role: "Frontend Developer & DevOps",
    description: "Wanting to be a skilled programmer, but reluctant to code.",
    tagline: "The supremacy of 2D characters and clean code.",
    status: "Student, XII SIJA 2",
    email: "fatargaza21@gmail.com",
    cvUrl: "",
    githubUsername: "Shiki-12",
    githubUrl: "https://github.com/Shiki-12",
    websites: [
      {
        label: "Steam",
        url: "https://steamcommunity.com/id/Kurisu-21/",
        icon: "/assets/img/icons/icon-steam.svg",
      },
      {
        label: "Instagram",
        url: "https://www.instagram.com/tar_ajasih/",
        icon: "/assets/img/icons/icon-instagram.svg",
      },
    ] as WebsiteLink[],
  },

  images: {
    loading: {
      src: "/assets/img/loading.webp",
      alt: "SHIKI 21 · FATAR GAZA Loading Logo",
      ready: true,
    },
    avatar: {
      src: "/assets/img/miku-avatar.jpg",
      alt: "Hatsune Miku avatar art",
      ready: true,
    },
    background: {
      src: "/assets/img/background.webp",
      alt: "Hatsune Miku ambient background",
      ready: true,
    },
    hero: {
      src: "/assets/img/miku_banner.webp",
      alt: "Hatsune Miku holding a Pocky stick and making a heart with her hands",
      ready: true,
    },
    studentIcon: {
      src: "/assets/img/icon-on-student.webp",
      alt: "Student XII SIJA 2 Miku icon",
      ready: true,
    },
    chibiSticker1: {
      src: "/assets/img/Miku_01_sekai_sticker.png",
      alt: "Waving chibi Hatsune Miku sticker",
      ready: true,
    },
    chibiSticker2: {
      src: "/assets/img/Miku_02_sekai_sticker.png",
      alt: "Happy smiling chibi Hatsune Miku sticker",
      ready: true,
    },
    about: {
      src: "/assets/img/about-photo.webp",
      alt: "Fatar Gaza portrait for About section",
      ready: true,
    },
    peekLeft: {
      src: "/assets/img/peek-left.png",
      alt: "Chibi Miku peeking from left",
      ready: true,
    },
    peekRight: {
      src: "/assets/img/peek-right.png",
      alt: "Chibi Miku peeking from right",
      ready: true,
    },
    contact: {
      src: "/assets/img/contact.webp",
      alt: "Hatsune Miku illustration for Contact section",
      ready: true,
    },
    empty: {
      src: "/assets/img/Miku_02_sekai_sticker.png",
      alt: "Chibi Miku empty search illustration",
      ready: true,
    },
    sectionStickers: {
      about: {
        src: "/assets/img/section/about-me.png",
        alt: "About me sticker",
      },
      aboutHer: {
        src: "/assets/img/about_her.png",
        alt: "About her sticker",
      },
      skills: {
        src: "/assets/img/section/skill.png",
        alt: "Skills sticker",
      },
      projects: {
        src: "/assets/img/section/code-github.png",
        alt: "My code sticker",
      },
      journey: {
        src: "/assets/img/section/journey.png",
        alt: "Journey sticker",
      },
      contact: {
        src: "/assets/img/section/say-hello.png",
        alt: "Hello sticker",
      },
    },
    dashboardCards: [
      {
        title: "Pastel Cat-Ear Miku",
        artist: "",
        src: "/assets/img/miku_card2.webp",
        tags: ["#HatsuneMiku", "#PastelArt", "#NekoMiku"],
        likes: 1240,
        ready: true,
      },
      {
        title: "Peace-Sign Miku",
        artist: "",
        src: "/assets/img/miku_card_tinted.webp",
        tags: ["#HatsuneMiku", "#Icon", "#CyanAesthetic"],
        likes: 1589,
        ready: true,
      },
    ] as DashboardCard[],
    galleryExtras: [
      {
        title: "Miku Avatar Icon",
        artist: "",
        src: "/assets/img/miku-avatar.jpg",
      },
      {
        title: "Contact Illustration",
        artist: "Curated Collection",
        src: "/assets/img/contact.webp",
      },
      {
        title: "Miku Pocky Banner",
        artist: "Curated Collection",
        src: "/assets/img/miku_banner.webp",
      },
    ] as GalleryExtra[],
  },

  heroSlides: [
    {
      badge: "Intro",
      title: "Fatar Gaza",
      role: "Frontend Developer & DevOps",
      desc: "Wanting to be a skilled programmer, but reluctant to code.",
      ctaLabel: "See my projects",
      ctaTarget: "#projects",
    },
    {
      badge: "Featured Project",
      title: "Featured Works",
      role: "my-portofolio · Aegis-pc · e-learning.jc",
      desc: "Explore desktop AI tools, curated web interfaces, e-learning apps, and interactive games.",
      ctaLabel: "Browse Projects",
      ctaTarget: "#projects",
    },
    {
      badge: "Tagline",
      title: "I love arch",
      role: "Student, XII SIJA 2",
      desc: "doing linux stuff, building web apps, and crafting anime-inspired interfaces",
      ctaLabel: "About me",
      ctaTarget: "#about",
    },
  ] as HeroSlide[],

  quickSearches: [
    { label: "my-portofolio", query: "my-portofolio", bg: "#9cdbe0", darkText: true },
    { label: "Aegis-pc", query: "Aegis-pc", bg: "#5ec1c5", darkText: true },
    { label: "e-learning.jc", query: "e-learning.jc", bg: "#3d728a", darkText: false },
    { label: "gameku-21", query: "gameku-21", bg: "#454e61", darkText: false },
    { label: "TypeScript", query: "TypeScript", bg: "#ffffff", darkText: true, border: true },
  ] as QuickSearchItem[],

  about: {
    heading: "About Me",
    subtitle: "Getting to know the developer behind the code.",
    paragraphs: [
      "Hi! I am Fatar Gaza, currently a student in XII SIJA 2 focusing on Frontend Development and DevOps fundamentals.",
      "I enjoy crafting expressive, anime-inspired interfaces paired with reliable Linux, Docker, and web infrastructure.",
    ],
    funFacts: [
      { label: "Current Class", value: "Student, XII SIJA 2" },
      { label: "Motto", value: "The supremacy of 2D characters and clean code." },
      { label: "Preferred Aesthetic", value: "Pastel teal & Vocaloid 01 UI" },
      { label: "Focus Stack", value: "Frontend UI + Linux / Docker DevOps" },
    ] as InfoBoxItem[],
  },

  favoritePerson: {
    enabled: false,
    name: "My Favorite Person",
    subtitle:
      "You're the reason I'm still here, and the reason I always get back up when things go wrong.",
    paragraphs: [
      "A quiet kind of beauty—she doesn't say much, yet her kindness and warmth speak volumes. She's always there to steady me when I need support, and somehow always knows how to turn my worst days around.",
      "Diligent and fiercely honest, she never takes shortcuts. She has her lazy moments, sure, but the second something truly matters, she gives it everything she's got. Watch out—future PLN material right here :v",
    ],
    photo: "/assets/img/favorite.webp",
    photoReady: true,
    infoCards: [
      { label: "Nickname", value: "Bianca / Ara" },
      { label: "Favorite Thing", value: "Jian Cheng (and hopefully me too)" },
      { label: "What I Like", value: "Every single thing about her" },
      {
        label: "Favorite Memory",
        value: "Gaming together, endless talks, and every date we share",
      },
    ] as InfoBoxItem[],
  },

  skills: [
    {
      track: "TRACK 01",
      category: "DevOps",
      subtitle: "Containers, Linux & Automation",
      sizeClass: "bento-devops",
      accent: "#3caeb5",
      items: [
        { name: "Linux", icon: "/assets/img/tech/linux.svg" },
        { name: "Docker", icon: "/assets/img/tech/docker.svg" },
        { name: "Kubernetes", icon: "/assets/img/tech/kubernetes.svg" },
        { name: "Nginx", icon: "/assets/img/tech/nginx.svg" },
        { name: "Ansible", icon: "/assets/img/tech/ansible.svg" },
        { name: "Grafana", icon: "/assets/img/tech/grafana.svg" },
        { name: "Git", icon: "/assets/img/tech/git.svg" },
        { name: "Bash", icon: "/assets/img/tech/bash.svg" },
      ],
    },
    {
      track: "TRACK 02",
      category: "Frontend",
      subtitle: "Interfaces & Design Systems",
      sizeClass: "bento-frontend",
      accent: "#65c9c7",
      items: [
        { name: "Next.js", icon: "/assets/img/tech/nextjs.svg" },
        { name: "React", icon: "/assets/img/tech/react.svg" },
        { name: "TypeScript", icon: "/assets/img/tech/typescript.svg" },
        { name: "Tailwind CSS", icon: "/assets/img/tech/tailwindcss.svg" },
        { name: "Figma", icon: "/assets/img/tech/figma.svg" },
      ],
    },
    {
      track: "TRACK 03",
      category: "Backend",
      subtitle: "APIs, Frameworks & Databases",
      sizeClass: "bento-backend",
      accent: "#3d728a",
      items: [
        { name: "Python", icon: "/assets/img/tech/python.svg" },
        { name: "Node.js", icon: "/assets/img/tech/nodejs.svg" },
        { name: "PHP", icon: "/assets/img/tech/php.svg" },
        { name: "Laravel", icon: "/assets/img/tech/laravel.svg" },
        { name: "PostgreSQL", icon: "/assets/img/tech/postgresql.svg" },
        { name: "MySQL", icon: "/assets/img/tech/mysql.svg" },
      ],
    },
    {
      track: "TRACK 04",
      category: "Other",
      subtitle: "Core Infrastructure",
      sizeClass: "bento-other",
      accent: "#ff5c93",
      items: [
        { name: "Networking", icon: "/assets/img/tech/networking.svg" },
        { name: "Cybersecurity", icon: "/assets/img/tech/cybersecurity.svg" },
      ],
    },
  ] as SkillGroup[],

  ribbonText: "初音ミク ♪ FATAR GAZA ♪",

  featuredRepoNames: [
    "my-portofolio",
    "Aegis-pc",
    "e-learning.jc",
    "gameku-21",
    "Persona3-portofolio",
    "Neko-Image",
  ],

  fallbackProjects: [
    { name: "my-portofolio", description: "Personal developer portfolio built with Next.js App Router & TypeScript, featuring a custom Hatsune Miku-inspired interactive UI, custom loading screen, integrated music player, and full SEO optimization.", language: "JavaScript", stargazers_count: 1, updated_at: "2026-12-15T11:49:38Z", html_url: "https://github.com/Shiki-12/my-portofolio", homepage: "https://fatargz.my.id", fork: false, techTags: ["Next.js", "TypeScript", "CSS", "Service Worker"], screenshot: "/assets/img/projects/my-portofolio.webp" },
    { name: "Aegis-pc", description: "Lightweight autonomous AI agent for Windows monitoring, optimization, and troubleshooting, built with Rust, Tauri v2, and React for GDG on Campus IPB University.", preferFallbackDescription: true, language: "TypeScript", stargazers_count: 1, updated_at: "2026-12-15T09:53:20Z", html_url: "https://github.com/Shiki-12/Aegis-pc", homepage: null, fork: false, techTags: ["Rust", "Tauri v2", "React 19", "TypeScript", "Tailwind CSS"], screenshot: "/assets/img/projects/aegis-pc.webp" },
    { name: "e-learning.jc", description: "Japanese Club interactive e-learning web platform featuring study modules, quizzes, and progress tracking built with Next.js, TypeScript, and Prisma.", preferFallbackDescription: true, language: "TypeScript", stargazers_count: 3, updated_at: "2026-10-02T08:53:23Z", html_url: "https://github.com/japanese-club25/e-learning.jc", homepage: "https://e-learning-jc.vercel.app", fork: false, techTags: ["Next.js", "TypeScript", "Prisma", "Tailwind CSS"], screenshot: "/assets/img/projects/e-learning.jc.webp" },
    { name: "gameku-21", description: "A narrative-driven anti-corruption investigation game built with Vanilla JavaScript, HTML5 Canvas, and a custom RPG Maker MZ map parser—featuring interactive forensic minigames, dynamic lighting, and multiple endings.", language: "JavaScript", stargazers_count: 0, updated_at: "2026-12-13T11:45:27Z", html_url: "https://github.com/Shiki-12/gameku-21", homepage: "https://gameku-21.vercel.app", fork: false, techTags: ["JavaScript", "HTML5 Canvas", "RPG Maker"], screenshot: "/assets/img/projects/gameku-21.webp" },
    { name: "Persona3-portofolio", description: "Step into the Dark Hour—an interactive Persona 3-inspired React & Vite portfolio with full SFX, smooth video transitions, and actual gamepad navigation.", language: "JavaScript", stargazers_count: 1, updated_at: "2026-11-13T11:36:01Z", html_url: "https://github.com/Shiki-12/Persona3-portofolio", homepage: "https://persona3-portofolio.vercel.app", fork: false, techTags: ["React", "Vite", "Framer Motion"], screenshot: "/assets/img/projects/Persona3-portofolio.webp" },
    { name: "Neko-Image", description: "A sleek, lightweight Next.js & TypeScript anime neko image gallery with URL-based pagination and built-in one-click API downloads.", language: "TypeScript", stargazers_count: 1, updated_at: "2026-03-06T07:27:33Z", html_url: "https://github.com/Shiki-12/Neko-Image", homepage: "https://neko-image.vercel.app", fork: false, techTags: ["Next.js", "TypeScript", "Tailwind CSS"], screenshot: "/assets/img/projects/Neko-Image.webp" },
    { name: "sijapanese", description: "fork https://github.com/quixioteilings/Platform-Pembelajaran-Bahasa-Jepang-Berbasis-Aplikasi-Web", language: "JavaScript", stargazers_count: 0, updated_at: "2026-11-27T10:30:33Z", html_url: "https://github.com/Shiki-12/sijapanese", homepage: null, fork: false },
    { name: "exercise_dart", description: "dart test", language: "Dart", stargazers_count: 0, updated_at: "2026-11-18T08:45:59Z", html_url: "https://github.com/Shiki-12/exercise_dart", homepage: null, fork: false },
    { name: "hungry-dungeon", description: "game project", language: "GDScript", stargazers_count: 0, updated_at: "2026-11-17T21:17:05Z", html_url: "https://github.com/Shiki-12/hungry-dungeon", homepage: null, fork: false },
    { name: "md-things", description: "semua file md yang mau dibaca gua taruh sini.", language: "Python", stargazers_count: 0, updated_at: "2026-11-12T15:57:51Z", html_url: "https://github.com/Shiki-12/md-things", homepage: null, fork: false },
    { name: "jibun-bot", description: "telegram-bot project - male", language: "JavaScript", stargazers_count: 0, updated_at: "2026-11-05T17:01:30Z", html_url: "https://github.com/Shiki-12/jibun-bot", homepage: null, fork: false },
    { name: "jishin-bot", description: "telegram-bot project", language: "JavaScript", stargazers_count: 0, updated_at: "2026-11-05T14:48:05Z", html_url: "https://github.com/Shiki-12/jishin-bot", homepage: "", fork: false },
    { name: "nime-nime", description: "Anime Watch very premium, i think", language: "TypeScript", stargazers_count: 1, updated_at: "2026-10-09T04:08:38Z", html_url: "https://github.com/Shiki-12/nime-nime", homepage: "https://nime-nime.web.id/", fork: false },
    { name: "portofolio-website", description: "This is my portofolio website!, whats my skill, what can i do, whats my project and the other things!", language: "TypeScript", stargazers_count: 1, updated_at: "2026-10-08T10:54:57Z", html_url: "https://github.com/Shiki-12/portofolio-website", homepage: "https://fatar-portofolio.vercel.app/", fork: false },
    { name: "Shiki-12", description: "Self Introduction.", language: null, stargazers_count: 2, updated_at: "2026-09-22T05:12:25Z", html_url: "https://github.com/Shiki-12/Shiki-12", homepage: "", fork: false },
    { name: "terraform-mc", description: "mc", language: "HCL", stargazers_count: 0, updated_at: "2026-08-02T14:59:50Z", html_url: "https://github.com/Shiki-12/terraform-mc", homepage: null, fork: false },
    { name: "carego-healtcare", description: "carego healthcare track, solve the problem", language: "Dart", stargazers_count: 0, updated_at: "2026-07-17T12:43:59Z", html_url: "https://github.com/Shiki-12/carego-healtcare", homepage: null, fork: false },
    { name: "remmit2", description: "expose", language: "TypeScript", stargazers_count: 0, updated_at: "2026-07-03T15:48:32Z", html_url: "https://github.com/Shiki-12/remmit2", homepage: null, fork: false },
    { name: "parkir", description: "website markir", language: "CSS", stargazers_count: 0, updated_at: "2026-06-14T03:38:56Z", html_url: "https://github.com/Shiki-12/parkir", homepage: null, fork: false },
    { name: "madura_mart", description: "Project Laravel Madura Mart", language: "Blade", stargazers_count: 2, updated_at: "2026-06-08T00:07:42Z", html_url: "https://github.com/Shiki-12/madura_mart", homepage: "", fork: false },
    { name: "web-kun", description: "deploy", language: "CSS", stargazers_count: 0, updated_at: "2026-04-24T07:22:21Z", html_url: "https://github.com/Shiki-12/web-kun", homepage: null, fork: false },
    { name: "lks-frontend-web", description: "for frontend", language: "TypeScript", stargazers_count: 0, updated_at: "2026-04-18T14:26:59Z", html_url: "https://github.com/Shiki-12/lks-frontend-web", homepage: null, fork: false },
    { name: "Order-Akun-TeleBot", description: "ORDER AKUN TELEGRAM BOT", language: "Python", stargazers_count: 2, updated_at: "2026-04-14T18:55:56Z", html_url: "https://github.com/Shiki-12/Order-Akun-TeleBot", homepage: null, fork: false },
    { name: "cli-romaji-to-kana-converter", description: "change the romaji to kana, but not translate.", language: "Python", stargazers_count: 0, updated_at: "2026-03-21T18:43:31Z", html_url: "https://github.com/Shiki-12/cli-romaji-to-kana-converter", homepage: "", fork: false },
    { name: "Port-Scanner", description: null, language: "Python", stargazers_count: 0, updated_at: "2026-03-21T17:27:31Z", html_url: "https://github.com/Shiki-12/Port-Scanner", homepage: null, fork: false },
    { name: "mikrotik-auto-backup", description: "mikrotik auto backup using python", language: "Python", stargazers_count: 0, updated_at: "2026-03-21T17:02:10Z", html_url: "https://github.com/Shiki-12/mikrotik-auto-backup", homepage: null, fork: false },
    { name: "gshiki-main", description: "gshiki-main website", language: "TypeScript", stargazers_count: 0, updated_at: "2026-03-17T17:45:38Z", html_url: "https://github.com/Shiki-12/gshiki-main", homepage: null, fork: false },
    { name: "Project-Hotaru", description: "PROJECT PHP", language: "CSS", stargazers_count: 1, updated_at: "2026-02-01T13:43:04Z", html_url: "https://github.com/Shiki-12/Project-Hotaru", homepage: "", fork: false },
    { name: "library", description: "Project Website PHP library logic. ", language: "CSS", stargazers_count: 1, updated_at: "2026-01-28T17:45:56Z", html_url: "https://github.com/Shiki-12/library", homepage: null, fork: false },
    { name: "flipthecoint", description: "manual flip the coint", language: "HTML", stargazers_count: 0, updated_at: "2026-01-28T15:57:18Z", html_url: "https://github.com/Shiki-12/flipthecoint", homepage: null, fork: false },
  ] as RepoItem[],

  certificates: CERTIFICATES,

  journey: [
    {
      period: "Elementary School",
      title: "SD Islam Al Azhar 27 Cibinong",
      subtitle: "Private Islamic Elementary School · Karadenan, Cibinong",
      description:
        "Where my learning journey began, at a private school that blends Islamic values with academics and encourages students to grow and achieve.",
      isPlaceholder: false,
    },
    {
      period: "Junior High School",
      title: "SMP TQT Madinatul Qur'an",
      subtitle: "Integrated Tahfizh Qur'an Boarding School · Cilodong, Depok",
      description:
        "Life at a boarding school that combines Qur'an memorization and Islamic studies with general subjects such as Math, English, Science, and ICT.",
      isPlaceholder: false,
    },
    {
      period: "Grade 10",
      title: "SMKN 1 Cibinong — SIJA",
      subtitle: "Information Systems, Networking, and Applications",
      description:
        "My first step into tech. Started learning the basics of programming, computer networks, and Linux, one small experiment at a time.",
      isPlaceholder: false,
    },
    {
      period: "Present",
      title: "XII SIJA 2 — Frontend & DevOps",
      subtitle: "SMKN 1 Cibinong",
      description:
        "Building web apps with Next.js, React, TypeScript, and Tailwind CSS, and learning the DevOps path from code to server: versioning with Git, packaging with Docker, serving through Nginx, automating with Ansible and Bash, and monitoring with Grafana on Linux.",
      isPlaceholder: false,
    },
  ] as JourneyItem[],

  footer: {
    logoJp: "初音ミク",
    logoSub: "HATSUNE MIKU · VOCALOID 01",
    copyright: "Fatar Gaza · Hatsune Miku Theme Portfolio",
  },
};
