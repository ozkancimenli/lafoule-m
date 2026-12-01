export default function manifest() {
  return {
    name: 'Ozkan Cimenli',
    short_name: 'Ozkan Cimenli',
    description: 'Games for iPhone and Mac by Ozkan Cimenli.',
    start_url: '/',
    display: 'standalone',
    background_color: '#1b1b1b',
    theme_color: '#1b1b1b',
    orientation: 'portrait-primary',
    scope: '/',
    lang: 'en',
    categories: ['games', 'entertainment'],
    icons: [
      {
        src: '/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        src: '/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable any',
      },
      {
        src: '/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable any',
      },
    ],
  };
}
