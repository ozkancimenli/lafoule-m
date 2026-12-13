'use client';

import { useState, useEffect } from 'react';
import { ArrowUpIcon } from '../Icons';

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 360);
    };

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <button
      type='button'
      onClick={scrollToTop}
      className='fixed bottom-6 right-6 w-11 h-11 flex items-center justify-center rounded-full bg-[#0E1016]/90 border border-white/15 text-[#F4F5F7] hover:border-[#F5B800] hover:text-[#F5B800] backdrop-blur-md shadow-2xl transition-all duration-200 z-40 group'
      aria-label='Back to top'
    >
      <ArrowUpIcon className='w-5 h-5 group-hover:-translate-y-0.5 transition-transform duration-200' />
    </button>
  );
};

export default BackToTop;
