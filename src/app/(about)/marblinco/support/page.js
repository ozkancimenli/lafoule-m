import Link from 'next/link';

export const metadata = {
  title: 'Marblinco: Robot Run — Support',
  alternates: { canonical: '/marblinco/support' },
  description: 'Support and FAQ for the iOS game Marblinco: Robot Run.',
};

export default function MarblincoSupport() {
  return (
    <article className='w-full max-w-3xl mx-auto px-5 sm:px-8 py-14 sm:py-20 text-[#F4F5F7]'>
      <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#2EE6FF]'>
        Marblinco: Robot Run &middot; Help
      </p>
      <h1 className='mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92]'>
        Support
      </h1>
      <p className='mt-4 text-base text-[#C4CCDC] leading-relaxed'>
        Marblinco: Robot Run is an endless runner for iPhone about a dishwashing
        robot who escaped the factory. If something isn&apos;t working, these
        answers usually help.
      </p>

      <div className='mt-10 space-y-5 text-sm sm:text-base text-[#C4CCDC] leading-relaxed'>
        <div className='rounded-2xl border border-white/10 bg-[#0E1016] p-6'>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7]'>
            I bought something but didn&apos;t get it
          </h2>
          <p className='mt-2'>
            Open the Shop and tap <strong>Restore Purchases</strong> while
            signed into the same Apple ID used to buy. If it still doesn&apos;t
            appear, email us below with the purchase date.
          </p>
        </div>

        <div className='rounded-2xl border border-white/10 bg-[#0E1016] p-6'>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7]'>
            How do I get more hacks &amp; Street Codes?
          </h2>
          <p className='mt-2'>
            Pick up chips on the road, open daily mission chests, keep your
            login streak, redeem weekly YouTube Street Codes from{' '}
            <a
              className='text-[#2EE6FF] hover:underline underline-offset-4'
              href='https://www.youtube.com/@Marblinco'
              target='_blank'
              rel='noopener noreferrer'
            >
              @Marblinco
            </a>{' '}
            inside Settings, or unlock packs in the Shop.
          </p>
        </div>

        <div className='rounded-2xl border border-white/10 bg-[#0E1016] p-6'>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7]'>
            Where is my progress saved?
          </h2>
          <p className='mt-2'>
            Progress is saved locally on your device and synced automatically
            when iCloud is enabled for your Apple Account. You can also tap the
            iCloud sync button on the home screen to force an immediate sync.
          </p>
        </div>

        <div className='rounded-2xl border border-white/10 bg-[#0E1016] p-6'>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7]'>
            How do I get a refund?
          </h2>
          <p className='mt-2'>
            All purchases are processed by Apple. Request a refund directly at{' '}
            <a
              className='text-[#2EE6FF] hover:underline underline-offset-4'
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
          Found a bug or need help? Email{' '}
          <a
            className='text-[#FFCE28] hover:underline underline-offset-4 font-semibold'
            href='mailto:cimenliozkan1@gmail.com'
          >
            cimenliozkan1@gmail.com
          </a>{' '}
          with your iPhone model and iOS version (typical reply within 2
          business days).
        </p>
        <p className='flex flex-wrap gap-4 font-mono text-xs uppercase tracking-[0.16em]'>
          <Link
            className='text-[#2EE6FF] hover:underline underline-offset-4'
            href='/marblinco/privacy'
          >
            Privacy Policy
          </Link>
          <Link className='text-[#96A0B5] hover:text-white' href='/marblinco'>
            Back to Marblinco &rarr;
          </Link>
        </p>
      </div>
    </article>
  );
}
