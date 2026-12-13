export type ZerolineEra = {
  id: string;
  index: string;
  window: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  accent: 'teal' | 'amber' | 'red';
};

export type ZerolineLaw = {
  code: string;
  tag: string;
  title: string;
  body: string;
};

export type ZerolineCharacter = {
  name: string;
  role: string;
  meta: string;
  bio: string;
  accent: 'amber' | 'teal' | 'red';
};

export type OutbreakArc = {
  arc: string;
  title: string;
  episodes: string;
  window: string;
  hook: string;
};

export type ZerolineWork = {
  title: string;
  format: string;
  status: string;
  summary: string;
  href?: string;
  cta?: string;
};

export const ZEROLINE_ERAS: ZerolineEra[] = [
  {
    id: 'era-1',
    index: '01',
    window: 'YEAR 1 — YEAR 7',
    title: 'The Good Line',
    subtitle: 'Genuine medicine, private capital, and the sealed ice room',
    summary:
      'Genetics researcher Alexander and his wife Elena co-found The Line with genuinely good intentions: fighting cellular aging and disease. When Elena’s heart stops unexpectedly, Alexander seals her body inside a private ice room only he can enter — and turns the hidden core of his research toward resurrection.',
    highlights: [
      'The Line begins as a respected biotech institution attracting major private funding.',
      'Elena’s sudden passing becomes the secret hinge of the next 100 years.',
      'Only Alexander holds access to the ice room inside The Line.',
    ],
    accent: 'teal',
  },
  {
    id: 'era-2',
    index: '02',
    window: 'YEAR 7 — YEAR 16',
    title: 'The Two-Track Pivot',
    subtitle: 'Soldiers who will not die — and a secret parallel track',
    summary:
      'Scientific fame wins headlines, not profits. Facing an investor revolt ready to oust him from his own company, Alexander splits The Line into two tracks: capability-enhancing defense serums promised to governments on the front end, funding clandestine human resurrection trials in parallel behind the scenes.',
    highlights: [
      'Defense budgets save Alexander’s seat while funding hidden research.',
      'The outbreak pathogen emerges as a broken byproduct of those parallel tracks.',
      'Multiple hidden laboratories are constructed far beyond a single town.',
    ],
    accent: 'teal',
  },
  {
    id: 'era-3',
    index: '03',
    window: 'YEAR 16 — YEAR 39',
    title: 'Private Army & Route',
    subtitle: 'Hall Three, Unit 47, and the world outside the walls',
    summary:
      'Behind The Line’s public veneer operates a private military wing with a dedicated abduction unit. Subjects receive unit numbers inside Hall Three — including Unit 47, held in age-suppression stasis for a decade. Outside, tech founders The Oz and Erkan Kocdemir build Groombell, then launch Route, an intercity travel app.',
    highlights: [
      'Unit 47 (Magellan) receives ten years of age-suppression and combat serums.',
      'Multiple laboratories run in parallel; Ashford’s Hall Three is only the first exposed.',
      'Route becomes an everyday intercity travel fixture before the collapse.',
    ],
    accent: 'amber',
  },
  {
    id: 'era-4',
    index: '04',
    window: 'YEAR 40 · DAY −8 TO −1',
    title: 'Eight Days of Silence',
    subtitle: 'Hall Three ruptures — and corporate hubris hides the leak',
    summary:
      'Eight days before Day Zero, Unit 47 steals an armed security drone and blasts out of Hall Three, rupturing containment. A handful of infected personnel walk into Ashford. Refusing to burn a decades-old experiment, The Line tries to contain the leak quietly — disguising the spread as a seasonal flu.',
    highlights: [
      'Eight silent days of incubation turn a lab breach into a city-wide powder keg.',
      'Quarantine Hospital opens quietly three days before the collapse.',
      'Deep heavy bulkheads still hold The Line’s worst lab subjects — for now.',
    ],
    accent: 'amber',
  },
  {
    id: 'era-5',
    index: '05',
    window: 'YEAR 40 · DAY ZERO · 03:42 AM',
    title: 'Day Zero in Ashford',
    subtitle: '911 goes dark — and Lockup Cell 02 clicks open at 05:14 AM',
    summary:
      'At 03:42 AM, infected spill across Ashford’s streets and 911 cuts dead. At 05:14 AM, Deputy Ray Okafor wakes inside Sheriff Precinct 01 alone with travel influencer Jade Ventura. A 1–2 second security light flicker pops the cell locks open. Zero infected are inside the station — the nightmare waits on Main Street.',
    highlights: [
      'Jade recovers her single phone from the evidence room and goes live.',
      'Squad 1 forms across Day Zero: Jade, Ray, paramedic Rosa, and bus driver Tomas.',
      'Every second of survival plays out live in front of a watching chat.',
    ],
    accent: 'red',
  },
  {
    id: 'era-6',
    index: '06',
    window: 'DAY 0 → DAY 84+ & BEYOND',
    title: 'Ashford, X Road & Brightwater',
    subtitle: 'Eight arcs, sixty-four episodes, and a wider world waking up',
    summary:
      'Across roughly three months and eight story arcs, Ashford’s collapse escalates from street chaos to deep lab breaches around Day 21, harbor sieges, radio silence, and a final dawn push toward X Road and Cedar Hollow — before the clock widens to Brightwater and the remaining labs.',
    highlights: [
      '8 Arcs × 8 Episodes = 64 canonical episodes across ~84 days in Ashford.',
      'Deep Hall Three containment doors hold until Arc 3 (~Day 21).',
      'Ashford is only the opening chapter of the 100-year Zeroline spine.',
    ],
    accent: 'red',
  },
];

export const ZEROLINE_LAWS: ZerolineLaw[] = [
  {
    code: '01',
    tag: 'BIOLOGY',
    title: 'No Cure. Ever.',
    body: 'A bite always turns you. Nothing slows it down, nothing reverses it. Survival is about distance, discipline, and who covers your back.',
  },
  {
    code: '02',
    tag: 'DAY ZERO',
    title: '05:14 AM · One Phone',
    body: 'Power stays on in Precinct 01 — a 1–2 second security light flicker opens the cells with zero infected inside. Jade carries one phone, and she knows when to pause the stream.',
  },
  {
    code: '03',
    tag: 'CONTAINMENT',
    title: 'Street vs. Lab Breaches',
    body: 'Day Zero brings street infected across Ashford. The Line’s deepest containment wings — and the red-eyed giants behind them — do not breach until Arc 3.',
  },
  {
    code: '04',
    tag: 'UNIVERSE NOD',
    title: 'Hall Three’s Runaway Robot',
    body: 'Even Marblinco: Robot Run shares a playful canon nod with Zeroline: a dishwashing robot who broke out of Hall Three and surfs Route VIP cars across a neon city.',
  },
];

export const ZEROLINE_CHARACTERS: ZerolineCharacter[] = [
  {
    name: 'Jade Ventura',
    role: 'Travel Influencer · @jadeonecityaway',
    meta: 'AGE 26 · SQUAD 1',
    bio: 'Arrested the night before Day Zero, she wakes up in Lockup Cell 02, recovers her single phone from evidence, and streams the end of the world live.',
    accent: 'amber',
  },
  {
    name: 'Deputy Ray Okafor',
    role: 'Ashford County Sheriff’s Dept.',
    meta: 'AGE 41 · SILVER STAR BADGE',
    bio: 'Steady, procedural, and the only deputy left standing in Precinct 01 at 05:14 AM. Dark navy uniform, black vest, silver star — keeping strangers alive one block at a time.',
    accent: 'teal',
  },
  {
    name: 'Rosa Delgado',
    role: 'Ashford Paramedic · Station 4',
    meta: 'MEDIC · SQUAD 1',
    bio: 'Rescued during the morning chaos at the ambulance bay. Calm hands under gunfire, sharp triage instincts, and the emotional anchor when the squad fractures.',
    accent: 'amber',
  },
  {
    name: 'Tomas Reyes',
    role: 'Route 9 City Bus Driver',
    meta: 'DRIVER · SQUAD 1',
    bio: 'Knows every shortcut, overpass, and blind alley in Ashford County. Caught mid-shift when the streets collapse and pressed into steering Squad 1 out alive.',
    accent: 'teal',
  },
  {
    name: 'Alexander',
    role: 'Co-Founder of The Line',
    meta: 'YEAR 1 ARCHITECT',
    bio: 'Started with genuine medicine and a vow to save Elena. Refusal to let go turned a biotech breakthrough into multiple black-site labs and a private army.',
    accent: 'red',
  },
  {
    name: 'Unit 47 · Magellan',
    role: 'Hall Three Escapee',
    meta: 'DAY −8 BREACH',
    bio: 'Held in age-suppression stasis for ten years before hijacking an armed security drone and blowing open Hall Three — triggering the eight-day countdown to Day Zero.',
    accent: 'red',
  },
];

export const OUTBREAK_ARCS: OutbreakArc[] = [
  {
    arc: 'ARC 01',
    title: 'Day Zero',
    episodes: 'Ep 01–08',
    window: 'Day 0 → Day 1',
    hook: 'Lockup Cell 02, Main Street first contact, ambulance bay rescue, and an 11 mph Route 9 bus run.',
  },
  {
    arc: 'ARC 02',
    title: 'Red Code',
    episodes: 'Ep 09–16',
    window: 'Day 1 → ~Day 12',
    hook: 'Overpass survival, DMV, Quarantine Wing triage, elevator defense, and a rooftop betrayal.',
  },
  {
    arc: 'ARC 03',
    title: 'Off Air',
    episodes: 'Ep 17–24',
    window: '~Day 12 → ~Day 21',
    hook: 'Underground metro tunnels with the stream dark — until Day X breaks the inner lab bulkheads open.',
  },
  {
    arc: 'ARC 04',
    title: 'Without Her',
    episodes: 'Ep 25–32',
    window: '~Day 21 → ~Day 49',
    hook: 'Leadership fractures under pressure as the squad pushes through field hospitals toward the water.',
  },
  {
    arc: 'ARC 05',
    title: 'Harbor',
    episodes: 'Ep 33–40',
    window: '~Day 49 → ~Day 70',
    hook: 'Rioting docks, drawbridge levers, container mazes, and a desperate last stand on the pier.',
  },
  {
    arc: 'ARC 06',
    title: 'Return',
    episodes: 'Ep 41–48',
    window: '~Day 70 → ~Day 74',
    hook: 'An unexpected intervention from above changes the squad’s odds — and nobody comes back unchanged.',
  },
  {
    arc: 'ARC 07',
    title: 'Radio Silence',
    episodes: 'Ep 49–56',
    window: '~Day 74 → ~Day 82',
    hook: 'A looping signal from Clearwater, church shelters, and an agonizing march along Route 9.',
  },
  {
    arc: 'ARC 08',
    title: 'X Road',
    episodes: 'Ep 57–64',
    window: '~Day 82 → ~Day 84+',
    hook: 'One last live broadcast, an overpass gauntlet, dawn at X Road, and the road beyond Ashford.',
  },
];

export const ZEROLINE_WORKS: ZerolineWork[] = [
  {
    title: 'Outbreak: Ashford',
    format: '4-Player Co-op FPS · iPhone & Mac',
    status: 'IN DEVELOPMENT · KICKSTARTER SOON',
    summary:
      'The flagship playable entry in the Zeroline universe — 8 arcs and 64 episodes following Squad 1 from 05:14 AM on Day Zero.',
    href: '/outbreak',
    cta: 'Explore Outbreak',
  },
  {
    title: 'Marblinco: Robot Run',
    format: '120 FPS Endless Runner · iPhone',
    status: 'OUT NOW · HALL THREE NOD',
    summary:
      'Live on the App Store with a playful Zeroline Easter egg: an escaped Hall Three dishwasher robot surfing Route VIP rides across a neon city.',
    href: '/marblinco',
    cta: 'Play Marblinco',
  },
  {
    title: 'Zeroline — The Book',
    format: 'Master Prose Chronicle',
    status: 'ONGOING CANON SPINE',
    summary:
      'The origin narrative tracing Year 1 through Day Zero — Alexander, Elena, the sealed ice room, and the birth of The Line.',
  },
  {
    title: 'Eight Days',
    format: 'Pre-Day 0 Mini-Series Concept',
    status: 'CANON BIBLE',
    summary:
      'A tense medical and institutional cover-up chronicling Day −8 to Day 0, 03:42 AM inside Ashford and Quarantine Hospital.',
  },
  {
    title: 'Ashford PD: Code Red & Dead Drop',
    format: 'Parallel Universe Stories',
    status: 'PROTOTYPES & CANON',
    summary:
      'Parallel perspectives during Ashford’s collapse: Henley’s patrol squad on the streets and Unit 47’s rooftop drone run.',
  },
  {
    title: 'Outbreak: Brightwater & Beyond',
    format: 'Series 2 · Anthology · Endgame',
    status: 'PLANNED EXPANSION',
    summary:
      'Chloé Bennett in Brightwater, untold tales across The Line’s hidden global labs, and the final convergence.',
  },
];
