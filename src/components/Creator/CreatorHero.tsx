import Image from 'next/image';
import Link from 'next/link';
import styles from './creator.module.css';

export default function CreatorHero() {
  return (
    <section className={styles.hero} aria-label='Meet Ozkan'>
      <div className={styles.stage}>
        <div className={styles.identity}>
          <p className={styles.kicker}>
            <span className={styles.dot} aria-hidden='true' /> Independent
            creator · Texas, USA
          </p>
          <h1 id='content' tabIndex={-1}>
            Ozkan
            <br />
            Cimenli<span>.</span>
          </h1>
          <p className={styles.thesis}>
            I make worlds, software,
            <br className={styles.wideBreak} /> and the stories in between.
          </p>
          <p className={styles.intro}>
            Game developer, writer and founder. Building in public, from first
            idea to the working thing.
          </p>
          <div className={styles.actions}>
            <a href='#selected-work' className={styles.primary}>
              Explore my work <span aria-hidden='true'>↓</span>
            </a>
            <Link href='/blogs' className={styles.subtle}>
              Read the build logs <span aria-hidden='true'>↗</span>
            </Link>
          </div>
        </div>
        <section
          className={styles.feature}
          aria-label='Selected creative portfolio'
        >
          <div className={styles.featureTop}>
            <span>THE WORK IN PROGRESS</span>
            <span>JAN 2027</span>
          </div>
          <div className={styles.montage}>
            <Link href='/ventura' className={styles.conceptTile}>
              <Image
                src='/ventura/tavern-concept.jpg'
                alt='Ventura concept art of a candlelit fantasy tavern'
                width={1280}
                height={720}
                sizes='(min-width: 56rem) 45vw, 100vw'
                fetchPriority='high'
                priority
              />
              <span className={styles.tileCaption}>
                <span>WORLD BUILDING · CONCEPT ART</span>
                <strong>Ventura</strong>
                <span aria-hidden='true'>↗</span>
              </span>
            </Link>
            <a href='https://groombell.com' className={styles.projectTile}>
              <Image
                src='/cast/groombell-mulberry.png'
                alt=''
                width={1024}
                height={1024}
                sizes='(min-width: 56rem) 200px, 40vw'
              />
              <span className={styles.projectCaption}>
                <span>PRODUCT DESIGN</span>
                <strong>Groombell</strong>
              </span>
            </a>
            <a
              href='https://www.youtube.com/@PipOffCourse'
              className={styles.projectTile}
            >
              <Image
                src='/cast/pip.png'
                alt=''
                width={1254}
                height={1254}
                sizes='(min-width: 56rem) 200px, 40vw'
              />
              <span className={styles.projectCaption}>
                <span>ANIMATION</span>
                <strong>Pip Off Course</strong>
              </span>
            </a>
          </div>
          <Link href='/ventura/mezetsi-v6.html' className={styles.workshop}>
            <Image
              src='/ventura/mezetsi-preview.png'
              alt=''
              width={1024}
              height={850}
              sizes='96px'
            />
            <div>
              <p>WORKSHOP · PLAYABLE PROTOTYPE</p>
              <strong>Mezetsi test yard</strong>
              <span>Six puzzles, built with Qwen and Blood.</span>
            </div>
            <span className={styles.workshopArrow} aria-hidden='true'>
              ↗
            </span>
          </Link>
        </section>
      </div>
      <nav
        aria-label='Explore the portfolio'
        className={styles.lanes}
        id='selected-work'
      >
        <Link href='/games'>
          <span>01 / GAMES</span>
          <strong>Worlds to play</strong>
          <span aria-hidden='true'>↗</span>
        </Link>
        <Link href='/ventura/wiki'>
          <span>02 / WORLD BUILDING</span>
          <strong>Stories &amp; lore</strong>
          <span aria-hidden='true'>↗</span>
        </Link>
        <a href='#projects'>
          <span>03 / PRODUCTS &amp; FILM</span>
          <strong>Things I make</strong>
          <span aria-hidden='true'>↘</span>
        </a>
        <Link href='/blogs'>
          <span>04 / WRITING</span>
          <strong>Notes from the work</strong>
          <span aria-hidden='true'>↗</span>
        </Link>
      </nav>
    </section>
  );
}
