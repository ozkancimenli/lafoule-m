'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const MarblincoStage = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function'
    ) {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      setReduceMotion(mq.matches);
      if (mq.matches && videoRef.current) {
        videoRef.current.pause();
      }
    }
  }, []);

  return (
    <div className='relative w-full py-6 sm:py-10 flex items-center justify-center'>
      {/* Ambient neon glow */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 flex items-center justify-center'
      >
        <div className='w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#2EE6FF]/20 blur-[95px]' />
      </div>

      {/* Left angled preview frame */}
      <div className='hidden sm:block relative w-36 lg:w-44 aspect-[9/19.5] rounded-[1.75rem] overflow-hidden border border-[#2EE6FF]/25 bg-[#0B0F1E] shadow-2xl -rotate-6 -mr-8 translate-y-4 opacity-80'>
        <Image
          src='/marblinco/clean/drones.webp'
          alt='Marblinco outrunning security drones in the neon city'
          fill
          sizes='180px'
          className='object-cover'
        />
      </div>

      {/* Center Titanium iPhone Frame with live muted gameplay loop */}
      <div className='relative z-10 w-[230px] sm:w-[260px] lg:w-[276px] aspect-[9/19.5] rounded-[2.6rem] border-[6px] border-[#272D3D] bg-[#05060A] shadow-[0_32px_90px_rgba(46,230,255,0.22)] overflow-hidden ring-1 ring-white/15'>
        {/* Dynamic Island pill */}
        <div
          aria-hidden='true'
          className='absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-20 h-5 rounded-full bg-[#05060A] border border-white/10'
        />

        {reduceMotion ? (
          <Image
            src='/marblinco/clean/hero.webp'
            alt='Marblinco running down a neon city street'
            fill
            sizes='280px'
            className='object-cover'
          />
        ) : (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            poster='/marblinco/clean/hero.webp'
            aria-label='Marblinco: Robot Run live gameplay preview'
            className='w-full h-full object-cover'
          >
            <source src='/marblinco/clean/gameplay-loop.mp4' type='video/mp4' />
          </video>
        )}
      </div>

      {/* Right angled preview frame */}
      <div className='hidden sm:block relative w-36 lg:w-44 aspect-[9/19.5] rounded-[1.75rem] overflow-hidden border border-[#FFCE28]/25 bg-[#0B0F1E] shadow-2xl rotate-6 -ml-8 translate-y-4 opacity-80'>
        <Image
          src='/marblinco/clean/vip.webp'
          alt='Marblinco surfing a ROUTE VIP SUV down a neon avenue'
          fill
          sizes='180px'
          className='object-cover'
        />
      </div>
    </div>
  );
};

export default MarblincoStage;
