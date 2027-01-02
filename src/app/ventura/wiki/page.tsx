import type { Metadata } from 'next';
import Link from 'next/link';
import { VENTURA_ENTRIES } from '../../../data/ventura';
import Breadcrumbs from '../Breadcrumbs';
import styles from '../ventura.module.css';

export const metadata: Metadata = {
  title: 'Ventura Wiki',
  description:
    'Explore the documented history, settlements, economy, languages and development experiments of Ventura.',
  alternates: { canonical: '/ventura/wiki' },
  openGraph: {
    title: 'Ventura Wiki',
    description: 'The world, its systems and the workshop building it.',
    url: '/ventura/wiki',
    images: ['/ventura/tavern-concept.jpg'],
  },
};

export default function WikiIndex() {
  return (
    <main className={styles.shell} id='content'>
      <div className={styles.frame}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Ventura', href: '/ventura' },
            { label: 'Wiki', href: '/ventura/wiki' },
          ]}
        />
        <header className={styles.wikiIntro}>
          <p className={styles.eyebrow}>Ventura · World archive</p>
          <h1 className={styles.wikiTitle}>The world wiki</h1>
          <p className={styles.heroLead}>
            Places, systems and the experiments that bring them to life.
          </p>
          <p className={styles.copy}>
            A growing development reference. Recorded simulation facts, playable
            local experiments and future design are clearly distinguished.
          </p>
        </header>
        <ul className={styles.articles}>
          {VENTURA_ENTRIES.map(entry => (
            <li key={entry.slug}>
              <Link
                href={'/ventura/wiki/' + entry.slug}
                className={styles.entry}
              >
                <span className={styles.eyebrow}>{entry.category}</span>
                <h2>{entry.title}</h2>
                <p>{entry.summary}</p>
                <span className={styles.arrow} aria-hidden='true'>
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link className={styles.secondary} href='/ventura'>
          ← Return to Ventura
        </Link>
      </div>
    </main>
  );
}
