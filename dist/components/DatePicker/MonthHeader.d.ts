import type { TitleRun } from './format';
interface MonthHeaderProps {
    /** Id of the title, which names the grid of the month. */
    id: string;
    /** The month title, split into the pieces Figma sets apart. */
    segments: TitleRun[][];
    previousLabel: string;
    nextLabel: string;
    canPrevious: boolean;
    canNext: boolean;
    onPrevious: () => void;
    onNext: () => void;
}
/**
 * Private part of DatePicker — Figma "Month_year": the month and year between
 * the two buttons that move the calendar by a month.
 */
export declare function MonthHeader({ id, segments, previousLabel, nextLabel, canPrevious, canNext, onPrevious, onNext, }: MonthHeaderProps): import("react").JSX.Element;
export {};
