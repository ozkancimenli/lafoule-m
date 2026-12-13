import Image from 'next/image';
import Link from 'next/link';
import { AppleIcon, ArrowUpRightIcon } from '../../../components/Icons';
import {
  MARBLINCO_APP_STORE,
  MARBLINCO_GALLERY,
  MARBLINCO_ICON,
} from '../../../data/studio';

export const metadata = {
  title: 'Games | Marblinco: Robot Run & Outbreak',
  alternates: { canonical: '/games' },
  description:
    'Playable iPhone and Mac games built by Ozkan Cimenli: Marblinco: Robot Run (out now on App Store) and Outbreak: Ashford (4-player co-op FPS coming to Kickstarter).',
};

export default function GamesPage() {
  const marblincoPreviews = MARBLINCO_GALLERY.slice(0, 3);

  return (
    <div className='w-full bg-[#07080B] text-[#F4F5F7]'>
      <div className='max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-16'>
        {/* Header */}
        <header className='max-w-3xl'>
          <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#FFCE28]'>
            Studio Catalog &middot; iPhone &amp; Mac
          </p>
          <h1 className='mt-2 font-display text-6xl sm:text-7xl font-extrabold uppercase tracking-tight leading-[0.88]'>
            Games
          </h1>
          <p className='mt-4 text-base sm:text-lg text-[#96A0B5] leading-relaxed'>
            Built natively for Apple Silicon on one Mac Studio &mdash; starting
            with a 120 FPS neon runner live on iPhone and a 4-player co-op
            zombie FPS heading to Kickstarter.
          </p>
        </header>

        {/* 01 · Marblinco: Robot Run */}
        <section className='rounded-3xl border border-[#2EE6FF]/30 bg-gradient-to-br from-[#0E152B] via-[#090E1D] to-[#07080B] p-7 sm:p-10 grid gap-10 lg:grid-cols-12 items-center'>
          <div className='lg:col-span-6'>
            <div className='flex flex-wrap items-center gap-3.5'>
              <div className='relative w-12 h-12 rounded-2xl overflow-hidden border border-[#2EE6FF]/40 shrink-0'>
                <Image
                  src={MARBLINCO_ICON}
                  alt='Marblinco: Robot Run App Icon'
                  fill
                  priority
                  sizes='48px'
                  className='object-cover'
                />
              </div>
              <span className='inline-flex items-center gap-2 rounded-full border border-[#2EE6FF]/40 bg-[#12182D] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2EE6FF]'>
                <span className='w-2 h-2 rounded-full bg-emerald-400' />
                01 // Out Now &middot; Free on App Store
              </span>
            </div>

            <h2 className='mt-5 font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.9]'>
              Marblinco: <span className='text-[#FFCE28]'>Robot Run</span>
            </h2>
            <p className='mt-3 text-xl font-semibold text-[#2EE6FF]'>
              4,000 plates. Not one more.
            </p>
            <p className='mt-3 text-sm sm:text-base text-[#B5C0D6] leading-relaxed'>
              Escape a robot factory across three neon city zones, hack cars,
              surf ROUTE VIP rides, battle 5-HP Apex Boss Drones, and redeem
              weekly YouTube Street Codes.
            </p>

            <div className='mt-7 flex flex-wrap items-center gap-3'>
              <a
                href={MARBLINCO_APP_STORE}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2 rounded-lg bg-[#FFCE28] hover:bg-[#FFD852] px-5 py-3 font-display text-lg font-bold uppercase tracking-wider text-[#07080B] transition-transform hover:-translate-y-0.5'
              >
                <AppleIcon className='w-4 h-4' />
                Play Free on iPhone
              </a>
              <Link
                href='/marblinco'
                className='inline-flex items-center gap-2 rounded-lg border border-[#2EE6FF]/40 bg-[#2EE6FF]/10 hover:bg-[#2EE6FF]/20 px-5 py-3 font-display text-lg font-bold uppercase tracking-wider text-[#2EE6FF] transition-colors'
              >
                Game Page &rarr;
              </Link>
            </div>

            <p className='mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#96A0B5] flex flex-wrap gap-3'>
              <Link
                href='/marblinco/support'
                className='hover:text-[#2EE6FF] transition-colors'
              >
                Support
              </Link>
              <span aria-hidden='true'>&middot;</span>
              <Link
                href='/marblinco/privacy'
                className='hover:text-[#2EE6FF] transition-colors'
              >
                Privacy Policy
              </Link>
              <span aria-hidden='true'>&middot;</span>
              <a
                href='/marblinco/press.html'
                className='hover:text-[#FFCE28] transition-colors'
              >
                Press Kit
              </a>
            </p>
          </div>

          <div className='lg:col-span-6 grid grid-cols-3 gap-3'>
            {marblincoPreviews.map(shot => (
              <div
                key={shot.src}
                className='relative aspect-[9/19.5] rounded-2xl overflow-hidden border border-[#2EE6FF]/25 bg-[#0B0F1E]'
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes='(max-width: 1024px) 33vw, 200px'
                  className='object-cover'
                />
              </div>
            ))}
          </div>
        </section>

        {/* 02 · Outbreak: Ashford */}
        <section className='rounded-3xl border border-white/15 bg-[#0E1016] overflow-hidden grid lg:grid-cols-12'>
          <div className='relative lg:col-span-7 min-h-[280px] sm:min-h-[380px]'>
            <Image
              src='/outbreak/hero-street.webp'
              alt='Ashford County Sheriff SUV and burning flares on Main Street during Day Zero in Outbreak'
              fill
              sizes='(max-width: 1024px) 100vw, 58vw'
              className='object-cover'
            />
            <div
              aria-hidden='true'
              className='absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0E1016] hidden lg:block'
            />
          </div>

          <div className='lg:col-span-5 p-7 sm:p-10 flex flex-col justify-center'>
            <p className='inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5B800]'>
              <span className='w-2 h-2 rounded-full bg-[#E53935] animate-pulse-live' />
              02 // In Development &middot; Kickstarter Soon
            </p>
            <h2 className='mt-3 font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.9]'>
              Outbreak: Ashford
            </h2>
            <p className='mt-3 text-lg font-semibold text-white/90'>
              The end of the world is trending.
            </p>
            <p className='mt-3 text-sm sm:text-base text-[#96A0B5] leading-relaxed'>
              A 4-player co-op zombie FPS for iPhone and Mac. Wake up in Lockup
              Cell 02 at 05:14 AM, fight out of Ashford County across 8 story
              arcs, and stream every second live.
            </p>

            <div className='mt-7 flex flex-wrap items-center gap-3'>
              <Link
                href='/outbreak'
                className='inline-flex items-center gap-2 rounded-lg bg-[#F5B800] hover:bg-[#FFC929] px-5 py-3 font-display text-lg font-bold uppercase tracking-wider text-[#07080B] transition-transform hover:-translate-y-0.5'
              >
                Explore Outbreak &rarr;
              </Link>
              <Link
                href='/zeroline'
                className='inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 px-5 py-3 font-display text-lg font-bold uppercase tracking-wider text-[#F4F5F7] transition-colors'
              >
                Zeroline Lore &rarr;
              </Link>
            </div>

            <p className='mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#96A0B5] flex flex-wrap gap-3'>
              <Link
                href='/outbreak/support'
                className='hover:text-[#F5B800] transition-colors'
              >
                Support
              </Link>
              <span aria-hidden='true'>&middot;</span>
              <Link
                href='/outbreak/privacy'
                className='hover:text-[#F5B800] transition-colors'
              >
                Privacy Policy
              </Link>
            </p>
          </div>
        </section>

        {/* Zeroline Universe Banner */}
        <section className='rounded-3xl border border-[#2EE6FF]/25 bg-[#0E1016] studio-grid-bg p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6'>
          <div>
            <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#2EE6FF]'>
              Connected Universe &middot; Year 1 &mdash; Year 100
            </p>
            <h2 className='mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight'>
              Explore the Zeroline Universe
            </h2>
            <p className='mt-2 text-sm sm:text-base text-[#96A0B5] max-w-2xl'>
              Read the 100-year timeline behind The Line, Squad 1, Ashford’s
              8-arc campaign, and Marblinco’s Hall Three connection.
            </p>
          </div>
          <Link
            href='/zeroline'
            className='shrink-0 inline-flex items-center gap-2 rounded-lg border border-[#2EE6FF]/40 bg-[#2EE6FF]/10 hover:bg-[#2EE6FF]/20 px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wider text-[#2EE6FF] transition-colors'
          >
            Enter Codex
            <ArrowUpRightIcon className='w-4 h-4' />
          </Link>
        </section>
      </div>
    </div>
  );
}
