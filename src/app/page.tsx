import Image from 'next/image';
import Link from 'next/link';
import { getAllBlogs, BlogPost } from '../lib/blog';
import HeroStage from '../components/Home/HeroStage';
import LaunchAlertForm from '../components/Studio/LaunchAlertForm';
import {
  AppleIcon,
  ArrowUpRightIcon,
  PlayIcon,
  YoutubeIcon,
} from '../components/Icons';
import {
  MARBLINCO_APP_STORE,
  MARBLINCO_ICON,
  YOUTUBE_CHANNELS,
} from '../data/studio';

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
      {/* 1. Marblinco-First Cinematic Hero Stage (01 Marblinco / 02 Outbreak) */}
      <HeroStage />

      {/* 2. Featured Games Gateway (Multi-Page Hub) */}
      <section
        id='games'
        className='w-full max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-16'
      >
        <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8'>
          <div>
            <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#FFCE28]'>
              Studio Slate &middot; iPhone &amp; Mac
            </p>
            <h2 className='mt-1.5 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.9]'>
              Flagship Games
            </h2>
          </div>
          <Link
            href='/games'
            className='font-mono text-xs uppercase tracking-[0.18em] text-[#C6CDD9] hover:text-[#FFCE28] border-b border-white/25 hover:border-[#FFCE28] pb-1 self-start sm:self-end transition-colors'
          >
            View All Games &rarr;
          </Link>
        </div>

        <div className='grid gap-6 lg:grid-cols-2'>
          {/* Card 01 — Marblinco: Robot Run */}
          <article className='group relative rounded-3xl overflow-hidden border border-[#2EE6FF]/30 bg-[#0B1124] flex flex-col justify-between'>
            <div className='relative w-full aspect-[16/10] overflow-hidden'>
              <Image
                src='/marblinco/clean/neon.webp'
                alt='Marblinco sprinting through the Electric Neon District'
                fill
                sizes='(max-width: 1024px) 100vw, 50vw'
                className='object-cover object-[50%_58%] transition-transform duration-700 group-hover:scale-105'
              />
              <div
                aria-hidden='true'
                className='absolute inset-0 bg-gradient-to-t from-[#0B1124] via-[#0B1124]/30 to-transparent'
              />
              <div className='absolute top-4 left-4 flex items-center gap-2.5'>
                <div className='relative w-10 h-10 rounded-xl overflow-hidden border border-[#2EE6FF]/50 shadow-lg'>
                  <Image
                    src={MARBLINCO_ICON}
                    alt='Marblinco App Icon'
                    fill
                    sizes='40px'
                    className='object-cover'
                  />
                </div>
                <span className='inline-flex items-center gap-2 rounded-full bg-[#07080B]/80 border border-[#2EE6FF]/40 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2EE6FF]'>
                  <span className='w-1.5 h-1.5 rounded-full bg-emerald-400' />
                  01 &middot; Out Now
                </span>
              </div>
            </div>

            <div className='p-7 sm:p-8 flex-1 flex flex-col justify-between'>
              <div>
                <h3 className='font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[0.9]'>
                  Marblinco: <span className='text-[#FFCE28]'>Robot Run</span>
                </h3>
                <p className='mt-3 text-sm sm:text-base text-[#B5C0D6] leading-relaxed'>
                  4,000 plates. Not one more. Escape a robot factory across 3
                  neon zones, hack traffic, surf ROUTE VIP rides, and beat 5-HP
                  Boss Drones. Free on iPhone.
                </p>
              </div>
              <div className='mt-6 flex flex-wrap items-center gap-3'>
                <a
                  href={MARBLINCO_APP_STORE}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-2 rounded-lg bg-[#FFCE28] hover:bg-[#FFD852] px-5 py-3 font-display text-base font-bold uppercase tracking-wider text-[#07080B] transition-colors'
                >
                  <AppleIcon className='w-4 h-4' />
                  Download Free
                </a>
                <Link
                  href='/marblinco'
                  className='inline-flex items-center gap-2 rounded-lg border border-[#2EE6FF]/40 bg-[#2EE6FF]/10 hover:bg-[#2EE6FF]/20 px-5 py-3 font-display text-base font-bold uppercase tracking-wider text-[#2EE6FF] transition-colors'
                >
                  Explore Game &rarr;
                </Link>
              </div>
            </div>
          </article>

          {/* Card 02 — Outbreak: Ashford */}
          <article className='group relative rounded-3xl overflow-hidden border border-white/15 bg-[#0E1016] flex flex-col justify-between'>
            <div className='relative w-full aspect-[16/10] overflow-hidden'>
              <Image
                src='/outbreak/hero-street.webp'
                alt='Ashford County Sheriff SUV and flares on Main Street during Day Zero in Outbreak'
                fill
                sizes='(max-width: 1024px) 100vw, 50vw'
                className='object-cover transition-transform duration-700 group-hover:scale-105'
              />
              <div
                aria-hidden='true'
                className='absolute inset-0 bg-gradient-to-t from-[#0E1016] via-[#0E1016]/30 to-transparent'
              />
              <span className='absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#07080B]/80 border border-white/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F5B800]'>
                <span className='w-1.5 h-1.5 rounded-full bg-[#E53935] animate-pulse-live' />
                02 &middot; Kickstarter Soon
              </span>
            </div>

            <div className='p-7 sm:p-8 flex-1 flex flex-col justify-between'>
              <div>
                <h3 className='font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[0.9]'>
                  Outbreak: Ashford
                </h3>
                <p className='mt-3 text-sm sm:text-base text-[#96A0B5] leading-relaxed'>
                  The end of the world is trending. A 4-player co-op zombie FPS
                  for iPhone and Mac starting inside Lockup Cell 02 at 05:14 AM
                  on Day Zero.
                </p>
              </div>
              <div className='mt-6 flex flex-wrap items-center gap-3'>
                <Link
                  href='/outbreak'
                  className='inline-flex items-center gap-2 rounded-lg bg-[#F5B800] hover:bg-[#FFC929] px-5 py-3 font-display text-base font-bold uppercase tracking-wider text-[#07080B] transition-colors'
                >
                  Explore Outbreak &rarr;
                </Link>
                <a
                  href='#kickstarter-notify'
                  className='inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 px-5 py-3 font-display text-base font-bold uppercase tracking-wider text-[#F4F5F7] transition-colors'
                >
                  Kickstarter Alert
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 3. Zeroline Universe Portal Banner */}
      <section className='w-full max-w-7xl mx-auto px-5 sm:px-8 pb-16'>
        <div className='relative rounded-3xl overflow-hidden border border-[#2EE6FF]/30 bg-[#0E1016]'>
          <Image
            src='/outbreak/precinct-aerial.webp'
            alt='Aerial view of Ashford Precinct 01 in the Zeroline Universe'
            fill
            sizes='(max-width: 1280px) 100vw, 1200px'
            className='object-cover opacity-30'
          />
          <div
            aria-hidden='true'
            className='absolute inset-0 bg-gradient-to-r from-[#07080B]/95 via-[#07080B]/80 to-[#07080B]/40'
          />
          <div className='relative z-10 p-8 sm:p-12 lg:p-14 grid gap-8 lg:grid-cols-12 items-center'>
            <div className='lg:col-span-8'>
              <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#2EE6FF]'>
                Transmedia Codex &middot; 100-Year Clock &middot; 8 Arcs
                &middot; 64 Episodes
              </p>
              <h2 className='mt-2 font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.9]'>
                Zeroline <span className='text-[#F5B800]'>Universe</span>
              </h2>
              <p className='mt-4 text-base sm:text-lg text-[#C4CCDC] max-w-2xl leading-relaxed'>
                From The Line&apos;s sealed ice room in Year 1 to Day Zero at
                03:42 AM in Ashford County &mdash; explore the interactive
                timeline, Squad 1 dossiers, and every connected story.
              </p>
            </div>
            <div className='lg:col-span-4 lg:flex lg:justify-end'>
              <Link
                href='/zeroline'
                className='inline-flex items-center gap-2 rounded-lg bg-[#2EE6FF] hover:bg-[#5CEDFF] px-7 py-4 font-display text-xl font-bold uppercase tracking-wider text-[#07080B] shadow-lg transition-transform hover:-translate-y-0.5'
              >
                Enter Zeroline Universe &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Kickstarter Launch Alert Strip */}
        <div
          id='kickstarter-notify'
          className='mt-6 rounded-2xl border border-[#F5B800]/30 bg-[#0E1016] p-6 sm:p-8 grid gap-6 lg:grid-cols-12 items-center scroll-mt-24'
        >
          <div className='lg:col-span-6'>
            <p className='font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5B800] flex items-center gap-2'>
              <span className='w-2 h-2 rounded-full bg-[#E53935] animate-pulse-live' />
              Outbreak Kickstarter &amp; Studio Drops
            </p>
            <h3 className='mt-1.5 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight'>
              Get the Day-One Launch Alert
            </h3>
          </div>
          <div className='lg:col-span-6 lg:flex lg:justify-end'>
            <LaunchAlertForm
              variant='outbreak'
              buttonLabel='Alert Me on Launch'
            />
          </div>
        </div>
      </section>

      {/* 4. Broadcast Channels & Latest Devlogs */}
      <section
        id='studio'
        className='w-full max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-8 space-y-16'
      >
        <div>
          <div className='flex items-end justify-between gap-4 mb-6'>
            <div>
              <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#96A0B5]'>
                Broadcast &amp; Shorts
              </p>
              <h2 className='mt-1.5 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight'>
                Watch the Worlds Live
              </h2>
            </div>
            <Link
              href='/about'
              className='font-mono text-xs uppercase tracking-[0.18em] text-[#C6CDD9] hover:text-[#F5B800] border-b border-white/25 hover:border-[#F5B800] pb-1 transition-colors'
            >
              About the Studio &rarr;
            </Link>
          </div>

          <div className='grid gap-6 md:grid-cols-2'>
            {YOUTUBE_CHANNELS.map(channel => (
              <a
                key={channel.handle}
                href={channel.href}
                target='_blank'
                rel='noopener noreferrer'
                className='group relative rounded-2xl overflow-hidden border border-white/10 bg-[#0E1016] min-h-[220px] flex flex-col justify-end p-6 sm:p-8 transition-all hover:border-[#F5B800]/50'
              >
                <Image
                  src={channel.image}
                  alt={channel.imageAlt}
                  fill
                  sizes='(max-width: 768px) 100vw, 50vw'
                  className='object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500'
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
        </div>

        {posts.length > 0 && (
          <div>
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
                  className='group rounded-2xl border border-white/10 bg-[#0E1016] p-6 flex flex-col justify-between transition-all hover:border-[#F5B800]/50 hover:-translate-y-0.5'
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
