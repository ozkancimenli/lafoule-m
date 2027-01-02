import Image from 'next/image';
import Link from 'next/link';
import styles from './creator.module.css';

export default function CreatorHero() {
  return (
    <section className={styles.hero} aria-label="Meet Ozkan">
      <div className={styles.stage}>
        <div className={styles.identity}>
          <p className={styles.kicker}><span className={styles.dot} aria-hidden="true" /> Independent creator · Texas, USA</p>
          <h1 id="content" tabIndex={-1}>Ozkan<br/>Cimenli<span>.</span></h1>
          <p className={styles.thesis}>I make worlds, software,<br className={styles.wideBreak}/> and the stories in between.</p>
          <p className={styles.intro}>Game developer, writer and founder. Building in public, from first idea to the working thing.</p>
          <div className={styles.actions}>
            <a href="#selected-work" className={styles.primary}>Explore my work <span aria-hidden="true">↓</span></a>
            <Link href="/blogs" className={styles.subtle}>Read the build logs <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <figure className={styles.feature}>
          <div className={styles.featureTop}><span>FIELD NOTE / 001</span><span>VENTURA · JAN 2027</span></div>
          <Link href="/ventura" className={styles.featureImage} aria-label="Explore Ventura and the Mezetsi prototype">
            <Image src="/ventura/mezetsi-preview.png" alt="The actual isometric Mezetsi prototype: a village, windmill, bridge and river" width={1024} height={850} sizes="(min-width: 56rem) 49vw, 100vw" fetchPriority="high" priority />
          </Link>
          <figcaption className={styles.featureBottom}>
            <div><p>IN THE WORKSHOP</p><h2>Ventura</h2><span>One early window into a much wider world.</span></div>
            <Link href="/ventura" className={styles.featureLink}>Explore <span aria-hidden="true">↗</span></Link>
          </figcaption>
        </figure>
      </div>
      <nav aria-label="Explore the portfolio" className={styles.lanes} id="selected-work">
        <Link href="/games"><span>01 / GAMES</span><strong>Worlds to play</strong><span aria-hidden="true">↗</span></Link>
        <Link href="/ventura/wiki"><span>02 / WORLD BUILDING</span><strong>Stories &amp; lore</strong><span aria-hidden="true">↗</span></Link>
        <a href="#projects"><span>03 / PRODUCTS &amp; FILM</span><strong>Things I make</strong><span aria-hidden="true">↘</span></a>
        <Link href="/blogs"><span>04 / WRITING</span><strong>Notes from the work</strong><span aria-hidden="true">↗</span></Link>
      </nav>
    </section>
  );
}
