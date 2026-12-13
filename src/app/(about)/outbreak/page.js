import Image from 'next/image';
import Link from 'next/link';
import MediaGallery from '../../../components/Outbreak/MediaGallery';
import LaunchAlertForm from '../../../components/Studio/LaunchAlertForm';
import { OUTBREAK_GALLERY, OUTBREAK_PILLARS } from '../../../data/studio';

export const metadata = {
  title: 'Outbreak | Co-op zombie shooter for iPhone and Mac',
  alternates: { canonical: '/outbreak' },
  description:
    'A first-person 4-player co-op zombie shooter for iPhone and Mac. Jade Ventura goes live from Lockup Cell 02 in Ashford County, and Day Zero unfolds on her stream.',
  openGraph: {
    title: 'Outbreak — The End of the World Is Trending',
    description:
      'A first-person 4-player co-op zombie shooter where Day Zero in Ashford is being streamed live.',
    images: ['/outbreak/hero-street.webp'],
  },
};

export default function OutbreakPage() {
  return (
    <article className='w-full bg-[#07080B] text-[#F4F5F7]'>
      {/* Full-bleed cinematic banner */}
      <section className='relative w-full min-h-[62svh] flex items-end overflow-hidden border-b border-white/10'>
        <Image
          src='/outbreak/hero-street.webp'
          alt='Ashford County Sheriff SUV and flares on Main Street during Day Zero'
          fill
          priority
          sizes='100vw'
          className='object-cover animate-ken-burns'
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
          <div className='inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#07080B]/75 backdrop-blur-md px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]'>
            <span
              aria-hidden='true'
              className='w-2 h-2 rounded-full bg-[#E53935] animate-pulse-live'
            />
            iPhone &middot; Mac &middot; In Development &middot; Kickstarter
            Soon
          </div>
          <h1 className='mt-4 font-display text-6xl sm:text-8xl font-extrabold uppercase tracking-tight leading-[0.88]'>
            Outbreak
          </h1>
          <p className='mt-4 text-2xl sm:text-3xl font-semibold text-[#F5B800]'>
            The end of the world is trending.
          </p>
          <p className='mt-4 max-w-2xl text-base sm:text-lg text-[#C4CCDC] leading-relaxed'>
            Jade Ventura went live from Lockup Cell 02 inside Ashford County
            Sheriff Precinct 01. Then the locks glitched open, the security
            lights flickered, and her chat started asking why the people outside
            were not blinking.
          </p>
        </div>
      </section>

      <div className='w-full max-w-6xl mx-auto px-5 sm:px-8 py-16 space-y-16'>
        {/* Story pitch */}
        <section className='max-w-3xl space-y-4 text-base sm:text-lg text-[#C4CCDC] leading-relaxed'>
          <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#F5B800]'>
            Day Zero &middot; Ashford County
          </p>
          <p>
            Outbreak is a first-person co-op zombie shooter built from the
            ground up for Apple Silicon. You and up to three friends fight your
            way out of Ashford on the first day of the collapse &mdash; and
            every second of it is live on stream.
          </p>
        </section>

        {/* Full 6-shot In-Engine & Gameplay Gallery */}
        <section>
          <div className='mb-6'>
            <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#96A0B5]'>
              Captured Direct From Unity 6
            </p>
            <h2 className='mt-1.5 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight'>
              In-Engine &amp; Gameplay Captures
            </h2>
          </div>
          <MediaGallery
            items={OUTBREAK_GALLERY}
            title='Outbreak Full Media Gallery'
          />
        </section>

        {/* 4 Tactical Pillars */}
        <section className='grid gap-4 sm:grid-cols-2'>
          {OUTBREAK_PILLARS.map(pillar => (
            <div
              key={pillar.code}
              className='relative rounded-2xl border border-white/10 bg-[#0E1016] p-6 sm:p-7'
            >
              <span
                aria-hidden='true'
                className='absolute top-0 left-6 w-8 h-[2px] bg-[#F5B800]'
              />
              <p className='font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5B800]'>
                {pillar.code} &middot; {pillar.tag}
              </p>
              <h2 className='mt-3 font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide'>
                {pillar.title}
              </h2>
              <p className='mt-2.5 text-sm sm:text-base text-[#96A0B5] leading-relaxed'>
                {pillar.text}
              </p>
            </div>
          ))}
        </section>

        {/* Kickstarter Launch Alert */}
        <section className='rounded-3xl border border-[#F5B800]/30 bg-gradient-to-br from-[#141720] via-[#0E1016] to-[#0B0D12] p-7 sm:p-10 grid gap-8 lg:grid-cols-12 items-center'>
          <div className='lg:col-span-6'>
            <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#F5B800]'>
              Kickstarter Campaign
            </p>
            <h2 className='mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight'>
              Get the Day-One Alert
            </h2>
            <p className='mt-3 text-sm sm:text-base text-[#96A0B5] leading-relaxed'>
              I&apos;m preparing a Kickstarter for Outbreak. The page will open
              here first. Until then, the opening jail and sheriff&apos;s
              station are running on Mac and I post progress on YouTube.
            </p>
          </div>
          <div className='lg:col-span-6 lg:flex lg:justify-end'>
            <LaunchAlertForm
              variant='outbreak'
              inputId='outbreak-page-email'
              buttonLabel='Notify Me'
            />
          </div>
        </section>

        {/* How it's made */}
        <section className='rounded-2xl border border-white/10 bg-[#0E1016] p-7 sm:p-10 max-w-4xl'>
          <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#96A0B5]'>
            Transparent Solo Pipeline
          </p>
          <h2 className='mt-2 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight'>
            How It&apos;s Made
          </h2>
          <p className='mt-3 text-sm sm:text-base text-[#96A0B5] leading-relaxed'>
            One developer, using AI tools openly: an AI coding assistant for
            most of the code, AI-generated meshes as the starting point for
            characters and weapons, and scanned CC0 textures. The story, the
            world, the design, and every call on what stays in the game are
            mine. Everything on this page is captured directly from the running
            game.
          </p>
          <div className='mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-sm text-[#96A0B5]'>
            <p>
              Press or Kickstarter questions?{' '}
              <Link
                href='/contact'
                className='text-[#F5B800] hover:underline underline-offset-4 font-semibold'
              >
                Get in touch &rarr;
              </Link>
            </p>
            <p className='flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]'>
              <Link
                href='/zeroline'
                className='text-[#2EE6FF] hover:underline underline-offset-4'
              >
                Zeroline Universe
              </Link>
              <span aria-hidden='true'>&middot;</span>
              <Link
                href='/outbreak/support'
                className='text-[#F5B800] hover:underline underline-offset-4'
              >
                Support
              </Link>
              <span aria-hidden='true'>&middot;</span>
              <Link
                href='/outbreak/privacy'
                className='text-[#F5B800] hover:underline underline-offset-4'
              >
                Privacy Policy
              </Link>
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}
