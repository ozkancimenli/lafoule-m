'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { HERO_SLIDES } from '../../data/studio';
import { AppleIcon } from '../Icons';
import { cx } from '../../utils';

const HeroStage = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label='Featured games showcase'
      className='relative w-full min-h-[92svh] lg:min-h-[96svh] max-h-[1080px] overflow-hidden flex items-end pt-[96px] pb-10 sm:pb-14 bg-[#07080B]'
    >
      {/* Full-bleed crossfading game frames */}
      <div className='absolute inset-0 z-0'>
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== activeIndex}
            className={cx(
              'absolute inset-0 transition-opacity duration-700 ease-out',
              idx === activeIndex ? 'opacity-100' : 'opacity-0'
            )}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              priority={idx === 0}
              sizes='100vw'
              className={cx(
                'object-cover animate-ken-burns',
                slide.imagePosition
              )}
            />
          </div>
        ))}

        {/* Cinematic dual scrims for WCAG AAA contrast while letting game lighting shine */}
        <div
          aria-hidden='true'
          className='absolute inset-0 bg-gradient-to-r from-[#07080B]/90 via-[#07080B]/40 to-transparent'
        />
        <div
          aria-hidden='true'
          className='absolute inset-0 bg-gradient-to-t from-[#07080B] via-transparent to-[#07080B]/30'
        />
        <div
          aria-hidden='true'
          className='absolute inset-0 studio-grain opacity-[0.04] pointer-events-none'
        />
      </div>

      {/* Foreground editorial + channel dock */}
      <div className='relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8'>
        <div className='grid gap-10 lg:grid-cols-12 items-end'>
          {/* Left hero copy */}
          <div className='lg:col-span-7 xl:col-span-7 animate-fade-up'>
            <p className='font-mono text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#96A0B5]'>
              Ozkan Cimenli &middot; Solo Game Studio &middot; iPhone &amp; Mac
            </p>

            <div className='mt-4 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#07080B]/80 backdrop-blur-md px-3.5 py-1.5'>
              <span
                aria-hidden='true'
                className={cx(
                  'w-2 h-2 rounded-full shrink-0',
                  active.statusTone === 'live' &&
                    'bg-[#E53935] animate-pulse-live',
                  active.statusTone === 'out' && 'bg-emerald-400',
                  active.statusTone === 'rebuild' && 'bg-[#F5B800]'
                )}
              />
              <span className='font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4F5F7]'>
                {active.status}
              </span>
              <span
                aria-hidden='true'
                className='hidden md:inline text-white/25'
              >
                |
              </span>
              <span className='hidden md:inline font-mono text-[11px] uppercase tracking-[0.14em] text-[#96A0B5]'>
                {active.platforms}
              </span>
            </div>

            <h1 className='mt-4 font-display font-extrabold uppercase tracking-tight text-6xl sm:text-8xl lg:text-[7rem] leading-[0.88] text-[#F4F5F7] drop-shadow-[0_6px_28px_rgba(0,0,0,0.6)]'>
              {active.title}
            </h1>

            <p className='mt-4 text-xl sm:text-2xl font-semibold text-white/95 tracking-tight'>
              {active.tagline}
            </p>

            <p className='mt-3 text-base sm:text-lg text-[#C4CCDC] max-w-xl leading-relaxed'>
              {active.blurb}
            </p>

            <div className='mt-7 flex flex-wrap items-center gap-3.5'>
              {active.primaryCta.external ? (
                <a
                  href={active.primaryCta.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-2.5 rounded-lg px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wider text-[#07080B] shadow-lg transition-transform hover:-translate-y-0.5'
                  style={{ backgroundColor: active.accentHex }}
                >
                  <AppleIcon className='w-4 h-4' />
                  {active.primaryCta.label}
                </a>
              ) : (
                <Link
                  href={active.primaryCta.href}
                  className='inline-flex items-center gap-2.5 rounded-lg px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wider text-[#07080B] shadow-lg transition-transform hover:-translate-y-0.5'
                  style={{ backgroundColor: active.accentHex }}
                >
                  {active.primaryCta.label}
                </Link>
              )}

              <Link
                href={active.secondaryCta.href}
                className='inline-flex items-center gap-2 rounded-lg border border-white/20 bg-[#0E1016]/75 hover:bg-white/10 backdrop-blur-md px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wider text-[#F4F5F7] transition-colors'
              >
                {active.secondaryCta.label}
                <span aria-hidden='true'>&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Right/Bottom interactive channel switcher */}
          <div className='lg:col-span-5 xl:col-span-5'>
            <p className='font-mono text-[10px] uppercase tracking-[0.22em] text-[#96A0B5] mb-3'>
              Select Transmission &middot; 0{activeIndex + 1} / 0
              {HERO_SLIDES.length}
            </p>
            <div
              role='tablist'
              aria-label='Switch featured game'
              className='grid grid-cols-3 gap-2.5 sm:gap-3'
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type='button'
                    role='tab'
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={cx(
                      'group relative overflow-hidden rounded-xl border text-left transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#F5B800]',
                      isSelected
                        ? 'border-white/50 bg-[#151822]/90 shadow-[0_10px_30px_rgba(0,0,0,0.6)] -translate-y-0.5'
                        : 'border-white/15 bg-[#0E1016]/80 hover:border-white/30 opacity-80 hover:opacity-100'
                    )}
                  >
                    <div className='relative w-full aspect-[16/10] overflow-hidden'>
                      <Image
                        src={slide.thumb}
                        alt=''
                        fill
                        sizes='(max-width: 1024px) 33vw, 180px'
                        className={cx(
                          'object-cover transition-transform duration-500 group-hover:scale-105',
                          slide.imagePosition
                        )}
                      />
                      <div className='absolute inset-0 bg-gradient-to-t from-[#07080B] via-[#07080B]/30 to-transparent' />
                      <span className='absolute top-2 left-2 font-mono text-[10px] font-semibold tracking-widest text-white/80 bg-[#07080B]/70 px-1.5 py-0.5 rounded'>
                        {slide.index}
                      </span>
                    </div>
                    <div className='p-2.5 sm:p-3'>
                      <p className='font-display text-sm sm:text-base font-bold uppercase tracking-wide text-[#F4F5F7] truncate'>
                        {slide.shortTitle}
                      </p>
                      <p className='font-mono text-[10px] text-[#96A0B5] truncate mt-0.5'>
                        {slide.statusTone === 'live'
                          ? 'Kickstarter'
                          : slide.statusTone === 'out'
                            ? 'App Store'
                            : 'Waitlist'}
                      </p>
                    </div>
                    <span
                      aria-hidden='true'
                      className='block h-[3px] w-full transition-opacity duration-300'
                      style={{
                        backgroundColor: slide.accentHex,
                        opacity: isSelected ? 1 : 0,
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroStage;
