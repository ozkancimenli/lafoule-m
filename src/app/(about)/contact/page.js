import siteMetadata from '../../../utils/siteMetaData';

export const metadata = {
  title: 'Contact',
  alternates: { canonical: '/contact' },
  description: `Email Ozkan Cimenli at ${siteMetadata.email}`,
};

export default function Contact() {
  return (
    <section className='w-full max-w-4xl px-5 sm:px-10 pt-24 sm:pt-32 pb-24 text-dark dark:text-light'>
      <h1 className='font-bold text-4xl sm:text-6xl tracking-tight'>Contact</h1>
      <p className='mt-6 text-lg sm:text-xl text-dark/70 dark:text-light/70 max-w-2xl'>
        Press, Kickstarter questions, a bug in one of my games, or something
        else. Email is the best way to reach me.
      </p>
      <a
        href={`mailto:${siteMetadata.email}`}
        className='mt-8 inline-block text-2xl sm:text-3xl font-bold underline underline-offset-4 break-all'
      >
        {siteMetadata.email}
      </a>
    </section>
  );
}
