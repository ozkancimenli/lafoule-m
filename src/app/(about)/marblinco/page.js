import Image from 'next/image';
import Link from 'next/link';

const APP_STORE =
  'https://apps.apple.com/us/app/marblinco-robot-run/id6838980223';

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

const shots = [
  {
    src: '/marblinco/shots/1.jpg',
    alt: 'Marblinco running down a neon street',
  },
  { src: '/marblinco/shots/2.jpg', alt: 'Marblinco gameplay screenshot' },
  { src: '/marblinco/shots/3.jpg', alt: 'Marblinco gameplay screenshot' },
];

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
    <article className='w-full px-5 xs:px-10 md:px-20 py-10 max-w-6xl mx-auto'>
      <section className='rounded-3xl bg-[#0B0F1E] text-[#F4F7FF] border border-[#2EE6FF]/25 p-7 sm:p-12 shadow-2xl relative overflow-hidden'>
        <div className='inline-flex items-center gap-2 rounded-full border border-[#2EE6FF]/35 bg-[#12182D] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#2EE6FF] mb-6'>
          <span className='inline-block w-2.5 h-2.5 rounded-full bg-[#E63946]' />
          iPhone · Free on the App Store · Zeroline Studio
        </div>

        <h1 className='font-extrabold text-4xl sm:text-6xl tracking-tight leading-tight mb-4'>
          Marblinco: <span className='text-[#FFCE28]'>Robot Run</span>
        </h1>

        <p className='text-xl sm:text-2xl font-semibold text-[#2EE6FF] mb-5'>
          4,000 plates. Not one more.
        </p>

        <div className='max-w-3xl text-base sm:text-lg text-[#9BA8C7] space-y-4'>
          <p>
            Marblinco was built in a factory to wash dishes for the rest of his
            life. Halfway through his shift he decided that was nonsense, broke
            out, and hit the streets.
          </p>
          <p>
            Now he&apos;s loose in a neon city — dodging traffic, surfing VIP
            cars, hacking barriers, and vlogging his new life as a free robot on
            YouTube.
          </p>
        </div>

        <div className='mt-8 flex flex-wrap gap-3'>
          <a
            href={APP_STORE}
            target='_blank'
            rel='noopener noreferrer'
            className='rounded-full bg-[#FFCE28] hover:bg-[#ffd852] px-7 py-3.5 text-[#0B0F1E] font-extrabold shadow-lg transition-transform hover:-translate-y-0.5'
          >
            Download Free on App Store
          </a>
          <a
            href='https://www.youtube.com/@Marblinco'
            target='_blank'
            rel='noopener noreferrer'
            className='rounded-full border border-[#2EE6FF]/50 bg-[#2EE6FF]/10 hover:bg-[#2EE6FF]/20 px-7 py-3.5 text-[#2EE6FF] font-bold transition-transform hover:-translate-y-0.5'
          >
            Watch His Vlog (@Marblinco)
          </a>
        </div>

        <div className='mt-12 grid grid-cols-3 gap-3 sm:gap-6'>
          {shots.map(s => (
            <div
              key={s.src}
              className='relative aspect-[1320/2868] rounded-2xl overflow-hidden bg-[#12182D] border border-[#2EE6FF]/20 shadow-xl'
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes='33vw'
                className='object-cover'
              />
            </div>
          ))}
        </div>

        <div className='mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4'>
          {features.map(f => (
            <div
              key={f.tag}
              className='rounded-2xl bg-[#12182D] border border-[#2EE6FF]/15 p-5'
            >
              <p className='text-xs font-bold tracking-widest text-[#FFCE28] mb-1'>
                {f.tag}
              </p>
              <h2 className='text-lg font-bold text-[#F4F7FF] mb-2'>
                {f.title}
              </h2>
              <p className='text-sm text-[#9BA8C7] leading-relaxed'>{f.body}</p>
            </div>
          ))}
        </div>

        <div className='mt-10 pt-6 border-t border-[#2EE6FF]/15 flex flex-wrap items-center justify-between gap-4 text-sm text-[#9BA8C7]'>
          <p>
            Available in 12 Store locales · Apple iCloud &amp; Game Center ready
          </p>
          <p>
            <a
              href='/marblinco/press.html'
              className='text-[#FFCE28] hover:underline underline-offset-2 font-semibold'
            >
              Press Kit
            </a>
            {' · '}
            <a
              href='/marblinco/tr.html'
              className='text-[#2EE6FF] hover:underline underline-offset-2 font-semibold'
            >
              Türkçe
            </a>
            {' · '}
            <Link
              href='/marblinco/support'
              className='text-[#2EE6FF] hover:underline underline-offset-2'
            >
              Support
            </Link>
            {' · '}
            <Link
              href='/marblinco/privacy'
              className='text-[#2EE6FF] hover:underline underline-offset-2'
            >
              Privacy Policy
            </Link>
          </p>
        </div>
      </section>
    </article>
  );
}
