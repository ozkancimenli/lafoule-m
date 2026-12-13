'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { GalleryItem } from '../../data/studio';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from '../Icons';
import { cx } from '../../utils';

type MediaGalleryProps = {
  items: GalleryItem[];
  title?: string;
};

const MediaGallery = ({
  items,
  title = 'In-Engine Gallery',
}: MediaGalleryProps) => {
  const [selected, setSelected] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const count = items.length;
  const current = items[selected] || items[0];

  const showPrev = useCallback(() => {
    setSelected(prev => (prev - 1 + count) % count);
  }, [count]);

  const showNext = useCallback(() => {
    setSelected(prev => (prev + 1) % count);
  }, [count]);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, showPrev, showNext]);

  if (!current) return null;

  return (
    <div aria-label={title} className='w-full'>
      {/* Main cinematic frame */}
      <div className='relative w-full aspect-video rounded-2xl overflow-hidden border border-white/12 bg-[#0E1016] shadow-[0_24px_80px_rgba(0,0,0,0.65)] group'>
        <button
          type='button'
          onClick={() => setLightboxOpen(true)}
          aria-label={`Open fullscreen preview: ${current.caption}`}
          className='relative block w-full h-full cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#F5B800]'
        >
          <Image
            src={current.src}
            alt={current.alt}
            fill
            sizes='(max-width: 1280px) 100vw, 1200px'
            className='object-cover transition-transform duration-700 group-hover:scale-[1.02]'
          />
          <div
            aria-hidden='true'
            className='absolute inset-0 bg-gradient-to-t from-[#07080B]/85 via-transparent to-[#07080B]/20'
          />
        </button>

        {/* Subtle broadcast corner ticks */}
        <span
          aria-hidden='true'
          className='pointer-events-none absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#F5B800]/70'
        />
        <span
          aria-hidden='true'
          className='pointer-events-none absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-[#F5B800]/70'
        />

        {/* Caption & expand bar */}
        <div className='pointer-events-none absolute bottom-0 inset-x-0 px-4 sm:px-6 py-4 flex items-end justify-between gap-4'>
          <div>
            <span className='inline-block font-mono text-[10px] font-semibold uppercase tracking-[0.2em] px-2 py-0.5 rounded bg-[#F5B800] text-[#07080B]'>
              {current.badge}
            </span>
            <p className='mt-1.5 font-display text-lg sm:text-2xl font-bold uppercase tracking-wide text-[#F4F5F7]'>
              {current.caption}
            </p>
          </div>
          <span className='hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-white/80 bg-[#07080B]/70 border border-white/15 px-3 py-1.5 rounded-lg backdrop-blur-sm'>
            Click to Expand &middot; 0{selected + 1}/0{count}
          </span>
        </div>
      </div>

      {/* Thumbnail selector strip */}
      <div
        className={cx(
          'mt-3.5 grid gap-2.5 sm:gap-3',
          count <= 4
            ? 'grid-cols-2 sm:grid-cols-4'
            : 'grid-cols-3 sm:grid-cols-6'
        )}
      >
        {items.map((item, idx) => {
          const isActive = idx === selected;
          return (
            <button
              key={item.src}
              type='button'
              onClick={() => setSelected(idx)}
              aria-label={`View screenshot: ${item.caption}`}
              aria-pressed={isActive}
              className={cx(
                'relative aspect-video rounded-xl overflow-hidden border transition-all focus:outline-none focus:ring-2 focus:ring-[#F5B800]',
                isActive
                  ? 'border-[#F5B800] ring-1 ring-[#F5B800]/50 opacity-100'
                  : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/30'
              )}
            >
              <Image
                src={item.src}
                alt=''
                fill
                sizes='(max-width: 640px) 50vw, 240px'
                className='object-cover'
              />
            </button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role='dialog'
          aria-modal='true'
          aria-label={current.caption}
          className='fixed inset-0 z-[100] bg-[#040507]/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8'
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className='relative w-full max-w-6xl'
            onClick={e => e.stopPropagation()}
          >
            <div className='flex items-center justify-between mb-3'>
              <div className='flex items-center gap-3'>
                <span className='font-mono text-[10px] font-semibold uppercase tracking-[0.2em] px-2 py-0.5 rounded bg-[#F5B800] text-[#07080B]'>
                  {current.badge}
                </span>
                <p className='font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-white'>
                  {current.caption}
                </p>
              </div>
              <button
                type='button'
                onClick={() => setLightboxOpen(false)}
                aria-label='Close fullscreen preview'
                className='w-10 h-10 rounded-full border border-white/20 bg-[#0E1016] text-white hover:border-[#F5B800] hover:text-[#F5B800] flex items-center justify-center transition-colors'
              >
                <CloseIcon />
              </button>
            </div>

            <div className='relative w-full aspect-video rounded-2xl overflow-hidden border border-white/15 bg-black'>
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes='100vw'
                className='object-contain'
              />
              {count > 1 && (
                <>
                  <button
                    type='button'
                    onClick={showPrev}
                    aria-label='Previous screenshot'
                    className='absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#07080B]/80 border border-white/20 text-white hover:border-[#F5B800] hover:text-[#F5B800] flex items-center justify-center transition-colors'
                  >
                    <ChevronLeftIcon />
                  </button>
                  <button
                    type='button'
                    onClick={showNext}
                    aria-label='Next screenshot'
                    className='absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#07080B]/80 border border-white/20 text-white hover:border-[#F5B800] hover:text-[#F5B800] flex items-center justify-center transition-colors'
                  >
                    <ChevronRightIcon />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaGallery;
