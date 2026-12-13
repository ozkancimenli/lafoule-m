import siteMetadata from '../../../utils/siteMetaData';

export const metadata = {
  title: 'Contact',
  alternates: { canonical: '/contact' },
  description: `Email Ozkan Cimenli at ${siteMetadata.email}`,
};

export default function Contact() {
  return (
    <section className='w-full max-w-4xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-24 text-[#F4F5F7]'>
      <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#F5B800]'>
        Direct Line
      </p>
      <h1 className='mt-2 font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-tight leading-[0.9]'>
        Contact
      </h1>
      <p className='mt-5 text-base sm:text-xl text-[#96A0B5] max-w-2xl leading-relaxed'>
        Press, Kickstarter inquiries, creator codes, or a bug in one of my
        games. Email is the fastest way to reach me directly.
      </p>
      <div className='mt-8 rounded-2xl border border-white/12 bg-[#0E1016] p-6 sm:p-8 inline-block max-w-full'>
        <p className='font-mono text-[11px] uppercase tracking-[0.2em] text-[#6E778A]'>
          Studio Email
        </p>
        <a
          href={`mailto:${siteMetadata.email}`}
          className='mt-2 inline-block font-display text-3xl sm:text-4xl font-bold tracking-wide text-[#F5B800] hover:underline underline-offset-4 break-all'
        >
          {siteMetadata.email}
        </a>
      </div>
    </section>
  );
}
