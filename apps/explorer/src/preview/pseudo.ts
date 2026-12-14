/**
 * Forces :hover / :focus-visible / :active on a story without a pointer.
 *
 * Every rule that uses one of those pseudo-classes is copied into a dedicated
 * sheet with the pseudo-class swapped for `:is([data-pseudo="…"] *)`, so the
 * copy applies to anything inside a container flagged with that state. The
 * component's own CSS is untouched, which keeps what you see honest.
 */
const PSEUDO = /:(hover|focus-visible|active)(?![\w-])/g;
const SHEET_ID = 'az-explorer-pseudo';
/** A disabled control can never be focused, so a forced focus must skip it too. */
const GUARD: Record<string, string> = { 'focus-visible': ':not(:disabled)' };

/** Splits a selector list on its top-level commas, leaving `:not(a, b)` and `:is(a, b)` whole. */
function splitSelectors(list: string) {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < list.length; i++) {
    const char = list[i];
    if (char === '(' || char === '[') depth++;
    else if (char === ')' || char === ']') depth--;
    else if (char === ',' && depth === 0) {
      parts.push(list.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(list.slice(start));
  return parts;
}

function collect(rules: CSSRuleList, out: string[]) {
  for (const rule of rules) {
    if (rule instanceof CSSStyleRule) {
      if (!rule.selectorText.match(PSEUDO)) continue;
      const selector = splitSelectors(rule.selectorText)
        .filter((part) => part.match(PSEUDO))
        .map((part) =>
          part.replace(PSEUDO, (_, state: string) => `:is([data-pseudo="${state}"] *)${GUARD[state] ?? ''}`),
        )
        .join(',');
      out.push(`${selector}{${rule.style.cssText}}`);
    } else if (rule instanceof CSSMediaRule || rule instanceof CSSSupportsRule) {
      const inner: string[] = [];
      collect(rule.cssRules, inner);
      // `(hover: hover)` guards exist to skip touch devices; a forced state must ignore them.
      const condition = rule.conditionText.replace(/\(\s*hover\s*:\s*hover\s*\)/g, 'all');
      const at = rule instanceof CSSMediaRule ? '@media' : '@supports';
      if (inner.length) out.push(`${at} ${condition}{${inner.join('')}}`);
    }
  }
}

export function syncForcedPseudoRules() {
  let style = document.getElementById(SHEET_ID) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement('style');
    style.id = SHEET_ID;
    document.head.append(style);
  }
  const out: string[] = [];
  for (const sheet of document.styleSheets) {
    if (sheet.ownerNode === style) continue;
    try {
      collect(sheet.cssRules, out);
    } catch {
      // Cross-origin sheet: nothing of ours in there.
    }
  }
  style.textContent = out.join('\n');
  // Keep the forced copies last so they win over rules of equal specificity.
  document.head.append(style);
}
