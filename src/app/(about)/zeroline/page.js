import Image from 'next/image';
import Link from 'next/link';
import UniverseTimeline from '../../../components/Zeroline/UniverseTimeline';
import LaunchAlertForm from '../../../components/Studio/LaunchAlertForm';
import { ZEROLINE_CHAPTERS } from '../../../data/zeroline';

export const metadata = {
  title: 'Zeroline | One World. More Than One Story.',
  alternates: { canonical: '/zeroline' },
  description:
    'One world. More than one story. Everything starts in Ashford. The rest is for you to find.',
  openGraph: {
    title: 'Zeroline — One World. More Than One Story.',
    description: 'Everything starts in Ashford. The rest is for you to find.',
    images: ['/outbreak/precinct-day.webp'],
  },
};

export default function ZerolineUniversePage() {
  return (
    <article className='w-full bg-[#07080B] text-[#F4F5F7]'>
      {/* 1. Full-bleed Ashford Precinct Hero */}
      <section className='relative w-full min-h-[60svh] flex items-end overflow-hidden border-b border-white/10'>
        <Image
          src='/outbreak/precinct-day.webp'
          alt='Ashford County Sheriff Department on a quiet morning'
          fill
          priority
          sizes='100vw'
          className='object-cover animate-ken-burns'
        />
        <div
          aria-hidden='true'
          className='absolute inset-0 bg-gradient-to-r from-[#07080B]/95 via-[#07080B]/70 to-[#07080B]/20'
        />
        <div
          aria-hidden='true'
          className='absolute inset-0 bg-gradient-to-t from-[#07080B] via-transparent to-[#07080B]/40'
        />

        <div className='relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20'>
          <p className='font-mono text-xs font-semibold uppercase tracking-[0.26em] text-[#2EE6FF]'>
            ZEROLINE
          </p>
          <h1 className='mt-3 font-display text-6xl sm:text-8xl font-extrabold uppercase tracking-tight leading-[0.88]'>
            Zeroline
          </h1>
          <p className='mt-4 text-xl sm:text-2xl font-semibold text-[#F5B800]'>
            One world. More than one story.
          </p>
          <p className='mt-2.5 max-w-xl text-base sm:text-lg text-[#C4CCDC] leading-relaxed'>
            Everything starts in Ashford. The rest is for you to find.
          </p>

          <div className='mt-7'>
            <Link
              href='/outbreak'
              className='inline-flex items-center gap-2 rounded-lg bg-[#F5B800] hover:bg-[#FFC929] px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wider text-[#07080B] transition-transform hover:-translate-y-0.5'
            >
              Explore Outbreak &rarr;
            </Link>
          </div>
        </div>
      </section>

      <div className='w-full max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16 space-y-16'>
        {/* 2. Minimal 3-Tab Signal Switcher */}
        <section>
          <UniverseTimeline />
        </section>

        {/* 3. In This World */}
        <section>
          <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#96A0B5]'>
            Chapters
          </p>
          <h2 className='mt-1.5 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight'>
            In This World
          </h2>
          <div className='mt-6 grid gap-4 md:grid-cols-2'>
            {ZEROLINE_CHAPTERS.map(chapter => (
              <div
                key={chapter.title}
                className='rounded-2xl border border-white/10 bg-[#0E1016] p-6 sm:p-7 flex flex-col justify-between'
              >
                <div>
                  <p className='font-mono text-[10px] uppercase tracking-[0.2em] text-[#2EE6FF]'>
                    {chapter.status}
                  </p>
                  <h3 className='mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F4F5F7]'>
                    {chapter.title}
                  </h3>
                  <p className='mt-1 font-mono text-xs text-[#6E778A]'>
                    {chapter.format}
                  </p>
                  <p className='mt-3 text-sm sm:text-base text-[#96A0B5] leading-relaxed'>
                    {chapter.summary}
                  </p>
                </div>
                {chapter.href && chapter.cta && (
                  <Link
                    href={chapter.href}
                    className='mt-5 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F5B800] hover:underline underline-offset-4'
                  >
                    {chapter.cta} &rarr;
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 4. Compact Launch Alert Strip */}
        <section className='rounded-2xl border border-[#F5B800]/30 bg-gradient-to-br from-[#141720] via-[#0E1016] to-[#0B0D12] p-6 sm:p-8 grid gap-6 lg:grid-cols-12 items-center'>
          <div className='lg:col-span-6'>
            <h2 className='font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight'>
              Be First to Know
            </h2>
            <p className='mt-2 text-sm sm:text-base text-[#96A0B5] leading-relaxed'>
              One email when Outbreak launches on Kickstarter.
            </p>
          </div>
          <div className='lg:col-span-6 lg:flex lg:justify-end'>
            <LaunchAlertForm
              variant='outbreak'
              inputId='zeroline-alert-email'
              buttonLabel='Notify Me'
            />
          </div>
        </section>
      </div>
    </article>
  );
}
