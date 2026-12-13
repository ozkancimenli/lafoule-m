export const MARBLINCO_APP_STORE =
  'https://apps.apple.com/us/app/marblinco-robot-run/id6838980223';

export const MARBLINCO_ICON = '/marblinco/clean/icon.webp';

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  badge: 'IN-ENGINE' | 'GAMEPLAY' | 'CONCEPT';
};

export type HeroSlide = {
  id: 'marblinco' | 'outbreak';
  index: string;
  title: string;
  shortTitle: string;
  status: string;
  statusTone: 'live' | 'out';
  platforms: string;
  tagline: string;
  blurb: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  thumb: string;
  accentHex: string;
  primaryCta: {
    label: string;
    href: string;
    external?: boolean;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
};

export const MARBLINCO_GALLERY: GalleryItem[] = [
  {
    src: '/marblinco/clean/hero.webp',
    alt: 'Marblinco wearing a traffic cone hat and yellow dishwashing gloves escaping through Golden Hour Downtown',
    caption: 'Golden Hour Downtown',
    badge: 'IN-ENGINE',
  },
  {
    src: '/marblinco/clean/neon.webp',
    alt: 'Marblinco sprinting beneath magenta archways in the Electric Neon District',
    caption: 'Electric Neon District',
    badge: 'IN-ENGINE',
  },
  {
    src: '/marblinco/clean/vip.webp',
    alt: 'Marblinco surfing on top of a blue ROUTE VIP sports car into the Neon District',
    caption: 'ROUTE VIP Car Surf',
    badge: 'GAMEPLAY',
  },
  {
    src: '/marblinco/clean/skyline.webp',
    alt: 'Marblinco car-surfing beneath a full moon neon skyline with 2X Coins active',
    caption: 'Neon Skyline · 2X Coins',
    badge: 'GAMEPLAY',
  },
  {
    src: '/marblinco/clean/harbor.webp',
    alt: 'Marblinco dodging the Harbor Enforcer boss drone in the rain at Coastal Twilight Harbor',
    caption: 'Coastal Twilight Harbor',
    badge: 'GAMEPLAY',
  },
];

export const MARBLINCO_FEATURES = [
  {
    tag: '01 · ESCAPE',
    title: '3 Neon City Zones',
    body: 'Sprint from Golden Hour Downtown through the Electric Neon District to the Coastal Twilight Harbor, with escalating laps and dynamic weather.',
  },
  {
    tag: '02 · HACK & BOSS',
    title: 'Hack Cars & 5-HP Apex Boss',
    body: 'Chain EMP car hacks, trigger 10x Fever Mode, dodge orbital lasers, and defeat 5-HP Apex Interceptor Boss Drones in slow-mo.',
  },
  {
    tag: '03 · LIVE-OPS',
    title: 'Season Pass, Weekend 2X & iCloud',
    body: 'Climb the 30-day Escape Pass, earn automatic Weekend 2X Coins every Sat–Sun UTC, and sync across iPhones with Apple iCloud.',
  },
  {
    tag: '04 · VLOG',
    title: 'Weekly Street Codes',
    body: 'Watch Marblinco figure out human life on YouTube (@Marblinco) and redeem weekly video Street Codes in Settings for free gems and hacks.',
  },
];

export const OUTBREAK_GALLERY: GalleryItem[] = [
  {
    src: '/outbreak/hero-street.webp',
    alt: 'Ashford County Sheriff SUV parked beside hazard barricades and flares on Main Street during Day Zero',
    caption: 'Main Street Barricade · Day Zero',
    badge: 'IN-ENGINE',
  },
  {
    src: '/outbreak/precinct-day.webp',
    alt: 'Ashford County Sheriff Department and Ashford Pharmacy on a bright Day Zero morning',
    caption: 'Ashford County Sheriff & Pharmacy',
    badge: 'IN-ENGINE',
  },
  {
    src: '/outbreak/precinct-aerial.webp',
    alt: 'Elevated rooftop view of Ashford Precinct 01, patrol cruisers, and surrounding city blocks',
    caption: 'Precinct 01 · Rooftop Overview',
    badge: 'IN-ENGINE',
  },
  {
    src: '/outbreak/cover.jpg',
    alt: 'Ashford County Sheriff station at dusk with patrol lights reflecting off wet asphalt',
    caption: 'Precinct Lockdown · Dusk',
    badge: 'IN-ENGINE',
  },
  {
    src: '/outbreak/gameplay-lobby.webp',
    alt: 'Deputy Ray Okafor arming up inside the Ashford Sheriff Precinct lobby during the Code Red lockdown',
    caption: 'Deputy Ray Okafor · Precinct Lobby',
    badge: 'GAMEPLAY',
  },
  {
    src: '/outbreak/gameplay-street.webp',
    alt: 'First-person gameplay view looking down Ashford Main Street as the outbreak begins',
    caption: 'Ashford Main Street · Live Stream',
    badge: 'GAMEPLAY',
  },
];

export const OUTBREAK_PILLARS = [
  {
    code: '01',
    tag: 'SQUAD CO-OP',
    title: 'Up to Four Players',
    text: 'Online 4-player co-op across iPhone and Mac. Smart squad bots fill empty seats so you can jump in solo anytime.',
  },
  {
    code: '02',
    tag: 'VIEWER SCORE',
    title: 'Stream to Survive',
    text: 'Jade Ventura is live-streaming Day Zero. Pull off clutch saves and viewers surge; stall out and chat turns on you.',
  },
  {
    code: '03',
    tag: 'DAY ZERO',
    title: 'Starts in Lockup Cell 02',
    text: 'Wake up inside Ashford County Sheriff Precinct 01. The electronic locks glitch open, power flickers, and nobody answers the desk.',
  },
  {
    code: '04',
    tag: 'APPLE SILICON',
    title: 'Built for iPhone & Mac',
    text: 'Native Metal performance on Apple hardware. Crisp touch controls on iPhone; mouse, keyboard, or controller on Mac.',
  },
];

export const ANDRE_GALLERY: GalleryItem[] = [
  {
    src: '/andre/hero.jpg',
    alt: 'Andre walking a rain-slicked street at night in the old city',
    caption: 'The Old City · Rainy Night',
    badge: 'IN-ENGINE',
  },
  {
    src: '/andre/fight1.jpg',
    alt: 'Andre blocking an ink creature attack with his tactical shield',
    caption: 'Shield Parry & Counter',
    badge: 'GAMEPLAY',
  },
  {
    src: '/andre/fight2.jpg',
    alt: 'Andre fighting two ink monsters in the city square',
    caption: 'Square Ambush',
    badge: 'GAMEPLAY',
  },
  {
    src: '/andre/rift.jpg',
    alt: 'Andre standing before a dimensional rift tearing open the city',
    caption: 'The Dimensional Rift',
    badge: 'IN-ENGINE',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'marblinco',
    index: '01',
    title: 'Marblinco: Robot Run',
    shortTitle: 'Marblinco',
    status: 'Out Now · Free on iPhone',
    statusTone: 'out',
    platforms: 'iPhone · 120 FPS Endless Runner',
    tagline: '4,000 plates. Not one more.',
    blurb:
      'Built to wash dishes forever, he escaped the factory instead. Hack traffic, surf ROUTE VIP cars, battle 5-HP Boss Drones, and follow his YouTube vlog.',
    image: '/marblinco/clean/hero.webp',
    imageAlt:
      'Marblinco the runaway robot sprinting through Golden Hour Downtown',
    imagePosition: 'object-center',
    thumb: '/marblinco/clean/hero.webp',
    accentHex: '#FFCE28',
    primaryCta: {
      label: 'Play Free on iPhone',
      href: MARBLINCO_APP_STORE,
      external: true,
    },
    secondaryCta: {
      label: 'Explore Marblinco',
      href: '/marblinco',
    },
  },
  {
    id: 'outbreak',
    index: '02',
    title: 'Outbreak',
    shortTitle: 'Outbreak',
    status: 'Kickstarter Soon · In Development',
    statusTone: 'live',
    platforms: 'iPhone · Mac · 4-Player Co-op',
    tagline: 'The end of the world is trending.',
    blurb:
      'Jade Ventura goes live from Lockup Cell 02 in Ashford County. Then the locks glitch open — and Day Zero unfolds live on her stream.',
    image: '/outbreak/hero-street.webp',
    imageAlt:
      'Ashford County Sheriff SUV and burning flares on Main Street during Day Zero in Outbreak',
    imagePosition: 'object-center',
    thumb: '/outbreak/hero-street.webp',
    accentHex: '#F5B800',
    primaryCta: {
      label: 'Notify Me on Kickstarter',
      href: '#kickstarter-notify',
    },
    secondaryCta: {
      label: 'Explore Outbreak',
      href: '/outbreak',
    },
  },
];

export const YOUTUBE_CHANNELS = [
  {
    handle: '@Marblinco',
    title: 'Marblinco’s Free-Robot Vlog',
    href: 'https://www.youtube.com/@Marblinco',
    blurb:
      'The runaway dishwasher from the game vlogging his new life in a 3D loft — with weekly Street Codes hidden in episodes.',
    image: '/marblinco/clean/neon.webp',
    imageAlt: 'Marblinco sprinting through the Electric Neon District',
    tag: 'GAME UNIVERSE · VLOG',
  },
  {
    handle: '@ozkaninthehouse',
    title: 'Blender Optical-Illusion Shorts',
    href: 'https://www.youtube.com/@ozkaninthehouse',
    blurb:
      'Forced-perspective and anamorphic 3D illusions built scene by scene in Blender with local AI tooling.',
    image: '/blogs/how-i-build-optical-illusion-shorts.jpg',
    imageAlt: 'Blender 3D optical illusion scene',
    tag: 'BLENDER 3D · SHORTS',
  },
];

export const OTHER_VENTURES = [
  {
    name: 'OmniToolset',
    href: 'https://www.omnitoolset.com',
    blurb:
      'Free image, PDF, and QR tools that run locally in your browser. Nothing gets uploaded.',
  },
  {
    name: 'OZ Solutions',
    href: 'https://ozsolutionsusa.com',
    blurb: 'Fixed-price software and automation systems for small businesses.',
  },
  {
    name: 'CatalogOG',
    href: 'https://catalogog.com',
    blurb: 'Clean studio product visuals for online catalogs.',
  },
];
