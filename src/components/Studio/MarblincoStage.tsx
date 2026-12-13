'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { cx } from '../../utils';

type MarblincoStageProps = {
  compact?: boolean;
};

const MarblincoStage = ({ compact = false }: MarblincoStageProps) => {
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
    <div
      className={cx(
        'relative w-full flex items-center justify-center',
        compact ? 'py-2 sm:py-4' : 'py-6 sm:py-10'
      )}
    >
      {/* Ambient neon cyan + magenta sunset glow */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 flex items-center justify-center'
      >
        <div className='w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#2EE6FF]/20 blur-[95px]' />
      </div>

      {/* Left angled v2.1 Neon District preview */}
      <div
        className={cx(
          'hidden sm:block relative aspect-[9/19.5] rounded-[1.75rem] overflow-hidden border border-[#2EE6FF]/30 bg-[#0B0F1E] shadow-2xl -rotate-6 -mr-8 translate-y-4 opacity-90',
          compact ? 'w-32 lg:w-40' : 'w-36 lg:w-44'
        )}
      >
        <Image
          src='/marblinco/clean/neon.webp'
          alt='Marblinco sprinting through the Electric Neon District'
          fill
          sizes='180px'
          className='object-cover'
        />
      </div>

      {/* Center Titanium iPhone Frame with live muted gameplay loop */}
      <div
        className={cx(
          'relative z-10 aspect-[9/19.5] rounded-[2.6rem] border-[6px] border-[#272D3D] bg-[#05060A] shadow-[0_32px_90px_rgba(46,230,255,0.24)] overflow-hidden ring-1 ring-white/15',
          compact
            ? 'w-[215px] sm:w-[240px] lg:w-[258px]'
            : 'w-[230px] sm:w-[260px] lg:w-[276px]'
        )}
      >
        {/* Dynamic Island pill */}
        <div
          aria-hidden='true'
          className='absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-20 h-5 rounded-full bg-[#05060A] border border-white/10'
        />

        {reduceMotion ? (
          <Image
            src='/marblinco/clean/hero.webp'
            alt='Marblinco escaping Golden Hour Downtown'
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

      {/* Right angled v2.1 ROUTE VIP Car Surf preview */}
      <div
        className={cx(
          'hidden sm:block relative aspect-[9/19.5] rounded-[1.75rem] overflow-hidden border border-[#FFCE28]/30 bg-[#0B0F1E] shadow-2xl rotate-6 -ml-8 translate-y-4 opacity-90',
          compact ? 'w-32 lg:w-40' : 'w-36 lg:w-44'
        )}
      >
        <Image
          src='/marblinco/clean/vip.webp'
          alt='Marblinco surfing a blue ROUTE VIP sports car into the Neon District'
          fill
          sizes='180px'
          className='object-cover'
        />
      </div>
    </div>
  );
};

export default MarblincoStage;
