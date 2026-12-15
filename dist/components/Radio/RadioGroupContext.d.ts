import type { RadioSize } from './Radio';
/** What a `RadioGroup` hands down to the `Radio` controls inside it. */
export interface RadioGroupContextValue {
    /** Shared by every radio: it is what makes them one native group. */
    name: string;
    /** `undefined` when the group is uncontrolled. */
    value: string | null | undefined;
    defaultValue: string | undefined;
    onValueChange: ((value: string) => void) | undefined;
    disabled: boolean;
    required: boolean;
    size: RadioSize | undefined;
}
export declare const RadioGroupContext: import("react").Context<RadioGroupContextValue | null>;
