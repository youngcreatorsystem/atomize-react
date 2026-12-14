import { forwardRef, type ReactNode } from 'react';
import { Select as SelectPrimitive } from 'radix-ui';
import clsx from 'clsx';
import { ListItem, type ListItemProps } from '../ListItem';
import menuStyles from '../Menu/Menu.module.css';

export interface SelectItemProps extends Omit<
  ListItemProps,
  'leadAction' | 'size' | 'active' | 'interactive' | 'asChild' | 'children'
> {
  /** The value this option selects, submitted with the form. Must not be an empty string. */
  value: string;
  /** The name of the option: shown in the row and, once selected, in the trigger. */
  children?: ReactNode;
  /**
   * Other content at the end of the row, after the icons: a `Tag`, a `Status`.
   * An option is one control: nothing interactive goes inside it.
   */
  right?: ReactNode;
  /** Skips the option with the keyboard and the pointer, and paints it as unavailable. */
  disabled?: boolean;
  /** Text used for typeahead, when it should differ from the name of the option. */
  textValue?: string;
}

/**
 * An option of the select, drawn as a `ListItem`: icon or image, name,
 * description, trailing text, icons and tags. Its `children` are the name,
 * which is also what the trigger shows once the option is selected.
 */
export const SelectItem = forwardRef<HTMLDivElement, SelectItemProps>(function SelectItem(
  { value, disabled = false, textValue, className, children, ...rest },
  ref,
) {
  return (
    <SelectPrimitive.Item asChild value={value} disabled={disabled} textValue={textValue}>
      <ListItem ref={ref} interactive className={clsx(menuStyles.item, className)} {...rest}>
        <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      </ListItem>
    </SelectPrimitive.Item>
  );
});
