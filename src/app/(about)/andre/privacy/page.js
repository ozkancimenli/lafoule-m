import Link from 'next/link';

export const metadata = {
  title: 'Andre: Dimension Shift — Privacy Policy',
  alternates: { canonical: '/andre/privacy' },
  description: 'Privacy policy for the iOS game Andre: Dimension Shift.',
};

export default function AndrePrivacy() {
  return (
    <article className='w-full max-w-3xl mx-auto px-5 sm:px-8 py-14 sm:py-20 text-[#F4F5F7]'>
      <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#96A0B5]'>
        Andre: Dimension Shift &middot; Legal
      </p>
      <h1 className='mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92]'>
        Privacy Policy
      </h1>
      <p className='mt-3 font-mono text-xs text-[#96A0B5]'>
        Last updated: December 12, 2026 &middot; Developer: Ozkan Cimenli
      </p>

      <div className='mt-8 space-y-5 text-sm sm:text-base text-[#C4CCDC] leading-relaxed'>
        <p>
          Andre: Dimension Shift (&quot;the game&quot;) is made by Ozkan
          Cimenli.
        </p>
        <p>
          The game does not collect, store, or share any personal data. It has
          no ads, no analytics, no tracking, and no in-app purchases. Your
          progress and settings are saved only on your device.
        </p>
        <p>
          If you sign in to Apple Game Center, achievements are reported to
          Apple under Apple&apos;s own privacy policy. We do not receive your
          Game Center data.
        </p>
        <p>The game does not need an internet connection to play.</p>
        <p className='pt-4 border-t border-white/10'>
          Questions? Email{' '}
          <a
            className='text-[#F5B800] hover:underline underline-offset-4 font-semibold'
            href='mailto:cimenliozkan1@gmail.com'
          >
            cimenliozkan1@gmail.com
          </a>{' '}
          or visit{' '}
          <Link
            className='text-[#F5B800] hover:underline underline-offset-4'
            href='/andre/support'
          >
            Andre Support
          </Link>
          .
        </p>
      </div>
    </article>
  );
}
