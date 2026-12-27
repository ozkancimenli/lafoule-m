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
  it('opens with Marblinco flagship hero and switches to Outbreak', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Marblinco:\s*Robot Run/i,
      })
    ).toBeInTheDocument();

    const outbreakTab = screen.getByRole('tab', { name: /Outbreak/i });
    fireEvent.click(outbreakTab);
    expect(
      screen.getByRole('heading', { level: 1, name: /^Outbreak$/i })
    ).toBeInTheDocument();
  });

  it('acts as a multi-page hub linking to Marblinco, Outbreak, Games, and Zeroline without Andre', () => {
    const { container } = render(<Home />);
    expect(
      screen.getByRole('link', { name: /View All Games/i })
    ).toHaveAttribute('href', '/games');
    expect(
      screen.getByRole('link', { name: /Enter Zeroline/i })
    ).toHaveAttribute('href', '/zeroline');
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: /Marblinco:\s*Robot Run/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: /Outbreak: Ashford/i,
      })
    ).toBeInTheDocument();
    for (const [name, href] of [
      [
        /Dead Drop/i,
        'https://apps.apple.com/us/app/dead-drop-magellans-show/id6847057058',
      ],
      [/Pip Off Course/i, 'https://www.youtube.com/@PipOffCourse'],
      [/Explore Groombell/i, 'https://groombell.com'],
    ] as const) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
    }
    expect(container.textContent).not.toMatch(/Andre: Dimension Shift/i);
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
