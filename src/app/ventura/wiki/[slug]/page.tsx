import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  VENTURA_DEMO,
  VENTURA_ENTRIES,
  VENTURA_ISSUE,
  getVenturaEntry,
} from '../../../../data/ventura';
import Breadcrumbs from '../../Breadcrumbs';
import styles from '../../ventura.module.css';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return VENTURA_ENTRIES.map(entry => ({ slug: entry.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = getVenturaEntry((await params).slug);
  if (!entry) return {};
  return {
    title: entry.title + ' — Ventura Wiki',
    description: entry.summary,
    alternates: { canonical: '/ventura/wiki/' + entry.slug },
    openGraph: {
      title: entry.title + ' — Ventura Wiki',
      description: entry.summary,
      url: '/ventura/wiki/' + entry.slug,
      images: [entry.image?.src || '/ventura/tavern-concept.jpg'],
    },
  };
}
export default async function WikiArticle({ params }: Props) {
  const entry = getVenturaEntry((await params).slug);
  if (!entry) notFound();
  return (
    <main className={styles.shell} id='content'>
      <div className={styles.frame}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Ventura', href: '/ventura' },
            { label: 'Wiki', href: '/ventura/wiki' },
            { label: entry.title, href: '/ventura/wiki/' + entry.slug },
          ]}
        />
        <header className={styles.wikiIntro}>
          <p className={styles.eyebrow}>
            {entry.category} · {entry.status}
          </p>
          <h1 className={styles.wikiTitle}>{entry.title}</h1>
          <p className={styles.heroLead}>{entry.summary}</p>
        </header>
        <div className={styles.wikiLayout}>
          <aside className={styles.wikiAside}>
            <nav aria-label='Wiki articles'>
              <h2>Archive</h2>
              <ul>
                {VENTURA_ENTRIES.map(item => (
                  <li key={item.slug}>
                    <Link
                      href={'/ventura/wiki/' + item.slug}
                      aria-current={
                        item.slug === entry.slug ? 'page' : undefined
                      }
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
          <article className={styles.wikiArticle}>
            {entry.image && (
              <figure className={styles.articleImage}>
                <Image
                  src={entry.image.src}
                  alt={entry.image.alt}
                  width={entry.image.width}
                  height={entry.image.height}
                  sizes='(min-width: 54rem) 65vw, 100vw'
                />
                <figcaption className={styles.caption}>
                  {entry.image.caption}
                </figcaption>
              </figure>
            )}
            {entry.sections.map(section => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.text.map(text => (
                  <p key={text}>{text}</p>
                ))}
              </section>
            ))}
            <footer className={styles.source}>Source: {entry.source}</footer>
            <div className={styles.actions}>
              {entry.slug === 'the-workshop' && (
                <a
                  className={styles.secondary}
                  href={VENTURA_ISSUE}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  Public Bloodshot issue ↗
                </a>
              )}
              {(entry.slug === 'the-workshop' || entry.slug === 'mezetsi') && (
                <a className={styles.action} href={VENTURA_DEMO}>
                  Play Mezetsi ↗
                </a>
              )}
              <Link className={styles.secondary} href='/ventura/wiki'>
                ← Wiki index
              </Link>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
