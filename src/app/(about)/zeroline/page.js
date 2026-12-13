import Image from 'next/image';
import Link from 'next/link';
import UniverseTimeline from '../../../components/Zeroline/UniverseTimeline';
import LaunchAlertForm from '../../../components/Studio/LaunchAlertForm';
import {
  OUTBREAK_ARCS,
  ZEROLINE_CHARACTERS,
  ZEROLINE_LAWS,
  ZEROLINE_WORKS,
} from '../../../data/zeroline';

export const metadata = {
  title: 'Zeroline Universe | Story, Timeline & World Codex',
  alternates: { canonical: '/zeroline' },
  description:
    'Explore the Zeroline Universe — a 100-year interconnected sci-fi horror timeline linking Outbreak: Ashford, The Line laboratories, Squad 1, and Marblinco’s Hall Three nod.',
  openGraph: {
    title: 'Zeroline Universe — One 100-Year Clock',
    description:
      'From The Line’s sealed ice room to Day Zero in Ashford at 03:42 AM. Explore the canon timeline, characters, and 8-arc Outbreak campaign.',
    images: ['/outbreak/precinct-day.webp'],
  },
};

export default function ZerolineUniversePage() {
  return (
    <article className='w-full bg-[#07080B] text-[#F4F5F7]'>
      {/* Full-bleed Universe Banner */}
      <section className='relative w-full min-h-[64svh] flex items-end overflow-hidden border-b border-white/10'>
        <Image
          src='/outbreak/precinct-day.webp'
          alt='Ashford County Sheriff Department and Ashford Pharmacy on Day Zero in the Zeroline Universe'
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

        <div className='relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20'>
          <div className='inline-flex items-center gap-2.5 rounded-full border border-[#2EE6FF]/40 bg-[#07080B]/80 backdrop-blur-md px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2EE6FF]'>
            <span
              aria-hidden='true'
              className='w-2 h-2 rounded-full bg-[#F5B800]'
            />
            Transmedia Codex &middot; Year 1 &mdash; Year 100
          </div>
          <h1 className='mt-4 font-display text-6xl sm:text-8xl font-extrabold uppercase tracking-tight leading-[0.88]'>
            Zeroline <span className='text-[#F5B800]'>Universe</span>
          </h1>
          <p className='mt-4 text-xl sm:text-2xl font-semibold text-white/95 max-w-2xl'>
            One 100-year clock. Every story anchored to 03:42 AM on Day Zero.
          </p>
          <p className='mt-3 max-w-2xl text-base sm:text-lg text-[#C4CCDC] leading-relaxed'>
            What started as genuine medicine inside The Line fractured into
            hidden laboratories, a private army, eight silent days of cover-up,
            and a live-streamed collapse in Ashford County.
          </p>

          <div className='mt-7 flex flex-wrap items-center gap-3.5'>
            <Link
              href='/outbreak'
              className='inline-flex items-center gap-2 rounded-lg bg-[#F5B800] hover:bg-[#FFC929] px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wider text-[#07080B] transition-transform hover:-translate-y-0.5'
            >
              Explore Outbreak: Ashford &rarr;
            </Link>
            <a
              href='#timeline'
              className='inline-flex items-center gap-2 rounded-lg border border-white/20 bg-[#0E1016]/80 hover:bg-white/10 px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wider text-[#F4F5F7] transition-colors'
            >
              Read the Timeline
            </a>
          </div>
        </div>
      </section>

      <div className='w-full max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-24'>
        {/* 1. Interactive 100-Year Timeline */}
        <section>
          <UniverseTimeline />
        </section>

        {/* 2. Canon World Laws */}
        <section>
          <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#F5B800]'>
            Locked World Rules
          </p>
          <h2 className='mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight'>
            How The World Works
          </h2>
          <div className='mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
            {ZEROLINE_LAWS.map(law => (
              <div
                key={law.code}
                className='relative rounded-2xl border border-white/10 bg-[#0E1016] p-6'
              >
                <span
                  aria-hidden='true'
                  className='absolute top-0 left-6 w-8 h-[2px] bg-[#2EE6FF]'
                />
                <p className='font-mono text-[11px] uppercase tracking-[0.2em] text-[#2EE6FF]'>
                  {law.code} &middot; {law.tag}
                </p>
                <h3 className='mt-3 font-display text-2xl font-bold uppercase tracking-wide'>
                  {law.title}
                </h3>
                <p className='mt-2.5 text-sm text-[#96A0B5] leading-relaxed'>
                  {law.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Key Figures & Squad 1 */}
        <section>
          <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#2EE6FF]'>
            Character Dossiers
          </p>
          <h2 className='mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight'>
            Squad 1 &amp; Architects
          </h2>
          <div className='mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            {ZEROLINE_CHARACTERS.map(char => (
              <div
                key={char.name}
                className='rounded-2xl border border-white/10 bg-[#0E1016] p-6 flex flex-col justify-between'
              >
                <div>
                  <p className='font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5B800]'>
                    {char.meta}
                  </p>
                  <h3 className='mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F4F5F7]'>
                    {char.name}
                  </h3>
                  <p className='mt-1 font-mono text-xs text-[#2EE6FF]'>
                    {char.role}
                  </p>
                  <p className='mt-3 text-sm text-[#96A0B5] leading-relaxed'>
                    {char.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Outbreak: Ashford 8-Arc Campaign Map */}
        <section>
          <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8'>
            <div>
              <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#F5B800]'>
                Outbreak: Ashford &middot; 8 Arcs &times; 8 Episodes = 64
                Episodes
              </p>
              <h2 className='mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight'>
                The Ashford Campaign Spine
              </h2>
            </div>
            <Link
              href='/outbreak'
              className='font-mono text-xs uppercase tracking-[0.18em] text-[#F5B800] hover:underline underline-offset-4'
            >
              See Outbreak Game Page &rarr;
            </Link>
          </div>

          <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
            {OUTBREAK_ARCS.map(arc => (
              <div
                key={arc.arc}
                className='rounded-2xl border border-white/10 bg-[#0E1016] p-5 hover:border-[#F5B800]/40 transition-colors'
              >
                <div className='flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]'>
                  <span className='text-[#F5B800] font-semibold'>
                    {arc.arc}
                  </span>
                  <span className='text-[#6E778A]'>{arc.episodes}</span>
                </div>
                <h3 className='mt-2 font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7]'>
                  {arc.title}
                </h3>
                <p className='font-mono text-[11px] text-[#2EE6FF] mt-0.5'>
                  {arc.window}
                </p>
                <p className='mt-2.5 text-sm text-[#96A0B5] leading-relaxed'>
                  {arc.hook}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Connected Transmedia Slate */}
        <section>
          <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#96A0B5]'>
            Connected Works
          </p>
          <h2 className='mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight'>
            Games &amp; Stories on The Clock
          </h2>
          <div className='mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {ZEROLINE_WORKS.map(work => (
              <div
                key={work.title}
                className='rounded-2xl border border-white/10 bg-[#0E1016] p-6 flex flex-col justify-between'
              >
                <div>
                  <p className='font-mono text-[10px] uppercase tracking-[0.18em] text-[#2EE6FF]'>
                    {work.status}
                  </p>
                  <h3 className='mt-2 font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight'>
                    {work.title}
                  </h3>
                  <p className='mt-1 font-mono text-xs text-[#6E778A]'>
                    {work.format}
                  </p>
                  <p className='mt-3 text-sm text-[#96A0B5] leading-relaxed'>
                    {work.summary}
                  </p>
                </div>
                {work.href && work.cta && (
                  <Link
                    href={work.href}
                    className='mt-5 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F5B800] hover:underline underline-offset-4'
                  >
                    {work.cta} &rarr;
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 6. Follow Zeroline Alerts */}
        <section className='rounded-3xl border border-[#F5B800]/30 bg-gradient-to-br from-[#141720] via-[#0E1016] to-[#0B0D12] p-7 sm:p-10 grid gap-8 lg:grid-cols-12 items-center'>
          <div className='lg:col-span-6'>
            <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#F5B800]'>
              Dispatches From Ashford
            </p>
            <h2 className='mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight'>
              Follow Zeroline &amp; Outbreak
            </h2>
            <p className='mt-3 text-sm sm:text-base text-[#96A0B5] leading-relaxed'>
              Get one email when Outbreak opens on Kickstarter or a new Zeroline
              chapter ships. Zero noise.
            </p>
          </div>
          <div className='lg:col-span-6 lg:flex lg:justify-end'>
            <LaunchAlertForm
              variant='outbreak'
              inputId='zeroline-alert-email'
              buttonLabel='Follow Zeroline'
            />
          </div>
        </section>
      </div>
    </article>
  );
}
