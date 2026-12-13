import Link from 'next/link';

export const metadata = {
  title: 'Outbreak: Ashford — Support',
  alternates: { canonical: '/outbreak/support' },
  description: 'Support and FAQ for Outbreak: Ashford on iPhone and Mac.',
};

export default function OutbreakSupport() {
  return (
    <article className='w-full max-w-3xl mx-auto px-5 sm:px-8 py-14 sm:py-20 text-[#F4F5F7]'>
      <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#F5B800]'>
        Outbreak: Ashford &middot; Help
      </p>
      <h1 className='mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92]'>
        Support
      </h1>
      <p className='mt-4 text-base text-[#C4CCDC] leading-relaxed'>
        Outbreak: Ashford is a 4-player co-op zombie shooter built natively for
        iPhone and Mac. Here are quick answers to common questions.
      </p>

      <div className='mt-10 space-y-5 text-sm sm:text-base text-[#C4CCDC] leading-relaxed'>
        <div className='rounded-2xl border border-white/10 bg-[#0E1016] p-6'>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7]'>
            Can I play solo without a full squad?
          </h2>
          <p className='mt-2'>
            Yes. Outbreak supports up to 4 players online, and AI squad bots
            automatically fill any open seats so you can play solo anytime.
          </p>
        </div>

        <div className='rounded-2xl border border-white/10 bg-[#0E1016] p-6'>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7]'>
            Where is my progress saved?
          </h2>
          <p className='mt-2'>
            Progress is saved locally on your device and optionally synced
            across your Apple devices via iCloud Key-Value Storage. You can
            clear all local and iCloud data anytime in Settings.
          </p>
        </div>

        <div className='rounded-2xl border border-white/10 bg-[#0E1016] p-6'>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7]'>
            Purchases &amp; Refunds
          </h2>
          <p className='mt-2'>
            Purchases are processed by Apple through StoreKit. Use{' '}
            <strong>Restore Purchases</strong> in-game, or request a refund at{' '}
            <a
              className='text-[#F5B800] hover:underline underline-offset-4'
              href='https://reportaproblem.apple.com'
              target='_blank'
              rel='noopener noreferrer'
            >
              reportaproblem.apple.com
            </a>
            .
          </p>
        </div>
      </div>

      <div className='mt-10 pt-6 border-t border-white/10 space-y-3 text-sm sm:text-base text-[#C4CCDC]'>
        <p>
          Bug report, TestFlight feedback, or Kickstarter question? Email{' '}
          <a
            className='text-[#F5B800] hover:underline underline-offset-4 font-semibold'
            href='mailto:cimenliozkan1@gmail.com'
          >
            cimenliozkan1@gmail.com
          </a>{' '}
          with your device model and OS version.
        </p>
        <p className='flex flex-wrap gap-4 font-mono text-xs uppercase tracking-[0.16em]'>
          <Link
            className='text-[#F5B800] hover:underline underline-offset-4'
            href='/outbreak/privacy'
          >
            Privacy Policy
          </Link>
          <Link className='text-[#96A0B5] hover:text-white' href='/outbreak'>
            Back to Outbreak &rarr;
          </Link>
        </p>
      </div>
    </article>
  );
}
