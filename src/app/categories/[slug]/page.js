import { getAllBlogs, getBlogsByTag } from '../../../lib/blog';
import BlogLayoutThree from '../../../components/Blog/BlogLayoutThree';
import Categories from '../../../components/Blog/Categories';
import GithubSlugger, { slug } from 'github-slugger';

const slugger = new GithubSlugger();

export async function generateStaticParams() {
  const allBlogs = getAllBlogs();
  const categories = [];
  const paths = [{ slug: 'all' }];

  allBlogs.map(blog => {
    if (blog.isPublished) {
      (blog.tags ?? []).forEach(tag => {
        const slugified = slugger.slug(tag);
        if (!categories.includes(slugified)) {
          categories.push(slugified);
          paths.push({ slug: slugified });
        }
      });
    }
  });

  return paths;
}

export async function generateMetadata({ params }) {
  const { slug: category } = await params;
  const label = category === 'all' ? 'All' : category.replaceAll('-', ' ');
  return {
    title: `${label} articles`,
    description:
      category === 'all'
        ? 'Every article by Ozkan Cimenli on making games, videos and tools.'
        : `Articles by Ozkan Cimenli about ${label}.`,
    alternates: { canonical: `/categories/${category}` },
    // Etiket sayfaları ince içerik: dizinlenmesin, bağlantıları izlensin (2026-11-08).
    robots: { index: false, follow: true },
  };
}

const CategoryPage = async ({ params }) => {
  const { slug: currentSlug } = await params;
  const allBlogs = getAllBlogs();
  // Separating logic to create list of categories from all blogs
  const allCategories = ['all']; // Initialize with 'all' category
  allBlogs.forEach(blog => {
    (blog.tags ?? []).forEach(tag => {
      const slugified = slug(tag);
      if (!allCategories.includes(slugified)) {
        allCategories.push(slugified);
      }
    });
  });

  // Sort allCategories to ensure they are in alphabetical order
  allCategories.sort();

  // Step 2: Filter blogs based on the current category (currentSlug)
  const blogs = allBlogs.filter(blog => {
    if (currentSlug === 'all') {
      return true; // Include all blogs if 'all' category is selected
    }
    return (blog.tags ?? []).some(tag => slug(tag) === currentSlug);
  });

  return (
    <article className='mt-12 flex flex-col text-dark dark:text-light'>
      <div className=' px-5 sm:px-10  md:px-24  sxl:px-32 flex flex-col'>
        <h1 className='mt-6 font-semibold text-2xl md:text-4xl lg:text-5xl'>
          {currentSlug === 'all' ? 'All articles' : `#${currentSlug}`}
        </h1>
        <span className='mt-2 inline-block'>
          Notes on making games, videos and tools.
        </span>
      </div>
      <Categories categories={allCategories} currentSlug={currentSlug} />

      <div className='grid  grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 grid-rows-2 gap-16 mt-5 sm:mt-10 md:mt-24 sxl:mt-32 px-5 sm:px-10 md:px-24 sxl:px-32'>
        {blogs.map((blog, index) => (
          <article key={index} className='col-span-1 row-span-1 relative'>
            <BlogLayoutThree blog={blog} />
          </article>
        ))}
      </div>
    </article>
  );
};

export default CategoryPage;
