import Image from 'next/image';
import Link from 'next/link';
import { getAllBlogs, BlogPost } from '../lib/blog';

// Home page, rewritten 2026-12-01: games first, plain first-person copy, no template posts.

const MARBLINCO_APP_STORE =
  'https://apps.apple.com/us/app/marblinco-robot-run/id6838980223';

type Game = {
  name: string;
  status: string;
  live: boolean;
  blurb: string;
  image: string;
  imageAlt: string;
  portrait?: boolean;
  href: string;
  cta: string;
  external?: boolean;
};

const games: Game[] = [
  {
    name: 'Outbreak',
    status: 'In development · Kickstarter soon',
    live: false,
    blurb:
      'A first-person co-op zombie shooter for up to four players. Jade Ventura goes live from a county jail cell in Ashford, Texas. Then the locks glitch open, and the end of the world ends up on her stream.',
    image: '/outbreak/cover.jpg',
    imageAlt:
      'The Ashford County Sheriff station at dusk, a police SUV parked out front',
    href: '/outbreak',
    cta: 'About the game',
  },
  {
    name: 'Marblinco: Robot Run',
    status: 'Out now on the App Store',
    live: true,
    blurb:
      'He was built to wash dishes for the rest of his life. He ran instead. An endless runner through a neon city, starring a robot with opinions and his own YouTube vlog.',
    image: '/marblinco/shots/1.jpg',
    imageAlt: 'Marblinco the robot running down a neon city street',
    portrait: true,
    href: '/marblinco',
    cta: 'See the game',
  },
  {
    name: 'Andre: Dimension Shift',
    status: 'Off the store while I rebuild it',
    live: false,
    blurb:
      'An action adventure about a hitman and a city that turns to ink. I pulled it from the App Store to give it the update it deserves. Leave your email and you get it the day it comes back.',
    image: '/andre/hero.jpg',
    imageAlt: 'Andre walking a night street in the old city',
    href: '/andre',
    cta: 'Join the waitlist',
  },
];

const channels = [
  {
    name: '@Marblinco',
    href: 'https://www.youtube.com/@Marblinco',
    blurb: 'The robot from the game, vlogging his new life as a free robot.',
  },
  {
    name: '@ozkaninthehouse',
    href: 'https://www.youtube.com/@ozkaninthehouse',
    blurb: 'Optical-illusion Shorts I build in Blender, one scene at a time.',
  },
];

const other = [
  {
    name: 'OmniToolset',
    href: 'https://www.omnitoolset.com',
    blurb:
      'Free image, PDF and QR tools that run in your browser. Nothing gets uploaded.',
  },
  {
    name: 'OZ Solutions',
    href: 'https://ozsolutionsusa.com',
    blurb: 'Fixed-price software and automation work for small businesses.',
  },
  {
    name: 'CatalogOG',
    href: 'https://catalogog.com',
    blurb: 'Product visuals for online catalogs.',
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className='text-xs sm:text-sm uppercase tracking-[0.2em] text-dark/50 dark:text-light/50 font-semibold'>
      {children}
    </p>
  );
}

export default function Home(): JSX.Element {
  const posts: BlogPost[] = getAllBlogs()
    .filter(post => post.isPublished)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, 3);

  return (
    <main className='w-full flex flex-col items-center text-dark dark:text-light'>
      {/* Intro */}
      <section className='w-full max-w-6xl px-5 sm:px-10 pt-24 sm:pt-32 pb-16'>
        <SectionLabel>Ozkan Cimenli · Dallas, Texas</SectionLabel>
        <h1 className='mt-5 font-bold text-5xl sm:text-6xl lg:text-8xl leading-[0.95] tracking-tight'>
          I make games
          <br />
          for iPhone and Mac.
        </h1>
        <p className='mt-8 max-w-2xl text-lg sm:text-xl text-dark/70 dark:text-light/70'>
          Mostly alone, on one Mac Studio. Right now that means a zombie co-op
          shooter, a robot who quit his job, and the YouTube channels that keep
          them going.
        </p>
        <div className='mt-10 flex flex-wrap gap-3'>
          <Link
            href='/outbreak'
            className='rounded-full bg-dark dark:bg-light px-6 py-3 text-light dark:text-dark font-semibold transition-transform hover:-translate-y-0.5'
          >
            Outbreak
          </Link>
          <a
            href={MARBLINCO_APP_STORE}
            target='_blank'
            rel='noopener noreferrer'
            className='rounded-full border border-solid border-dark/20 dark:border-light/20 px-6 py-3 font-semibold transition-colors hover:bg-dark/5 dark:hover:bg-light/10'
          >
            Get Marblinco on the App Store
          </a>
        </div>
      </section>

      {/* Games */}
      <section
        id='games'
        className='w-full max-w-6xl px-5 sm:px-10 pb-20 scroll-mt-24'
      >
        <SectionLabel>Games</SectionLabel>
        <div className='mt-6 flex flex-col gap-6'>
          {games.map(game => (
            <article
              key={game.name}
              className='grid gap-0 md:grid-cols-[1.4fr_1fr] rounded-3xl overflow-hidden border border-solid border-dark/10 dark:border-light/10 bg-light dark:bg-dark'
            >
              {game.portrait ? (
                <div className='grid grid-cols-3 gap-2 p-4 sm:p-6 bg-[#1a1530]'>
                  {[1, 2, 3].map(n => (
                    <div
                      key={n}
                      className='relative aspect-[1320/2868] rounded-xl overflow-hidden'
                    >
                      <Image
                        src={`/marblinco/shots/${n}.jpg`}
                        alt={n === 1 ? game.imageAlt : ''}
                        fill
                        sizes='(max-width: 768px) 33vw, 20vw'
                        className='object-cover'
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className='relative w-full min-h-[240px] sm:min-h-[320px]'>
                  <Image
                    src={game.image}
                    alt={game.imageAlt}
                    fill
                    sizes='(max-width: 768px) 100vw, 60vw'
                    className='object-cover'
                  />
                </div>
              )}
              <div className='p-6 sm:p-10 flex flex-col justify-center'>
                <p className='text-sm font-semibold flex items-center gap-2'>
                  <span
                    className={
                      'inline-block w-2 h-2 rounded-full ' +
                      (game.live ? 'bg-emerald-500' : 'bg-amber-500')
                    }
                    aria-hidden='true'
                  />
                  <span className='text-dark/70 dark:text-light/70'>
                    {game.status}
                  </span>
                </p>
                <h2 className='mt-3 text-3xl sm:text-4xl font-bold leading-tight'>
                  {game.name}
                </h2>
                <p className='mt-4 text-base sm:text-lg text-dark/70 dark:text-light/70'>
                  {game.blurb}
                </p>
                <Link
                  href={game.href}
                  className='mt-6 font-semibold underline underline-offset-4 decoration-2 hover:decoration-accent dark:hover:decoration-accentDark self-start'
                >
                  {game.cta} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Channels + other work */}
      <section className='w-full max-w-6xl px-5 sm:px-10 pb-20 grid gap-12 md:grid-cols-2'>
        <div>
          <SectionLabel>On YouTube</SectionLabel>
          <ul className='mt-6 divide-y divide-dark/10 dark:divide-light/10'>
            {channels.map(c => (
              <li key={c.name} className='py-4'>
                <a
                  href={c.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-xl font-bold hover:underline underline-offset-4'
                >
                  {c.name}
                </a>
                <p className='mt-1 text-dark/70 dark:text-light/70'>
                  {c.blurb}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionLabel>Other things I run</SectionLabel>
          <ul className='mt-6 divide-y divide-dark/10 dark:divide-light/10'>
            {other.map(o => (
              <li key={o.name} className='py-4'>
                <a
                  href={o.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-xl font-bold hover:underline underline-offset-4'
                >
                  {o.name}
                </a>
                <p className='mt-1 text-dark/70 dark:text-light/70'>
                  {o.blurb}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How I work */}
      <section className='w-full max-w-6xl px-5 sm:px-10 pb-20'>
        <div className='rounded-3xl bg-dark text-light dark:bg-light dark:text-dark p-8 sm:p-12'>
          <SectionLabel>How I work</SectionLabel>
          <p className='mt-5 text-2xl sm:text-3xl font-bold leading-snug max-w-3xl'>
            I use AI tools every day, and I say so.
          </p>
          <p className='mt-4 max-w-3xl text-base sm:text-lg opacity-80'>
            Code assistants, image-to-3D, local voice models. They let one
            person ship what used to take a team. The ideas, the taste, the
            story and the final call on what ships are mine, and so is the blame
            when something isn&apos;t good enough yet.
          </p>
        </div>
      </section>

      {/* Writing */}
      {posts.length > 0 && (
        <section className='w-full max-w-6xl px-5 sm:px-10 pb-8'>
          <div className='flex items-baseline justify-between'>
            <SectionLabel>Writing</SectionLabel>
            <Link
              href='/blogs'
              className='text-sm font-semibold underline underline-offset-4'
            >
              All posts
            </Link>
          </div>
          <ul className='mt-6 divide-y divide-dark/10 dark:divide-light/10'>
            {posts.map(post => (
              <li key={post.slug} className='py-4'>
                <Link
                  href={post.url}
                  className='text-xl font-bold hover:underline underline-offset-4'
                >
                  {post.title}
                </Link>
                <p className='mt-1 text-dark/70 dark:text-light/70'>
                  {post.description}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
