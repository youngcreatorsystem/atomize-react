import { createRef, useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { works } from './data';
import { PortfolioGallery, type PortfolioGalleryTheme } from './PortfolioGallery';

/**
 * Presses an arrow key the way a person does: the selection follows focus
 * while the key is still down, so the release comes in a second step.
 */
async function press(user: ReturnType<typeof userEvent.setup>, key: 'ArrowLeft' | 'ArrowRight') {
  await user.keyboard(`{${key}>}`);
  await user.keyboard(`{/${key}}`);
}

describe('PortfolioGallery', () => {
  it('renders the landmarks of the screen: banner, navigation and main', () => {
    render(<PortfolioGallery />);
    const banner = screen.getByRole('banner');
    expect(within(banner).getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getAllByRole('main')).toHaveLength(1);
  });

  it('has one heading, the name, and the copy Figma shows', () => {
    render(<PortfolioGallery />);
    expect(screen.getAllByRole('heading')).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: 'MAYA RAY' })).toBeInTheDocument();
    expect(screen.getByText('MOTION DESIGNER & ILLUSTRATOR')).toBeInTheDocument();
    expect(screen.getByText('— AVAILABLE FOR PROJECTS')).toBeInTheDocument();
    expect(screen.getByText('MAYARAY57@GMAIL.COM')).toBeInTheDocument();
  });

  it('links the navigation to the parts of the page, none of them current', () => {
    const { container } = render(<PortfolioGallery />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    const links = within(nav).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual(['INFO', 'WORK', 'CONTACT']);
    for (const link of links) {
      expect(link).not.toHaveAttribute('aria-current');
      expect(container.querySelector(link.getAttribute('href') ?? '')).not.toBeNull();
    }
  });

  it('lists the seven pieces of work where Figma places them, each with a text alternative', () => {
    render(<PortfolioGallery />);
    const list = screen.getByRole('list', { name: 'Work' });
    const items = within(list).getAllByRole('listitem');
    expect(items).toHaveLength(works.length);
    expect(items).toHaveLength(7);
    const images = within(list).getAllByRole('img');
    expect(images).toHaveLength(7);
    for (const image of images) expect(image).toHaveAccessibleName();
    expect(within(items[3] as HTMLElement).getByRole('img')).toHaveAccessibleName(
      'White clouds in a blue sky',
    );
    expect(items[0]?.style.getPropertyValue('--_w')).toBe('360');
    expect(items[4]?.firstElementChild).toHaveClass('brand');
  });

  it('draws the theme switcher with the light option selected', () => {
    render(<PortfolioGallery />);
    const switcher = screen.getByRole('radiogroup', { name: 'Theme' });
    expect(within(switcher).getAllByRole('radio')).toHaveLength(2);
    expect(screen.getByRole('radio', { name: 'Light theme' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Dark theme' })).not.toBeChecked();
  });

  it('selects a theme with the mouse and reports it (uncontrolled)', async () => {
    const user = userEvent.setup();
    const onThemeChange = vi.fn();
    render(<PortfolioGallery defaultTheme="dark" onThemeChange={onThemeChange} />);
    expect(screen.getByRole('radio', { name: 'Dark theme' })).toBeChecked();
    await user.click(screen.getByRole('radio', { name: 'Light theme' }));
    expect(onThemeChange).toHaveBeenCalledWith('light');
    expect(screen.getByRole('radio', { name: 'Light theme' })).toBeChecked();
  });

  it('selects a theme with the keyboard', async () => {
    const user = userEvent.setup();
    const onThemeChange = vi.fn();
    render(<PortfolioGallery onThemeChange={onThemeChange} />);
    // The three links of the navigation come first, then the switcher: one tab stop.
    for (const name of ['INFO', 'WORK', 'CONTACT']) {
      await user.tab();
      expect(screen.getByRole('link', { name })).toHaveFocus();
    }
    await user.tab();
    expect(screen.getByRole('radio', { name: 'Light theme' })).toHaveFocus();
    await press(user, 'ArrowRight');
    expect(onThemeChange).toHaveBeenCalledWith('dark');
    expect(screen.getByRole('radio', { name: 'Dark theme' })).toBeChecked();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Get in touch!' })).toHaveFocus();
  });

  it('keeps the selection of the caller when controlled', async () => {
    const user = userEvent.setup();
    const onThemeChange = vi.fn();
    render(<PortfolioGallery theme="light" onThemeChange={onThemeChange} />);
    await user.click(screen.getByRole('radio', { name: 'Dark theme' }));
    expect(onThemeChange).toHaveBeenCalledWith('dark');
    expect(screen.getByRole('radio', { name: 'Light theme' })).toBeChecked();
  });

  it('can drive a ThemeProvider around the screen', async () => {
    const user = userEvent.setup();
    function Wired() {
      const [theme, setTheme] = useState<PortfolioGalleryTheme>('light');
      return (
        <ThemeProvider theme={theme} asChild>
          <PortfolioGallery data-testid="screen" theme={theme} onThemeChange={setTheme} />
        </ThemeProvider>
      );
    }
    render(<Wired />);
    expect(screen.getByTestId('screen')).toHaveAttribute('data-az-theme', 'light');
    await user.click(screen.getByRole('radio', { name: 'Dark theme' }));
    expect(screen.getByTestId('screen')).toHaveAttribute('data-az-theme', 'dark');
  });

  it('keeps the call to action in typeface 1, as Figma pins it', () => {
    render(
      <ThemeProvider typeface="2">
        <PortfolioGallery />
      </ThemeProvider>,
    );
    const button = screen.getByRole('button', { name: 'Get in touch!' });
    expect(button).toHaveAttribute('data-az-typeface', '1');
    expect(button).toHaveClass('neutral', 'md');
  });

  it('merges className, forwards the other attributes and the ref to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(<PortfolioGallery ref={ref} className="custom" data-testid="screen" />);
    const root = screen.getByTestId('screen');
    expect(root).toHaveClass('root', 'custom');
    expect(ref.current).toBe(root);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<PortfolioGallery />);
    await expectNoA11yViolations(container);
  });
});
