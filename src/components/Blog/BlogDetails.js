import { format, parseISO } from 'date-fns';
import Link from 'next/link';
import React from 'react';
import { slug } from 'github-slugger';
import SocialShare from './SocialShare';

const BlogDetails = ({ blog, slug: blogSlug }) => {
  const tags =
    Array.isArray(blog.tags) && blog.tags.length > 0
      ? blog.tags
      : ['uncategorized'];

  return (
    <>
      <div className='px-2 md:px-10 mx-5 md:mx-10 py-2 flex items-center flex-wrap gap-x-6 gap-y-2 text-base text-dark/70 dark:text-light/70 border-b border-solid border-dark/10 dark:border-light/10'>
        <time>{format(parseISO(blog.publishedAt), 'LLLL d, yyyy')}</time>
        <div>{blog.readingTime.text}</div>
        <div className='flex flex-wrap items-center gap-2'>
          {tags.map(tag => (
            <Link
              key={tag}
              href={`/categories/${slug(tag)}`}
              className='px-3 py-1 rounded-full border border-solid border-dark/15 dark:border-light/15 text-sm'
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>
      <div className='px-2 md:px-10 mx-5 md:mx-10 mt-4'>
        <SocialShare
          title={blog.title}
          url={`/blogs/${blogSlug}`}
          description={blog.description}
        />
      </div>
    </>
  );
};

export default BlogDetails;
