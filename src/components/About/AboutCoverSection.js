import Image from 'next/image';
import React from 'react';

const AboutCoverSection = () => {
  return (
    <section className='w-full border-b border-white/10 bg-[#07080B] text-[#F4F5F7]'>
      <div className='max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 grid gap-10 lg:grid-cols-12 items-center'>
        <div className='lg:col-span-6'>
          <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#F5B800]'>
            Ozkan Cimenli &middot; Dallas, TX
          </p>
          <h1 className='mt-3 font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight leading-[0.9]'>
            I make games, and the videos that sell them.
          </h1>
          <p className='mt-6 text-base sm:text-lg text-[#C4CCDC] leading-relaxed'>
            I&apos;m Ozkan Cimenli. I studied software engineering, spent years
            shipping web apps, and now I run a solo game studio building 3D
            games for iPhone and Mac. Marblinco and Dead Drop are on the App
            Store. I also make animated shorts with Pip and build Groombell for
            pet owners here in Dallas–Fort Worth.
          </p>
          <p className='mt-4 text-base sm:text-lg text-[#96A0B5] leading-relaxed'>
            I work mostly alone and use AI tools openly: code assistants,
            image-to-3D, and local voice models. That&apos;s how one person can
            ship a game, run its YouTube channel, and still sleep sometimes. The
            ideas, the taste, and every final call on what ships are mine.
          </p>
        </div>

        <div className='lg:col-span-6'>
          <figure className='rounded-2xl overflow-hidden border border-white/12 bg-[#0E1016] shadow-2xl'>
            <div className='relative w-full aspect-video'>
              <Image
                src='/outbreak/precinct-day.webp'
                alt='Ashford County Sheriff Department and Ashford Pharmacy in Outbreak'
                fill
                priority
                sizes='(max-width: 1024px) 100vw, 50vw'
                className='object-cover object-center'
              />
            </div>
            <figcaption className='px-4 py-3 border-t border-white/10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#96A0B5]'>
              <span>Ashford County Sheriff &middot; Outbreak</span>
              <span className='text-[#F5B800]'>In-Engine</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default AboutCoverSection;
