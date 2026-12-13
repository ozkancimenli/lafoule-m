import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Header from '../components/Header';
import MediaGallery from '../components/Outbreak/MediaGallery';
import LaunchAlertForm from '../components/Studio/LaunchAlertForm';
import UniverseTimeline from '../components/Zeroline/UniverseTimeline';
import { OUTBREAK_GALLERY } from '../data/studio';

jest.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: Record<string, unknown>) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img src={String(props.src)} alt={String(props.alt || '')} />;
  },
}));

jest.mock('../hooks/useAnalytics', () => ({
  trackNewsletterSignup: jest.fn(),
}));

describe('Studio Interactive Components', () => {
  it('opens and closes the mobile navigation menu on click and Escape', () => {
    render(<Header />);
    const toggle = screen.getByRole('button', {
      name: /Toggle navigation menu/i,
    });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(
      screen.getByRole('navigation', { name: /Mobile navigation/i })
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('switches screenshots and opens/closes the lightbox in MediaGallery', () => {
    render(<MediaGallery items={OUTBREAK_GALLERY.slice(0, 3)} />);

    const secondThumb = screen.getByRole('button', {
      name: /Ashford County Sheriff & Pharmacy/i,
    });
    fireEvent.click(secondThumb);
    expect(secondThumb).toHaveAttribute('aria-pressed', 'true');

    const expandBtn = screen.getByRole('button', {
      name: /Open fullscreen preview: Ashford County Sheriff & Pharmacy/i,
    });
    fireEvent.click(expandBtn);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('validates email and submits LaunchAlertForm to /api/newsletter', async () => {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    });
    global.fetch = fetchMock as unknown as typeof fetch;

    render(<LaunchAlertForm variant='outbreak' buttonLabel='Alert Me' />);

    fireEvent.click(screen.getByRole('button', { name: /Alert Me/i }));
    expect(await screen.findByText(/Email is required/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Email address/i), {
      target: { value: 'player@ashford.gg' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Alert Me/i }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        '/api/newsletter',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify({ email: 'player@ashford.gg' }),
        })
      );
    });
    expect(
      await screen.findByText(/You're on the launch list/i)
    ).toBeInTheDocument();
  });

  it('switches eras in Zeroline UniverseTimeline with canon-clean copy', () => {
    const { container } = render(<UniverseTimeline />);
    expect(
      screen.getByRole('heading', { level: 3, name: /01 \/\/ The Good Line/i })
    ).toBeInTheDocument();

    const dayZeroTab = screen.getByRole('tab', {
      name: /Day Zero in Ashford/i,
    });
    fireEvent.click(dayZeroTab);
    expect(dayZeroTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: /05 \/\/ Day Zero in Ashford/i,
      })
    ).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/Ashford,\s*Texas/i);
  });
});
