import AboutCoverSection from '../../../components/About/AboutCoverSection';
import Link from 'next/link';

export const metadata = {
  title: 'About',
  description:
    'Ozkan Cimenli makes games for iPhone and Mac from Dallas, Texas.',
  alternates: { canonical: '/about' },
};

export default function About() {
  return (
    <>
      <AboutCoverSection />
      <section className='w-full max-w-6xl px-5 sm:px-10 py-12 text-dark dark:text-light'>
        <p className='text-xs sm:text-sm uppercase tracking-[0.2em] text-dark/50 dark:text-light/50 font-semibold'>
          What I make games with
        </p>
        <p className='mt-4 text-xl sm:text-2xl font-bold'>
          Unity and C#, Blender, App Store Connect, and a Mac Studio that never
          gets a day off.
        </p>
        <p className='mt-8 text-dark/70 dark:text-light/70'>
          Press or Kickstarter questions?{' '}
          <Link href='/contact' className='underline underline-offset-4'>
            Email me
          </Link>
          .
        </p>
      </section>
    </>
  );
}
