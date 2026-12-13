'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { HERO_SLIDES, MARBLINCO_ICON } from '../../data/studio';
import MarblincoStage from '../Studio/MarblincoStage';
import { AppleIcon, ArrowUpRightIcon } from '../Icons';
import { cx } from '../../utils';

const HeroStage = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = HERO_SLIDES[activeIndex];
  const isMarblinco = active.id === 'marblinco';

  return (
    <section
      aria-label='Featured games showcase'
      className='relative w-full min-h-[92svh] lg:min-h-[96svh] overflow-hidden flex flex-col justify-end pt-[92px] pb-8 sm:pb-12 bg-[#07080B]'
    >
      {/* Background stage */}
      <div className='absolute inset-0 z-0'>
        {/* Marblinco ambient twilight-neon canvas (never stretches portrait art) */}
        <div
          aria-hidden={!isMarblinco}
          className={cx(
            'absolute inset-0 transition-opacity duration-700 ease-out',
            isMarblinco ? 'opacity-100' : 'opacity-0'
          )}
        >
          <div className='absolute inset-0 bg-gradient-to-br from-[#170B2E] via-[#0A1128] to-[#07080B]' />
          <Image
            src='/marblinco/clean/neon.webp'
            alt=''
            fill
            priority
            sizes='100vw'
            className='object-cover opacity-20 blur-2xl scale-110'
          />
          <div className='absolute -top-24 right-1/4 w-[520px] h-[520px] rounded-full bg-[#2EE6FF]/15 blur-[140px]' />
          <div className='absolute bottom-0 left-1/4 w-[460px] h-[460px] rounded-full bg-[#FFCE28]/10 blur-[140px]' />
          <div className='absolute inset-0 bg-gradient-to-t from-[#07080B] via-transparent to-[#07080B]/40' />
        </div>

        {/* Outbreak full-bleed widescreen cinema */}
        <div
          aria-hidden={isMarblinco}
          className={cx(
            'absolute inset-0 transition-opacity duration-700 ease-out',
            !isMarblinco ? 'opacity-100' : 'opacity-0'
          )}
        >
          <Image
            src='/outbreak/hero-street.webp'
            alt='Ashford County Sheriff SUV and burning flares on Main Street during Day Zero in Outbreak'
            fill
            sizes='100vw'
            className='object-cover object-center animate-ken-burns'
          />
          <div
            aria-hidden='true'
            className='absolute inset-0 bg-gradient-to-r from-[#07080B]/90 via-[#07080B]/40 to-transparent'
          />
          <div
            aria-hidden='true'
            className='absolute inset-0 bg-gradient-to-t from-[#07080B] via-transparent to-[#07080B]/30'
          />
        </div>

        <div
          aria-hidden='true'
          className='absolute inset-0 studio-grain opacity-[0.04] pointer-events-none'
        />
      </div>

      {/* Foreground split stage + 2-channel switcher */}
      <div className='relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8'>
        <div className='grid gap-10 lg:grid-cols-12 items-center'>
          {/* Left editorial column */}
          <div
            className={cx(
              'animate-fade-up',
              isMarblinco ? 'lg:col-span-6' : 'lg:col-span-7'
            )}
          >
            <p className='font-mono text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#96A0B5]'>
              Ozkan Cimenli &middot; Solo Game Studio &middot; iPhone &amp; Mac
            </p>

            <div className='mt-4 flex flex-wrap items-center gap-3.5'>
              {isMarblinco && (
                <div className='relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border border-[#2EE6FF]/40 shadow-[0_0_24px_rgba(46,230,255,0.25)] shrink-0'>
                  <Image
                    src={MARBLINCO_ICON}
                    alt='Marblinco: Robot Run App Icon'
                    fill
                    priority
                    sizes='56px'
                    className='object-cover'
                  />
                </div>
              )}

              <div className='inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#07080B]/80 backdrop-blur-md px-3.5 py-1.5'>
                <span
                  aria-hidden='true'
                  className={cx(
                    'w-2 h-2 rounded-full shrink-0',
                    active.statusTone === 'out'
                      ? 'bg-emerald-400'
                      : 'bg-[#E53935] animate-pulse-live'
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
            </div>

            <h1 className='mt-5 font-display font-extrabold uppercase tracking-tight text-6xl sm:text-7xl lg:text-[6.25rem] leading-[0.88] text-[#F4F5F7] drop-shadow-[0_6px_28px_rgba(0,0,0,0.6)]'>
              {isMarblinco ? (
                <>
                  Marblinco: <span className='text-[#FFCE28]'>Robot Run</span>
                </>
              ) : (
                active.title
              )}
            </h1>

            <p
              className={cx(
                'mt-4 text-xl sm:text-2xl font-semibold tracking-tight',
                isMarblinco ? 'text-[#2EE6FF]' : 'text-white/95'
              )}
            >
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
                className={cx(
                  'inline-flex items-center gap-2 rounded-lg border px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wider transition-colors backdrop-blur-md',
                  isMarblinco
                    ? 'border-[#2EE6FF]/40 bg-[#2EE6FF]/10 hover:bg-[#2EE6FF]/20 text-[#2EE6FF]'
                    : 'border-white/20 bg-[#0E1016]/80 hover:bg-white/10 text-[#F4F5F7]'
                )}
              >
                {active.secondaryCta.label}
                <span aria-hidden='true'>&rarr;</span>
              </Link>

              {isMarblinco && (
                <a
                  href='https://www.youtube.com/@Marblinco'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#96A0B5] hover:text-white transition-colors px-2 py-2'
                >
                  @Marblinco
                  <ArrowUpRightIcon className='w-3.5 h-3.5' />
                </a>
              )}
            </div>
          </div>

          {/* Right live Titanium iPhone stage when Marblinco is active */}
          {isMarblinco && (
            <div className='lg:col-span-6'>
              <MarblincoStage compact />
            </div>
          )}
        </div>

        {/* Bottom 2-Channel Switcher Dock */}
        <div className='mt-8 sm:mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4'>
          <div>
            <p className='font-mono text-[10px] uppercase tracking-[0.22em] text-[#96A0B5]'>
              Studio Slate &middot; 0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </p>
            <p className='mt-1 text-xs text-[#6E778A] hidden sm:block'>
              Switch between our live App Store runner and upcoming co-op FPS
            </p>
          </div>

          <div
            role='tablist'
            aria-label='Switch featured game'
            className='grid grid-cols-2 gap-3 w-full sm:w-auto sm:min-w-[340px]'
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
                    'group relative overflow-hidden rounded-xl border text-left transition-all duration-300 flex items-center gap-3 p-2 pr-4 focus:outline-none focus:ring-2 focus:ring-[#FFCE28]',
                    isSelected
                      ? 'border-white/50 bg-[#151822]/90 shadow-[0_10px_30px_rgba(0,0,0,0.6)]'
                      : 'border-white/15 bg-[#0E1016]/80 hover:border-white/30 opacity-75 hover:opacity-100'
                  )}
                >
                  <div className='relative w-14 h-11 rounded-lg overflow-hidden shrink-0'>
                    <Image
                      src={slide.thumb}
                      alt=''
                      fill
                      sizes='64px'
                      className='object-cover'
                    />
                  </div>
                  <div className='min-w-0'>
                    <p className='font-mono text-[10px] uppercase tracking-[0.18em] text-[#96A0B5]'>
                      {slide.index} &middot;{' '}
                      {slide.statusTone === 'out' ? 'Out Now' : 'Kickstarter'}
                    </p>
                    <p className='font-display text-base font-bold uppercase tracking-wide text-[#F4F5F7] truncate'>
                      {slide.shortTitle}
                    </p>
                  </div>
                  <span
                    aria-hidden='true'
                    className='absolute bottom-0 inset-x-0 h-[3px] transition-opacity duration-300'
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
    </section>
  );
};

export default HeroStage;
