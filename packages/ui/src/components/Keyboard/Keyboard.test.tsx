import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Keyboard, keyboardVariants, type KeyboardVariant } from './Keyboard';

const variantClass: Record<KeyboardVariant, string> = {
  'upper-case': 'upperCase',
  'lower-case': 'lowerCase',
  numbers: 'numbers',
  numeric: 'numeric',
  emoji: 'emoji',
};

/** Keys are KeyboardKey instances: each marks itself with `data-variant`. */
const keys = (root: HTMLElement, variant?: string) => [
  ...root.querySelectorAll<HTMLElement>(variant ? `span[data-variant="${variant}"]` : 'span[data-variant]'),
];
const labels = (list: HTMLElement[]) => list.map((key) => key.textContent);

describe('Keyboard', () => {
  it('renders a decorative div by default: hidden from assistive tech, no role', () => {
    render(<Keyboard data-testid="keyboard" />);
    const root = screen.getByTestId('keyboard');
    expect(root.tagName).toBe('DIV');
    expect(root).toHaveClass('root', 'upperCase');
    expect(root).toHaveAttribute('aria-hidden', 'true');
    expect(root).not.toHaveAttribute('role');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('is exposed as one image when it has a label', () => {
    render(<Keyboard label="On-screen keyboard" />);
    const image = screen.getByRole('img', { name: 'On-screen keyboard' });
    expect(image).not.toHaveAttribute('aria-hidden');
    expect(image).toHaveClass('root');
  });

  it.each(keyboardVariants)('renders the %s variant', (variant) => {
    render(<Keyboard variant={variant} data-testid="keyboard" />);
    const root = screen.getByTestId('keyboard');
    expect(root).toHaveClass(variantClass[variant]);
    expect(root).toHaveAttribute('data-variant', variant);
  });

  it('falls back to the upper-case drawing for a variant that does not exist', () => {
    // Reachable only from untyped callers.
    const props = { variant: 'dvorak' } as unknown as { variant: KeyboardVariant };
    render(<Keyboard {...props} data-testid="keyboard" />);
    expect(within(screen.getByTestId('keyboard')).getByText('Q')).toBeInTheDocument();
  });

  describe('upper-case', () => {
    it('lays out the letters as Figma does: 10, 9 and 7 capitals between shift and delete', () => {
      render(<Keyboard data-testid="keyboard" />);
      const root = screen.getByTestId('keyboard');
      const letters = labels(keys(root, 'default')).filter((label) => /^[A-Z]$/.test(label ?? ''));
      expect(letters.join('')).toBe('QWERTYUIOPASDFGHJKLZXCVBNM');
      const rows = root.querySelectorAll('.keys > .row');
      expect(rows).toHaveLength(4);
      expect(keys(rows[0] as HTMLElement)).toHaveLength(10);
      expect(keys(rows[1] as HTMLElement)).toHaveLength(9);
      const third = keys(rows[2] as HTMLElement);
      expect(third).toHaveLength(9);
      expect(third[0]).toHaveAttribute('data-key', 'shift');
      expect(third[0]).toHaveClass('square');
      expect(third[8]).toHaveAttribute('data-key', 'delete');
      expect(third[8]).toHaveClass('square');
    });

    it('ends with "123", a blank space bar that takes the room left, and return', () => {
      render(<Keyboard data-testid="keyboard" />);
      const rows = screen.getByTestId('keyboard').querySelectorAll('.keys > .row');
      const last = keys(rows[3] as HTMLElement);
      expect(last).toHaveLength(3);
      expect(last[0]).toHaveAttribute('data-variant', 'small');
      expect(last[0]).toHaveTextContent('123');
      expect(last[1]).toHaveAttribute('data-key', 'space');
      expect(last[1]).toHaveClass('grow');
      expect(last[1]).toBeEmptyDOMElement();
      expect(last[2]).toHaveAttribute('data-variant', 'small');
      expect(last[2]).toHaveAttribute('data-key', 'return');
    });

    it('shows the suggestions Figma writes, with a divider between neighbours', () => {
      render(<Keyboard data-testid="keyboard" />);
      const root = screen.getByTestId('keyboard');
      expect(labels([...root.querySelectorAll<HTMLElement>('.suggestion')])).toEqual(['The', 'Are', 'I’m']);
      expect(root.querySelectorAll('.divider')).toHaveLength(2);
    });

    it('draws the emoji switch and the dictation glyph under the keys', () => {
      render(<Keyboard data-testid="keyboard" />);
      const root = screen.getByTestId('keyboard');
      expect(keys(root, 'key-emoji')).toHaveLength(1);
      expect(root.querySelector('[data-glyph="mic"] svg')).toBeInTheDocument();
    });
  });

  describe('lower-case', () => {
    it('draws the same layout in small letters, with its own suggestions', () => {
      render(<Keyboard variant="lower-case" data-testid="keyboard" />);
      const root = screen.getByTestId('keyboard');
      const letters = labels(keys(root, 'default')).filter((label) => /^[a-z]$/.test(label ?? ''));
      expect(letters.join('')).toBe('qwertyuiopasdfghjklzxcvbnm');
      expect(labels([...root.querySelectorAll<HTMLElement>('.suggestion')])).toEqual(['the', 'are', 'I’m']);
    });
  });

  describe('numbers', () => {
    it('lays out digits and punctuation: 10, 10 and 5 keys between "+=" and delete', () => {
      render(<Keyboard variant="numbers" data-testid="keyboard" />);
      const rows = screen.getByTestId('keyboard').querySelectorAll('.keys > .row');
      expect(labels(keys(rows[0] as HTMLElement)).join('')).toBe('1234567890');
      expect(labels(keys(rows[1] as HTMLElement)).join('')).toBe('-/:;()$&@“');
      const third = keys(rows[2] as HTMLElement);
      expect(labels(third.slice(1, -1)).join('')).toBe('.,?!‘');
      expect(third[0]).toHaveAttribute('data-variant', 'small');
      expect(third[0]).toHaveTextContent('+=');
      expect(third[0]).toHaveClass('square');
      // The five punctuation keys share the 267px between "+=" and delete.
      third.slice(1, -1).forEach((key) => expect(key).toHaveClass('grow'));
      expect(third[third.length - 1]).toHaveAttribute('data-key', 'delete');
    });

    it('switches back with "ABC"', () => {
      render(<Keyboard variant="numbers" data-testid="keyboard" />);
      const rows = screen.getByTestId('keyboard').querySelectorAll('.keys > .row');
      expect(keys(rows[3] as HTMLElement)[0]).toHaveTextContent('ABC');
    });
  });

  describe('numeric', () => {
    it('draws the number pad: three keys a row, a digit over its letters', () => {
      render(<Keyboard variant="numeric" data-testid="keyboard" />);
      const root = screen.getByTestId('keyboard');
      const rows = root.querySelectorAll('.keys > .row');
      expect(rows).toHaveLength(4);
      rows.forEach((row) => expect(keys(row as HTMLElement)).toHaveLength(3));
      const pad = keys(root, 'numeric-abc');
      expect(pad.map((key) => key.querySelector('.primary')?.textContent ?? '').join('')).toBe('1234567890');
      expect(pad.map((key) => key.querySelector('.secondary')?.textContent?.trim() ?? '')).toEqual([
        '',
        'ABC',
        'DEF',
        'GHI',
        'JKL',
        'MNO',
        'PQRS',
        'TUV',
        'WXYZ',
        '',
        '',
      ]);
      keys(root).forEach((key) => expect(key).toHaveClass('grow'));
    });

    it('keeps "1" and "0" level with their neighbours with a blank caption', () => {
      render(<Keyboard variant="numeric" data-testid="keyboard" />);
      const pad = keys(screen.getByTestId('keyboard'), 'numeric-abc');
      expect(pad[0]?.querySelector('.secondary')?.textContent).toBe('\u00a0');
      expect(pad[9]?.querySelector('.secondary')?.textContent).toBe('\u00a0');
    });

    it('ends with the symbols key, zero and a delete key without a fill', () => {
      render(<Keyboard variant="numeric" data-testid="keyboard" />);
      const rows = screen.getByTestId('keyboard').querySelectorAll('.keys > .row');
      const last = keys(rows[3] as HTMLElement);
      expect(last[0]).toHaveAttribute('data-variant', 'symbols');
      expect(last[0]?.querySelectorAll('svg')).toHaveLength(3);
      expect(last[1]).toHaveTextContent('0');
      expect(last[2]).toHaveAttribute('data-key', 'delete');
      expect(last[2]).toHaveClass('flat');
    });

    it('has no suggestions and no emoji and dictation row', () => {
      render(<Keyboard variant="numeric" data-testid="keyboard" />);
      const root = screen.getByTestId('keyboard');
      expect(root.querySelector('.autocorrection')).not.toBeInTheDocument();
      expect(root.querySelector('.bottom')).not.toBeInTheDocument();
    });
  });

  describe('emoji', () => {
    it('draws the search field, four rows of emoji and ten categories, the third one active', () => {
      render(<Keyboard variant="emoji" data-testid="keyboard" />);
      const root = screen.getByTestId('keyboard');
      expect(within(root).getByText('Search Emoji')).toBeInTheDocument();
      expect(root.querySelector('.searchGlyph svg')).toBeInTheDocument();
      const rows = [...root.querySelectorAll<HTMLElement>('.emojiRow')];
      expect(rows.map((row) => keys(row, 'emoji').length)).toEqual([8, 8, 9, 9]);
      expect(labels(keys(rows[0] as HTMLElement)).join('')).toBe('😃😂😎😍🤩🤔😱🥳');
      const categories = [...root.querySelectorAll<HTMLElement>('[data-category]')];
      expect(categories).toHaveLength(10);
      expect(categories.map((category) => category.classList.contains('categoryActive'))).toEqual([
        false,
        false,
        true,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
      ]);
    });

    it('replaces the emoji switch with the way back to the letters, next to dictation', () => {
      render(<Keyboard variant="emoji" data-testid="keyboard" />);
      const root = screen.getByTestId('keyboard');
      expect(keys(root, 'key-emoji')).toHaveLength(0);
      expect(root.querySelector('[data-glyph="abc"]')).toBeInTheDocument();
      expect(root.querySelector('[data-glyph="mic"] svg')).toBeInTheDocument();
    });

    it('takes another text for the search field', () => {
      render(<Keyboard variant="emoji" searchPlaceholder="Cerca emoji" />);
      expect(screen.getByText('Cerca emoji')).toBeInTheDocument();
      expect(screen.queryByText('Search Emoji')).not.toBeInTheDocument();
    });
  });

  it('takes other suggestions, however many', () => {
    render(<Keyboard suggestions={['Hello', 'Help']} data-testid="keyboard" />);
    const root = screen.getByTestId('keyboard');
    expect(labels([...root.querySelectorAll<HTMLElement>('.suggestion')])).toEqual(['Hello', 'Help']);
    expect(root.querySelectorAll('.divider')).toHaveLength(1);
  });

  it('adds the extra keys of the space bar', () => {
    render(<Keyboard variant="lower-case" secondKey="@" thirdKey="." data-testid="keyboard" />);
    const spacebar = screen.getByTestId('keyboard').querySelector<HTMLElement>('.spacebar');
    const inside = keys(spacebar as HTMLElement);
    expect(labels(inside)).toEqual(['', '@', '.']);
    expect(inside[1]).toHaveClass('square');
    expect(inside[2]).toHaveClass('square');
  });

  it('draws the space bar alone by default, as Figma does in the keyboard', () => {
    render(<Keyboard data-testid="keyboard" />);
    const spacebar = screen.getByTestId('keyboard').querySelector<HTMLElement>('.spacebar');
    expect(keys(spacebar as HTMLElement)).toHaveLength(1);
  });

  it.each(keyboardVariants)('draws the home indicator on %s and can leave it out', (variant) => {
    const { rerender } = render(<Keyboard variant={variant} data-testid="keyboard" />);
    const root = screen.getByTestId('keyboard');
    expect(root.querySelector('[data-part="home-indicator"]')).toBeInTheDocument();
    rerender(<Keyboard variant={variant} homeIndicator={false} data-testid="keyboard" />);
    expect(root.querySelector('[data-part="home-indicator"]')).not.toBeInTheDocument();
  });

  it('is a picture: nothing in it takes focus', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Keyboard label="On-screen keyboard" />
        <button type="button">After</button>
      </>,
    );
    expect(screen.queryByRole('button', { name: 'Q' })).not.toBeInTheDocument();
    await user.tab();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
  });

  it('forwards ref, className and native attributes to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Keyboard ref={ref} className="custom" id="keyboard" data-testid="keyboard" />);
    expect(ref.current).toBe(screen.getByTestId('keyboard'));
    expect(ref.current).toHaveClass('custom', 'root');
    expect(ref.current).toHaveAttribute('id', 'keyboard');
  });

  it('lets the caller expose a decorative keyboard some other way', () => {
    render(<Keyboard aria-hidden={false} data-testid="keyboard" />);
    expect(screen.getByTestId('keyboard')).toHaveAttribute('aria-hidden', 'false');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        {keyboardVariants.map((variant) => (
          <Keyboard key={variant} variant={variant} />
        ))}
        <Keyboard label="On-screen keyboard" />
        <Keyboard variant="emoji" label="Emoji keyboard" homeIndicator={false} />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
