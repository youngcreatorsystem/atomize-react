import axe, { type RunOptions } from 'axe-core';
import { expect } from 'vitest';

/**
 * Runs axe on a rendered container and fails with a readable report.
 * jsdom has no layout engine, so colour-contrast is checked in the explorer's
 * a11y panel (real browser) instead of here.
 */
export async function expectNoA11yViolations(container: Element, options: RunOptions = {}) {
  const results = await axe.run(container, {
    ...options,
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false }, ...options.rules },
  });
  const report = results.violations
    .map((v) => `${v.id} (${v.impact}): ${v.help}\n${v.nodes.map((n) => `  ${n.html}`).join('\n')}`)
    .join('\n\n');
  expect(results.violations, report).toHaveLength(0);
}
