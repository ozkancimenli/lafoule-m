export const MARBLINCO_APP_STORE =
  'https://apps.apple.com/us/app/marblinco-robot-run/id6838980223';

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  badge: 'IN-ENGINE' | 'GAMEPLAY' | 'CONCEPT';
};

export type HeroSlide = {
  id: 'outbreak' | 'marblinco' | 'andre';
  index: string;
  title: string;
  shortTitle: string;
  status: string;
  statusTone: 'live' | 'out' | 'rebuild';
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

export const MARBLINCO_GALLERY: GalleryItem[] = [
  {
    src: '/marblinco/clean/hero.webp',
    alt: 'Marblinco wearing a Viking helmet and yellow dishwashing gloves sprinting through a neon city street',
    caption: 'Electric Neon District',
    badge: 'IN-ENGINE',
  },
  {
    src: '/marblinco/clean/drones.webp',
    alt: 'Marblinco outrunning twin hovering security drones down a cyberpunk avenue',
    caption: 'Security Drone Pursuit',
    badge: 'IN-ENGINE',
  },
  {
    src: '/marblinco/clean/vip.webp',
    alt: 'Marblinco surfing on top of a black ROUTE VIP SUV through neon traffic',
    caption: 'ROUTE VIP Car Surf',
    badge: 'GAMEPLAY',
  },
  {
    src: '/marblinco/clean/roof.webp',
    alt: 'Marblinco racing through shipping containers in the Coastal Twilight Harbor',
    caption: 'Coastal Twilight Harbor',
    badge: 'GAMEPLAY',
  },
  {
    src: '/marblinco/clean/boss.webp',
    alt: 'Marblinco facing Supervisor Boss Drones at sunset in Golden Hour Downtown',
    caption: 'Apex Supervisor Boss Drone',
    badge: 'GAMEPLAY',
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
    id: 'outbreak',
    index: '01',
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
  {
    id: 'marblinco',
    index: '02',
    title: 'Marblinco: Robot Run',
    shortTitle: 'Marblinco',
    status: 'Out Now · Free on App Store',
    statusTone: 'out',
    platforms: 'iPhone · 60fps Endless Runner',
    tagline: '4,000 plates. Not one more.',
    blurb:
      'Built to wash dishes forever, he escaped the factory instead. Hack traffic, surf VIP rides, battle Apex Boss Drones, and watch his YouTube vlog.',
    image: '/marblinco/clean/hero.webp',
    imageAlt:
      'Marblinco the runaway robot sprinting through a glowing neon city',
    imagePosition: 'object-[50%_62%]',
    thumb: '/marblinco/clean/hero.webp',
    accentHex: '#2EE6FF',
    primaryCta: {
      label: 'Play Free on iPhone',
      href: MARBLINCO_APP_STORE,
      external: true,
    },
    secondaryCta: {
      label: 'See Marblinco',
      href: '/marblinco',
    },
  },
  {
    id: 'andre',
    index: '03',
    title: 'Andre: Dimension Shift',
    shortTitle: 'Andre',
    status: 'Rebuilding · Waitlist Open',
    statusTone: 'rebuild',
    platforms: 'iPhone · iPad · Mac · Action Adventure',
    tagline: 'A hitman. A city turning to ink.',
    blurb:
      'Pulled from the store for a ground-up combat and boss overhaul — featuring The Ink Cistern, The Periscopes, and The Bulwark.',
    image: '/andre/hero.jpg',
    imageAlt: 'Andre walking down a rainy noir street at night',
    imagePosition: 'object-center',
    thumb: '/andre/hero.jpg',
    accentHex: '#F4F5F7',
    primaryCta: {
      label: 'Join the Waitlist',
      href: '/andre',
    },
    secondaryCta: {
      label: 'See What’s Coming',
      href: '/andre',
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
    image: '/marblinco/clean/boss.webp',
    imageAlt: 'Marblinco facing drones in the neon city',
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
