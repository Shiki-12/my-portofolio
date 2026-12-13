/**
 * Central portfolio configuration & content data.
 * Edit texts, links, skills, timeline entries, and image paths here.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'Fatar Gaza',
    role: 'Frontend Developer & DevOps',
    description: 'Wanting to be a skilled programmer, but reluctant to code.',
    tagline: 'The supremacy of 2D characters and clean code.',
    status: 'Student, XII SIJA 2',
    email: 'fatargaza21@gmail.com',
    githubUsername: 'Shiki-12',
    githubUrl: 'https://github.com/Shiki-12',
    websites: [
      { label: 'steam profile', url: 'https://steamcommunity.com/id/Kurisu-21/' },
      { label: 'my instagram', url: 'https://www.instagram.com/tar_ajasih/' }
    ]
  },

  images: {
    loading: {
      src: 'assets/img/loading.webp',
      alt: 'SHIKI 21 · FATAR GAZA Loading Logo',
      ready: true
    },
    avatar: {
      src: 'assets/img/miku-avatar.jpg',
      alt: 'Hatsune Miku avatar art',
      ready: true
    },
    background: {
      src: 'assets/img/background.webp',
      alt: 'Hatsune Miku ambient background',
      ready: true
    },
    hero: {
      src: 'assets/img/miku_banner.webp',
      alt: 'Hatsune Miku holding a Pocky stick and making a heart with her hands',
      ready: true
    },
    studentIcon: {
      src: 'assets/img/icon-on-student.webp',
      alt: 'Student XII SIJA 2 Miku icon',
      ready: true
    },
    chibiSticker1: {
      src: 'assets/img/Miku_01_sekai_sticker.png',
      alt: 'Waving chibi Hatsune Miku sticker',
      ready: true
    },
    chibiSticker2: {
      src: 'assets/img/Miku_02_sekai_sticker.png',
      alt: 'Happy smiling chibi Hatsune Miku sticker',
      ready: true
    },
    about: {
      src: 'assets/img/about.webp',
      alt: 'Hatsune Miku illustration for About section',
      ready: true
    },
    peekLeft: {
      src: 'assets/img/peek-left.png',
      alt: 'Chibi Miku peeking from left',
      ready: true
    },
    peekRight: {
      src: 'assets/img/peek-right.png',
      alt: 'Chibi Miku peeking from right',
      ready: true
    },
    chibiWalk: {
      src: 'assets/img/Miku_01_sekai_sticker.png',
      alt: 'Walking chibi Miku progress indicator',
      ready: true
    },
    contact: {
      src: 'assets/img/contact.webp',
      alt: 'Hatsune Miku illustration for Contact section',
      ready: true
    },
    empty: {
      src: 'assets/img/Miku_02_sekai_sticker.png',
      alt: 'Chibi Miku empty search illustration',
      ready: true
    },
    sectionStickers: {
      about: { src: 'assets/img/section/about-me.png', alt: 'About me sticker' },
      skills: { src: 'assets/img/section/skill.png', alt: 'Skills sticker' },
      projects: { src: 'assets/img/section/code-github.png', alt: 'My code sticker' },
      journey: { src: 'assets/img/section/journey.png', alt: 'Journey sticker' },
      contact: { src: 'assets/img/section/say-hello.png', alt: 'Hello sticker' }
    },
    dashboardCards: [
      {
        title: 'Pastel Cat-Ear Miku',
        artist: '',
        src: 'assets/img/miku_card2.webp',
        tags: ['#HatsuneMiku', '#PastelArt', '#NekoMiku'],
        likes: 1240,
        ready: true
      },
      {
        title: 'Peace-Sign Miku',
        artist: '',
        src: 'assets/img/miku_card_tinted.webp',
        tags: ['#HatsuneMiku', '#Icon', '#CyanAesthetic'],
        likes: 1589,
        ready: true
      }
    ],
    galleryExtras: [
      {
        title: 'Miku Avatar Icon',
        artist: '',
        src: 'assets/img/miku-avatar.jpg'
      },
      {
        title: 'About Portrait',
        artist: 'Curated Collection',
        src: 'assets/img/about.webp'
      },
      {
        title: 'Contact Illustration',
        artist: 'Curated Collection',
        src: 'assets/img/contact.webp'
      },
      {
        title: 'Miku Pocky Banner',
        artist: 'Curated Collection',
        src: 'assets/img/miku_banner.webp'
      }
    ]
  },

  heroSlides: [
    {
      badge: 'Intro',
      title: 'Fatar Gaza',
      role: 'Frontend Developer & DevOps',
      desc: 'Wanting to be a skilled programmer, but reluctant to code.',
      ctaLabel: 'See my projects',
      ctaTarget: '#projects'
    },
    {
      badge: 'Featured Project',
      title: 'Featured Works',
      role: 'madura_mart · portofolio-website · Neko-Image',
      desc: 'Explore curated web interfaces, storefront experiments, and creative anime-styled builds.',
      ctaLabel: 'Browse Projects',
      ctaTarget: '#projects'
    },
    {
      badge: 'Tagline',
      title: 'I love white',
      role: 'Student, XII SIJA 2',
      desc: 'i love white and you can translate that to italia',
      ctaLabel: 'About Me',
      ctaTarget: '#about'
    }
  ],

  quickSearches: [
    { label: 'madura_mart', query: 'madura_mart', bg: '#9cdbe0', darkText: true },
    { label: 'portofolio-website', query: 'portofolio-website', bg: '#5ec1c5', darkText: true },
    { label: 'Neko-Image', query: 'Neko-Image', bg: '#3d728a', darkText: false },
    { label: 'Persona3-portofolio', query: 'Persona3-portofolio', bg: '#454e61', darkText: false },
    { label: 'TypeScript', query: 'TypeScript', bg: '#ffffff', darkText: true, border: true }
  ],

  about: {
    heading: 'About Me',
    subtitle: 'Getting to know the developer behind the teal UI',
    paragraphs: [
      'Hi! I am Fatar Gaza, currently a student in XII SIJA 2 focusing on Frontend Development and DevOps fundamentals.',
      'I enjoy crafting expressive, anime-inspired interfaces paired with reliable Linux, Docker, and web infrastructure.'
    ],
    funFacts: [
      { label: 'Current Class', value: 'Student, XII SIJA 2' },
      { label: 'Motto', value: 'The supremacy of 2D characters and clean code.' },
      { label: 'Preferred Aesthetic', value: 'Pastel teal & Vocaloid 01 UI' },
      { label: 'Focus Stack', value: 'Frontend UI + Linux / Docker DevOps' }
    ]
  },

  skills: [
    {
      track: 'TRACK 01',
      category: 'DevOps',
      subtitle: 'Containers, Linux & Automation',
      sizeClass: 'bento-devops',
      accent: '#3caeb5',
      items: [
        { name: 'Linux', icon: 'assets/img/tech/linux.svg' },
        { name: 'Docker', icon: 'assets/img/tech/docker.svg' },
        { name: 'Kubernetes', icon: 'assets/img/tech/kubernetes.svg' },
        { name: 'Nginx', icon: 'assets/img/tech/nginx.svg' },
        { name: 'Ansible', icon: 'assets/img/tech/ansible.svg' },
        { name: 'Grafana', icon: 'assets/img/tech/grafana.svg' },
        { name: 'Git', icon: 'assets/img/tech/git.svg' },
        { name: 'Bash', icon: 'assets/img/tech/bash.svg' }
      ]
    },
    {
      track: 'TRACK 02',
      category: 'Frontend',
      subtitle: 'Interfaces & Design Systems',
      sizeClass: 'bento-frontend',
      accent: '#65c9c7',
      items: [
        { name: 'Next.js', icon: 'assets/img/tech/nextjs.svg' },
        { name: 'React', icon: 'assets/img/tech/react.svg' },
        { name: 'TypeScript', icon: 'assets/img/tech/typescript.svg' },
        { name: 'Tailwind CSS', icon: 'assets/img/tech/tailwindcss.svg' },
        { name: 'Figma', icon: 'assets/img/tech/figma.svg' }
      ]
    },
    {
      track: 'TRACK 03',
      category: 'Backend',
      subtitle: 'APIs, Frameworks & Databases',
      sizeClass: 'bento-backend',
      accent: '#3d728a',
      items: [
        { name: 'Python', icon: 'assets/img/tech/python.svg' },
        { name: 'Node.js', icon: 'assets/img/tech/nodejs.svg' },
        { name: 'PHP', icon: 'assets/img/tech/php.svg' },
        { name: 'Laravel', icon: 'assets/img/tech/laravel.svg' },
        { name: 'PostgreSQL', icon: 'assets/img/tech/postgresql.svg' },
        { name: 'MySQL', icon: 'assets/img/tech/mysql.svg' }
      ]
    },
    {
      track: 'TRACK 04',
      category: 'Other',
      subtitle: 'Core Infrastructure',
      sizeClass: 'bento-other',
      accent: '#ff5c93',
      items: [
        { name: 'Networking', icon: 'assets/img/tech/networking.svg' },
        { name: 'Cybersecurity', icon: 'assets/img/tech/cybersecurity.svg' }
      ]
    }
  ],

  ribbonText: '初音ミク ♪ FATAR GAZA ♪',

  featuredRepoNames: [
    'madura_mart',
    'portofolio-website',
    'Neko-Image',
    'Persona3-portofolio'
  ],

  fallbackProjects: [
    { name: 'madura_mart', description: 'Project Laravel Madura Mart', language: 'Blade', stargazers_count: 2, updated_at: '2026-05-25T10:01:37Z', html_url: 'https://github.com/Shiki-12/madura_mart', fork: false },
    { name: 'portofolio-website', description: 'This is my portofolio website!, whats my skill, what can i do, whats my project and the other things!', language: 'TypeScript', stargazers_count: 1, updated_at: '2026-10-03T04:58:05Z', html_url: 'https://github.com/Shiki-12/portofolio-website', fork: false },
    { name: 'Neko-Image', description: 'Cat-girls anime image display Website', language: 'TypeScript', stargazers_count: 1, updated_at: '2026-03-04T01:36:59Z', html_url: 'https://github.com/Shiki-12/Neko-Image', fork: false },
    { name: 'Persona3-portofolio', description: 'persona3 portofolio for me hehe', language: 'JavaScript', stargazers_count: 1, updated_at: '2026-04-20T10:02:20Z', html_url: 'https://github.com/Shiki-12/Persona3-portofolio', fork: false },
    { name: 'sijapanese', description: 'fork https://github.com/quixioteilings/Platform-Pembelajaran-Bahasa-Jepang-Berbasis-Aplikasi-Web', language: 'JavaScript', stargazers_count: 0, updated_at: '2026-11-30T04:22:15Z', html_url: 'https://github.com/Shiki-12/sijapanese', fork: false },
    { name: 'hungry-dungeon', description: 'game project', language: 'GDScript', stargazers_count: 0, updated_at: '2026-11-29T12:45:37Z', html_url: 'https://github.com/Shiki-12/hungry-dungeon', fork: false },
    { name: 'exercise_dart', description: 'dart test', language: 'Dart', stargazers_count: 0, updated_at: '2026-11-18T08:45:53Z', html_url: 'https://github.com/Shiki-12/exercise_dart', fork: false },
    { name: 'md-things', description: 'semua file md yang mau dibaca gua taruh sini.', language: 'Python', stargazers_count: 0, updated_at: '2026-11-12T15:57:47Z', html_url: 'https://github.com/Shiki-12/md-things', fork: false },
    { name: 'edit', description: 'video editing with remotion & node js.', language: null, stargazers_count: 0, updated_at: '2026-11-10T09:03:11Z', html_url: 'https://github.com/Shiki-12/edit', fork: false },
    { name: 'jibun-bot', description: 'telegram-bot project - male', language: 'JavaScript', stargazers_count: 0, updated_at: '2026-11-05T17:01:25Z', html_url: 'https://github.com/Shiki-12/jibun-bot', fork: false },
    { name: 'jishin-bot', description: 'telegram-bot project', language: 'JavaScript', stargazers_count: 0, updated_at: '2026-11-05T14:48:00Z', html_url: 'https://github.com/Shiki-12/jishin-bot', fork: false },
    { name: 'Shiki-12', description: 'Self Introduction.', language: null, stargazers_count: 2, updated_at: '2026-09-22T05:12:21Z', html_url: 'https://github.com/Shiki-12/Shiki-12', fork: false },
    { name: 'terraform-mc', description: 'mc', language: 'HCL', stargazers_count: 0, updated_at: '2026-09-06T05:02:36Z', html_url: 'https://github.com/Shiki-12/terraform-mc', fork: false },
    { name: 'coraltrade', description: '2', language: 'TypeScript', stargazers_count: 0, updated_at: '2026-09-01T05:04:11Z', html_url: 'https://github.com/Shiki-12/coraltrade', fork: false },
    { name: 'carego-healtcare', description: 'carego healthcare track, solve the problem', language: 'Dart', stargazers_count: 0, updated_at: '2026-07-17T12:43:40Z', html_url: 'https://github.com/Shiki-12/carego-healtcare', fork: false },
    { name: 'nime-nime', description: 'Anime Watch very premium, i think', language: 'TypeScript', stargazers_count: 1, updated_at: '2026-07-06T17:04:35Z', html_url: 'https://github.com/Shiki-12/nime-nime', fork: false },
    { name: 'remmit2', description: 'expose', language: 'TypeScript', stargazers_count: 0, updated_at: '2026-07-03T15:48:28Z', html_url: 'https://github.com/Shiki-12/remmit2', fork: false },
    { name: 'parkir', description: 'website markir', language: 'CSS', stargazers_count: 0, updated_at: '2026-06-14T03:38:53Z', html_url: 'https://github.com/Shiki-12/parkir', fork: false },
    { name: 'web-kun', description: 'deploy', language: 'CSS', stargazers_count: 0, updated_at: '2026-04-24T07:22:17Z', html_url: 'https://github.com/Shiki-12/web-kun', fork: false },
    { name: 'lks-frontend-web', description: 'for frontend', language: 'TypeScript', stargazers_count: 0, updated_at: '2026-04-18T14:26:56Z', html_url: 'https://github.com/Shiki-12/lks-frontend-web', fork: false },
    { name: 'lks-backend-api', description: 'backend', language: null, stargazers_count: 0, updated_at: '2026-04-07T09:16:09Z', html_url: 'https://github.com/Shiki-12/lks-backend-api', fork: false },
    { name: 'OSINT-Subdomain-Enumeration', description: 'find subdomain easily', language: 'Python', stargazers_count: 0, updated_at: '2026-03-21T18:49:21Z', html_url: 'https://github.com/Shiki-12/OSINT-Subdomain-Enumeration', fork: false },
    { name: 'cli-romaji-to-kana-converter', description: 'change the romaji to kana, but not translate.', language: 'Python', stargazers_count: 0, updated_at: '2026-03-21T18:43:28Z', html_url: 'https://github.com/Shiki-12/cli-romaji-to-kana-converter', fork: false },
    { name: 'Smart-Bulk-File-Renamer', description: 'change name with more efficient', language: 'Python', stargazers_count: 0, updated_at: '2026-03-21T18:33:50Z', html_url: 'https://github.com/Shiki-12/Smart-Bulk-File-Renamer', fork: false },
    { name: 'Port-Scanner', description: '', language: 'Python', stargazers_count: 0, updated_at: '2026-03-21T17:27:28Z', html_url: 'https://github.com/Shiki-12/Port-Scanner', fork: false },
    { name: 'FLAC-Audio-Bitrate-Checker', description: 'flac audio bitrate checker, for check bitrate ofcourse', language: 'Python', stargazers_count: 0, updated_at: '2026-03-21T17:08:55Z', html_url: 'https://github.com/Shiki-12/FLAC-Audio-Bitrate-Checker', fork: false },
    { name: 'mikrotik-auto-backup', description: 'mikrotik auto backup using python', language: 'Python', stargazers_count: 0, updated_at: '2026-03-21T17:02:07Z', html_url: 'https://github.com/Shiki-12/mikrotik-auto-backup', fork: false },
    { name: 'gshiki-main', description: 'gshiki-main website', language: 'TypeScript', stargazers_count: 0, updated_at: '2026-03-17T17:45:33Z', html_url: 'https://github.com/Shiki-12/gshiki-main', fork: false },
    { name: 'Project-Hotaru', description: 'PROJECT PHP', language: 'CSS', stargazers_count: 1, updated_at: '2026-02-01T13:43:01Z', html_url: 'https://github.com/Shiki-12/Project-Hotaru', fork: false },
    { name: 'library', description: 'Project Website PHP library logic.', language: 'CSS', stargazers_count: 1, updated_at: '2026-01-28T17:41:29Z', html_url: 'https://github.com/Shiki-12/library', fork: false },
    { name: 'flipthecoint', description: 'manual flip the coint', language: 'HTML', stargazers_count: 0, updated_at: '2026-01-28T15:51:11Z', html_url: 'https://github.com/Shiki-12/flipthecoint', fork: false },
    { name: 'Order-Akun-TeleBot', description: 'ORDER AKUN TELEGRAM BOT', language: 'Python', stargazers_count: 2, updated_at: '2026-01-27T13:12:04Z', html_url: 'https://github.com/Shiki-12/Order-Akun-TeleBot', fork: false }
  ],

journey: [
    {
      period: 'Elementary School',
      title: 'SD Islam Al Azhar 27 Cibinong',
      subtitle: 'Private Islamic Elementary School · Karadenan, Cibinong',
      description: 'Where my learning journey began, at a private school that blends Islamic values with academics and encourages students to grow and achieve.',
      isPlaceholder: false
    },
    {
      period: 'Junior High School',
      title: "SMP TQT Madinatul Qur'an",
      subtitle: "Integrated Tahfizh Qur'an Boarding School · Cilodong, Depok",
      description: "Life at a boarding school that combines Qur'an memorization and Islamic studies with general subjects such as Math, English, Science, and ICT.",
      isPlaceholder: false
    },
    {
      period: 'Grade 10',
      title: 'SMKN 1 Cibinong — SIJA',
      subtitle: 'Information Systems, Networking, and Applications',
      description: 'My first step into tech. Started learning the basics of programming, computer networks, and Linux, one small experiment at a time.',
      isPlaceholder: false
    },
    {
      period: 'Present',
      title: 'XII SIJA 2 — Frontend & DevOps',
      subtitle: 'SMKN 1 Cibinong',
      description: 'Building web apps with Next.js, React, TypeScript, and Tailwind CSS, and learning the DevOps path from code to server: versioning with Git, packaging with Docker, serving through Nginx, automating with Ansible and Bash, and monitoring with Grafana on Linux.',
      isPlaceholder: false
    }
  ],

  footer: {
    logoJp: '初音ミク',
    logoSub: 'HATSUNE MIKU · VOCALOID 01',
    copyright: 'Fatar Gaza · Hatsune Miku Theme Portfolio'
  }
};
