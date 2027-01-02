'use client';

import Link from 'next/link';
import Logo from '../Header/Logo';
import LaunchAlertForm from '../Studio/LaunchAlertForm';
import {
  ArrowUpRightIcon,
  GithubIcon,
  LinkedinIcon,
  YoutubeIcon,
} from '../Icons';
import siteMetadata from '../../utils/siteMetaData';

const Footer = () => {
  return (
    <footer className='w-full mt-24 border-t border-white/10 bg-[#050608] text-[#F4F5F7]'>
      <div className='max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12'>
        {/* Launch alert strip */}
        <div className='grid gap-8 lg:grid-cols-12 items-center pb-14 border-b border-white/10'>
          <div className='lg:col-span-6'>
            <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#F5B800]'>
              Kickstarter &amp; Launch Alerts
            </p>
            <h3 className='mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-none'>
              Never Miss a Drop
            </h3>
            <p className='mt-3 text-sm sm:text-base text-[#96A0B5] max-w-lg'>
              One email when Outbreak opens on Kickstarter or a new game ships.
              Zero spam, zero filler.
            </p>
          </div>
          <div className='lg:col-span-6 lg:flex lg:justify-end'>
            <LaunchAlertForm variant='footer' buttonLabel='Notify Me' />
          </div>
        </div>

        {/* Studio sitemap */}
        <div className='py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-12'>
          <div className='lg:col-span-4'>
            <Logo />
            <p className='mt-4 text-sm text-[#96A0B5] leading-relaxed max-w-xs'>
              Independent creator building games, software, animation and
              stories.
            </p>
            <div className='mt-6 flex items-center gap-4'>
              <a
                href={
                  siteMetadata.youtube || 'https://www.youtube.com/@Marblinco'
                }
                target='_blank'
                rel='noopener noreferrer'
                aria-label='Watch on YouTube'
                className='w-5 h-5 text-[#96A0B5] hover:text-[#F5B800] transition-colors'
              >
                <YoutubeIcon />
              </a>
              <a
                href={siteMetadata.github}
                target='_blank'
                rel='noopener noreferrer'
                aria-label='Check my profile on GitHub'
                className='w-5 h-5 text-[#96A0B5] hover:text-[#F5B800] transition-colors fill-current'
              >
                <GithubIcon className='fill-current' />
              </a>
              <a
                href={siteMetadata.linkedin}
                target='_blank'
                rel='noopener noreferrer'
                aria-label='Reach out via LinkedIn'
                className='w-5 h-5 text-[#96A0B5] hover:text-[#F5B800] transition-colors'
              >
                <LinkedinIcon />
              </a>
            </div>
          </div>

          <div className='lg:col-span-3'>
            <p className='font-mono text-xs uppercase tracking-[0.2em] text-[#6E778A]'>
              Games &amp; Universe
            </p>
            <ul className='mt-4 space-y-2.5 text-sm text-[#C6CDD9]'>
              <li>
                <Link
                  href='/games'
                  className='hover:text-white transition-colors'
                >
                  All Games
                </Link>
              </li>
              <li>
                <Link
                  href='/ventura'
                  className='hover:text-white transition-colors'
                >
                  Ventura
                </Link>
              </li>
              <li>
                <Link
                  href='/ventura/wiki'
                  className='hover:text-white transition-colors'
                >
                  Ventura Wiki
                </Link>
              </li>
              <li>
                <Link
                  href='/marblinco'
                  className='hover:text-[#2EE6FF] transition-colors'
                >
                  Marblinco: Robot Run
                </Link>
              </li>
              <li>
                <Link
                  href='/outbreak'
                  className='hover:text-[#F5B800] transition-colors'
                >
                  Outbreak: Ashford
                </Link>
              </li>
              <li>
                <Link
                  href='/zeroline'
                  className='hover:text-[#2EE6FF] transition-colors'
                >
                  Zeroline Universe
                </Link>
              </li>
            </ul>
          </div>

          <div className='lg:col-span-2'>
            <p className='font-mono text-xs uppercase tracking-[0.2em] text-[#6E778A]'>
              Studio
            </p>
            <ul className='mt-4 space-y-2.5 text-sm text-[#C6CDD9]'>
              <li>
                <Link
                  href='/about'
                  className='hover:text-white transition-colors'
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href='/blogs'
                  className='hover:text-white transition-colors'
                >
                  Writing
                </Link>
              </li>
              <li>
                <Link
                  href='/contact'
                  className='hover:text-white transition-colors'
                >
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href='/marblinco/press.html'
                  className='hover:text-white transition-colors'
                >
                  Press Kit
                </a>
              </li>
              <li>
                <Link
                  href='/marblinco/privacy'
                  className='hover:text-white transition-colors'
                >
                  Marblinco Privacy
                </Link>
              </li>
              <li>
                <Link
                  href='/outbreak/privacy'
                  className='hover:text-white transition-colors'
                >
                  Outbreak Privacy
                </Link>
              </li>
            </ul>
          </div>

          <div className='lg:col-span-3'>
            <p className='font-mono text-xs uppercase tracking-[0.2em] text-[#6E778A]'>
              Other Ventures
            </p>
            <ul className='mt-4 space-y-2.5 text-sm text-[#96A0B5]'>
              <li>
                <a
                  href='https://www.omnitoolset.com'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-1 hover:text-white transition-colors'
                >
                  OmniToolset
                  <ArrowUpRightIcon className='w-3.5 h-3.5 opacity-70' />
                </a>
              </li>
              <li>
                <a
                  href='https://ozsolutionsusa.com'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-1 hover:text-white transition-colors'
                >
                  OZ Solutions
                  <ArrowUpRightIcon className='w-3.5 h-3.5 opacity-70' />
                </a>
              </li>
              <li>
                <a
                  href='https://catalogog.com'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-1 hover:text-white transition-colors'
                >
                  CatalogOG
                  <ArrowUpRightIcon className='w-3.5 h-3.5 opacity-70' />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright bar */}
        <div className='pt-6 pb-4 pr-14 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#6E778A]'>
          <span>&copy;{new Date().getFullYear()} Ozkan Cimenli</span>
          <span>Made in Dallas, TX</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
