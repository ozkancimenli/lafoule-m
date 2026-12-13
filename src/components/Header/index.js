'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { GithubIcon, YoutubeIcon } from '../Icons';
import siteMetadata from '../../utils/siteMetaData';
import { cx } from '../../utils';

const NAV_ITEMS = [
  { label: 'Outbreak', href: '/outbreak' },
  { label: 'Marblinco', href: '/marblinco' },
  { label: 'Andre', href: '/andre' },
  { label: 'Devlog', href: '/blogs' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const Header = () => {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY >= 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = e => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={cx(
        'fixed top-0 inset-x-0 z-50 h-[72px] transition-all duration-300',
        scrolled || menuOpen
          ? 'bg-[#07080B]/95 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]'
          : 'bg-gradient-to-b from-[#07080B]/80 via-[#07080B]/40 to-transparent border-b border-transparent'
      )}
    >
      <div className='max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-4'>
        <Logo />

        <nav
          aria-label='Primary navigation'
          className='hidden lg:flex items-center gap-7'
        >
          {NAV_ITEMS.map(item => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cx(
                  'relative font-mono text-xs uppercase tracking-[0.16em] py-1 transition-colors',
                  isActive
                    ? 'text-[#F5B800]'
                    : 'text-[#C6CDD9] hover:text-white'
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden='true'
                    className='absolute -bottom-1 left-0 right-0 h-[2px] bg-[#F5B800]'
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className='hidden lg:flex items-center gap-4'>
          <a
            href={siteMetadata.youtube || 'https://www.youtube.com/@Marblinco'}
            rel='noopener noreferrer'
            target='_blank'
            aria-label='YouTube channel'
            className='w-5 h-5 text-[#96A0B5] hover:text-white transition-colors'
          >
            <YoutubeIcon />
          </a>
          <a
            href={siteMetadata.github}
            rel='noopener noreferrer'
            target='_blank'
            aria-label='GitHub profile'
            className='w-5 h-5 text-[#96A0B5] hover:text-white transition-colors fill-current'
          >
            <GithubIcon className='fill-current' />
          </a>
          <Link
            href='/#kickstarter-notify'
            className='inline-flex items-center gap-2 rounded-full bg-[#F5B800] hover:bg-[#FFC929] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#07080B] transition-all'
          >
            <span
              aria-hidden='true'
              className='w-2 h-2 rounded-full bg-[#E53935] animate-pulse-live'
            />
            Kickstarter Alerts
          </Link>
        </div>

        <button
          type='button'
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label='Toggle navigation menu'
          aria-expanded={menuOpen}
          aria-controls='mobile-studio-nav'
          className='lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 bg-[#0E1016]/80 text-[#F4F5F7] hover:border-[#F5B800]/60 transition-colors'
        >
          <span className='sr-only'>Menu</span>
          <div className='w-5 h-4 relative flex flex-col justify-between'>
            <span
              className={cx(
                'block w-full h-0.5 bg-current rounded-full transition-transform duration-200 origin-center',
                menuOpen && 'translate-y-[7px] rotate-45'
              )}
            />
            <span
              className={cx(
                'block w-full h-0.5 bg-current rounded-full transition-opacity duration-200',
                menuOpen && 'opacity-0'
              )}
            />
            <span
              className={cx(
                'block w-full h-0.5 bg-current rounded-full transition-transform duration-200 origin-center',
                menuOpen && '-translate-y-[7px] -rotate-45'
              )}
            />
          </div>
        </button>
      </div>

      {menuOpen && (
        <nav
          id='mobile-studio-nav'
          aria-label='Mobile navigation'
          className='lg:hidden bg-[#07080B] border-b border-white/15 px-5 sm:px-8 py-6 shadow-[0_24px_60px_rgba(0,0,0,0.9)]'
        >
          <ul className='flex flex-col divide-y divide-white/10'>
            {NAV_ITEMS.map(item => {
              const isActive =
                pathname === item.href ||
                (item.href !== '/' && pathname.startsWith(`${item.href}/`));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={cx(
                      'block py-3.5 font-display text-2xl font-bold uppercase tracking-wider transition-colors',
                      isActive ? 'text-[#F5B800]' : 'text-[#F4F5F7]'
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className='mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4'>
            <Link
              href='/#kickstarter-notify'
              onClick={() => setMenuOpen(false)}
              className='inline-flex items-center gap-2 rounded-lg bg-[#F5B800] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#07080B]'
            >
              <span
                aria-hidden='true'
                className='w-2 h-2 rounded-full bg-[#E53935]'
              />
              Kickstarter Alerts
            </Link>
            <div className='flex items-center gap-4'>
              <a
                href={
                  siteMetadata.youtube || 'https://www.youtube.com/@Marblinco'
                }
                rel='noopener noreferrer'
                target='_blank'
                aria-label='YouTube channel'
                className='w-6 h-6 text-[#96A0B5] hover:text-white'
              >
                <YoutubeIcon />
              </a>
              <a
                href={siteMetadata.github}
                rel='noopener noreferrer'
                target='_blank'
                aria-label='GitHub profile'
                className='w-6 h-6 text-[#96A0B5] hover:text-white fill-current'
              >
                <GithubIcon className='fill-current' />
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
