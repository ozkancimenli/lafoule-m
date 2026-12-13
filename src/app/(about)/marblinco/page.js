import Image from 'next/image';
import Link from 'next/link';
import MarblincoStage from '../../../components/Studio/MarblincoStage';
import { AppleIcon, ArrowUpRightIcon } from '../../../components/Icons';
import { MARBLINCO_APP_STORE, MARBLINCO_GALLERY } from '../../../data/studio';

export const metadata = {
  title: 'Marblinco: Robot Run | Free on the App Store',
  alternates: {
    canonical: '/marblinco',
    languages: { en: '/marblinco', tr: '/marblinco/tr.html' },
  },
  description:
    '4,000 plates. Not one more. Escape a robot factory, hack cars, surf ROUTE VIP rides, battle 5-HP Apex Boss Drones, and enjoy Weekend 2X Coins. Free on iPhone.',
  openGraph: {
    title: 'Marblinco: Robot Run — Out Now on iPhone',
    description:
      'He quit washing dishes, escaped a robot factory, and started a silent 3D loft series. Free on the App Store.',
    images: ['/marblinco/og-card.png'],
  },
};

const features = [
  {
    tag: '01 · ESCAPE',
    title: '3 Neon City Zones',
    body: 'Sprint from Golden Hour Downtown through the Electric Neon District to the Coastal Twilight Harbor, with escalating laps and dynamic weather.',
  },
  {
    tag: '02 · HACK & BOSS',
    title: 'Hack Cars & 5-HP Apex Boss',
    body: 'Chain EMP car hacks, trigger 10x Fever Mode, dodge orbital lasers, and defeat 5-HP Apex Interceptor Boss Drones in slow-mo.',
  },
  {
    tag: '03 · LIVE-OPS',
    title: 'Season Pass, Weekend 2X & iCloud',
    body: 'Climb the 30-day Escape Pass, earn automatic Weekend 2X Coins every Sat–Sun UTC, and sync across iPhones with Apple iCloud.',
  },
  {
    tag: '04 · VLOG',
    title: 'Weekly Street Codes',
    body: 'Watch Marblinco figure out human life on YouTube (@Marblinco) and redeem weekly video Street Codes in Settings for free gems and hacks.',
  },
];

export default function MarblincoPage() {
  return (
    <article className='w-full bg-gradient-to-b from-[#090F22] via-[#070912] to-[#07080B] text-[#F4F5F7]'>
      <div className='max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20'>
        {/* Hero Split */}
        <section className='grid gap-12 lg:grid-cols-12 items-center'>
          <div className='lg:col-span-6'>
            <div className='inline-flex items-center gap-2 rounded-full border border-[#2EE6FF]/35 bg-[#12182D] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2EE6FF] mb-6'>
              <span className='inline-block w-2 h-2 rounded-full bg-emerald-400' />
              iPhone &middot; Free on the App Store &middot; Zeroline Studio
            </div>

            <h1 className='font-display font-extrabold uppercase text-6xl sm:text-7xl tracking-tight leading-[0.88]'>
              Marblinco: <span className='text-[#FFCE28]'>Robot Run</span>
            </h1>

            <p className='mt-4 text-xl sm:text-2xl font-semibold text-[#2EE6FF]'>
              4,000 plates. Not one more.
            </p>

            <div className='mt-4 max-w-xl text-base sm:text-lg text-[#B5C0D6] space-y-4 leading-relaxed'>
              <p>
                Marblinco was built in a factory to wash dishes for the rest of
                his life. Halfway through his shift he decided that was
                nonsense, broke out, and hit the streets.
              </p>
              <p>
                Now he&apos;s loose in a neon city &mdash; dodging traffic,
                surfing VIP cars, hacking barriers, and vlogging his new life as
                a free robot on YouTube.
              </p>
            </div>

            <div className='mt-8 flex flex-wrap gap-3.5'>
              <a
                href={MARBLINCO_APP_STORE}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2.5 rounded-lg bg-[#FFCE28] hover:bg-[#FFD852] px-7 py-3.5 font-display text-lg font-bold uppercase tracking-wider text-[#07080B] shadow-lg transition-transform hover:-translate-y-0.5'
              >
                <AppleIcon className='w-4 h-4' />
                Download Free on App Store
              </a>
              <a
                href='https://www.youtube.com/@Marblinco'
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2 rounded-lg border border-[#2EE6FF]/45 bg-[#2EE6FF]/10 hover:bg-[#2EE6FF]/20 px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wider text-[#2EE6FF] transition-colors'
              >
                Watch His Vlog (@Marblinco)
                <ArrowUpRightIcon className='w-4 h-4' />
              </a>
            </div>
          </div>

          <div className='lg:col-span-6'>
            <MarblincoStage />
          </div>
        </section>

        {/* Clean 5-shot gallery */}
        <section className='mt-20'>
          <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#2EE6FF]'>
            Clean In-Game Captures
          </p>
          <h2 className='mt-1.5 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight'>
            Inside the Neon Escape
          </h2>
          <div className='mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4'>
            {MARBLINCO_GALLERY.map(shot => (
              <figure
                key={shot.src}
                className='rounded-2xl overflow-hidden border border-[#2EE6FF]/20 bg-[#0E1325]'
              >
                <div className='relative aspect-[9/19.5]'>
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes='(max-width: 640px) 50vw, 20vw'
                    className='object-cover'
                  />
                </div>
                <figcaption className='px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9BA8C7] truncate'>
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className='mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4'>
          {features.map(f => (
            <div
              key={f.tag}
              className='rounded-2xl bg-[#0E1325] border border-[#2EE6FF]/20 p-6'
            >
              <p className='font-mono text-xs font-bold tracking-[0.18em] text-[#FFCE28] mb-2'>
                {f.tag}
              </p>
              <h2 className='font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#F4F7FF] mb-2'>
                {f.title}
              </h2>
              <p className='text-sm sm:text-base text-[#9BA8C7] leading-relaxed'>
                {f.body}
              </p>
            </div>
          ))}
        </section>

        {/* Preserved links footer strip */}
        <div className='mt-12 pt-6 border-t border-[#2EE6FF]/15 flex flex-wrap items-center justify-between gap-4 text-sm text-[#9BA8C7]'>
          <p className='font-mono text-xs uppercase tracking-[0.14em]'>
            Available in 12 Store locales &middot; Apple iCloud &amp; Game
            Center ready
          </p>
          <p className='flex flex-wrap items-center gap-3'>
            <a
              href='/marblinco/press.html'
              className='text-[#FFCE28] hover:underline underline-offset-4 font-semibold'
            >
              Press Kit
            </a>
            <span aria-hidden='true'>&middot;</span>
            <a
              href='/marblinco/tr.html'
              className='text-[#2EE6FF] hover:underline underline-offset-4 font-semibold'
            >
              T&uuml;rk&ccedil;e
            </a>
            <span aria-hidden='true'>&middot;</span>
            <Link
              href='/marblinco/support'
              className='text-[#2EE6FF] hover:underline underline-offset-4'
            >
              Support
            </Link>
            <span aria-hidden='true'>&middot;</span>
            <Link
              href='/marblinco/privacy'
              className='text-[#2EE6FF] hover:underline underline-offset-4'
            >
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </article>
  );
}
