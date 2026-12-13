import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Home from '../app/page';

jest.mock('../lib/blog', () => ({
  getAllBlogs: jest.fn(() => [
    {
      slug: 'test-blog-post',
      title: 'Test Blog Post',
      description: 'A test blog post description',
      publishedAt: '2025-01-01',
      updatedAt: '2025-01-01',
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
  default: (props: Record<string, unknown>) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img src={String(props.src)} alt={String(props.alt || '')} />;
  },
}));

describe('Home Page', () => {
  it('opens with Outbreak flagship hero and switches hero channels', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', { level: 1, name: /^Outbreak$/i })
    ).toBeInTheDocument();

    const marblincoTab = screen.getByRole('tab', { name: /Marblinco/i });
    fireEvent.click(marblincoTab);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Marblinco: Robot Run/i,
      })
    ).toBeInTheDocument();

    const andreTab = screen.getByRole('tab', { name: /Andre/i });
    fireEvent.click(andreTab);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Andre: Dimension Shift/i,
      })
    ).toBeInTheDocument();
  });

  it('features all three flagship studio games', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', { name: /Outbreak — Day Zero in Ashford/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Marblinco:\s*Robot Run/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Andre: Dimension Shift/i })
    ).toBeInTheDocument();
  });

  it('enforces Outbreak Ashford canon with no Texas reference', () => {
    const { container } = render(<Home />);
    expect(container.textContent).not.toMatch(/Ashford,\s*Texas/i);
  });

  it('lists published devlogs and renders a main landmark', () => {
    render(<Home />);
    expect(screen.getByText('Test Blog Post')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
  });
});
