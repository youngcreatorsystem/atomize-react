import type { AnyStoryFile } from './registry';
import type { ArgValue } from './state';

const pascal = (name: string) => name.replace(/(^|-)([a-z0-9])/g, (_, __, c: string) => c.toUpperCase());
export const iconComponentName = (name: string) => `Icon${pascal(name)}`;

export const PACKAGE_NAME = '@youngcreatorsystem/atomize-react';

/** JSX for the current control values: what a developer would paste to get this exact result. */
export function toJsx(file: AnyStoryFile, args: Record<string, ArgValue>): string {
  const name = file.title.replace(/\s+/g, '');
  const imports = new Set([name]);
  const props: string[] = [];
  let children = '';
  for (const [key, control] of Object.entries(file.controls ?? {})) {
    const value = args[key];
    if (value === undefined || value === '' || value === false) continue;
    if (key === 'children' && control.type === 'icon') {
      imports.add(iconComponentName(String(value)));
      children = `<${iconComponentName(String(value))} />`;
    } else if (key === 'children') {
      children = String(value);
    } else if (control.type === 'icon') {
      imports.add(iconComponentName(String(value)));
      props.push(`${key}={<${iconComponentName(String(value))} />}`);
    } else if (value === true) {
      props.push(key);
    } else if (typeof value === 'number') {
      props.push(`${key}={${value}}`);
    } else {
      props.push(`${key}=${JSON.stringify(value)}`);
    }
  }
  const inline = props.length ? ` ${props.join(' ')}` : '';
  const open = inline.length > 64 ? `\n  ${props.join('\n  ')}\n` : inline;
  const jsx = children
    ? `<${name}${open}>${open.startsWith('\n') ? `\n  ${children}\n` : children}</${name}>`
    : `<${name}${open}${open.startsWith('\n') ? '' : ' '}/>`;
  return `import { ${[...imports].join(', ')} } from '${PACKAGE_NAME}';\n\n${jsx}`;
}
