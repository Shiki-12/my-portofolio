/**
 * Complete manifest of all assets preloaded by the loading screen
 * and cached by the Service Worker. Shared by browser & sw.js.
 */
(function (root) {
  root.PORTFOLIO_ASSETS = {
    cacheVersion: 'v4',
    loadingMessages: [
      'Tuning voice...',
      'Preparing stage...',
      'Arranging 2D assets...',
      'Syncing clean code...',
      'Warming up Negi...'
    ],
    loadingLogo: 'assets/img/loading.webp',
    loadingChibi: 'assets/img/Miku_01_sekai_sticker.png',
    shell: [
      './',
      'index.html',
      'style.css',
      'assets-list.js',
      'data.js',
      'script.js',
      'assets/img/icons/favicon.svg',
      'assets/img/icons/apple-touch-icon.png'
    ],
    stylesheets: [
      'style.css',
      'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@400;500;600;700;800;900&display=swap'
    ],
    scripts: [
      'assets-list.js',
      'data.js',
      'script.js'
    ],
    images: [
      'assets/img/loading.webp',
      'assets/img/miku-avatar.jpg',
      'assets/img/background.webp',
      'assets/img/miku_banner.webp',
      'assets/img/icon-on-student.webp',
      'assets/img/about-photo.webp',
      'assets/img/favorite.webp',
      'assets/img/about_her.png',
      'assets/img/contact.webp',
      'assets/img/miku_card2.webp',
      'assets/img/miku_card_tinted.webp',
      'assets/img/Miku_01_sekai_sticker.png',
      'assets/img/Miku_02_sekai_sticker.png',
      'assets/img/peek-left.png',
      'assets/img/peek-right.png',
      'assets/img/section/about-me.png',
      'assets/img/section/skill.png',
      'assets/img/section/code-github.png',
      'assets/img/section/journey.png',
      'assets/img/section/say-hello.png',
      'assets/img/icons/favicon.svg',
      'assets/img/icons/apple-touch-icon.png',
      'assets/img/icons/miku-logo-jp.png',
      'assets/img/icons/feature-01.png',
      'assets/img/icons/feature-song.png',
      'assets/img/icons/heart-pink.png',
      'assets/img/icons/heart-watermark.png',
      'assets/img/icons/icon-chevron-right.png',
      'assets/img/icons/icon-close-dark.png',
      'assets/img/icons/icon-external.png',
      'assets/img/icons/icon-github.png',
      'assets/img/icons/icon-steam.svg',
      'assets/img/icons/icon-instagram.svg',
      'assets/img/icons/icon-menu.png',
      'assets/img/icons/icon-music-note.png',
      'assets/img/icons/icon-negi.png',
      'assets/img/icons/icon-search-dark.png',
      'assets/img/icons/icon-search-white.png',
      'assets/img/icons/icon-star.png',
      'assets/img/tech/linux.svg',
      'assets/img/tech/docker.svg',
      'assets/img/tech/kubernetes.svg',
      'assets/img/tech/nginx.svg',
      'assets/img/tech/ansible.svg',
      'assets/img/tech/grafana.svg',
      'assets/img/tech/git.svg',
      'assets/img/tech/bash.svg',
      'assets/img/tech/nextjs.svg',
      'assets/img/tech/react.svg',
      'assets/img/tech/typescript.svg',
      'assets/img/tech/tailwindcss.svg',
      'assets/img/tech/figma.svg',
      'assets/img/tech/python.svg',
      'assets/img/tech/nodejs.svg',
      'assets/img/tech/php.svg',
      'assets/img/tech/laravel.svg',
      'assets/img/tech/postgresql.svg',
      'assets/img/tech/mysql.svg',
      'assets/img/tech/networking.svg',
      'assets/img/tech/cybersecurity.svg'
    ]
  };
})(typeof window !== 'undefined' ? window : self);
