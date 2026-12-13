'use client';

import { useState } from 'react';
import { ZEROLINE_ERAS } from '../../data/zeroline';
import { cx } from '../../utils';

const UniverseTimeline = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = ZEROLINE_ERAS[activeIndex];

  return (
    <div id='timeline' className='scroll-mt-24'>
      <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8'>
        <div>
          <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#2EE6FF]'>
            Interactive Chronology &middot; Year 1 &rarr; Day 84+
          </p>
          <h2 className='mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.9]'>
            The 100-Year Clock
          </h2>
        </div>
        <p className='font-mono text-xs uppercase tracking-[0.18em] text-[#96A0B5]'>
          Select an Era &middot; 0{activeIndex + 1} / 0{ZEROLINE_ERAS.length}
        </p>
      </div>

      {/* Era selector tabs */}
      <div
        role='tablist'
        aria-label='Zeroline Universe Eras'
        className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5'
      >
        {ZEROLINE_ERAS.map((era, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={era.id}
              type='button'
              role='tab'
              aria-selected={isSelected}
              onClick={() => setActiveIndex(idx)}
              className={cx(
                'relative rounded-xl border p-3.5 text-left transition-all focus:outline-none focus:ring-2 focus:ring-[#F5B800]',
                isSelected
                  ? 'border-[#F5B800] bg-[#151822] shadow-lg'
                  : 'border-white/10 bg-[#0E1016] hover:border-white/30 opacity-75 hover:opacity-100'
              )}
            >
              <p className='font-mono text-[10px] uppercase tracking-[0.18em] text-[#96A0B5]'>
                ERA {era.index}
              </p>
              <p className='mt-1 font-display text-lg font-bold uppercase tracking-wide text-[#F4F5F7] leading-tight'>
                {era.title}
              </p>
              <p className='mt-1 font-mono text-[10px] text-[#6E778A] truncate'>
                {era.window}
              </p>
              <span
                aria-hidden='true'
                className={cx(
                  'absolute bottom-0 inset-x-0 h-[3px] rounded-b-xl transition-opacity',
                  era.accent === 'teal' && 'bg-[#2EE6FF]',
                  era.accent === 'amber' && 'bg-[#F5B800]',
                  era.accent === 'red' && 'bg-[#E53935]',
                  isSelected ? 'opacity-100' : 'opacity-0'
                )}
              />
            </button>
          );
        })}
      </div>

      {/* Active era dossier panel */}
      <div
        role='tabpanel'
        aria-label={active.title}
        className='mt-5 rounded-3xl border border-white/10 bg-[#0E1016] studio-grid-bg p-7 sm:p-10 grid gap-8 lg:grid-cols-12 items-start'
      >
        <div className='lg:col-span-7'>
          <div className='inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#07080B]/80 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em]'>
            <span
              aria-hidden='true'
              className={cx(
                'w-2 h-2 rounded-full',
                active.accent === 'teal' && 'bg-[#2EE6FF]',
                active.accent === 'amber' && 'bg-[#F5B800]',
                active.accent === 'red' && 'bg-[#E53935] animate-pulse-live'
              )}
            />
            <span className='text-[#F4F5F7]'>{active.window}</span>
          </div>

          <h3 className='mt-4 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[0.92] text-[#F4F5F7]'>
            {active.index} {'//'} {active.title}
          </h3>
          <p className='mt-2 text-lg font-semibold text-[#F5B800]'>
            {active.subtitle}
          </p>
          <p className='mt-4 text-base sm:text-lg text-[#C4CCDC] leading-relaxed'>
            {active.summary}
          </p>
        </div>

        <div className='lg:col-span-5 rounded-2xl border border-white/10 bg-[#07080B]/80 p-6'>
          <p className='font-mono text-[11px] uppercase tracking-[0.2em] text-[#2EE6FF] mb-4'>
            Key Canon Milestones
          </p>
          <ul className='space-y-3.5 text-sm text-[#C4CCDC] leading-relaxed'>
            {active.highlights.map(point => (
              <li key={point} className='flex items-start gap-3'>
                <span
                  aria-hidden='true'
                  className='mt-2 w-1.5 h-1.5 rounded-full bg-[#F5B800] shrink-0'
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UniverseTimeline;
