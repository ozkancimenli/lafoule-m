import Image from 'next/image';
import React from 'react';
import outbreakCover from '../../../public/outbreak/cover.jpg';

const AboutCoverSection = () => {
  return (
    <section className='w-full md:h-[75vh] border-b border-solid border-dark/10 dark:border-light/10 flex flex-col md:flex-row items-center justify-center text-dark dark:text-light'>
      <div className='relative w-full md:w-1/2 h-64 md:h-full md:border-r border-solid border-dark/10 dark:border-light/10'>
        <Image
          src={outbreakCover}
          alt='The sheriff station in Outbreak, the game I am making now'
          fill
          className='object-cover object-center'
          priority
          sizes='(max-width: 768px) 100vw,(max-width: 1180px) 50vw, 50vw'
        />
      </div>

      <div className='w-full md:w-1/2 flex flex-col text-left items-start justify-center px-5 xs:p-10 pb-10 lg:px-16'>
        <h1 className='font-bold text-4xl xs:text-5xl sxl:text-6xl text-center lg:text-left'>
          I make games, and the videos that sell them.
        </h1>
        <p className='font-medium mt-4 text-base'>
          I&apos;m Ozkan Cimenli. I studied software engineering, spent years
          building web apps, and now I make games for iPhone and Mac from
          Dallas. Marblinco: Robot Run is out on the App Store. Outbreak, a
          co-op zombie shooter, is what I&apos;m building now.
        </p>
        <p className='font-medium mt-4 text-base'>
          I work mostly alone and I use AI tools heavily: code assistants,
          image-to-3D, local voice models. That&apos;s how one person can ship a
          game, run its YouTube channel and still sleep sometimes. The ideas,
          the taste and the final call on what goes out are mine.
        </p>
      </div>
    </section>
  );
};

export default AboutCoverSection;
