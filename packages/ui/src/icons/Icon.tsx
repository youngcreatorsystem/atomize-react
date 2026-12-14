import { forwardRef } from 'react';
import type { IconProps } from './createIcon';
import { iconRegistry, type IconName } from './generated/names';

export interface NamedIconProps extends IconProps {
  /** Icon name from the Atomize set, e.g. `"search"`. */
  name: IconName;
}

/**
 * Renders an icon by name. Convenient for data-driven UIs, but it references
 * the whole icon set: prefer the named exports (`IconSearch`) in app code so
 * unused icons are tree-shaken.
 */
export const Icon = forwardRef<SVGSVGElement, NamedIconProps>(function Icon({ name, ...rest }, ref) {
  const Component = iconRegistry[name];
  return <Component ref={ref} {...rest} />;
});
