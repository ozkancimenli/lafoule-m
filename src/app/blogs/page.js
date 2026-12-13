import Link from 'next/link';
import { getAllBlogs } from '../../lib/blog';

export const metadata = {
  title: 'Devlog & Writing',
  alternates: { canonical: '/blogs' },
  description:
    'Field notes from Ozkan Cimenli on building 3D games, Blender Shorts, and solo developer tooling.',
};

export default function BlogsPage() {
  const posts = getAllBlogs()
    .filter(post => post && post.isPublished)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );

  return (
    <main className='w-full min-h-screen bg-[#07080B] text-[#F4F5F7]'>
      <div className='max-w-4xl mx-auto px-5 sm:px-8 pt-28 sm:pt-36 pb-20'>
        <p className='font-mono text-xs uppercase tracking-[0.24em] text-[#F5B800]'>
          Studio Field Notes
        </p>
        <h1 className='mt-2 font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-tight leading-[0.9]'>
          Devlog &amp; Writing
        </h1>
        <p className='mt-4 text-base sm:text-lg text-[#96A0B5] max-w-2xl'>
          Technical breakdowns on how I build games, Blender illusions, and
          zero-bloat web tools alone.
        </p>

        <ul className='mt-12 space-y-4'>
          {posts.map(post => (
            <li key={post.slug}>
              <Link
                href={post.url}
                className='group block rounded-2xl border border-white/10 bg-[#0E1016] p-6 sm:p-7 hover:border-[#F5B800]/45 transition-all'
              >
                <p className='font-mono text-xs uppercase tracking-[0.16em] text-[#6E778A]'>
                  {new Date(post.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                  {post.readingTime?.text ? ` · ${post.readingTime.text}` : ''}
                </p>
                <h2 className='mt-2 font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#F4F5F7] group-hover:text-[#F5B800] transition-colors'>
                  {post.title}
                </h2>
                <p className='mt-2.5 text-sm sm:text-base text-[#96A0B5] leading-relaxed'>
                  {post.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
