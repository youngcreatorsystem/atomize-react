import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { KeyboardKey, keyboardKeyVariants } from './KeyboardKey';

const camel = (value: string) => value.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());

describe('KeyboardKey', () => {
  it('renders a span with its label', () => {
    render(<KeyboardKey data-testid="key">Q</KeyboardKey>);
    const key = screen.getByTestId('key');
    expect(key.tagName).toBe('SPAN');
    expect(key).toHaveTextContent(/^Q$/);
  });

  it('applies defaults: the letter key', () => {
    render(<KeyboardKey data-testid="key">Q</KeyboardKey>);
    const key = screen.getByTestId('key');
    expect(key).toHaveClass('root', 'default');
    expect(key).toHaveAttribute('data-variant', 'default');
  });

  it.each(keyboardKeyVariants)('renders the %s variant with exactly its class', (variant) => {
    render(
      <KeyboardKey variant={variant} data-testid="key">
        A
      </KeyboardKey>,
    );
    const key = screen.getByTestId('key');
    expect(key).toHaveClass('root', camel(variant));
    expect(key).toHaveAttribute('data-variant', variant);
    for (const other of keyboardKeyVariants.filter((v) => v !== variant)) {
      expect(key).not.toHaveClass(camel(other));
    }
    expect(key).toHaveTextContent(/^A$/);
  });

  it('shows the secondary text of a numeric-abc key under the digit', () => {
    render(
      <KeyboardKey variant="numeric-abc" secondaryText="DEF" data-testid="key">
        3
      </KeyboardKey>,
    );
    const key = screen.getByTestId('key');
    expect(key.children).toHaveLength(2);
    expect(key.children[0]).toHaveTextContent(/^3$/);
    expect(key.children[1]).toHaveTextContent(/^DEF$/);
    expect(key.children[1]).toHaveClass('secondary');
  });

  it('renders a numeric-abc key without secondary text', () => {
    render(
      <KeyboardKey variant="numeric-abc" data-testid="key">
        0
      </KeyboardKey>,
    );
    const key = screen.getByTestId('key');
    expect(key.children).toHaveLength(1);
    expect(key).toHaveTextContent(/^0$/);
  });

  it.each(keyboardKeyVariants.filter((variant) => variant !== 'numeric-abc'))(
    'ignores secondaryText on the %s variant',
    (variant) => {
      render(
        <KeyboardKey variant={variant} secondaryText="DEF" data-testid="key">
          A
        </KeyboardKey>,
      );
      expect(screen.getByTestId('key')).toHaveTextContent(/^A$/);
      expect(screen.queryByText('DEF')).not.toBeInTheDocument();
    },
  );

  it.each([undefined, null, false, ''])('renders nothing inside for empty content (%s)', (empty) => {
    render(
      <KeyboardKey variant="numeric-abc" secondaryText={empty} data-testid="key">
        {empty}
      </KeyboardKey>,
    );
    expect(screen.getByTestId('key')).toBeEmptyDOMElement();
  });

  it.each([
    ['symbols', 3],
    ['key-emoji', 1],
    ['key-emoji-solid', 1],
  ] as const)('draws the glyphs of the kit by default (%s)', (variant, count) => {
    render(<KeyboardKey variant={variant} data-testid="key" />);
    const glyphs = screen.getByTestId('key').querySelectorAll('svg');
    expect(glyphs).toHaveLength(count);
    for (const glyph of glyphs) expect(glyph).toHaveAttribute('aria-hidden', 'true');
  });

  it('takes glyphs as content', () => {
    render(
      <KeyboardKey variant="symbols" data-testid="key">
        <svg data-testid="plus" aria-hidden="true" />
        <svg data-testid="asterisk" aria-hidden="true" />
        <svg data-testid="hash" aria-hidden="true" />
      </KeyboardKey>,
    );
    const key = screen.getByTestId('key');
    for (const glyph of ['plus', 'asterisk', 'hash']) {
      expect(key).toContainElement(screen.getByTestId(glyph));
    }
  });

  it('is a picture of a key, not a control: no role, not focusable', async () => {
    const user = userEvent.setup();
    render(<KeyboardKey data-testid="key">Q</KeyboardKey>);
    const key = screen.getByTestId('key');
    expect(key).not.toHaveAttribute('role');
    expect(key).not.toHaveAttribute('tabindex');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    await user.tab();
    expect(key).not.toHaveFocus();
    expect(document.body).toHaveFocus();
  });

  it('forwards native events to the caller', async () => {
    const user = userEvent.setup();
    const clicks: string[] = [];
    render(
      <KeyboardKey data-testid="key" onClick={() => clicks.push('Q')}>
        Q
      </KeyboardKey>,
    );
    await user.click(screen.getByTestId('key'));
    expect(clicks).toEqual(['Q']);
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <KeyboardKey ref={ref} className="custom" id="key-q" title="Letter Q" data-testid="key">
        Q
      </KeyboardKey>,
    );
    const key = screen.getByTestId('key');
    expect(ref.current).toBe(key);
    expect(key).toHaveClass('custom', 'root');
    expect(key).toHaveAttribute('id', 'key-q');
    expect(key).toHaveAttribute('title', 'Letter Q');
  });

  it('lets a caller override data-variant last, like any native attribute', () => {
    render(
      <KeyboardKey variant="small" data-variant="custom" data-testid="key">
        123
      </KeyboardKey>,
    );
    expect(screen.getByTestId('key')).toHaveAttribute('data-variant', 'custom');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <KeyboardKey>Q</KeyboardKey>
        <KeyboardKey variant="small">123</KeyboardKey>
        <KeyboardKey variant="small-blue">return</KeyboardKey>
        <KeyboardKey variant="numeric-abc" secondaryText="DEF">
          3
        </KeyboardKey>
        <KeyboardKey variant="symbols">
          <svg aria-hidden="true" />
        </KeyboardKey>
        <KeyboardKey variant="emoji">😃</KeyboardKey>
        <KeyboardKey variant="key-emoji">
          <svg aria-hidden="true" />
        </KeyboardKey>
        <KeyboardKey variant="key-emoji-solid">
          <svg aria-hidden="true" />
        </KeyboardKey>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
