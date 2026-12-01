import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Home from '../app/page';

// Mock the blog utility functions
jest.mock('../lib/blog', () => ({
  getAllBlogs: jest.fn(() => [
    {
      slug: 'test-blog-post',
      title: 'Test Blog Post',
      description: 'A test blog post description',
      publishedAt: '2023-01-01',
      updatedAt: '2023-01-01',
      author: 'Ozkan Cimenli',
      tags: ['test', 'blog'],
      url: '/blogs/test-blog-post',
      readingTime: {
        text: '5 min read',
        minutes: 5,
        time: 300000,
        words: 1000,
      },
      isPublished: true,
      content: 'Test content',
      toc: [],
    },
  ]),
}));

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img src={props.src} alt={props.alt} />;
  },
}));

describe('Home Page', () => {
  it('leads with the games', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', { level: 1, name: /I make games/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Outbreak' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Marblinco: Robot Run' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Andre: Dimension Shift' })
    ).toBeInTheDocument();
  });

  it('lists published writing', () => {
    render(<Home />);
    expect(screen.getByText('Test Blog Post')).toBeInTheDocument();
  });

  it('renders a main element', () => {
    render(<Home />);
    expect(screen.getByRole('main')).toBeInTheDocument();
  });
});
