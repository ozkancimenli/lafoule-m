'use client';

import { useState } from 'react';
import { ZEROLINE_ERAS } from '../../data/zeroline';
import { cx } from '../../utils';

const STATUS_BADGE_STYLES: Record<string, string> = {
  OPEN: 'border-emerald-400/40 text-emerald-400',
  PARTIAL: 'border-[#F5B800]/40 text-[#F5B800]',
  SEALED: 'border-[#E53935]/40 text-[#E53935]',
};

const FREQUENCY_BARS = [
  'h-2',
  'h-4',
  'h-3',
  'h-6',
  'h-2',
  'h-5',
  'h-3',
  'h-4',
  'h-2',
];

const UniverseTimeline = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = ZEROLINE_ERAS[activeIndex];

  return (
    <div id='signals' className='scroll-mt-24'>
      <div className='flex items-end justify-between gap-4 mb-6'>
        <div>
          <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#2EE6FF]'>
            Signals
          </p>
          <h2 className='mt-1.5 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[0.92]'>
            Intercepted
          </h2>
        </div>
        <p className='font-mono text-xs uppercase tracking-[0.18em] text-[#96A0B5]'>
          0{activeIndex + 1} / 0{ZEROLINE_ERAS.length}
        </p>
      </div>

      <div
        role='tablist'
        aria-label='Zeroline Signals'
        className='grid grid-cols-1 sm:grid-cols-3 gap-3'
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
                'relative rounded-xl border p-4 text-left transition-all focus:outline-none focus:ring-2 focus:ring-[#F5B800]',
                isSelected
                  ? 'border-[#F5B800] bg-[#151822] shadow-lg'
                  : 'border-white/10 bg-[#0E1016] hover:border-white/30 opacity-75 hover:opacity-100'
              )}
            >
              <div className='flex items-center justify-between gap-2'>
                <p className='font-mono text-[10px] uppercase tracking-[0.18em] text-[#96A0B5]'>
                  {era.window}
                </p>
                <span
                  className={cx(
                    'rounded-full border px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em]',
                    STATUS_BADGE_STYLES[era.status]
                  )}
                >
                  {era.status}
                </span>
              </div>
              <p className='mt-2 font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7] leading-tight'>
                {era.title}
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

      <div
        role='tabpanel'
        aria-label={active.title}
        className='mt-4 rounded-2xl border border-white/10 bg-[#0E1016] studio-grid-bg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6'
      >
        <div>
          <div className='flex flex-wrap items-center gap-2.5'>
            <div className='inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#07080B]/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em]'>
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
            <span
              className={cx(
                'rounded-full border bg-[#07080B]/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em]',
                STATUS_BADGE_STYLES[active.status]
              )}
            >
              {active.status}
            </span>
          </div>

          <h3 className='mt-4 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[0.94] text-[#F4F5F7]'>
            {active.index} {'//'} {active.title}
          </h3>
          <p className='mt-3 text-base sm:text-xl text-[#C4CCDC] leading-relaxed'>
            {active.line}
          </p>
        </div>

        <div className='shrink-0 flex flex-col items-start sm:items-end gap-2'>
          <div aria-hidden='true' className='flex items-end gap-1 h-6'>
            {FREQUENCY_BARS.map((heightClass, idx) => (
              <span
                key={idx}
                className={cx(
                  'w-1 rounded-full',
                  heightClass,
                  active.accent === 'teal' && 'bg-[#2EE6FF]/60',
                  active.accent === 'amber' && 'bg-[#F5B800]/60',
                  active.accent === 'red' && 'bg-[#E53935]/60'
                )}
              />
            ))}
          </div>
          <p className='font-mono text-[10px] uppercase tracking-[0.22em] text-[#6E778A]'>
            [ REDACTED ]
          </p>
        </div>
      </div>
    </div>
  );
};

export default UniverseTimeline;
