import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  VENTURA_DEMO,
  VENTURA_ENTRIES,
  VENTURA_ISSUE,
} from '../../data/ventura';
import Breadcrumbs from './Breadcrumbs';
import styles from './ventura.module.css';

export const metadata: Metadata = {
  title: 'Ventura — A world before the player',
  description:
    'Explore Ventura, a fantasy world simulation in development. Play the standalone Mezetsi workshop and read the world wiki.',
  alternates: { canonical: '/ventura' },
  openGraph: {
    title: 'Ventura — A world before the player',
    description:
      'A world built from simulated history, trade and choices. Explore the prototype and wiki.',
    images: ['/ventura/tavern-concept.jpg'],
    url: '/ventura',
  },
};

export default function VenturaPage() {
  return (
    <main className={styles.shell} id='content'>
      <div className={styles.frame}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Ventura', href: '/ventura' },
          ]}
        />
        <section className={styles.hero}>
          <div>
            <p className={styles.eyebrow}>
              A living-world experiment · In development
            </p>
            <h1>Ventura.</h1>
            <p className={styles.heroLead}>
              What happens to a world before the first player arrives?
            </p>
            <p className={styles.copy}>
              A fantasy world designed across eight continents, with
              settlements, languages and economies emerging from simulation.
              Mezetsi is only one early, playable corner.
            </p>
            <div className={styles.actions}>
              <Link className={styles.action} href='/ventura/wiki'>
                Explore the world <span aria-hidden='true'>→</span>
              </Link>
              <a className={styles.secondary} href={VENTURA_DEMO}>
                Play Mezetsi prototype <span aria-hidden='true'>↗</span>
              </a>
            </div>
            <ul className={styles.badges}>
              <li>8-continent world design</li>
              <li>One playable test yard</li>
              <li>Standalone · No account</li>
            </ul>
          </div>
          <figure className={styles.heroArt}>
            <Image
              src='/ventura/tavern-concept.jpg'
              width={1280}
              height={720}
              alt='A candlelit, cutaway isometric tavern with travelers and an innkeeper'
              fetchPriority='high'
              priority
              sizes='(min-width: 54rem) 58vw, 100vw'
            />
            <figcaption className={styles.caption}>
              Mezetsi tavern · concept art for the local shared-world
              experiment, not the playable snapshot.
            </figcaption>
          </figure>
        </section>
        <section className={styles.section}>
          <p className={styles.eyebrow}>00 / World access</p>
          <h2 className={styles.sectionHeading}>Where can you go?</h2>
          <p className={styles.copy}>
            The public snapshot shows a small test yard, not the full town of
            Mezetsi. Player access to the wider world is separate from
            simulation: the design retains all canonical professions and ongoing
            world systems even when areas are locked.
          </p>
          <dl className={styles.accessMatrix}>
            <div>
              <dt>Mezetsi</dt>
              <dd>
                <span className={styles.statusOpen}>Playable prototype</span>
                <a className={styles.jump} href={VENTURA_DEMO}>
                  Play the workshop →
                </a>
              </dd>
            </div>
            <div>
              <dt>Other starting-continent settlements</dt>
              <dd>
                <span>In development</span>
                <Link className={styles.jump} href='/ventura/wiki/the-world'>
                  Read the world history →
                </Link>
              </dd>
            </div>
            <div>
              <dt>Seven outer continents</dt>
              <dd>
                <span>Locked · design stage</span>
                <Link className={styles.jump} href='/ventura/wiki/geography'>
                  Explore the geography →
                </Link>
              </dd>
            </div>
          </dl>
          <p className={styles.caption}>
            This is an availability ledger, not a live world map. No unlock
            route is currently published.
          </p>
        </section>
        <section className={styles.section}>
          <p className={styles.eyebrow}>01 / Recorded world history</p>
          <h2 className={styles.sectionHeading}>Before any adventure.</h2>
          <p className={styles.copy}>
            One starting human region, seven closed regions in the recorded
            model. The design extends to eight continents; the figures below are
            from the center-region seed-43 run, not the full world&rsquo;s map
            or player population.
          </p>
          <dl className={styles.stats}>
            <div>
              <dt>Starting humans</dt>
              <dd>16</dd>
            </div>
            <div>
              <dt>Simulated years</dt>
              <dd>10,000</dd>
            </div>
            <div>
              <dt>Settlements at year 10,000</dt>
              <dd>590</dd>
            </div>
            <div>
              <dt>Independent centers</dt>
              <dd>92</dd>
            </div>
          </dl>
          <ul className={styles.articles}>
            {VENTURA_ENTRIES.map(entry => (
              <li key={entry.slug}>
                <Link
                  className={styles.entry}
                  href={'/ventura/wiki/' + entry.slug}
                >
                  <span className={styles.eyebrow}>{entry.category}</span>
                  <h3>{entry.title}</h3>
                  <p>{entry.summary}</p>
                  <span className={styles.arrow} aria-hidden='true'>
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link className={styles.jump} href='/ventura/wiki'>
            Browse the world wiki →
          </Link>
        </section>
        <section className={styles.section}>
          <p className={styles.eyebrow}>02 / Playable workshop</p>
          <h2 className={styles.sectionHeading}>
            Small test yard. Six real puzzles.
          </h2>
          <div className={styles.playGrid}>
            <figure>
              <Image
                src='/ventura/mezetsi-workshop.png'
                width={1024}
                height={850}
                alt='The playable Mezetsi workshop with its sixth beehive puzzle open'
                sizes='(min-width: 54rem) 55vw, 100vw'
              />
              <figcaption className={styles.caption}>
                Actual accepted build capture · January 2, 2027.
              </figcaption>
            </figure>
            <div>
              <h3>Deliver flour. Help the town.</h3>
              <p className={styles.copy}>
                A local Qwen-assisted Blood/WebAssembly experiment, preserved as
                a small browser game. The interface is currently Turkish; the
                controls below work in English too.
              </p>
              <ol className={styles.steps}>
                <li>Move with arrow keys or the touch arrows.</li>
                <li>
                  Walk to the gold marker. Press E to collect flour, then cross
                  the bridge and deliver it to the bakery.
                </li>
                <li>
                  Follow the new markers and use two tools to reach each
                  puzzle’s target. R restarts.
                </li>
              </ol>
              <a className={styles.action} href={VENTURA_DEMO}>
                Open playable prototype <span aria-hidden='true'>↗</span>
              </a>
              <p className={styles.caption}>
                Offline-capable snapshot. No multiplayer, persistent accounts or
                live-world connection. Six workshop episodes passed desktop and
                mobile checks.
              </p>
            </div>
          </div>
        </section>
        <section className={styles.section}>
          <p className={styles.eyebrow}>03 / The build log</p>
          <h2 className={styles.sectionHeading}>
            Show the process, not just the result.
          </h2>
          <p className={styles.copy}>
            Ventura is also a place to test local models, new languages and
            better tools. The first model response failed to compile; the
            workshop records how it became playable. Blood sped up a route
            calculation, not the entire world. Bloodshot is a separate rendering
            experiment.
          </p>
          <div className={styles.actions}>
            <Link
              className={styles.secondary}
              href='/ventura/wiki/the-workshop'
            >
              Read the experiment
            </Link>
            <a
              className={styles.secondary}
              href={VENTURA_ISSUE}
              target='_blank'
              rel='noopener noreferrer'
            >
              Bloodshot issue #1413 ↗
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
