import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import ts from 'typescript';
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

type Defaults = Map<string, string>;

/** The function a component is made of, through `forwardRef(...)`, `memo(...)` and the like. */
function componentFunction(node: ts.Expression): ts.FunctionLikeDeclaration | undefined {
  if (ts.isArrowFunction(node) || ts.isFunctionExpression(node)) return node;
  if (ts.isParenthesizedExpression(node) || ts.isAsExpression(node) || ts.isSatisfiesExpression(node))
    return componentFunction(node.expression);
  if (ts.isCallExpression(node)) {
    for (const argument of node.arguments) {
      const found = componentFunction(argument);
      if (found) return found;
    }
  }
  return undefined;
}

/**
 * The defaults each component of a file gives its props where it destructures
 * them, keyed by every name the component goes by (function, variable,
 * `displayName`). react-docgen-typescript reads these per file, not per
 * component: with two components in a file, a default of one shows up on the
 * same-named prop of the other.
 */
function defaultsByComponent(file: string): Map<string, Defaults> {
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const found = new Map<string, Defaults>();
  const aliases: [alias: string, name: string][] = [];

  /** `const { size = 'md', …rest } = props`, also through `props as Inner`. */
  const destructuredInBody = (fn: ts.FunctionLikeDeclaration, props: ts.Identifier) => {
    if (!fn.body || !ts.isBlock(fn.body)) return undefined;
    for (const statement of fn.body.statements) {
      if (!ts.isVariableStatement(statement)) continue;
      for (const declaration of statement.declarationList.declarations) {
        let from = declaration.initializer;
        while (
          from &&
          (ts.isAsExpression(from) || ts.isSatisfiesExpression(from) || ts.isParenthesizedExpression(from))
        )
          from = from.expression;
        if (
          from &&
          ts.isIdentifier(from) &&
          from.text === props.text &&
          ts.isObjectBindingPattern(declaration.name)
        )
          return declaration.name;
      }
    }
    return undefined;
  };
  const read = (fn: ts.FunctionLikeDeclaration): Defaults | undefined => {
    const parameter = fn.parameters[0]?.name;
    if (!parameter) return new Map();
    const props = ts.isIdentifier(parameter) ? destructuredInBody(fn, parameter) : parameter;
    // Not destructured where it can be read: the caller keeps the parser's answer.
    if (!props || !ts.isObjectBindingPattern(props)) return undefined;
    const defaults: Defaults = new Map();
    for (const element of props.elements) {
      if (!element.initializer || element.dotDotDotToken) continue;
      const key = element.propertyName ?? element.name;
      if (!ts.isIdentifier(key) && !ts.isStringLiteral(key)) continue;
      const value = element.initializer;
      defaults.set(key.text, ts.isStringLiteralLike(value) ? value.text : value.getText(source));
    }
    return defaults;
  };
  const record = (names: (string | undefined)[], fn: ts.FunctionLikeDeclaration | undefined) => {
    const defaults = fn && read(fn);
    if (!defaults) return;
    for (const name of names) if (name && !found.has(name)) found.set(name, defaults);
  };

  const visit = (node: ts.Node) => {
    if (ts.isFunctionDeclaration(node)) record([node.name?.text], node);
    else if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer) {
      const fn = componentFunction(node.initializer);
      record([node.name.text, fn && ts.isFunctionExpression(fn) ? fn.name?.text : undefined], fn);
    } else if (
      ts.isBinaryExpression(node) &&
      node.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
      ts.isPropertyAccessExpression(node.left)
    ) {
      const { left, right } = node;
      // `Modal.Content = forwardRef(function ModalContent(…) {…})`
      const fn = componentFunction(right);
      if (fn) record([ts.isFunctionExpression(fn) ? fn.name?.text : undefined, left.getText(source)], fn);
      // `ModalContent.displayName = 'Modal.Content'`
      if (left.name.text === 'displayName' && ts.isStringLiteralLike(right))
        aliases.push([right.text, left.expression.getText(source)]);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);

  for (const [alias, name] of aliases) {
    const defaults = found.get(name);
    if (defaults && !found.has(alias)) found.set(alias, defaults);
  }
  return found;
}

/**
 * Exposes the documented props of every library component as
 * `virtual:props-docs`, extracted from the TypeScript source and its TSDoc.
 * The Docs tab and the Controls descriptions read from it, so prop docs are
 * written once, next to the code.
 */
export function propsDocs(options: { root: string; include: string }): Plugin {
  const parse = () => parsePropsDocs(options);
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

/**
 * The documented props of every component under `include`, keyed by display
 * name. Also read by `tools/build-llms.mjs`, which writes the reference that
 * ships in the package.
 */
export function parsePropsDocs(options: { root: string; include: string }): Record<string, ComponentDoc> {
  const parser = withCustomConfig(join(options.root, 'tsconfig.json'), {
    savePropValueAsString: true,
    shouldExtractLiteralValuesFromEnum: true,
    shouldRemoveUndefinedFromOptional: true,
    // Keep our own props; drop the hundreds inherited from the DOM typings.
    propFilter: (prop) => !prop.parent || !/node_modules/.test(prop.parent.fileName),
  });
  const files = walk(join(options.root, options.include));
  const docs: Record<string, ComponentDoc> = {};
  const defaultsByFile = new Map<string, Map<string, Defaults>>();
  for (const doc of parser.parse(files)) {
    let inFile = defaultsByFile.get(doc.filePath);
    if (!inFile) defaultsByFile.set(doc.filePath, (inFile = defaultsByComponent(doc.filePath)));
    // Undefined when the component's signature could not be read: keep the parser's answer.
    const own = inFile.get(doc.displayName);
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
          defaultValue: own ? own.get(p.name) : (p.defaultValue?.value as string | undefined),
          description: p.description,
        }))
        .sort((a, b) => Number(b.required) - Number(a.required) || a.name.localeCompare(b.name)),
    };
  }
  return docs;
}
