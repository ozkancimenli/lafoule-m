export type ZerolineEra = {
  id: string;
  index: string;
  window: string;
  status: 'OPEN' | 'PARTIAL' | 'SEALED';
  title: string;
  line: string;
  accent: 'teal' | 'amber' | 'red';
};

export type ZerolineChapter = {
  title: string;
  format: string;
  status: string;
  summary: string;
  href?: string;
  cta?: string;
};

export const ZEROLINE_ERAS: ZerolineEra[] = [
  {
    id: 'signal-1',
    index: '01',
    window: 'SIGNAL 01',
    status: 'OPEN',
    title: 'Ashford',
    line: 'An ordinary morning until the town went quiet.',
    accent: 'teal',
  },
  {
    id: 'signal-2',
    index: '02',
    window: 'SIGNAL 02',
    status: 'PARTIAL',
    title: 'The Broadcast',
    line: 'One live stream stayed on. Millions watched.',
    accent: 'amber',
  },
  {
    id: 'signal-3',
    index: '03',
    window: 'SIGNAL 03',
    status: 'SEALED',
    title: 'Beyond',
    line: 'Not every question has a public answer.',
    accent: 'red',
  },
];

export const ZEROLINE_CHAPTERS: ZerolineChapter[] = [
  {
    title: 'Outbreak',
    format: '4-Player Co-op FPS · iPhone & Mac',
    status: 'FIRST CHAPTER · IN DEVELOPMENT',
    summary: 'Day Zero in Ashford. 4-player co-op FPS for iPhone and Mac.',
    href: '/outbreak',
    cta: 'Explore Outbreak',
  },
  {
    title: 'More Chapters',
    format: 'Future Stories',
    status: 'UNANNOUNCED',
    summary: 'Future stories in the same world. Announced when ready.',
  },
];
