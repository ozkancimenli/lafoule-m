import AboutCoverSection from '../../../components/About/AboutCoverSection';
import Link from 'next/link';
import { ArrowUpRightIcon } from '../../../components/Icons';
import { OTHER_VENTURES } from '../../../data/studio';

export const metadata = {
  title: 'About',
  description:
    'Ozkan Cimenli runs an independent solo game studio crafting Outbreak and Marblinco: Robot Run for iPhone and Mac.',
  alternates: { canonical: '/about' },
};

const STACK = [
  {
    code: '01',
    title: 'Unity 6 & C#',
    detail:
      'URP rendering, 4-player co-op networking, Metal iOS & macOS builds.',
  },
  {
    code: '02',
    title: 'Blender 3D',
    detail:
      'Hard-surface environments, character rigging, and optical-illusion Shorts.',
  },
  {
    code: '03',
    title: 'Apple Silicon',
    detail: 'Everything is built, rendered, and tested on one Mac Studio.',
  },
  {
    code: '04',
    title: 'Local AI Pipeline',
    detail:
      'Code assistants, image-to-3D prototyping, and local voice synthesis.',
  },
];

export default function About() {
  return (
    <div className='w-full bg-[#07080B] text-[#F4F5F7]'>
      <AboutCoverSection />

      <section className='w-full max-w-7xl mx-auto px-5 sm:px-8 py-16 space-y-16'>
        <div>
          <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#F5B800]'>
            Production Pipeline
          </p>
          <h2 className='mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight'>
            What I Make Games With
          </h2>
          <div className='mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
            {STACK.map(item => (
              <div
                key={item.code}
                className='rounded-2xl border border-white/10 bg-[#0E1016] p-6'
              >
                <p className='font-mono text-xs text-[#F5B800] tracking-[0.2em]'>
                  {item.code}
                </p>
                <h3 className='mt-2 font-display text-2xl font-bold uppercase tracking-wide'>
                  {item.title}
                </h3>
                <p className='mt-2 text-sm text-[#96A0B5] leading-relaxed'>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Quiet Other Ventures band */}
        <div className='pt-10 border-t border-white/10'>
          <p className='font-mono text-xs uppercase tracking-[0.22em] text-[#96A0B5]'>
            Outside Games
          </p>
          <h2 className='mt-2 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight'>
            Other Ventures I Run
          </h2>
          <div className='mt-6 grid gap-4 md:grid-cols-3'>
            {OTHER_VENTURES.map(venture => (
              <a
                key={venture.name}
                href={venture.href}
                target='_blank'
                rel='noopener noreferrer'
                className='group rounded-2xl border border-white/10 bg-[#0E1016] p-6 hover:border-white/30 transition-colors'
              >
                <div className='flex items-center justify-between gap-2'>
                  <h3 className='font-display text-2xl font-bold uppercase tracking-wide text-[#F4F5F7] group-hover:text-[#F5B800] transition-colors'>
                    {venture.name}
                  </h3>
                  <ArrowUpRightIcon className='w-4 h-4 text-[#96A0B5] group-hover:text-[#F5B800]' />
                </div>
                <p className='mt-2 text-sm text-[#96A0B5] leading-relaxed'>
                  {venture.blurb}
                </p>
              </a>
            ))}
          </div>
        </div>

        <p className='text-base text-[#96A0B5]'>
          Press, creator, or Kickstarter questions?{' '}
          <Link
            href='/contact'
            className='text-[#F5B800] font-semibold hover:underline underline-offset-4'
          >
            Email me &rarr;
          </Link>
        </p>
      </section>
    </div>
  );
}
