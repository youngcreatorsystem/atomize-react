import { type ReactNode } from 'react';
import { type ListItemProps } from '../ListItem';
export interface SelectItemProps extends Omit<ListItemProps, 'leadAction' | 'size' | 'active' | 'interactive' | 'asChild' | 'children'> {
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
export declare const SelectItem: import("react").ForwardRefExoticComponent<SelectItemProps & import("react").RefAttributes<HTMLDivElement>>;
