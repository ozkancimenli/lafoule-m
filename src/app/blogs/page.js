import Link from 'next/link';
import { getAllBlogs } from '../../lib/blog';

export const metadata = {
  title: 'Writing',
  alternates: { canonical: '/blogs' },
  description:
    'Notes from Ozkan Cimenli on making games, videos and small tools alone.',
};

export default function BlogsPage() {
  const posts = getAllBlogs()
    .filter(post => post && post.isPublished)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );

  return (
    <main className='w-full max-w-4xl mx-auto px-5 sm:px-10 pt-24 sm:pt-32 pb-16 text-dark dark:text-light'>
      <h1 className='font-bold text-4xl sm:text-6xl tracking-tight'>Writing</h1>
      <p className='mt-5 text-lg text-dark/70 dark:text-light/70'>
        Notes on how I make things. Not many yet.
      </p>
      <ul className='mt-10 divide-y divide-dark/10 dark:divide-light/10'>
        {posts.map(post => (
          <li key={post.slug} className='py-6'>
            <p className='text-sm text-dark/50 dark:text-light/50'>
              {new Date(post.publishedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
            <Link
              href={post.url}
              className='mt-1 block text-2xl font-bold hover:underline underline-offset-4'
            >
              {post.title}
            </Link>
            <p className='mt-2 text-dark/70 dark:text-light/70'>
              {post.description}
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
