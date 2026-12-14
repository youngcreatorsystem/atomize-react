import type { A11yContrast, A11yIssue, A11yReport } from '../protocol';
import { measureContrast } from './contrast';

let queue: Promise<unknown> = Promise.resolve();

/** Runs axe-core on the rendered story. Calls are serialised: axe refuses to run concurrently. */
export function runA11y(root: Element, path: string): Promise<A11yReport> {
  const run = async (): Promise<A11yReport> => {
    const { default: axe } = await import('axe-core');
    const result = await axe.run(root, {
      resultTypes: ['violations', 'incomplete', 'passes'],
      // A story is a fragment of a page, so page-level landmark rules do not apply.
      rules: { region: { enabled: false } },
    });
    const map = (items: typeof result.violations): A11yIssue[] =>
      items.map((item) => ({
        id: item.id,
        impact: item.impact ?? null,
        help: item.help,
        helpUrl: item.helpUrl,
        nodes: item.nodes.map((node) => ({
          target: node.target.map(String).join(' '),
          html: node.html.length > 240 ? `${node.html.slice(0, 240)}…` : node.html,
          summary: node.failureSummary ?? '',
        })),
      }));
    // Settle the contrast checks axe left open by measuring the computed colours.
    const contrast: A11yContrast[] = [];
    const incomplete = map(result.incomplete).flatMap((issue) => {
      if (issue.id !== 'color-contrast') return [issue];
      const open = issue.nodes.filter((node) => {
        let element: Element | null = null;
        try {
          element = document.querySelector(node.target);
        } catch {
          // Not a plain selector (shadow DOM): leave it for a human.
        }
        const measured = element ? measureContrast(element) : null;
        if (measured) contrast.push({ target: node.target, html: node.html, ...measured });
        return !measured;
      });
      return open.length ? [{ ...issue, nodes: open }] : [];
    });
    return { path, violations: map(result.violations), contrast, incomplete, passes: result.passes.length };
  };
  const next = queue.then(run, run);
  queue = next.catch(() => undefined);
  return next;
}
