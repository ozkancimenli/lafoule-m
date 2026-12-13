import Link from 'next/link';

export const metadata = {
  title: 'Marblinco: Robot Run — Privacy Policy',
  alternates: { canonical: '/marblinco/privacy' },
  description:
    'Privacy Policy for the iOS game Marblinco: Robot Run by Ozkan Cimenli.',
};

export default function MarblincoPrivacy() {
  return (
    <article className='w-full max-w-3xl mx-auto px-5 sm:px-8 py-14 sm:py-20 text-[#F4F5F7]'>
      <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#2EE6FF]'>
        Marblinco: Robot Run &middot; Legal
      </p>
      <h1 className='mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92]'>
        Privacy Policy
      </h1>
      <p className='mt-3 font-mono text-xs text-[#96A0B5]'>
        Last updated: December 12, 2026 &middot; Developer: Ozkan Cimenli
      </p>

      <div className='mt-8 space-y-6 text-sm sm:text-base text-[#C4CCDC] leading-relaxed'>
        <p>
          Marblinco: Robot Run (&quot;the game&quot;) is developed and published
          by Ozkan Cimenli (&quot;we&quot;, &quot;us&quot;). This policy
          explains what information the game uses and why.
        </p>

        <section>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7] mb-2'>
            1. What We Do Not Collect
          </h2>
          <p>
            The game has no accounts, no sign-in, and no chat. We do not ask for
            your name, email address, contacts, photos, or precise location, and
            we do not sell personal data.
          </p>
        </section>

        <section>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7] mb-2'>
            2. Device Storage &amp; Optional Apple iCloud Sync
          </h2>
          <p>
            Your progress (coins, gems, hacks, unlocked looks, missions, season
            pass, settings, and best distance) is saved locally on your device.
            If you are signed into iCloud on your Apple device, the game also
            syncs your save via Apple&apos;s iCloud Key-Value Store under your
            personal Apple Account so your progress carries across your devices.
            We cannot access your iCloud account.
          </p>
        </section>

        <section>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7] mb-2'>
            3. Apple Game Center (Optional)
          </h2>
          <p>
            If you sign in to Apple Game Center, your high scores and
            achievements are processed by Apple under Apple&apos;s Privacy
            Policy. We do not receive your private Apple Account details.
          </p>
        </section>

        <section>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7] mb-2'>
            4. In-App Purchases
          </h2>
          <p>
            All purchases and purchase restorations are handled exclusively by
            Apple through the App Store (StoreKit). We never see or store your
            payment card or billing details.
          </p>
        </section>

        <section>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7] mb-2'>
            5. Advertising (Unity LevelPlay)
          </h2>
          <p>
            The free version of Marblinco may show optional rewarded ads and
            between-run interstitial ads served through Unity LevelPlay
            mediation, which currently uses Unity Ads and Google AdMob. To serve
            and measure ads, these networks may process device signals such as
            your advertising identifier (IDFA), IP address, device type, and ad
            interaction data. If iOS asks for App Tracking Transparency (ATT)
            permission and you decline, ads are served without the advertising
            identifier. Learn more in the{' '}
            <a
              className='text-[#2EE6FF] hover:underline underline-offset-4'
              href='https://unity.com/legal/game-player-and-app-user-privacy-policy'
              target='_blank'
              rel='noopener noreferrer'
            >
              Unity Privacy Policy
            </a>{' '}
            and{' '}
            <a
              className='text-[#2EE6FF] hover:underline underline-offset-4'
              href='https://policies.google.com/technologies/partner-sites'
              target='_blank'
              rel='noopener noreferrer'
            >
              Google Partner-Sites Policy
            </a>
            . Purchasing &quot;No Ads&quot; removes between-run interstitial ads
            and makes revives free; optional rewarded ads remain user-initiated.
          </p>
        </section>

        <section>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7] mb-2'>
            6. Anonymous Gameplay &amp; Performance Telemetry
          </h2>
          <p>
            The game may send anonymous, non-personal session metrics (such as
            zone reach, frame-rate health, thermal state, and balance events)
            strictly to fix bugs, optimize 60/120 FPS performance, and tune
            gameplay difficulty. No personally identifiable information is
            attached.
          </p>
        </section>

        <section>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7] mb-2'>
            7. In-Game Partner Billboards
          </h2>
          <p>
            Some billboards and vehicles inside the city display partner brand
            names as part of the game&apos;s 3D artwork. They do not track you
            or collect any information.
          </p>
        </section>

        <section>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7] mb-2'>
            8. Children&apos;s Privacy &amp; Data Deletion
          </h2>
          <p>
            The game is not directed at children under 13, and we do not
            knowingly collect personal information from children. Deleting the
            app removes local data; iCloud data can be managed or cleared in
            your iOS iCloud settings.
          </p>
        </section>

        <section className='pt-6 border-t border-white/10'>
          <h2 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7] mb-2'>
            9. Contact
          </h2>
          <p>
            Questions about privacy? Email{' '}
            <a
              className='text-[#FFCE28] hover:underline underline-offset-4 font-semibold'
              href='mailto:cimenliozkan1@gmail.com'
            >
              cimenliozkan1@gmail.com
            </a>{' '}
            or visit the{' '}
            <Link
              className='text-[#2EE6FF] hover:underline underline-offset-4'
              href='/marblinco/support'
            >
              Marblinco Support page
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
