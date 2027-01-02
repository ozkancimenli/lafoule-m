export const VENTURA_DEMO = '/ventura/mezetsi-v6.html';
export const VENTURA_ISSUE =
  'https://github.com/anomalyco/bloodshot/issues/1413';

export type VenturaEntry = {
  slug: string;
  category: 'World' | 'Places' | 'Systems' | 'Development';
  title: string;
  summary: string;
  status: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  };
  sections: { title: string; text: string[] }[];
  source: string;
};

export const VENTURA_ENTRIES: VenturaEntry[] = [
  {
    slug: 'the-world',
    category: 'World',
    title: 'The world before the player',
    summary:
      'Sixteen people. No inherited names. Ten thousand years of simulated history.',
    status: 'Recorded simulation · Seed 43',
    sections: [
      {
        title: 'The beginning',
        text: [
          'Ventura is a world-building and MMORPG experiment. The current center-only 0.26 run started with sixteen humans, one settlement and no predefined language or world name. Seven outer regions remained closed.',
        ],
      },
      {
        title: 'What emerged',
        text: [
          'The recorded seed-43 run reached year 10,000 with 590 settlements, 92 independent political centers and a modeled population of 8,334,742. The population is aggregated; this was not a server hosting eight million individual players or independently simulated character profiles.',
        ],
      },
      {
        title: 'What it means',
        text: [
          'Settlements, organizations and names were generated from rules rather than a prewritten chronology. Another seed can produce a different history. This is one simulation record, not a fixed promise about the final game.',
        ],
      },
    ],
    source: 'Ventura 0.26 center simulation and seed-43 development records.',
  },
  {
    slug: 'geography',
    category: 'World',
    title: 'The eight continents',
    summary:
      'One starting human continent, seven beyond its barriers, and a much wider world to discover.',
    status: 'World design · Current simulation is center-only',
    sections: [
      {
        title: 'A world beyond Mezetsi',
        text: [
          'Ventura is designed as eight continents, not a single town. The first sixteen humans begin on the main continent; dragon guardians prevent passage to the seven others at the beginning. The other continents may have their own histories, cultures and inhabitants.',
        ],
      },
      {
        title: 'Availability at this stage',
        text: [
          'The standalone Mezetsi test yard is the only playable browser snapshot on this site. It does not represent the actual size or complete profession roster of the town. The design retains all canonical professions and separates simulation from player-area unlocks. The other regions are locked or in development. A future region-by-region rollout starts with the starting village, but no additional areas, travel routes or unlock conditions are claimed here.',
        ],
      },
      {
        title: 'What is known, and what is not',
        text: [
          'The first playable town and the center-only simulation deliberately cover only a small part of that design. In the current center run, the seven closed simulation regions do not run settlement, economy, migration, language or political simulation. Those region slots are not a finished map of the other continents. Their detailed names and geography remain open.',
        ],
      },
      {
        title: 'Beyond the land',
        text: [
          'The design also reserves separate guardian roles for Hell, the underground and the sky. Their geography and playable systems are not implemented in the public prototype. The design distinguishes those realms from the eight continents.',
        ],
      },
    ],
    source:
      'Living-world design notebook: eight-continents design (§19), guardians (§37), and center-only current simulation.',
  },
  {
    slug: 'mezetsi',
    category: 'Places',
    title: 'Mezetsi',
    summary:
      'A town where a traveler, a baker and a bridge can change a market.',
    status: 'Playable prototype · Shared-world pilot separate',
    image: {
      src: '/ventura/tavern-concept.jpg',
      width: 1280,
      height: 720,
      alt: 'Cutaway pixel-art tavern with travelers, a fireplace and an innkeeper',
      caption:
        'Original tavern concept for the local shared-market experiment; not a live game screenshot.',
    },
    sections: [
      {
        title: 'The tavern',
        text: [
          'Mezetsi is the capital in the center-region tavern prototype. A traveler says the bridge is closed. The innkeeper has a delivery record for flour and nails with a bridge seal and a morning delivery time. The player compares the sources before making a choice.',
        ],
      },
      {
        title: 'A choice changes the market',
        text: [
          'In the local pilot, checking the market can remove one flour offer; taking the bridge decision can affect delivery. Two visitors in different browser sessions were tested making complementary decisions in the same local world.',
        ],
      },
      {
        title: 'Explore the workshop',
        text: [
          'The standalone isometric workshop prototype is a separate, small-scale test yard, not a representation of the complete town or all of its professions. Walk from the mill across the bridge to the bakery, then explore six small tool puzzles. It does not connect to the shared-world database.',
        ],
      },
    ],
    source:
      'Mezetsi tavern design, local shared-world pilot, and accepted January 2 workshop build.',
  },
  {
    slug: 'the-economy',
    category: 'Systems',
    title: 'The economy',
    summary:
      'Flour, transport, household budgets and trade that reacts to decisions.',
    status: 'Local simulation and playable test',
    sections: [
      {
        title: 'A shared supply',
        text: [
          'A local basin experiment models daily grain, freight, movement and allegiance across 584 settlements. Orders and delivery costs change together rather than being isolated flavor text.',
        ],
      },
      {
        title: 'The price of flour',
        text: [
          'In the tavern scenario the baker has eight copper and needs a sack of flour. One choice changes an offer from eight to ten copper; a separate player can deliver a record that returns the sack to the market. The market state was tested locally, not in a published multiplayer game.',
        ],
      },
      {
        title: 'Scope',
        text: [
          'The local pilot uses persistent world state and simulated budgets. There is no real-money trade in the public workshop prototype; the longer-term economy remains under development.',
        ],
      },
    ],
    source: 'Ventura basin model and documented Mezetsi shared-market test.',
  },
  {
    slug: 'languages-and-names',
    category: 'Systems',
    title: 'Languages & names',
    summary:
      'Languages can spread, split, disappear — and leave their names behind.',
    status: 'Recorded simulation · Seed 43',
    sections: [
      {
        title: 'A world with no inherited names',
        text: [
          'The language experiment gives communities sounds and a small initial vocabulary. Names are generated and can change with trade, migration, war and cultural contact. This is an abstract language model, not a simulation of full natural-language acquisition.',
        ],
      },
      {
        title: 'The record',
        text: [
          'The center-region record contains 82 languages and 95 dialects. In the final census, 21 languages and 30 dialects still had living speakers under the model’s definitions. These counts belong to one historical run.',
        ],
      },
      {
        title: 'Memory survives a language',
        text: [
          'Simbiki, one generated world-name candidate, persisted after its originating Gibi dialect disappeared. The project is named Ventura; generated alternatives belong to the recorded experiment.',
        ],
      },
    ],
    source:
      'Ventura 0.26 language model documentation and center seed-43 census.',
  },
  {
    slug: 'the-workshop',
    category: 'Development',
    title: 'The local workshop',
    summary:
      'From a local language model’s raw code to a playable Blood/WebAssembly scene.',
    status: 'Accepted standalone snapshot · January 2, 2027',
    image: {
      src: '/ventura/mezetsi-workshop.png',
      width: 1024,
      height: 850,
      alt: 'Mezetsi’s sixth workshop puzzle with two controls and a target gauge',
      caption:
        'Actual capture of the sixth accepted episode, in its original Turkish interface.',
    },
    sections: [
      {
        title: 'Built in layers',
        text: [
          'Qwen 4 35B A3B generated code for the experimental isometric scene and later puzzle mechanics. The first response did not compile. Codex corrected numeric types, rendering, collision and the browser host, while Qwen iterated on the art and code. The prototype has no imported imagery.',
        ],
      },
      {
        title: 'The acceptance gate',
        text: [
          'The Blood 0.0.28 build compiles to WebAssembly. The January 2 snapshot recorded 768 movement checks, successful smoke and marker checks, and all six episodes passing at both 390 and 1024 pixel viewport widths. In episode six, a Qwen-generated rule failed the solvability gate. Codex replaced only that rule; the verified solution and mobile/desktop checks passed. Generated candidates must have reachable puzzle goals; failed candidates are not promoted.',
        ],
      },
      {
        title: 'A separate benchmark',
        text: [
          'A recorded equipment-routing benchmark reduced the median batch time from 0.7775 to 0.5275 seconds using Blood for 682,112 distances. Full-world processing did not improve: 2.6993 versus 2.7160 seconds. This supports exploring Blood for specific work, not rewriting the whole engine for speed alone.',
        ],
      },
      {
        title: 'Bloodshot is not the renderer yet',
        text: [
          'A separate local Bloodshot experiment rendered the tool’s Celadon demonstration. Issue #1413 is an open feature suggestion about JSON parameter round-tripping, not a fix or proof of Ventura integration.',
        ],
      },
    ],
    source:
      'Accepted workshop build v6, local Blood benchmark, and public Bloodshot issue #1413.',
  },
];

export function getVenturaEntry(slug: string): VenturaEntry | undefined {
  return VENTURA_ENTRIES.find(entry => entry.slug === slug);
}
