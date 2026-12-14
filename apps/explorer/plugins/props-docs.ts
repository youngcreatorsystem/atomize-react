import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import type { Plugin } from 'vite';
import { withCustomConfig } from 'react-docgen-typescript';

export interface PropDoc {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  description: string;
}
export interface ComponentDoc {
  displayName: string;
  description: string;
  file: string;
  props: PropDoc[];
}

const VIRTUAL = 'virtual:props-docs';
const RESOLVED = `\0${VIRTUAL}`;

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/^[A-Z][A-Za-z0-9]*\.tsx$/.test(entry)) out.push(full);
  }
  return out;
}

/**
 * Exposes the documented props of every library component as
 * `virtual:props-docs`, extracted from the TypeScript source and its TSDoc.
 * The Docs tab and the Controls descriptions read from it, so prop docs are
 * written once, next to the code.
 */
export function propsDocs(options: { root: string; include: string }): Plugin {
  const parse = () => {
    const parser = withCustomConfig(join(options.root, 'tsconfig.json'), {
      savePropValueAsString: true,
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      // Keep our own props; drop the hundreds inherited from the DOM typings.
      propFilter: (prop) => !prop.parent || !/node_modules/.test(prop.parent.fileName),
    });
    const files = walk(join(options.root, options.include));
    const docs: Record<string, ComponentDoc> = {};
    for (const doc of parser.parse(files)) {
      docs[doc.displayName] = {
        displayName: doc.displayName,
        description: doc.description,
        file: relative(options.root, doc.filePath),
        props: Object.values(doc.props)
          .map((p) => ({
            name: p.name,
            type:
              p.type.name === 'enum'
                ? (p.type.value as { value: string }[]).map((v) => v.value).join(' | ')
                : p.type.name,
            required: p.required,
            defaultValue: p.defaultValue?.value as string | undefined,
            description: p.description,
          }))
          .sort((a, b) => Number(b.required) - Number(a.required) || a.name.localeCompare(b.name)),
      };
    }
    return docs;
  };

  return {
    name: 'atomize:props-docs',
    resolveId: (id) => (id === VIRTUAL ? RESOLVED : undefined),
    load(id) {
      if (id !== RESOLVED) return;
      return `export default ${JSON.stringify(parse())};`;
    },
    handleHotUpdate({ file, server }) {
      if (
        !file.startsWith(join(options.root, options.include)) ||
        !/\.tsx$/.test(file) ||
        /\.(stories|test)\.tsx$/.test(file)
      )
        return;
      const mod = server.moduleGraph.getModuleById(RESOLVED);
      if (mod) server.moduleGraph.invalidateModule(mod);
    },
  };
}
