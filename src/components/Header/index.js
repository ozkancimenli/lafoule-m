'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { GithubIcon, YoutubeIcon } from '../Icons';
import siteMetadata from '../../utils/siteMetaData';
import { cx } from '../../utils';

const NAV_ITEMS = [
  { label: 'Work', href: '/#selected-work', activePath: '/' },
  { label: 'Games', href: '/games' },
  { label: 'Ventura', href: '/ventura' },
  { label: 'Writing', href: '/blogs' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const Header = () => {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const buttonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = e => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        buttonRef.current?.focus();
      }
    };
    const wide = window.matchMedia('(min-width: 1024px)');
    const onResize = e => {
      if (e.matches) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    wide.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      wide.removeEventListener('change', onResize);
    };
  }, [menuOpen]);

  const hasSkipTarget = pathname === '/' || pathname.startsWith('/ventura');
  return (
    <header
      className={cx(
        'fixed top-0 inset-x-0 z-50 h-[72px] transition-colors duration-300',
        scrolled || menuOpen
          ? 'bg-[#07080B]/95 backdrop-blur-xl border-b border-white/10'
          : 'bg-[#07080B]/90 border-b border-white/10'
      )}
    >
      {hasSkipTarget && (
        <a
          href='#content'
          className='fixed top-2 left-2 z-[60] -translate-y-24 focus:translate-y-0 rounded-md bg-[#FFCE28] text-[#07080B] px-4 py-3 font-semibold'
        >
          Skip to content
        </a>
      )}
      <div className='relative max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-4'>
        <Logo />
        <button
          ref={buttonRef}
          type='button'
          onClick={() => setMenuOpen(open => !open)}
          aria-expanded={menuOpen}
          aria-controls='site-primary-menu'
          className='lg:hidden min-h-11 inline-flex items-center gap-2 px-3 rounded-md border border-white/20 text-sm font-semibold text-[#F4F5F7] hover:border-[#FFCE28] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFCE28]'
        >
          {menuOpen ? 'Close' : 'Menu'}
          <span aria-hidden='true' className='text-[#FFCE28]'>
            {menuOpen ? '×' : '☰'}
          </span>
        </button>
        <nav
          id='site-primary-menu'
          aria-label='Primary'
          className={cx(
            'lg:flex lg:items-center lg:gap-5 lg:static lg:bg-transparent lg:border-0 lg:p-0 lg:max-h-none lg:overflow-visible',
            menuOpen
              ? 'flex flex-col gap-4 absolute top-[71px] left-0 right-0 bg-[#0B1014] border-b border-white/15 p-5 max-h-[calc(100dvh-72px)] overflow-auto'
              : 'hidden'
          )}
        >
          <ul className='flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-4 xl:gap-6'>
            {NAV_ITEMS.map(item => {
              const current = item.activePath || item.href;
              const isActive =
                pathname === current ||
                (current !== '/' && pathname.startsWith(current + '/'));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={cx(
                      'relative min-h-10 flex items-center lg:min-h-10 font-mono text-xs uppercase tracking-[0.11em] py-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFCE28] focus-visible:outline-offset-2',
                      isActive
                        ? 'text-[#FFCE28] font-bold underline underline-offset-8 decoration-2'
                        : 'text-[#C6CDD9] hover:text-white'
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className='flex items-center gap-4 border-t border-white/10 pt-3 lg:border-0 lg:pt-0'>
            <a
              href={siteMetadata.youtube}
              target='_blank'
              rel='noopener noreferrer'
              aria-label='YouTube channel'
              className='min-h-10 min-w-10 flex items-center justify-center text-[#96A0B5] hover:text-white focus-visible:outline focus-visible:outline-[#FFCE28]'
            >
              <YoutubeIcon className='w-5 h-5' />
            </a>
            <a
              href={siteMetadata.github}
              target='_blank'
              rel='noopener noreferrer'
              aria-label='GitHub profile'
              className='min-h-10 min-w-10 flex items-center justify-center text-[#96A0B5] hover:text-white focus-visible:outline focus-visible:outline-[#FFCE28]'
            >
              <GithubIcon className='fill-current w-5 h-5' />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};
export default Header;
