import { act, Suspense, type ComponentType, type ReactElement, type ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import {
  Button,
  FloatingInput,
  IconButton,
  Input,
  Link,
  ListItem,
  MobileNavItem,
  Sidebar,
  SidebarItem,
  SidebarNavItem,
  TopNavItem,
} from '../index';

/**
 * What a Client Component receives when a Server Component passes it something
 * React sent in a separate chunk: a `react.lazy` reference with a thenable
 * payload, not an element. React does it for async Server Components, for
 * whatever comes after the first ~3200 characters of a page, and for the type
 * of every Client Component.
 */
function flightLazy<T>(value: T, delay?: Promise<void>): T {
  const payload = {
    status: 'pending',
    value: undefined as T | undefined,
    then(resolve: (value: T) => void) {
      if (payload.status === 'fulfilled') resolve(value);
      else void delay?.then(() => resolve(value));
    },
  };
  const settle = () => {
    payload.status = 'fulfilled';
    payload.value = value;
  };
  if (delay) void delay.then(settle);
  else settle();
  return {
    $$typeof: Symbol.for('react.lazy'),
    _payload: payload,
    _init: () => {
      if (payload.status === 'fulfilled') return value;
      // The way React itself reads a chunk that has not arrived yet.
      throw payload;
    },
  } as T;
}

const link = (
  <a href="/there" data-testid="child">
    There
  </a>
);

const cases: [name: string, build: (child: ReactNode) => ReactElement][] = [
  ['Button', (child) => <Button asChild>{child}</Button>],
  [
    'IconButton',
    (child) => (
      <IconButton asChild aria-label="There">
        {child}
      </IconButton>
    ),
  ],
  ['Link', (child) => <Link asChild>{child}</Link>],
  [
    'Link, disabled',
    (child) => (
      <Link asChild disabled>
        {child}
      </Link>
    ),
  ],
  ['ListItem', (child) => <ListItem asChild>{child}</ListItem>],
  ['TopNavItem', (child) => <TopNavItem asChild>{child}</TopNavItem>],
  ['SidebarNavItem', (child) => <SidebarNavItem asChild>{child}</SidebarNavItem>],
  ['MobileNavItem', (child) => <MobileNavItem asChild>{child}</MobileNavItem>],
  ['SidebarItem', (child) => <SidebarItem asChild>{child}</SidebarItem>],
  [
    'SidebarItem, collapsed',
    (child) => (
      <Sidebar collapsed>
        <SidebarItem asChild leftIcon={<i />}>
          {child}
        </SidebarItem>
      </Sidebar>
    ),
  ],
];

// Ids come from `useId` and change from one render to the next.
const markup = (container: HTMLElement) => container.innerHTML.replace(/_r_\w+_/g, 'id');

describe('children passed by a Server Component', () => {
  it.each(cases)('%s asChild renders the same markup for a lazy child', (_name, build) => {
    const direct = render(build(link));
    const expected = markup(direct.container);
    direct.unmount();

    const { container } = render(build(flightLazy(link)));
    expect(markup(container)).toBe(expected);
    expect(screen.getByTestId('child').className).toMatch(/root|link/);
  });

  it.each(cases)('%s asChild waits for a child that has not arrived yet', async (_name, build) => {
    let arrive = () => {};
    const delay = new Promise<void>((resolve) => (arrive = resolve));
    const child = flightLazy(link, delay);
    await act(async () => {
      render(<Suspense fallback="waiting">{build(child)}</Suspense>);
    });
    expect(screen.getByText('waiting')).toBeInTheDocument();

    await act(async () => arrive());
    expect(screen.getByTestId('child').className).toMatch(/root|link/);
  });

  it.each([
    ['Input', (button: ReactNode) => <Input aria-label="Code" button={button} />],
    ['FloatingInput', (button: ReactNode) => <FloatingInput label="Code" button={button} />],
  ])('%s fits a Button that comes from the server', (_name, build) => {
    const direct = render(build(<Button>Apply</Button>));
    const expected = screen.getByRole('button').className;
    expect(expected).toContain('tertiary');
    direct.unmount();

    const LazyButton = flightLazy(Button as ComponentType<{ children: ReactNode }>);
    const first = render(build(<LazyButton>Apply</LazyButton>));
    expect(screen.getByRole('button').className).toBe(expected);
    first.unmount();

    render(build(flightLazy(<LazyButton>Apply</LazyButton>)));
    expect(screen.getByRole('button').className).toBe(expected);
  });
});
