import Image from 'next/image';
import Link from 'next/link';

const APP_STORE =
  'https://apps.apple.com/us/app/marblinco-robot-run/id6838980223';

export const metadata = {
  title: 'Marblinco: Robot Run — free on the App Store',
  alternates: { canonical: '/marblinco' },
  description:
    'He was built to wash dishes for the rest of his life. He ran instead. An endless runner through a neon city, free on iPhone.',
  openGraph: {
    title: 'Marblinco: Robot Run',
    description: 'The robot that quit his job. Free on the App Store.',
    images: ['/marblinco/shots/1.jpg'],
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

export default function MarblincoPage() {
  return (
    <article className='w-full px-5 xs:px-10 md:px-24 py-12 text-dark dark:text-light max-w-5xl'>
      <p className='uppercase tracking-widest text-sm text-dark/60 dark:text-light/60 mb-2'>
        iPhone — free on the App Store
      </p>
      <h1 className='font-bold text-4xl sm:text-6xl mb-6'>
        Marblinco: Robot Run
      </h1>

      <div className='max-w-3xl text-lg space-y-4'>
        <p>
          Marblinco was being trained in a factory to wash dishes for the rest
          of his life. Halfway through the first plate he decided that was
          nonsense, and ran.
        </p>
        <p>
          Now he&apos;s loose in a neon city, dodging traffic, jumping across
          bus roofs and hacking cars. He also has a YouTube channel where he
          vlogs his new life as a free robot.
        </p>
      </div>

      <div className='mt-8 flex flex-wrap gap-3'>
        <a
          href={APP_STORE}
          target='_blank'
          rel='noopener noreferrer'
          className='rounded-full bg-dark dark:bg-light px-6 py-3 text-light dark:text-dark font-semibold'
        >
          Download on the App Store
        </a>
        <a
          href='https://www.youtube.com/@Marblinco'
          target='_blank'
          rel='noopener noreferrer'
          className='rounded-full border border-solid border-dark/20 dark:border-light/20 px-6 py-3 font-semibold'
        >
          Watch his vlog
        </a>
      </div>

      <div className='mt-12 grid grid-cols-3 gap-3 sm:gap-6'>
        {shots.map(s => (
          <div
            key={s.src}
            className='relative aspect-[1320/2868] rounded-2xl overflow-hidden bg-[#1a1530]'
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

      <p className='mt-12 text-dark/60 dark:text-light/60'>
        <Link
          href='/marblinco/support'
          className='underline underline-offset-2'
        >
          Support
        </Link>
        {' · '}
        <Link
          href='/marblinco/privacy'
          className='underline underline-offset-2'
        >
          Privacy
        </Link>
      </p>
    </article>
  );
}
