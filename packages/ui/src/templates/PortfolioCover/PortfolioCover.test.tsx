import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { works } from './data';
import { PortfolioCover } from './PortfolioCover';

describe('PortfolioCover', () => {
  it('renders the landmarks of the screen: banner, navigation and main', () => {
    render(<PortfolioCover />);
    const banner = screen.getByRole('banner');
    expect(within(banner).getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getAllByRole('main')).toHaveLength(1);
  });

  it('has one heading, the statement, after the greeting', () => {
    render(<PortfolioCover />);
    expect(screen.getAllByRole('heading')).toHaveLength(1);
    const heading = screen.getByRole('heading', {
      level: 1,
      name: 'Maya Ray specializes in crafting 3D illustrations and animations for global brands and organizations.',
    });
    const greeting = screen.getByText('Hola!');
    expect(greeting.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('writes the three links of the header as a list of links', () => {
    render(<PortfolioCover />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getAllByRole('listitem')).toHaveLength(3);
    const links = within(nav).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual(['ILLUSTRATIONS', 'ABOUT', 'CONTACT']);
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['#illustrations', '#about', '#contact']);
  });

  it('points the first two links at parts of the page', () => {
    const { container } = render(<PortfolioCover />);
    expect(container.querySelector('#illustrations')).toContainElement(
      screen.getByRole('list', { name: 'Illustrations' }),
    );
    expect(container.querySelector('#about')).toContainElement(screen.getByRole('heading', { level: 1 }));
  });

  it('reaches the links with the keyboard, in order', async () => {
    const user = userEvent.setup();
    render(<PortfolioCover />);
    for (const name of ['ILLUSTRATIONS', 'ABOUT', 'CONTACT']) {
      await user.tab();
      expect(screen.getByRole('link', { name })).toHaveFocus();
    }
  });

  it('keeps the pill of links in the bright-light theme and the hero in typeface 2, as Figma pins them', () => {
    render(
      <ThemeProvider theme="dark" brand="project-x" typeface="1">
        <PortfolioCover />
      </ThemeProvider>,
    );
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(nav).toHaveAttribute('data-az-theme', 'bright-light');
    expect(nav).toHaveAttribute('data-az-brand', 'project-x');
    const hero = screen.getByText('Hola!').closest('[data-az-typeface]');
    expect(hero).toHaveAttribute('data-az-typeface', '2');
    expect(hero).toHaveAttribute('data-az-theme', 'dark');
    expect(hero).toContainElement(screen.getByRole('heading', { level: 1 }));
  });

  it('lists the four pieces of work, sized and turned as in Figma, each with a text alternative', () => {
    render(<PortfolioCover />);
    const list = screen.getByRole('list', { name: 'Illustrations' });
    const items = within(list).getAllByRole('listitem');
    expect(items).toHaveLength(works.length);
    expect(items).toHaveLength(4);
    const images = within(list).getAllByRole('img');
    expect(images).toHaveLength(4);
    for (const image of images) expect(image).toHaveAccessibleName();
    expect(items.map((item) => item.style.getPropertyValue('--_side'))).toEqual(['488', '520', '564', '532']);
    expect(items.map((item) => item.style.getPropertyValue('--_rotate'))).toEqual([
      '-10deg',
      '4deg',
      '0deg',
      '-4deg',
    ]);
    // A rotated square takes the room of its bounding box: 488 × (cos 10° + sin 10°).
    expect(items[0]?.style.getPropertyValue('--_box')).toBe('565.3');
    expect(items[2]?.style.getPropertyValue('--_box')).toBe('564');
    expect(items.map((item) => item.classList.contains('round'))).toEqual([false, false, true, false]);
  });

  it('keeps the portrait of the header decorative', () => {
    render(<PortfolioCover />);
    expect(within(screen.getByRole('banner')).queryByRole('img')).toBeNull();
  });

  it('merges className, forwards the other attributes and the ref to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(<PortfolioCover ref={ref} className="custom" data-testid="screen" />);
    const root = screen.getByTestId('screen');
    expect(root).toHaveClass('root', 'custom');
    expect(ref.current).toBe(root);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<PortfolioCover />);
    await expectNoA11yViolations(container);
  });
});
