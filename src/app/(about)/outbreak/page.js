import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Outbreak — co-op zombie shooter for iPhone and Mac',
  alternates: { canonical: '/outbreak' },
  description:
    'A first-person co-op zombie shooter for up to four players. Jade Ventura goes live from a county jail cell in Ashford, Texas, and the end of the world ends up on her stream.',
  openGraph: {
    title: 'Outbreak',
    description:
      'A first-person co-op zombie shooter where the end of the world is being streamed live.',
    images: ['/outbreak/cover.jpg'],
  },
};

const features = [
  {
    title: 'Up to four players',
    text: 'Co-op over the internet. Bots fill the empty seats, so you can also play it alone.',
  },
  {
    title: 'It starts in a jail cell',
    text: 'You wake up in the Ashford County Sheriff’s lockup on Day Zero. The locks glitch open, and nobody comes to check.',
  },
  {
    title: 'Your viewers are your score',
    text: 'Jade is streaming the whole thing. Pull off something wild and viewers pour in. Play it safe and they leave.',
  },
  {
    title: 'iPhone and Mac',
    text: 'Built for Apple devices only. Touch controls on iPhone, mouse and keyboard or a controller on Mac.',
  },
];

export default function OutbreakPage() {
  return (
    <article className='w-full px-5 xs:px-10 md:px-24 py-12 text-dark dark:text-light max-w-5xl'>
      <div className='relative w-full aspect-video rounded-2xl overflow-hidden mb-8'>
        <Image
          src='/outbreak/cover.jpg'
          alt='The Ashford County Sheriff station at dusk, a police SUV parked out front'
          fill
          priority
          sizes='(max-width: 1024px) 100vw, 1024px'
          className='object-cover'
        />
      </div>

      <p className='uppercase tracking-widest text-sm text-dark/60 dark:text-light/60 mb-2'>
        iPhone · Mac — in development
      </p>
      <h1 className='font-bold text-4xl sm:text-6xl mb-6'>Outbreak</h1>

      <div className='max-w-3xl text-lg space-y-4'>
        <p className='text-2xl font-semibold'>
          The end of the world is trending.
        </p>
        <p>
          Jade Ventura went live from a county jail cell in Ashford, Texas. Then
          the locks glitched open, the deputies stopped answering, and her chat
          started asking why the people in the hallway were not blinking.
        </p>
        <p>
          Outbreak is a first-person co-op shooter. You and up to three friends
          fight your way out of a small Texas town on the first day of the
          outbreak, and every second of it is on stream.
        </p>
      </div>

      <div className='mt-12 grid gap-6 sm:grid-cols-2'>
        {features.map(f => (
          <div
            key={f.title}
            className='rounded-2xl border border-solid border-dark/10 dark:border-light/10 p-6'
          >
            <h2 className='text-xl font-bold'>{f.title}</h2>
            <p className='mt-2 text-dark/70 dark:text-light/70'>{f.text}</p>
          </div>
        ))}
      </div>

      <section className='mt-12 rounded-2xl bg-dark text-light dark:bg-light dark:text-dark p-8'>
        <h2 className='text-2xl font-bold'>Kickstarter</h2>
        <p className='mt-3 max-w-2xl opacity-80'>
          I&apos;m preparing a Kickstarter for Outbreak. The page will open here
          first. Until then, the opening jail and sheriff&apos;s station are
          playable on Mac and I post progress on YouTube.
        </p>
      </section>

      <section className='mt-12 max-w-3xl'>
        <h2 className='text-2xl font-bold'>How it&apos;s made</h2>
        <p className='mt-3 text-dark/70 dark:text-light/70'>
          One developer, using AI tools openly: an AI coding assistant for most
          of the code, AI-generated meshes as the starting point for characters
          and weapons, and scanned CC0 textures. The story, the world, the
          design and every call on what stays in the game are mine. Everything
          on this page is captured from the running game.
        </p>
      </section>

      <p className='mt-12 text-dark/60 dark:text-light/60'>
        Questions?{' '}
        <Link href='/contact' className='underline underline-offset-2'>
          Get in touch
        </Link>
        .
      </p>
    </article>
  );
}
