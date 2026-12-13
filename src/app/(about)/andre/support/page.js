import Link from 'next/link';

export const metadata = {
  title: 'Andre: Dimension Shift — Support',
  alternates: { canonical: '/andre/support' },
  description: 'Support for the iOS game Andre: Dimension Shift.',
};

export default function AndreSupport() {
  return (
    <article className='w-full max-w-3xl mx-auto px-5 sm:px-8 py-14 sm:py-20 text-[#F4F5F7]'>
      <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#96A0B5]'>
        Andre: Dimension Shift &middot; Help
      </p>
      <h1 className='mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92]'>
        Support
      </h1>
      <p className='mt-4 text-sm sm:text-base text-[#C4CCDC] leading-relaxed'>
        Andre: Dimension Shift is a story-driven action adventure. It is
        currently off the App Store during an overhaul. If you already own it,
        it remains on your device and keeps working. Want the update?{' '}
        <Link
          className='text-[#F5B800] hover:underline underline-offset-4'
          href='/andre'
        >
          Join the waitlist
        </Link>
        .
      </p>

      <div className='mt-10 space-y-5 text-sm sm:text-base text-[#C4CCDC] leading-relaxed'>
        <div className='rounded-2xl border border-white/10 bg-[#0E1016] p-6'>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7]'>
            Common Questions
          </h2>
          <ul className='mt-4 space-y-3'>
            <li>
              <strong>Does it need an internet connection?</strong> No. The game
              plays fully offline.
            </li>
            <li>
              <strong>Where is my progress saved?</strong> On your device.
              Deleting the game deletes your local progress.
            </li>
            <li>
              <strong>Can I use a controller?</strong> Yes. MFi, Xbox, and
              PlayStation controllers are supported.
            </li>
            <li>
              <strong>Does it show ads or in-app purchases?</strong> No.
            </li>
          </ul>
        </div>
      </div>

      <div className='mt-10 pt-6 border-t border-white/10 space-y-3 text-sm sm:text-base text-[#C4CCDC]'>
        <p>
          Found a bug or need help? Email{' '}
          <a
            className='text-[#F5B800] hover:underline underline-offset-4 font-semibold'
            href='mailto:cimenliozkan1@gmail.com'
          >
            cimenliozkan1@gmail.com
          </a>{' '}
          with your device model and iOS version.
        </p>
        <p className='font-mono text-xs uppercase tracking-[0.16em]'>
          <Link
            className='text-[#F5B800] hover:underline underline-offset-4'
            href='/andre/privacy'
          >
            Privacy Policy
          </Link>
        </p>
      </div>
    </article>
  );
}
