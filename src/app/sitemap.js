import { getAllBlogs } from '../lib/blog';
import siteMetadata from '../utils/siteMetaData';
import { slug } from 'github-slugger';
import { VENTURA_ENTRIES } from '../data/ventura';

export default function sitemap() {
  const siteUrl = siteMetadata.siteUrl;

  // Static pages
  const staticPages = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/games`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/zeroline`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/outbreak`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/outbreak/support`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${siteUrl}/outbreak/privacy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${siteUrl}/marblinco`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/andre`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/andre/support`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${siteUrl}/andre/privacy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${siteUrl}/marblinco/support`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${siteUrl}/marblinco/privacy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${siteUrl}/blogs`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
  ];

  // Blog posts
  const allBlogs = getAllBlogs();
  const blogPages = allBlogs.map(blog => ({
    url: `${siteUrl}${blog.url}`,
    lastModified: new Date(blog.updatedAt || blog.publishedAt),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  // Categories
  const categorySlugs = [
    ...new Set(
      allBlogs.flatMap(blog => (blog.tags ?? []).map(tag => slug(tag)))
    ),
  ];
  const categoryPages = categorySlugs.map(category => ({
    url: `${siteUrl}/categories/${category}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  // Kategori sayfaları noindex olduğu için site haritasına girmez.
  const venturaPages = [
    '/ventura',
    '/ventura/wiki',
    ...VENTURA_ENTRIES.map(entry => '/ventura/wiki/' + entry.slug),
  ].map(route => ({
    url: siteUrl + route,
    lastModified: new Date('2027-01-02'),
    changeFrequency: 'weekly',
    priority: route === '/ventura' ? 0.9 : 0.7,
  }));
  return [...staticPages, ...venturaPages, ...blogPages];
}
