import Image from 'next/image';
import Link from 'next/link';
import AndreWaitlist from '../../../components/Andre/AndreWaitlist';
import { ANDRE_GALLERY } from '../../../data/studio';

export const metadata = {
  title: 'Andre: Dimension Shift | Coming back soon',
  alternates: { canonical: '/andre' },
  description:
    'A story-driven action adventure for iPhone, iPad and Mac. Andre is getting a big update. Join the waitlist and get it the day it returns.',
  openGraph: {
    title: 'Andre: Dimension Shift | Coming back soon',
    description:
      'Ink monsters, a shield-bearing mid-boss and a boss waiting in the Ink Cistern. Join the waitlist.',
    images: ['/andre/hero.jpg'],
  },
};

const UPDATE_HIGHLIGHTS = [
  {
    code: '01',
    title: 'The Ink Cistern',
    body: 'A dedicated boss arena hidden beneath the city square. Track down the boss key, unseal the heavy doors, and descend.',
  },
  {
    code: '02',
    title: 'The Periscopes',
    body: 'A predatory boss that chains leaps, lunges, and combo sweeps. Parry on timing, bait charges into stone pillars, and shatter its armor.',
  },
  {
    code: '03',
    title: 'The Bulwark',
    body: 'A towering shield-bearing mid-boss that stays impenetrable until it commits to an attack window.',
  },
  {
    code: '04',
    title: 'Reworked Combat Feel',
    body: 'Overhauled combat camera, crisp hit-stop and impact reactions, and readable tells on both sides of every duel.',
  },
];

export default function AndrePage() {
  const combatShots = ANDRE_GALLERY.slice(1);

  return (
    <article className='w-full bg-[#07080B] text-[#F4F5F7]'>
      {/* Full-bleed noir banner */}
      <section className='relative w-full min-h-[56svh] flex items-end overflow-hidden border-b border-white/10'>
        <Image
          src='/andre/hero.jpg'
          alt='Andre walking down a rainy street at night'
          fill
          priority
          sizes='100vw'
          className='object-cover'
        />
        <div
          aria-hidden='true'
          className='absolute inset-0 bg-gradient-to-r from-[#07080B]/90 via-[#07080B]/40 to-transparent'
        />
        <div
          aria-hidden='true'
          className='absolute inset-0 bg-gradient-to-t from-[#07080B] via-transparent to-[#07080B]/30'
        />

        <div className='relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20'>
          <p className='inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#07080B]/75 backdrop-blur-md px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5B800]'>
            <span className='w-2 h-2 rounded-full bg-[#F5B800]' />
            iPhone &middot; iPad &middot; Mac &middot; Rebuilding
          </p>
          <h1 className='mt-4 font-display text-6xl sm:text-7xl font-extrabold uppercase tracking-tight leading-[0.88]'>
            Andre: Dimension Shift
          </h1>
          <p className='mt-4 max-w-2xl text-base sm:text-lg text-[#C4CCDC] leading-relaxed'>
            A hitman wakes up in a city tearing itself apart. Ink crawls out of
            the asphalt, streets fracture into floating islands, and something
            watches from beneath the square. Andre fights through with his fists
            and a shield.
          </p>
        </div>
      </section>

      <div className='w-full max-w-6xl mx-auto px-5 sm:px-8 py-16 space-y-16'>
        <div className='max-w-3xl'>
          <AndreWaitlist />
        </div>

        <section>
          <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#96A0B5]'>
            Overhaul Scope
          </p>
          <h2 className='mt-1.5 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight'>
            What&apos;s in the Update
          </h2>
          <div className='mt-6 grid gap-4 sm:grid-cols-2'>
            {UPDATE_HIGHLIGHTS.map(item => (
              <div
                key={item.code}
                className='rounded-2xl border border-white/10 bg-[#0E1016] p-6'
              >
                <p className='font-mono text-xs text-[#F5B800] tracking-[0.2em]'>
                  {item.code}
                </p>
                <h3 className='mt-2 font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide'>
                  {item.title}
                </h3>
                <p className='mt-2 text-sm sm:text-base text-[#96A0B5] leading-relaxed'>
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#96A0B5]'>
            Combat &amp; World Captures
          </p>
          <div className='mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4'>
            {combatShots.map(s => (
              <figure
                key={s.src}
                className='rounded-2xl overflow-hidden border border-white/10 bg-[#0E1016]'
              >
                <div className='relative aspect-[1600/736]'>
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    sizes='(max-width: 640px) 100vw, 33vw'
                    className='object-cover'
                  />
                </div>
                <figcaption className='px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#96A0B5]'>
                  {s.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <p className='text-sm text-[#96A0B5] pt-4 border-t border-white/10'>
          Already have the game? It stays on your device.{' '}
          <Link
            className='text-[#F5B800] hover:underline underline-offset-4'
            href='/andre/support'
          >
            Support
          </Link>{' '}
          &middot;{' '}
          <Link
            className='text-[#F5B800] hover:underline underline-offset-4'
            href='/andre/privacy'
          >
            Privacy Policy
          </Link>
        </p>
      </div>
    </article>
  );
}
