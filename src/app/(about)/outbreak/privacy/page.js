import Link from 'next/link';

export const metadata = {
  title: 'Outbreak: Ashford — Privacy Policy',
  alternates: { canonical: '/outbreak/privacy' },
  description:
    'Privacy Policy for Outbreak: Ashford on iPhone and Mac by Ozkan Cimenli.',
};

export default function OutbreakPrivacy() {
  return (
    <article className='w-full max-w-3xl mx-auto px-5 sm:px-8 py-14 sm:py-20 text-[#F4F5F7]'>
      <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#F5B800]'>
        Outbreak: Ashford &middot; Legal
      </p>
      <h1 className='mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92]'>
        Privacy Policy
      </h1>
      <p className='mt-3 font-mono text-xs text-[#96A0B5]'>
        Last updated: December 12, 2026 &middot; Developer: Ozkan Cimenli
      </p>

      <div className='mt-8 rounded-2xl border-l-4 border-[#F5B800] bg-[#0E1016] p-5 sm:p-6 text-sm sm:text-base text-[#E2E7F0]'>
        <strong>Player-First Summary:</strong> Outbreak: Ashford has{' '}
        <strong>zero third-party ad networks</strong>,{' '}
        <strong>zero cross-app tracking (no IDFA / ATT tracking)</strong>, and{' '}
        <strong>never sells personal data</strong>.
      </div>

      <div className='mt-8 space-y-6 text-sm sm:text-base text-[#C4CCDC] leading-relaxed'>
        <section>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7] mb-2'>
            1. Information We Process
          </h2>
          <ul className='list-disc pl-5 space-y-2.5'>
            <li>
              <strong>Apple iCloud Key-Value Storage (Optional):</strong> Syncs
              your campaign progress, Armory upgrades, and unlocked arcs across
              your own Apple devices under your Apple Account.
            </li>
            <li>
              <strong>Apple Game Center (Optional):</strong> Records
              achievements and leaderboards if you are signed into Game Center.
            </li>
            <li>
              <strong>Apple StoreKit 2 (In-App Purchases):</strong> All one-time
              purchases and purchase restorations are processed exclusively by
              Apple. We never see or store payment card information.
            </li>
            <li>
              <strong>Anonymous Gameplay Telemetry &amp; Remote Config:</strong>{' '}
              Anonymous, non-personal session metrics (stage completion, FPS
              health, difficulty balancing) used solely to improve stability and
              game balance.
            </li>
            <li>
              <strong>Local Notifications (Optional):</strong> If you grant
              permission, the app schedules optional on-device reminders. No
              push tokens or external notification servers are used.
            </li>
          </ul>
        </section>

        <section>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7] mb-2'>
            2. Data Deletion (Apple Guideline 5.1.1)
          </h2>
          <p>
            You can permanently delete all local save data and your iCloud
            Key-Value save directly inside the app at any time via{' '}
            <strong>Settings &rarr; Delete All Data (Local + iCloud)</strong>.
            You may also email us below for any privacy request.
          </p>
        </section>

        <section>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7] mb-2'>
            3. Children&apos;s Privacy
          </h2>
          <p>
            Outbreak: Ashford is rated 12+ / Teen and does not knowingly collect
            personal information from children under 13.
          </p>
        </section>

        <section className='pt-6 border-t border-white/10'>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7] mb-2'>
            4. Contact
          </h2>
          <p>
            Questions about this Privacy Policy? Email{' '}
            <a
              className='text-[#F5B800] hover:underline underline-offset-4 font-semibold'
              href='mailto:cimenliozkan1@gmail.com'
            >
              cimenliozkan1@gmail.com
            </a>{' '}
            or visit the{' '}
            <Link
              className='text-[#F5B800] hover:underline underline-offset-4'
              href='/outbreak/support'
            >
              Outbreak Support page
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
