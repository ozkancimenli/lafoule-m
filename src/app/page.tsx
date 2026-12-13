import Image from 'next/image';
import Link from 'next/link';
import { getAllBlogs, BlogPost } from '../lib/blog';
import HeroStage from '../components/Home/HeroStage';
import MediaGallery from '../components/Outbreak/MediaGallery';
import MarblincoStage from '../components/Studio/MarblincoStage';
import LaunchAlertForm from '../components/Studio/LaunchAlertForm';
import {
  AppleIcon,
  ArrowUpRightIcon,
  PlayIcon,
  YoutubeIcon,
} from '../components/Icons';
import {
  MARBLINCO_APP_STORE,
  OUTBREAK_GALLERY,
  OUTBREAK_PILLARS,
  YOUTUBE_CHANNELS,
} from '../data/studio';

const STUDIO_SPECS = [
  { label: 'TEAM SIZE', value: '01 SOLO' },
  { label: 'ENGINE & 3D', value: 'UNITY · BLENDER' },
  { label: 'WORKSTATION', value: 'MAC STUDIO' },
  { label: 'PLATFORMS', value: 'iPHONE · MAC' },
];

export default function Home(): JSX.Element {
  const posts: BlogPost[] = getAllBlogs()
    .filter(post => post.isPublished)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, 3);

  return (
    <main className='w-full flex flex-col items-center bg-[#07080B] text-[#F4F5F7]'>
      {/* 1. Full-Bleed Cinematic Hero Stage */}
      <HeroStage />

      {/* 2. Flagship Deep-Dive — Outbreak */}
      <section
        id='games'
        className='w-full max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-20'
      >
        <div className='flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10'>
          <div>
            <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#F5B800]'>
              01 // Flagship &middot; In Development
            </p>
            <h2 className='mt-2 font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight leading-[0.9]'>
              Outbreak &mdash; Day Zero in Ashford
            </h2>
          </div>
          <Link
            href='/outbreak'
            className='inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F4F5F7] hover:text-[#F5B800] border-b border-white/25 hover:border-[#F5B800] pb-1.5 self-start lg:self-end transition-colors'
          >
            Full Outbreak Dossier &rarr;
          </Link>
        </div>

        <MediaGallery
          items={OUTBREAK_GALLERY.slice(0, 4)}
          title='Outbreak In-Engine Gallery'
        />

        {/* 4 Tactical Pillars */}
        <div className='mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {OUTBREAK_PILLARS.map(pillar => (
            <div
              key={pillar.code}
              className='relative rounded-2xl border border-white/10 bg-[#0E1016] p-6 transition-colors hover:border-[#F5B800]/40'
            >
              <span
                aria-hidden='true'
                className='absolute top-0 left-6 w-8 h-[2px] bg-[#F5B800]'
              />
              <p className='font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5B800]'>
                {pillar.code} &middot; {pillar.tag}
              </p>
              <h3 className='mt-3 font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7]'>
                {pillar.title}
              </h3>
              <p className='mt-2.5 text-sm text-[#96A0B5] leading-relaxed'>
                {pillar.text}
              </p>
            </div>
          ))}
        </div>

        {/* Embedded Kickstarter Launch Alert Band */}
        <div
          id='kickstarter-notify'
          className='mt-8 rounded-2xl border border-[#F5B800]/30 bg-gradient-to-br from-[#141720] via-[#0E1016] to-[#0B0D12] p-6 sm:p-10 grid gap-8 lg:grid-cols-12 items-center scroll-mt-24'
        >
          <div className='lg:col-span-6'>
            <div className='inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5B800]'>
              <span
                aria-hidden='true'
                className='w-2 h-2 rounded-full bg-[#E53935] animate-pulse-live'
              />
              Kickstarter Launching Soon
            </div>
            <h3 className='mt-2 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight'>
              Be First in Lockup Cell 02
            </h3>
            <p className='mt-2 text-sm sm:text-base text-[#96A0B5]'>
              The opening jail and Ashford County Sheriff Precinct are already
              running on Mac. Leave your email and get one alert the moment
              Kickstarter goes live.
            </p>
          </div>
          <div className='lg:col-span-6 lg:flex lg:justify-end'>
            <LaunchAlertForm
              variant='outbreak'
              buttonLabel='Alert Me on Launch'
            />
          </div>
        </div>
      </section>

      {/* 3. Play Right Now — Marblinco: Robot Run */}
      <section
        id='marblinco'
        className='w-full border-y border-white/10 bg-gradient-to-b from-[#090D1A] via-[#070912] to-[#07080B] py-24'
      >
        <div className='max-w-7xl mx-auto px-5 sm:px-8 grid gap-12 lg:grid-cols-12 items-center'>
          <div className='lg:col-span-6'>
            <MarblincoStage />
          </div>

          <div className='lg:col-span-6'>
            <div className='inline-flex items-center gap-2 rounded-full border border-[#2EE6FF]/35 bg-[#2EE6FF]/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2EE6FF]'>
              <span
                aria-hidden='true'
                className='w-2 h-2 rounded-full bg-emerald-400'
              />
              02 // Out Now &middot; Free on App Store
            </div>

            <h2 className='mt-4 font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.9]'>
              Marblinco: <span className='text-[#FFCE28]'>Robot Run</span>
            </h2>

            <p className='mt-4 text-xl font-semibold text-[#2EE6FF]'>
              4,000 plates. Not one more.
            </p>

            <p className='mt-3 text-base sm:text-lg text-[#B5C0D6] leading-relaxed'>
              He was built to wash dishes for the rest of his life. He escaped
              the factory instead. Sprint across three neon city zones, surf
              ROUTE VIP rides, hack barriers, and take down 5-HP Apex Boss
              Drones.
            </p>

            <div className='mt-6 flex flex-wrap gap-2'>
              {[
                '3 Neon City Zones',
                'EMP Car Hacks & Bosses',
                'iCloud + Weekend 2X',
                'Weekly Vlog Codes',
              ].map(chip => (
                <span
                  key={chip}
                  className='font-mono text-[11px] uppercase tracking-[0.14em] px-3 py-1.5 rounded-md border border-[#2EE6FF]/20 bg-[#10172A] text-[#C9D6F0]'
                >
                  {chip}
                </span>
              ))}
            </div>

            <div className='mt-8 flex flex-wrap items-center gap-3.5'>
              <a
                href={MARBLINCO_APP_STORE}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2.5 rounded-lg bg-[#FFCE28] hover:bg-[#FFD852] px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wider text-[#07080B] shadow-lg transition-transform hover:-translate-y-0.5'
              >
                <AppleIcon className='w-4 h-4' />
                Download Free on iPhone
              </a>
              <Link
                href='/marblinco'
                className='inline-flex items-center gap-2 rounded-lg border border-[#2EE6FF]/35 bg-[#2EE6FF]/10 hover:bg-[#2EE6FF]/20 px-5 py-3.5 font-display text-lg font-bold uppercase tracking-wider text-[#2EE6FF] transition-colors'
              >
                Game Details &rarr;
              </Link>
              <a
                href='https://www.youtube.com/@Marblinco'
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#96A0B5] hover:text-white transition-colors px-2 py-2'
              >
                Watch @Marblinco
                <ArrowUpRightIcon className='w-3.5 h-3.5' />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. In The Vault — Andre: Dimension Shift */}
      <section
        id='andre'
        className='w-full max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-10'
      >
        <div className='relative rounded-3xl overflow-hidden border border-white/12 bg-[#0E1016] grid lg:grid-cols-12'>
          <div className='relative lg:col-span-7 min-h-[260px] sm:min-h-[360px]'>
            <Image
              src='/andre/hero.jpg'
              alt='Andre walking down a rainy street at night'
              fill
              sizes='(max-width: 1024px) 100vw, 60vw'
              className='object-cover'
            />
            <div
              aria-hidden='true'
              className='absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0E1016] hidden lg:block'
            />
            <div
              aria-hidden='true'
              className='absolute inset-0 bg-gradient-to-t from-[#0E1016] via-transparent to-transparent lg:hidden'
            />
          </div>

          <div className='lg:col-span-5 p-7 sm:p-10 flex flex-col justify-center'>
            <p className='font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5B800] flex items-center gap-2'>
              <span
                aria-hidden='true'
                className='w-2 h-2 rounded-full bg-[#F5B800]'
              />
              03 // Rebuilding &middot; Waitlist Open
            </p>
            <h2 className='mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[0.92]'>
              Andre: Dimension Shift
            </h2>
            <p className='mt-4 text-sm sm:text-base text-[#96A0B5] leading-relaxed'>
              An action adventure about a hitman and a city turning to ink.
              Pulled from the App Store for a full combat overhaul, boss arena,
              and shield-parry encounters.
            </p>

            <div className='mt-5 grid grid-cols-2 gap-2.5'>
              <div className='relative aspect-[16/9] rounded-lg overflow-hidden border border-white/10'>
                <Image
                  src='/andre/fight1.jpg'
                  alt='Andre blocking an ink creature with his shield'
                  fill
                  sizes='200px'
                  className='object-cover'
                />
              </div>
              <div className='relative aspect-[16/9] rounded-lg overflow-hidden border border-white/10'>
                <Image
                  src='/andre/rift.jpg'
                  alt='Andre standing before the dimensional rift'
                  fill
                  sizes='200px'
                  className='object-cover'
                />
              </div>
            </div>

            <Link
              href='/andre'
              className='mt-7 inline-flex items-center gap-2 self-start rounded-lg border border-white/20 bg-white/5 hover:bg-[#F5B800] hover:border-[#F5B800] hover:text-[#07080B] px-5 py-3 font-display text-lg font-bold uppercase tracking-wider text-[#F4F5F7] transition-all'
            >
              Join the Waitlist &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 5. From The Studio — YouTube Channels, Solo Craft & Devlog */}
      <section
        id='studio'
        className='w-full max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-8'
      >
        {/* Visual YouTube Channel Cards */}
        <div className='flex items-end justify-between gap-4 mb-6'>
          <div>
            <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#96A0B5]'>
              Broadcast &amp; Shorts
            </p>
            <h2 className='mt-1.5 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight'>
              Watch the Worlds Live
            </h2>
          </div>
        </div>

        <div className='grid gap-6 md:grid-cols-2'>
          {YOUTUBE_CHANNELS.map(channel => (
            <a
              key={channel.handle}
              href={channel.href}
              target='_blank'
              rel='noopener noreferrer'
              className='group relative rounded-2xl overflow-hidden border border-white/12 bg-[#0E1016] min-h-[240px] flex flex-col justify-end p-6 sm:p-8 transition-all hover:border-[#F5B800]/50'
            >
              <Image
                src={channel.image}
                alt={channel.imageAlt}
                fill
                sizes='(max-width: 768px) 100vw, 50vw'
                className='object-cover opacity-40 group-hover:opacity-55 group-hover:scale-105 transition-all duration-500'
              />
              <div
                aria-hidden='true'
                className='absolute inset-0 bg-gradient-to-t from-[#07080B] via-[#07080B]/70 to-[#07080B]/20'
              />
              <div className='relative z-10'>
                <div className='flex items-center justify-between gap-4'>
                  <span className='inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5B800]'>
                    <YoutubeIcon className='w-4 h-4' />
                    {channel.tag}
                  </span>
                  <span className='w-9 h-9 rounded-full border border-white/20 bg-[#07080B]/70 flex items-center justify-center text-white group-hover:bg-[#F5B800] group-hover:text-[#07080B] group-hover:border-[#F5B800] transition-colors'>
                    <PlayIcon className='w-4 h-4 ml-0.5' />
                  </span>
                </div>
                <h3 className='mt-3 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white flex items-center gap-2'>
                  {channel.handle}
                  <ArrowUpRightIcon className='w-5 h-5 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform' />
                </h3>
                <p className='mt-2 text-sm sm:text-base text-[#C4CCDC] max-w-md'>
                  {channel.blurb}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Solo Studio Manifesto */}
        <div className='mt-10 rounded-3xl border border-white/10 bg-[#0E1016] studio-grid-bg p-7 sm:p-12'>
          <div className='grid gap-8 lg:grid-cols-12 items-center'>
            <div className='lg:col-span-7'>
              <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#F5B800]'>
                How The Studio Works
              </p>
              <h2 className='mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[0.95]'>
                One Developer. One Mac Studio. Zero Publisher.
              </h2>
              <p className='mt-4 text-base sm:text-lg text-[#96A0B5] leading-relaxed max-w-2xl'>
                Code assistants, image-to-3D, and local voice models handle the
                heavy lifting. The worlds, the pacing, the taste, and every
                final call on what ships are mine.
              </p>
            </div>
            <div className='lg:col-span-5 grid grid-cols-2 gap-3'>
              {STUDIO_SPECS.map(spec => (
                <div
                  key={spec.label}
                  className='rounded-xl border border-white/10 bg-[#07080B]/85 p-4'
                >
                  <p className='font-mono text-[10px] uppercase tracking-[0.2em] text-[#6E778A]'>
                    {spec.label}
                  </p>
                  <p className='mt-1.5 font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#F4F5F7]'>
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Devlogs */}
        {posts.length > 0 && (
          <div className='mt-16'>
            <div className='flex items-end justify-between gap-4 mb-6'>
              <div>
                <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#96A0B5]'>
                  Field Notes
                </p>
                <h2 className='mt-1.5 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight'>
                  Latest Devlogs
                </h2>
              </div>
              <Link
                href='/blogs'
                className='font-mono text-xs uppercase tracking-[0.18em] text-[#C6CDD9] hover:text-[#F5B800] border-b border-white/25 hover:border-[#F5B800] pb-1 transition-colors'
              >
                All posts &rarr;
              </Link>
            </div>

            <div className='grid gap-4 md:grid-cols-3'>
              {posts.map(post => (
                <Link
                  key={post.slug}
                  href={post.url}
                  className='group rounded-2xl border border-white/10 bg-[#0E1016] p-6 flex flex-col justify-between transition-all hover:border-[#F5B800]/45 hover:-translate-y-0.5'
                >
                  <div>
                    <p className='font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E778A]'>
                      {new Date(post.publishedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                      {post.readingTime?.text
                        ? ` · ${post.readingTime.text}`
                        : ''}
                    </p>
                    <h3 className='mt-3 font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7] group-hover:text-[#F5B800] transition-colors leading-tight'>
                      {post.title}
                    </h3>
                    <p className='mt-2.5 text-sm text-[#96A0B5] leading-relaxed line-clamp-3'>
                      {post.description}
                    </p>
                  </div>
                  <span className='mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C6CDD9] group-hover:text-[#F5B800]'>
                    Read note &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
