import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { navLinks } from './data';
import { Landing, landingShowcaseLabel } from './Landing';

/** The picture that stands for the collage, and the inert frame that draws it. */
function showcase() {
  const picture = screen.getByRole('img', { name: landingShowcaseLabel });
  const frame = picture.firstElementChild;
  if (!(frame instanceof HTMLElement)) throw new Error('No collage');
  return { picture, frame };
}

/** Queries that also reach what is hidden from assistive technology: the inside of the collage. */
const hidden = { hidden: true } as const;

describe('Landing', () => {
  it('renders the landmarks of the screen: banner, navigation and main', () => {
    render(<Landing />);
    const banner = screen.getByRole('banner');
    expect(within(banner).getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getAllByRole('main')).toHaveLength(1);
    // The Chart of the collage holds a navigation of its own, which is not exposed.
    expect(screen.getAllByRole('navigation')).toHaveLength(1);
    expect(screen.queryByRole('region')).toBeNull();
  });

  it('has one heading, the headline of the page', () => {
    render(<Landing />);
    const headings = screen.getAllByRole('heading');
    expect(headings.map((heading) => [heading.tagName, heading.textContent])).toEqual([
      ['H1', 'The most advanced Design System for Figma'],
    ]);
    expect(within(screen.getByRole('main')).getByRole('heading', { level: 1 })).toBe(headings[0]);
  });

  it('fills the header: the logo, four links, none of them current, and the two actions', () => {
    render(<Landing />);
    const banner = screen.getByRole('banner');
    expect(within(banner).getByRole('img', { name: 'Atomize' })).toBeInTheDocument();

    const links = within(banner).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual([
      'Features',
      'Examples',
      'Pricing',
      'Affiliate program',
    ]);
    expect(links.map((link) => link.getAttribute('href'))).toEqual(navLinks.map((link) => link.href));
    for (const link of links) {
      expect(link).not.toHaveAttribute('aria-current');
      expect(link).toHaveClass('md');
    }

    expect(within(banner).getByRole('button', { name: 'Preview' })).toHaveClass('secondary', 'md');
    expect(within(banner).getByRole('button', { name: 'Get it now!' })).toHaveClass('neutral', 'md');
  });

  it('pins the header to the dark theme, as Figma does', () => {
    render(
      <ThemeProvider theme="light" brand="project-x" accent="tertiary" radius="round">
        <Landing />
      </ThemeProvider>,
    );
    const banner = screen.getByRole('banner');
    expect(banner).toHaveClass('raised', 'centered');
    expect(banner).toHaveAttribute('data-az-theme', 'dark');
    // The other axes are the ones of the page.
    expect(banner).toHaveAttribute('data-az-brand', 'project-x');
    expect(banner).toHaveAttribute('data-az-accent', 'tertiary');
    expect(banner).toHaveAttribute('data-az-radius', 'round');
  });

  it('draws the two calls to action under the headline', () => {
    render(<Landing />);
    const main = screen.getByRole('main');
    expect(within(main).getByRole('button', { name: 'Preview V3.0 in Figma' })).toHaveClass('tertiary', 'lg');
    expect(within(main).getByRole('button', { name: 'Get it now!' })).toHaveClass(
      'neutral',
      'lg',
      'fullWidth',
    );
  });

  it('is walked with the keyboard from the navigation to the calls to action', async () => {
    const user = userEvent.setup();
    render(<Landing />);
    const banner = screen.getByRole('banner');
    const main = screen.getByRole('main');
    const stops = [
      ...within(banner).getAllByRole('link'),
      within(banner).getByRole('button', { name: 'Preview' }),
      within(banner).getByRole('button', { name: 'Get it now!' }),
      within(main).getByRole('button', { name: 'Preview V3.0 in Figma' }),
      within(main).getByRole('button', { name: 'Get it now!' }),
    ];
    for (const stop of stops) {
      await user.tab();
      expect(stop).toHaveFocus();
    }
    // These are every control of the page exposed to assistive technology.
    expect([...screen.getAllByRole('link'), ...screen.getAllByRole('button')]).toHaveLength(stops.length);
  });

  it('presents the collage as one picture: named, inert and hidden from assistive technology', () => {
    render(<Landing />);
    const { picture, frame } = showcase();
    expect(within(screen.getByRole('main')).getByRole('img', { name: landingShowcaseLabel })).toBe(picture);
    expect(picture.children).toHaveLength(1);
    expect(frame).toHaveAttribute('inert');
    expect(frame).toHaveAttribute('aria-hidden', 'true');

    // Nothing of what it holds is exposed…
    for (const role of [
      'button',
      'link',
      'navigation',
      'radiogroup',
      'textbox',
      'switch',
      'checkbox',
      'grid',
    ])
      expect(within(picture).queryAllByRole(role)).toHaveLength(0);
    // …and every control it holds is inside the inert frame.
    for (const control of picture.querySelectorAll('a, button, input, [tabindex]'))
      expect(control.closest('[inert]')).toBe(frame);
  });

  it('announces nothing when the page loads: no live region outside the hidden collage', () => {
    render(<Landing />);
    const { frame } = showcase();
    // The calendar keeps the name of its month in a live region, hidden with the rest of the collage.
    for (const region of document.querySelectorAll(
      '[aria-live], [role="status"], [role="alert"], [role="log"]',
    ))
      expect(frame).toContainElement(region as HTMLElement);
  });

  it('shows the chart of the first column with its range switcher', () => {
    render(<Landing />);
    const { frame } = showcase();
    const chart = within(frame).getByRole('figure', hidden);
    expect(chart).toHaveTextContent('Total earnings:');
    expect(chart).toHaveTextContent('$226.88');
    expect(chart).toHaveTextContent('+24%');
    const ranges = within(within(chart).getByRole('navigation', { ...hidden, name: 'Time range' }));
    expect(ranges.getAllByRole('link', hidden).map((link) => link.textContent)).toEqual([
      '1H',
      '1D',
      '1W',
      '1M',
      '3M',
      'YTD',
      'All',
    ]);
    expect(ranges.getByRole('link', { ...hidden, current: 'page' })).toHaveTextContent('1H');
  });

  it('shows the components of the second column as Figma sets them', () => {
    render(<Landing />);
    const collage = within(showcase().frame);

    expect(collage.getByText('Akash Tyagi')).toBeInTheDocument();
    expect(collage.getByText('akashtyagi027@gmail.com')).toBeInTheDocument();

    const view = collage.getByRole('radiogroup', { ...hidden, name: 'View' });
    expect(view).toHaveClass('default', 'lg');
    expect(within(view).getByRole('radio', { ...hidden, name: 'Chart view' })).toBeChecked();
    expect(within(view).getByRole('radio', { ...hidden, name: 'Table view' })).not.toBeChecked();

    const field = collage.getByRole('textbox', { ...hidden, name: 'Username' });
    expect(field).toHaveAttribute('placeholder', 'Enter username');
    expect(field).toHaveValue('');
    expect(collage.getByRole('button', { ...hidden, name: 'Continue' })).toHaveClass('primaryFlat', 'md');

    expect(collage.getByRole('switch', hidden)).not.toBeChecked();
    expect(collage.getByRole('checkbox', hidden)).toBeChecked();
    const alignment = collage.getByRole('group', { ...hidden, name: 'Text alignment' });
    expect(
      within(alignment)
        .getAllByRole('button', hidden)
        .map((button) => button.getAttribute('aria-label')),
    ).toEqual(['Align left', 'Align center', 'Align right']);
  });

  it('pins the checkbox to the regular radius, as Figma does', () => {
    render(
      <ThemeProvider radius="round">
        <Landing />
      </ThemeProvider>,
    );
    const checkbox = within(showcase().frame).getByRole('checkbox', hidden);
    expect(checkbox.closest('[data-az-radius]')).toHaveAttribute('data-az-radius', 'regular');
    const toggle = within(showcase().frame).getByRole('switch', hidden);
    expect(toggle.closest('[data-az-radius]')).toHaveAttribute('data-az-radius', 'round');
  });

  it('shows the type sample and the two token chips with the copy Figma shows', () => {
    render(<Landing />);
    const { frame } = showcase();
    expect(within(frame).getByText('Typography')).toBeInTheDocument();
    expect(within(frame).getByText('Abc')).toBeInTheDocument();
    expect(within(frame).getByText('display_weight.').parentElement).toHaveTextContent(
      'display_weight.semibold',
    );
    expect(within(frame).getByText('theme.surface.').parentElement).toHaveTextContent(
      'theme.surface.primary_med_em',
    );
  });

  it('shows the marks and the calendar of the last column: three avatars, two more, September 2025', () => {
    render(<Landing />);
    const collage = within(showcase().frame);
    expect(collage.getByText('AT')).toBeInTheDocument();
    expect(collage.getByRole('button', { ...hidden, name: '2 more people' })).toHaveTextContent('+2');

    const grid = collage.getByRole('grid', hidden);
    expect(
      within(grid)
        .getAllByRole('columnheader', hidden)
        .map((header) => header.textContent),
    ).toEqual(['S', 'M', 'T', 'W', 'T', 'F', 'S']);
    expect(collage.getByRole('button', { ...hidden, name: 'Wednesday, September 17, 2025' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(collage.getByRole('button', { ...hidden, name: 'Cancel' })).toBeInTheDocument();
    expect(collage.getByRole('button', { ...hidden, name: 'Apply' })).toBeInTheDocument();
    // Figma switches the date field of the compact calendar off: the username and the search of the menu remain.
    expect(collage.getAllByRole('textbox', hidden)).toHaveLength(2);
  });

  it('shows the toast of the first column as a picture: the card, with nothing announced', () => {
    render(<Landing />);
    const collage = within(showcase().frame);
    const title = collage.getByText('General information');
    const toast = title.closest('.root');
    expect(toast?.tagName).toBe('DIV');
    expect(toast).toHaveTextContent('Something you might like to know.');
    expect(toast).toHaveTextContent('This message will automatically close in 12 sec');
    expect(collage.getByRole('button', { ...hidden, name: 'Close' })).toHaveAccessibleDescription(
      'General information',
    );
    // A picture of a toast: it is no live region and holds none.
    expect(toast).not.toHaveAttribute('role');
    expect(toast?.querySelector('[role="status"], [aria-live]')).toBeNull();
  });

  it('shows the menu of the third column as a picture: search and five rows, "Activity" highlighted', () => {
    render(<Landing />);
    const collage = within(showcase().frame);
    const panel = collage.getByRole('textbox', { ...hidden, name: 'Search' }).closest('.surface');
    expect(panel).toHaveClass('surface', 'panel');
    const rows = [...(panel?.querySelectorAll('.list > .root') ?? [])];
    expect(rows.map((row) => row.textContent)).toEqual([
      'Profile',
      'Activity 02',
      'Settings',
      'Plans & Billing',
      'Logout',
    ]);
    for (const row of rows) expect(row).toHaveClass('menu');
    expect(rows.filter((row) => row.hasAttribute('data-highlighted'))).toEqual([rows[1]]);
    expect(collage.queryByRole('menu', hidden)).not.toBeInTheDocument();
  });

  it('draws the images generated from the Figma file, all of them decorative', () => {
    const { container } = render(<Landing />);
    // The two cut-outs behind the hero lie straight on the page, with nothing under them.
    const cutouts = container.querySelectorAll('.cutout');
    expect(cutouts).toHaveLength(2);
    for (const cutout of cutouts) {
      expect(cutout).toHaveClass('none');
      expect(cutout.querySelector('img')).toHaveAttribute('alt', '');
    }
    // The picture of the collage, and the portraits of the profile row and of the first avatar of the group.
    expect(showcase().frame.querySelectorAll('.picture img')).toHaveLength(1);
    expect(showcase().frame.querySelectorAll('img').length).toBeGreaterThanOrEqual(2);
    // Nothing outside the collage but the cut-outs is an image.
    expect(container.querySelectorAll('img:not([alt=""])')).toHaveLength(0);
  });

  it('merges className, forwards the other attributes and the ref to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Landing ref={ref} className="custom" data-testid="screen" id="landing" />);
    const root = screen.getByTestId('screen');
    expect(root).toHaveClass('root', 'custom');
    expect(root).toHaveAttribute('id', 'landing');
    expect(ref.current).toBe(root);
    expect(root).toContainElement(screen.getByRole('banner'));
    expect(root).toContainElement(screen.getByRole('main'));
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Landing />);
    await expectNoA11yViolations(container);
  });

  it('has no accessibility violations with the axes Figma pins on the frame', async () => {
    const { container } = render(
      <ThemeProvider theme="light" brand="project-x" accent="tertiary" radius="round">
        <Landing />
      </ThemeProvider>,
    );
    await expectNoA11yViolations(container);
  });
});
