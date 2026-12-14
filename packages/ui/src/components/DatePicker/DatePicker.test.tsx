import { createRef, useState } from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import {
  DatePicker,
  datePickerModes,
  datePickerSizes,
  type DatePickerProps,
  type DatePickerRangeProps,
  type DatePickerSingleProps,
  type DateRange,
} from './DatePicker';

/** Fixed dates: nothing here depends on the day the tests run. */
const day = (year: number, month: number, date: number) => new Date(year, month - 1, date);
const today = day(2025, 9, 10);
const base = { locale: 'en-US', today, defaultMonth: day(2025, 9, 1) } as const;

const renderSingle = (props: Partial<DatePickerSingleProps> = {}) =>
  render(<DatePicker {...base} {...props} />);
const renderRange = (props: Partial<DatePickerRangeProps> = {}) =>
  render(<DatePicker {...base} defaultMonth={day(2025, 8, 1)} {...props} mode="range" />);

const grid = (name = 'September 2025') => screen.getByRole('grid', { name });
/** The button of a day of the month a grid shows, by its day number. */
const dayButton = (date: number, month = 'September 2025') => {
  const match = within(grid(month))
    .getAllByRole('button')
    .find((button) => button.hasAttribute('data-date') && button.textContent === String(date));
  if (!match) throw new Error(`No day ${date} in ${month}`);
  return match;
};
const cellOf = (button: HTMLElement) => button.closest('[role="gridcell"]') as HTMLElement;
const selectedDays = (month = 'September 2025') =>
  within(grid(month))
    .getAllByRole('gridcell', { selected: true })
    .map((cell) => cell.textContent);
const apply = () => screen.getByRole('button', { name: 'Apply' });
const cancel = () => screen.getByRole('button', { name: 'Cancel' });
const tabStops = (container: HTMLElement) => [...container.querySelectorAll('[data-date][tabindex="0"]')];

afterEach(() => {
  vi.useRealTimers();
});

describe('DatePicker', () => {
  describe('rendering', () => {
    it('renders a group holding the grid of the month, named by its title', () => {
      const { container } = renderSingle();
      expect(container.firstElementChild).toHaveAttribute('role', 'group');
      expect(grid()).toBeInTheDocument();
      expect(screen.getAllByRole('grid')).toHaveLength(1);
    });

    it('applies defaults: single, md', () => {
      const { container } = renderSingle();
      expect(container.firstElementChild).toHaveClass('root', 'single', 'md');
      expect(dayButton(1)).toHaveClass('md');
    });

    it.each(datePickerModes)('renders the %s mode', (mode) => {
      const { container } = render(<DatePicker {...base} mode={mode} />);
      expect(container.firstElementChild).toHaveClass(mode);
      expect(screen.getAllByRole('grid')).toHaveLength(mode === 'range' ? 2 : 1);
    });

    it.each(datePickerSizes)('renders the %s size of a single date', (size) => {
      const { container } = renderSingle({ size });
      expect(container.firstElementChild).toHaveClass('single', size);
      // Figma: the days are Buttons of the same size.
      expect(dayButton(1)).toHaveClass(size);
    });

    it('labels the columns with the weekdays of the locale, starting on its first day', () => {
      renderSingle();
      const headers = within(grid()).getAllByRole('columnheader');
      expect(headers.map((header) => header.getAttribute('aria-label'))).toEqual([
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ]);
      expect(headers.map((header) => header.textContent)).toEqual(['S', 'M', 'T', 'W', 'T', 'F', 'S']);
    });

    it('starts the week on the given day', () => {
      renderSingle({ weekStartsOn: 1 });
      const headers = within(grid()).getAllByRole('columnheader');
      expect(headers[0]).toHaveAccessibleName('Monday');
      expect(headers[6]).toHaveAccessibleName('Sunday');
      // 1 September 2025 is a Monday: the first row starts with it.
      const firstRow = within(grid()).getAllByRole('row')[1] as HTMLElement;
      expect(within(firstRow).getAllByRole('gridcell')[0]).toHaveTextContent('1');
    });

    it('lays the month out in whole weeks and disables the days of the neighbouring months', () => {
      renderSingle();
      // September 2025 from Sunday: 31 August … 4 October, five rows below the weekdays.
      expect(within(grid()).getAllByRole('row')).toHaveLength(6);
      const cells = within(grid()).getAllByRole('gridcell');
      expect(cells).toHaveLength(35);
      const outside = within(grid()).getByRole('button', { name: 'Sunday, August 31, 2025' });
      expect(outside).toBeDisabled();
      expect(cellOf(outside)).not.toHaveAttribute('aria-selected');
      expect(within(grid()).getByRole('button', { name: 'Saturday, October 4, 2025' })).toBeDisabled();
      expect(within(grid()).getByRole('button', { name: 'Monday, September 1, 2025' })).toBeEnabled();
    });

    it('names every day with its full date and marks today', () => {
      renderSingle();
      expect(dayButton(27)).toHaveAccessibleName('Saturday, September 27, 2025');
      expect(dayButton(10)).toHaveAttribute('aria-current', 'date');
      expect(dayButton(11)).not.toHaveAttribute('aria-current');
    });

    it('takes today from the clock when it is not given', () => {
      vi.useFakeTimers({ toFake: ['Date'] });
      vi.setSystemTime(new Date(2024, 1, 29, 15, 30));
      render(<DatePicker locale="en-US" />);
      // The first month is the month of today, and today is exposed.
      expect(dayButton(29, 'February 2024')).toHaveAttribute('aria-current', 'date');
      expect(dayButton(29, 'February 2024')).toHaveAttribute('tabindex', '0');
    });

    it('writes months, weekdays and dates in the locale', () => {
      renderSingle({ locale: 'it-IT', defaultValue: day(2025, 9, 27) });
      expect(grid('settembre 2025')).toBeInTheDocument();
      const headers = within(grid('settembre 2025')).getAllByRole('columnheader');
      // The Italian week starts on Monday.
      expect(headers[0]).toHaveAccessibleName('lunedì');
      expect(dayButton(27, 'settembre 2025')).toHaveAccessibleName('sabato 27 settembre 2025');
    });

    it('shows the first month from the value, then from today', () => {
      const { unmount } = render(<DatePicker locale="en-US" today={today} defaultValue={day(2024, 2, 29)} />);
      expect(grid('February 2024')).toBeInTheDocument();
      unmount();
      render(<DatePicker locale="en-US" today={today} />);
      expect(grid('September 2025')).toBeInTheDocument();
    });

    it('forwards ref, className and native attributes to the root', () => {
      const ref = createRef<HTMLDivElement>();
      const { container } = render(
        <DatePicker {...base} ref={ref} className="custom" aria-label="Departure" data-testid="picker" />,
      );
      expect(ref.current).toBe(container.firstElementChild);
      expect(ref.current).toHaveClass('root', 'custom');
      expect(screen.getByRole('group', { name: 'Departure' })).toBe(ref.current);
      expect(ref.current).toHaveAttribute('data-testid', 'picker');
    });

    it('lets the caller override the role of the root', () => {
      render(<DatePicker {...base} role="dialog" aria-label="Choose a date" />);
      expect(screen.getByRole('dialog', { name: 'Choose a date' })).toBeInTheDocument();
    });

    it('replaces its own strings with labels', () => {
      renderSingle({
        size: 'sm',
        labels: {
          previousMonth: 'Mese precedente',
          nextMonth: 'Mese successivo',
          cancel: 'Annulla',
          apply: 'Applica',
          date: 'Data',
          dateFieldPlaceholder: 'gg / mm / aaaa',
        },
      });
      expect(screen.getByRole('button', { name: 'Mese precedente' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Mese successivo' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Annulla' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Applica' })).toBeInTheDocument();
      expect(screen.getByRole('textbox', { name: 'Data' })).toHaveAttribute('placeholder', 'gg / mm / aaaa');
    });
  });

  describe('composition', () => {
    it('moves between months with tertiary sm icon buttons', () => {
      renderSingle();
      for (const name of ['Previous month', 'Next month']) {
        expect(screen.getByRole('button', { name })).toHaveClass('iconOnly', 'tertiary', 'sm');
      }
    });

    it('draws a day as a quaternary Button, primary when selected', () => {
      renderSingle({ defaultValue: day(2025, 9, 17) });
      expect(dayButton(16)).toHaveClass('root', 'quaternary', 'md');
      expect(dayButton(17)).toHaveClass('root', 'primary', 'md');
    });

    it('ends with a secondary Cancel and a primary Apply', () => {
      renderSingle();
      expect(cancel()).toHaveClass('root', 'secondary', 'md');
      expect(apply()).toHaveClass('root', 'primary', 'md');
    });

    it('shows the summary of the selected day in size md only', () => {
      const { unmount } = renderSingle({ defaultValue: day(2025, 9, 27) });
      const summary = screen.getByText('Saturday, September 27, 2025');
      expect(summary.parentElement).toHaveTextContent('27');
      expect(summary.parentElement).toHaveTextContent('Sep');
      expect(summary.parentElement).toHaveTextContent('Saturday');
      unmount();
      renderSingle({ size: 'sm', defaultValue: day(2025, 9, 27) });
      expect(screen.queryByText('Saturday, September 27, 2025')).not.toBeInTheDocument();
    });

    it('says so in the summary while no day is selected', () => {
      renderSingle({ labels: { noDate: 'Pick a day' } });
      expect(screen.getByText('Pick a day')).toBeInTheDocument();
    });

    it('shows the date field in size sm, unless it is turned off', () => {
      const { unmount } = renderSingle({ size: 'sm', defaultValue: day(2025, 9, 7) });
      expect(screen.getByRole('textbox', { name: 'Date' })).toHaveValue('09 / 07 / 2025');
      unmount();
      renderSingle({ size: 'sm', dateField: false });
      expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    });

    it('has no date field in size md', () => {
      renderSingle();
      expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    });

    it('shows two months, each with its header, and two date fields in range mode', () => {
      renderRange({ defaultValue: { start: day(2025, 8, 7), end: day(2025, 8, 12) } });
      expect(grid('August 2025')).toBeInTheDocument();
      expect(grid('September 2025')).toBeInTheDocument();
      expect(screen.getAllByRole('button', { name: 'Previous month' })).toHaveLength(2);
      expect(screen.getAllByRole('button', { name: 'Next month' })).toHaveLength(2);
      expect(screen.getByRole('textbox', { name: 'Start date' })).toHaveValue('08 / 07 / 2025');
      expect(screen.getByRole('textbox', { name: 'End date' })).toHaveValue('08 / 12 / 2025');
    });

    it('lists the shortcuts in a SidebarNav only when they are given', () => {
      const { unmount } = renderRange();
      expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
      unmount();
      renderRange({
        shortcuts: [
          { label: 'This week', value: { start: day(2025, 9, 7), end: day(2025, 9, 13) } },
          { label: 'All time', value: null },
        ],
      });
      const nav = screen.getByRole('navigation', { name: 'Shortcuts' });
      expect(nav).toHaveClass('sm');
      const items = within(nav).getAllByRole('button');
      expect(items.map((item) => item.textContent)).toEqual(['This week', 'All time']);
      expect(items[0]).toHaveClass('link', 'sm');
    });
  });

  describe('single selection', () => {
    it('selects a day on click and applies it with Apply', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const onApply = vi.fn();
      renderSingle({ onValueChange, onApply });

      await user.click(dayButton(17));
      expect(cellOf(dayButton(17))).toHaveAttribute('aria-selected', 'true');
      expect(cellOf(dayButton(16))).toHaveAttribute('aria-selected', 'false');
      expect(dayButton(17)).toHaveAttribute('aria-pressed', 'true');
      expect(dayButton(16)).toHaveAttribute('aria-pressed', 'false');
      expect(dayButton(17)).toHaveClass('primary');
      expect(screen.getByText('Wednesday, September 17, 2025')).toBeInTheDocument();
      // Nothing is applied until the footer says so.
      expect(onValueChange).not.toHaveBeenCalled();

      await user.click(apply());
      expect(onValueChange).toHaveBeenCalledTimes(1);
      const value = onValueChange.mock.calls[0]?.[0] as Date;
      expect([value.getFullYear(), value.getMonth(), value.getDate(), value.getHours()]).toEqual([
        2025, 8, 17, 0,
      ]);
      expect(onApply).toHaveBeenCalledWith(value);
      expect(selectedDays()).toEqual(['17']);
    });

    it('moves the selection to the last day clicked', async () => {
      const user = userEvent.setup();
      renderSingle({ defaultValue: day(2025, 9, 17) });
      await user.click(dayButton(20));
      await user.click(dayButton(22));
      expect(selectedDays()).toEqual(['22']);
    });

    it('goes back to the applied value with Cancel', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const onCancel = vi.fn();
      renderSingle({ defaultValue: day(2025, 9, 17), onValueChange, onCancel });
      await user.click(dayButton(20));
      expect(selectedDays()).toEqual(['20']);
      await user.click(cancel());
      expect(selectedDays()).toEqual(['17']);
      expect(onCancel).toHaveBeenCalledTimes(1);
      expect(onValueChange).not.toHaveBeenCalled();
    });

    it('does not report a change when the applied day is the same', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const onApply = vi.fn();
      renderSingle({ defaultValue: day(2025, 9, 17), onValueChange, onApply });
      await user.click(dayButton(17));
      await user.click(apply());
      expect(onValueChange).not.toHaveBeenCalled();
      expect(onApply).toHaveBeenCalledTimes(1);
    });

    it('keeps the applied value when uncontrolled', async () => {
      const user = userEvent.setup();
      renderSingle({ defaultValue: day(2025, 9, 17) });
      expect(selectedDays()).toEqual(['17']);
      await user.click(dayButton(20));
      await user.click(apply());
      await user.click(dayButton(25));
      await user.click(cancel());
      expect(selectedDays()).toEqual(['20']);
    });

    it('shows only the value it is given when controlled', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const { rerender } = render(
        <DatePicker {...base} value={day(2025, 9, 17)} onValueChange={onValueChange} />,
      );
      await user.click(dayButton(20));
      await user.click(apply());
      expect(onValueChange).toHaveBeenCalledTimes(1);
      // The parent did not take the change: the applied value still shows.
      expect(selectedDays()).toEqual(['17']);

      rerender(<DatePicker {...base} value={day(2025, 9, 20)} onValueChange={onValueChange} />);
      expect(selectedDays()).toEqual(['20']);
      rerender(<DatePicker {...base} value={null} onValueChange={onValueChange} />);
      expect(within(grid()).queryAllByRole('gridcell', { selected: true })).toHaveLength(0);
    });

    it('follows a controlled value held in state', async () => {
      const user = userEvent.setup();
      function Controlled() {
        const [value, setValue] = useState<Date | null>(day(2025, 9, 17));
        return <DatePicker {...base} value={value} onValueChange={setValue} />;
      }
      render(<Controlled />);
      await user.click(dayButton(20));
      await user.click(apply());
      expect(selectedDays()).toEqual(['20']);
    });

    it('drops the pending selection when the controlled value changes', async () => {
      const user = userEvent.setup();
      const { rerender } = render(<DatePicker {...base} value={day(2025, 9, 17)} />);
      await user.click(dayButton(20));
      rerender(<DatePicker {...base} value={day(2025, 9, 3)} />);
      expect(selectedDays()).toEqual(['3']);
      rerender(<DatePicker {...base} value={day(2025, 9, 17)} />);
      expect(selectedDays()).toEqual(['17']);
    });

    it('ignores the time of the value', () => {
      renderSingle({ defaultValue: new Date(2025, 8, 17, 23, 59, 59) });
      expect(selectedDays()).toEqual(['17']);
    });
  });

  describe('range selection', () => {
    it('takes two clicks, and asks for both before applying', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      renderRange({ onValueChange });

      await user.click(dayButton(7, 'August 2025'));
      expect(selectedDays('August 2025')).toEqual(['7']);
      expect(apply()).toBeDisabled();

      await user.click(dayButton(12, 'August 2025'));
      expect(selectedDays('August 2025')).toEqual(['7', '8', '9', '10', '11', '12']);
      expect(apply()).toBeEnabled();
      expect(onValueChange).not.toHaveBeenCalled();

      await user.click(apply());
      const value = onValueChange.mock.calls[0]?.[0] as DateRange;
      expect([value.start.getMonth(), value.start.getDate()]).toEqual([7, 7]);
      expect([value.end.getMonth(), value.end.getDate()]).toEqual([7, 12]);
    });

    it('orders the two days when the second is the earlier one', async () => {
      const user = userEvent.setup();
      renderRange();
      await user.click(dayButton(12, 'August 2025'));
      await user.click(dayButton(7, 'August 2025'));
      expect(selectedDays('August 2025')).toEqual(['7', '8', '9', '10', '11', '12']);
      expect(screen.getByRole('textbox', { name: 'Start date' })).toHaveValue('08 / 07 / 2025');
      expect(screen.getByRole('textbox', { name: 'End date' })).toHaveValue('08 / 12 / 2025');
    });

    it('starts a new range with the third click', async () => {
      const user = userEvent.setup();
      renderRange({ defaultValue: { start: day(2025, 8, 7), end: day(2025, 8, 12) } });
      await user.click(dayButton(20, 'August 2025'));
      expect(selectedDays('August 2025')).toEqual(['20']);
      expect(screen.getByRole('textbox', { name: 'End date' })).toHaveValue('');
    });

    it('accepts a range of one day', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      renderRange({ onValueChange });
      await user.dblClick(dayButton(7, 'August 2025'));
      expect(selectedDays('August 2025')).toEqual(['7']);
      await user.click(apply());
      const value = onValueChange.mock.calls[0]?.[0] as DateRange;
      expect(value.start.getDate()).toBe(7);
      expect(value.end.getDate()).toBe(7);
    });

    it('selects across the two months', async () => {
      const user = userEvent.setup();
      renderRange();
      await user.click(dayButton(30, 'August 2025'));
      await user.click(dayButton(2, 'September 2025'));
      expect(selectedDays('August 2025')).toEqual(['30', '31']);
      expect(selectedDays('September 2025')).toEqual(['1', '2']);
    });

    it('draws the range as Figma does: primary ends in a tinted cell, primary-light days between', () => {
      renderRange({ defaultValue: { start: day(2025, 8, 7), end: day(2025, 8, 12) } });
      const month = 'August 2025';
      expect(dayButton(7, month)).toHaveClass('primary');
      expect(cellOf(dayButton(7, month))).toHaveClass('rangeStart');
      expect(dayButton(12, month)).toHaveClass('primary');
      expect(cellOf(dayButton(12, month))).toHaveClass('rangeEnd');
      for (const date of [8, 9, 10, 11]) {
        expect(dayButton(date, month)).toHaveClass('primaryLight', 'dayInRange');
        expect(cellOf(dayButton(date, month))).not.toHaveClass('rangeStart', 'rangeEnd');
      }
      expect(dayButton(6, month)).toHaveClass('quaternary');
      expect(dayButton(13, month)).toHaveClass('quaternary');
    });

    it('draws a one-day range and a half-picked one as a single selected day', async () => {
      const user = userEvent.setup();
      renderRange({ defaultValue: { start: day(2025, 8, 7), end: day(2025, 8, 7) } });
      expect(cellOf(dayButton(7, 'August 2025'))).not.toHaveClass('rangeStart');
      expect(cellOf(dayButton(7, 'August 2025'))).not.toHaveClass('rangeEnd');
      await user.click(dayButton(9, 'August 2025'));
      expect(dayButton(9, 'August 2025')).toHaveClass('primary');
      expect(cellOf(dayButton(9, 'August 2025'))).not.toHaveClass('rangeStart');
    });

    it('goes back to the applied range with Cancel', async () => {
      const user = userEvent.setup();
      renderRange({ defaultValue: { start: day(2025, 8, 7), end: day(2025, 8, 12) } });
      await user.click(dayButton(20, 'August 2025'));
      expect(apply()).toBeDisabled();
      await user.click(cancel());
      expect(selectedDays('August 2025')).toEqual(['7', '8', '9', '10', '11', '12']);
      expect(apply()).toBeEnabled();
    });

    it('marks the grids as multiselectable, and only in range mode', () => {
      const range = renderRange();
      for (const element of screen.getAllByRole('grid')) {
        expect(element).toHaveAttribute('aria-multiselectable', 'true');
      }
      range.unmount();
      renderSingle();
      expect(grid()).not.toHaveAttribute('aria-multiselectable');
    });

    it('treats a value it cannot read as no selection', () => {
      const broken = { start: new Date(Number.NaN), end: day(2025, 8, 12) };
      renderRange({ value: broken });
      expect(within(grid('August 2025')).queryAllByRole('gridcell', { selected: true })).toHaveLength(0);
      expect(apply()).toBeEnabled();
    });

    it('orders a controlled range given backwards', () => {
      renderRange({ value: { start: day(2025, 8, 12), end: day(2025, 8, 7) } });
      expect(selectedDays('August 2025')).toEqual(['7', '8', '9', '10', '11', '12']);
    });

    it('selects the range of a shortcut and marks it as current', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      renderRange({
        onValueChange,
        defaultValue: { start: day(2025, 8, 7), end: day(2025, 8, 12) },
        shortcuts: [
          { label: 'First week', value: { start: day(2025, 8, 1), end: day(2025, 8, 7) } },
          { label: 'Autumn', value: { start: day(2025, 10, 1), end: day(2025, 10, 31) } },
          { label: 'All time', value: null },
        ],
      });
      const item = (name: string) => screen.getByRole('button', { name });
      expect(item('First week')).not.toHaveAttribute('aria-current');

      await user.click(item('First week'));
      expect(selectedDays('August 2025')).toEqual(['1', '2', '3', '4', '5', '6', '7']);
      expect(item('First week')).toHaveAttribute('aria-current', 'true');
      expect(item('First week')).toHaveClass('tertiary');
      expect(item('Autumn')).not.toHaveAttribute('aria-current');

      // A range that is not on screen brings its first month into view.
      await user.click(item('Autumn'));
      expect(grid('October 2025')).toBeInTheDocument();
      expect(grid('November 2025')).toBeInTheDocument();
      expect(selectedDays('October 2025')).toHaveLength(31);

      await user.click(item('All time'));
      expect(item('All time')).toHaveAttribute('aria-current', 'true');
      expect(screen.getByRole('textbox', { name: 'Start date' })).toHaveValue('');
      await user.click(apply());
      expect(onValueChange).toHaveBeenLastCalledWith(null);
    });
  });

  describe('disabled days', () => {
    it('announces days outside min and max as disabled and does not select them', async () => {
      const user = userEvent.setup();
      renderSingle({ min: day(2025, 9, 5), max: day(2025, 9, 25) });
      expect(dayButton(4)).toHaveAttribute('aria-disabled', 'true');
      expect(dayButton(26)).toHaveAttribute('aria-disabled', 'true');
      expect(dayButton(5)).not.toHaveAttribute('aria-disabled');
      expect(dayButton(25)).not.toHaveAttribute('aria-disabled');
      await user.click(dayButton(4));
      await user.click(dayButton(26));
      expect(within(grid()).queryAllByRole('gridcell', { selected: true })).toHaveLength(0);
      await user.click(dayButton(5));
      expect(selectedDays()).toEqual(['5']);
    });

    it('does not select a day refused by isDateDisabled, by mouse or keyboard', async () => {
      const user = userEvent.setup();
      const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6;
      renderSingle({ isDateDisabled: isWeekend, defaultValue: day(2025, 9, 12) });
      expect(dayButton(13)).toHaveAttribute('aria-disabled', 'true');
      expect(dayButton(13)).toHaveAccessibleName('Saturday, September 13, 2025');
      await user.click(dayButton(13));
      expect(selectedDays()).toEqual(['12']);
      // It can still be reached, so that it is announced.
      act(() => dayButton(12).focus());
      await user.keyboard('{ArrowRight}');
      expect(dayButton(13)).toHaveFocus();
      await user.keyboard('{Enter}');
      await user.keyboard(' ');
      expect(selectedDays()).toEqual(['12']);
    });

    it('cannot leave the months between min and max', async () => {
      const user = userEvent.setup();
      renderSingle({ min: day(2025, 9, 5), max: day(2025, 10, 20) });
      expect(screen.getByRole('button', { name: 'Previous month' })).toBeDisabled();
      expect(screen.getByRole('button', { name: 'Next month' })).toBeEnabled();
      await user.click(screen.getByRole('button', { name: 'Next month' }));
      expect(grid('October 2025')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Next month' })).toBeDisabled();
      expect(screen.getByRole('button', { name: 'Previous month' })).toBeEnabled();
    });

    it('opens on a month inside min and max', () => {
      render(<DatePicker locale="en-US" today={today} max={day(2025, 7, 15)} />);
      expect(grid('July 2025')).toBeInTheDocument();
    });
  });

  describe('months', () => {
    it('moves by a month with the header buttons and reports it', async () => {
      const user = userEvent.setup();
      const onMonthChange = vi.fn();
      renderSingle({ onMonthChange });
      await user.click(screen.getByRole('button', { name: 'Next month' }));
      expect(grid('October 2025')).toBeInTheDocument();
      const month = onMonthChange.mock.calls[0]?.[0] as Date;
      expect([month.getFullYear(), month.getMonth(), month.getDate()]).toEqual([2025, 9, 1]);
      await user.click(screen.getByRole('button', { name: 'Previous month' }));
      await user.click(screen.getByRole('button', { name: 'Previous month' }));
      expect(grid('August 2025')).toBeInTheDocument();
      expect(onMonthChange).toHaveBeenCalledTimes(3);
    });

    it('moves both months of a range from either header', async () => {
      const user = userEvent.setup();
      renderRange();
      await user.click(screen.getAllByRole('button', { name: 'Next month' })[0] as HTMLElement);
      expect(grid('September 2025')).toBeInTheDocument();
      expect(grid('October 2025')).toBeInTheDocument();
      await user.click(screen.getAllByRole('button', { name: 'Previous month' })[1] as HTMLElement);
      expect(grid('August 2025')).toBeInTheDocument();
    });

    it('announces the months on screen in a live region', async () => {
      const user = userEvent.setup();
      const { container, unmount } = renderSingle();
      const live = container.querySelector('[aria-live="polite"]');
      expect(live).toHaveTextContent('September 2025');
      expect(live).toHaveAttribute('aria-atomic', 'true');
      await user.click(screen.getByRole('button', { name: 'Next month' }));
      expect(live).toHaveTextContent('October 2025');
      unmount();
      const range = renderRange();
      expect(range.container.querySelector('[aria-live="polite"]')).toHaveTextContent(
        'August 2025 – September 2025',
      );
    });

    it('shows only the month it is given when controlled', async () => {
      const user = userEvent.setup();
      const onMonthChange = vi.fn();
      const { rerender } = render(
        <DatePicker locale="en-US" today={today} month={day(2025, 9, 15)} onMonthChange={onMonthChange} />,
      );
      await user.click(screen.getByRole('button', { name: 'Next month' }));
      expect(onMonthChange).toHaveBeenCalledTimes(1);
      expect(grid('September 2025')).toBeInTheDocument();
      rerender(
        <DatePicker locale="en-US" today={today} month={day(2025, 10, 1)} onMonthChange={onMonthChange} />,
      );
      expect(grid('October 2025')).toBeInTheDocument();
    });

    it('crosses the year', async () => {
      const user = userEvent.setup();
      renderSingle({ defaultMonth: day(2025, 12, 1) });
      await user.click(screen.getByRole('button', { name: 'Next month' }));
      expect(grid('January 2026')).toBeInTheDocument();
      expect(
        within(grid('January 2026')).getByRole('button', { name: 'Wednesday, December 31, 2025' }),
      ).toBeDisabled();
    });
  });

  describe('keyboard', () => {
    it('keeps a single day in the tab order: the selected one, else today, else the first', () => {
      const selected = renderSingle({ defaultValue: day(2025, 9, 17) });
      expect(tabStops(selected.container)).toEqual([dayButton(17)]);
      selected.unmount();

      const none = renderSingle();
      expect(tabStops(none.container)).toEqual([dayButton(10)]);
      none.unmount();

      const elsewhere = renderSingle({ defaultMonth: day(2025, 11, 1) });
      expect(tabStops(elsewhere.container)).toEqual([dayButton(1, 'November 2025')]);
      elsewhere.unmount();

      const range = renderRange({ defaultValue: { start: day(2025, 9, 3), end: day(2025, 9, 5) } });
      expect(tabStops(range.container)).toEqual([dayButton(3, 'September 2025')]);
    });

    it('reaches the header, one day and the footer with Tab', async () => {
      const user = userEvent.setup();
      renderSingle({ defaultValue: day(2025, 9, 17) });
      await user.tab();
      expect(screen.getByRole('button', { name: 'Previous month' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('button', { name: 'Next month' })).toHaveFocus();
      await user.tab();
      expect(dayButton(17)).toHaveFocus();
      await user.tab();
      expect(cancel()).toHaveFocus();
      await user.tab();
      expect(apply()).toHaveFocus();
    });

    it('moves by a day with the horizontal arrows and by a week with the vertical ones', async () => {
      const user = userEvent.setup();
      const { container } = renderSingle({ defaultValue: day(2025, 9, 17) });
      act(() => dayButton(17).focus());
      await user.keyboard('{ArrowRight}');
      expect(dayButton(18)).toHaveFocus();
      await user.keyboard('{ArrowLeft}{ArrowLeft}');
      expect(dayButton(16)).toHaveFocus();
      await user.keyboard('{ArrowDown}');
      expect(dayButton(23)).toHaveFocus();
      await user.keyboard('{ArrowUp}{ArrowUp}');
      expect(dayButton(9)).toHaveFocus();
      // The tab stop follows the focus.
      expect(tabStops(container)).toEqual([dayButton(9)]);
    });

    it('mirrors the horizontal arrows in a right-to-left layout', async () => {
      const user = userEvent.setup();
      render(
        <div dir="rtl" style={{ direction: 'rtl' }}>
          <DatePicker {...base} defaultValue={day(2025, 9, 17)} />
        </div>,
      );
      act(() => dayButton(17).focus());
      await user.keyboard('{ArrowLeft}');
      expect(dayButton(18)).toHaveFocus();
      await user.keyboard('{ArrowRight}{ArrowRight}');
      expect(dayButton(16)).toHaveFocus();
    });

    it('goes to the ends of the week with Home and End', async () => {
      const user = userEvent.setup();
      renderSingle({ defaultValue: day(2025, 9, 17) });
      act(() => dayButton(17).focus());
      await user.keyboard('{Home}');
      expect(dayButton(14)).toHaveFocus();
      await user.keyboard('{End}');
      expect(dayButton(20)).toHaveFocus();
    });

    it('moves by a month with PageUp and PageDown, by a year with Shift', async () => {
      const user = userEvent.setup();
      renderSingle({ defaultValue: day(2025, 9, 17) });
      act(() => dayButton(17).focus());
      await user.keyboard('{PageDown}');
      expect(dayButton(17, 'October 2025')).toHaveFocus();
      await user.keyboard('{PageUp}{PageUp}');
      expect(dayButton(17, 'August 2025')).toHaveFocus();
      await user.keyboard('{Shift>}{PageDown}{/Shift}');
      expect(dayButton(17, 'August 2026')).toHaveFocus();
      await user.keyboard('{Shift>}{PageUp}{PageUp}{/Shift}');
      expect(dayButton(17, 'August 2024')).toHaveFocus();
    });

    it('lands on the last day of a shorter month', async () => {
      const user = userEvent.setup();
      renderSingle({ defaultMonth: day(2025, 1, 1), defaultValue: day(2025, 1, 31) });
      act(() => dayButton(31, 'January 2025').focus());
      await user.keyboard('{PageDown}');
      expect(dayButton(28, 'February 2025')).toHaveFocus();
    });

    it('changes month when the focus leaves it, and announces the new one', async () => {
      const user = userEvent.setup();
      const onMonthChange = vi.fn();
      const { container } = renderSingle({ defaultValue: day(2025, 9, 30), onMonthChange });
      act(() => dayButton(30).focus());
      await user.keyboard('{ArrowRight}');
      expect(dayButton(1, 'October 2025')).toHaveFocus();
      expect(container.querySelector('[aria-live="polite"]')).toHaveTextContent('October 2025');
      await user.keyboard('{ArrowUp}');
      expect(dayButton(24, 'September 2025')).toHaveFocus();
      expect(onMonthChange).toHaveBeenCalledTimes(2);
    });

    it('crosses the year with the arrows', async () => {
      const user = userEvent.setup();
      renderSingle({ defaultMonth: day(2025, 12, 1), defaultValue: day(2025, 12, 31) });
      act(() => dayButton(31, 'December 2025').focus());
      await user.keyboard('{ArrowRight}');
      expect(dayButton(1, 'January 2026')).toHaveFocus();
      await user.keyboard('{Home}');
      // Sunday 28 December 2025 starts the week of 1 January 2026.
      expect(dayButton(28, 'December 2025')).toHaveFocus();
    });

    it('moves between the two months of a range without changing them', async () => {
      const user = userEvent.setup();
      const onMonthChange = vi.fn();
      renderRange({ onMonthChange, defaultValue: { start: day(2025, 8, 31), end: day(2025, 8, 31) } });
      act(() => dayButton(31, 'August 2025').focus());
      await user.keyboard('{ArrowRight}');
      expect(dayButton(1, 'September 2025')).toHaveFocus();
      expect(onMonthChange).not.toHaveBeenCalled();
      await user.keyboard('{PageDown}');
      // October is not on screen: the window moves by one month.
      expect(dayButton(1, 'October 2025')).toHaveFocus();
      expect(grid('September 2025')).toBeInTheDocument();
      expect(onMonthChange).toHaveBeenCalledTimes(1);
    });

    it('stops at min and max', async () => {
      const user = userEvent.setup();
      renderSingle({ min: day(2025, 9, 5), max: day(2025, 9, 25), defaultValue: day(2025, 9, 6) });
      act(() => dayButton(6).focus());
      await user.keyboard('{ArrowLeft}{ArrowLeft}{ArrowLeft}');
      expect(dayButton(5)).toHaveFocus();
      await user.keyboard('{PageUp}');
      expect(dayButton(5)).toHaveFocus();
      await user.keyboard('{PageDown}');
      expect(dayButton(25)).toHaveFocus();
      expect(grid('September 2025')).toBeInTheDocument();
    });

    it('selects the focused day with Enter and Space', async () => {
      const user = userEvent.setup();
      renderSingle({ defaultValue: day(2025, 9, 17) });
      act(() => dayButton(17).focus());
      await user.keyboard('{ArrowRight}{Enter}');
      expect(selectedDays()).toEqual(['18']);
      await user.keyboard('{ArrowDown} ');
      expect(selectedDays()).toEqual(['25']);
    });

    it('selects a range with the keyboard alone', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      renderRange({ onValueChange, defaultMonth: day(2025, 9, 1) });
      act(() => dayButton(10, 'September 2025').focus());
      await user.keyboard('{Enter}{ArrowDown}{ArrowRight}{Enter}');
      expect(selectedDays('September 2025')).toEqual(['10', '11', '12', '13', '14', '15', '16', '17', '18']);
      // Past the header of the second month, the two date fields and Cancel.
      for (let stop = 0; stop < 6; stop++) await user.tab();
      expect(apply()).toHaveFocus();
      await user.keyboard('{Enter}');
      expect(onValueChange).toHaveBeenCalledTimes(1);
    });

    it('leaves modified keys alone', async () => {
      const user = userEvent.setup();
      renderSingle({ defaultValue: day(2025, 9, 17) });
      act(() => dayButton(17).focus());
      await user.keyboard('{Control>}{ArrowRight}{/Control}');
      expect(dayButton(17)).toHaveFocus();
    });
  });

  describe('date fields', () => {
    it('selects the day typed in the field, on Enter or when leaving it', async () => {
      const user = userEvent.setup();
      renderSingle({ size: 'sm', defaultValue: day(2025, 9, 7) });
      const field = screen.getByRole('textbox', { name: 'Date' });
      await user.clear(field);
      await user.type(field, '09/19/2025{Enter}');
      expect(selectedDays()).toEqual(['19']);
      expect(field).toHaveValue('09 / 19 / 2025');

      await user.clear(field);
      await user.type(field, '9.21.2025');
      await user.tab();
      expect(selectedDays()).toEqual(['21']);
      expect(field).toHaveValue('09 / 21 / 2025');
    });

    it('reads the date in the order of the locale and shows its month', async () => {
      const user = userEvent.setup();
      renderSingle({ size: 'sm', locale: 'en-GB' });
      const field = screen.getByRole('textbox', { name: 'Date' });
      expect(field).toHaveAttribute('placeholder', '10 / 09 / 2025');
      await user.type(field, '03/11/2025{Enter}');
      expect(field).toHaveValue('03 / 11 / 2025');
      expect(selectedDays('November 2025')).toEqual(['3']);
    });

    it('puts back the selected day when the text is not a date it can select', async () => {
      const user = userEvent.setup();
      renderSingle({ size: 'sm', defaultValue: day(2025, 9, 7), max: day(2025, 9, 25) });
      const field = screen.getByRole('textbox', { name: 'Date' });
      for (const text of ['02/31/2025', 'next week', '09/30/2025']) {
        await user.clear(field);
        await user.type(field, `${text}{Enter}`);
        expect(field).toHaveValue('09 / 07 / 2025');
        expect(selectedDays()).toEqual(['7']);
      }
    });

    it('clears the selection when the field is emptied', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      renderSingle({ size: 'sm', defaultValue: day(2025, 9, 7), onValueChange });
      await user.clear(screen.getByRole('textbox', { name: 'Date' }));
      await user.tab();
      expect(within(grid()).queryAllByRole('gridcell', { selected: true })).toHaveLength(0);
      await user.click(apply());
      expect(onValueChange).toHaveBeenCalledWith(null);
    });

    it('does not submit a surrounding form on Enter', async () => {
      const user = userEvent.setup();
      const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
      render(
        <form onSubmit={onSubmit}>
          <DatePicker {...base} size="sm" />
          <button type="submit">Send</button>
        </form>,
      );
      await user.type(screen.getByRole('textbox', { name: 'Date' }), '09/19/2025{Enter}');
      expect(onSubmit).not.toHaveBeenCalled();
      expect(selectedDays()).toEqual(['19']);
    });

    it('sets either end of a range from its field', async () => {
      const user = userEvent.setup();
      renderRange({ defaultValue: { start: day(2025, 8, 7), end: day(2025, 8, 12) } });
      const start = screen.getByRole('textbox', { name: 'Start date' });
      const end = screen.getByRole('textbox', { name: 'End date' });

      await user.clear(end);
      await user.type(end, '08/15/2025{Enter}');
      expect(selectedDays('August 2025')).toHaveLength(9);

      await user.clear(start);
      await user.type(start, '08/10/2025{Enter}');
      expect(selectedDays('August 2025')).toEqual(['10', '11', '12', '13', '14', '15']);

      // A start after the end swaps the two.
      await user.clear(start);
      await user.type(start, '08/20/2025{Enter}');
      expect(start).toHaveValue('08 / 15 / 2025');
      expect(end).toHaveValue('08 / 20 / 2025');

      await user.clear(end);
      await user.tab();
      expect(selectedDays('August 2025')).toEqual(['15']);
      expect(apply()).toBeDisabled();

      await user.clear(start);
      await user.tab();
      expect(within(grid('August 2025')).queryAllByRole('gridcell', { selected: true })).toHaveLength(0);
      expect(apply()).toBeEnabled();
    });
  });

  describe('forms', () => {
    const submitted = (form: HTMLFormElement) => [...new FormData(form).entries()];

    it('submits the applied day as YYYY-MM-DD', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <form>
          <DatePicker {...base} name="departure" defaultValue={day(2025, 9, 7)} />
        </form>,
      );
      const form = container.querySelector('form') as HTMLFormElement;
      expect(submitted(form)).toEqual([['departure', '2025-09-07']]);
      // A pending selection is not the value yet.
      await user.click(dayButton(19));
      expect(submitted(form)).toEqual([['departure', '2025-09-07']]);
      await user.click(apply());
      expect(submitted(form)).toEqual([['departure', '2025-09-19']]);
    });

    it('submits the two ends of a range under their names', () => {
      const { container } = render(
        <form>
          <DatePicker
            {...base}
            mode="range"
            startName="from"
            endName="to"
            defaultValue={{ start: day(2025, 8, 7), end: day(2025, 9, 12) }}
          />
        </form>,
      );
      expect(submitted(container.querySelector('form') as HTMLFormElement)).toEqual([
        ['from', '2025-08-07'],
        ['to', '2025-09-12'],
      ]);
    });

    it('submits an empty value when there is none', () => {
      const { container } = render(
        <form>
          <DatePicker {...base} name="departure" />
        </form>,
      );
      expect(submitted(container.querySelector('form') as HTMLFormElement)).toEqual([['departure', '']]);
    });

    it('keeps the form invalid until a required value is applied', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <form>
          <DatePicker {...base} name="departure" required />
        </form>,
      );
      const form = container.querySelector('form') as HTMLFormElement;
      expect(form.checkValidity()).toBe(false);
      await user.click(dayButton(19));
      expect(form.checkValidity()).toBe(false);
      await user.click(apply());
      expect(form.checkValidity()).toBe(true);
    });

    it('requires a range without names too', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <form>
          <DatePicker {...base} mode="range" required />
        </form>,
      );
      const form = container.querySelector('form') as HTMLFormElement;
      expect(form.checkValidity()).toBe(false);
      await user.click(dayButton(7, 'September 2025'));
      await user.click(dayButton(9, 'September 2025'));
      await user.click(apply());
      expect(form.checkValidity()).toBe(true);
    });

    it('keeps the form control away from the keyboard and from assistive technology', async () => {
      const user = userEvent.setup();
      const { container } = render(<DatePicker {...base} name="departure" />);
      const control = container.querySelector('input[name="departure"]') as HTMLInputElement;
      expect(control).toHaveAttribute('aria-hidden', 'true');
      expect(control).toHaveAttribute('tabindex', '-1');
      expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
      await user.tab();
      expect(control).not.toHaveFocus();
    });

    it('goes back to the default value when the form is reset', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <form>
          <DatePicker {...base} name="departure" defaultValue={day(2025, 9, 7)} />
          <button type="reset">Reset</button>
        </form>,
      );
      const form = container.querySelector('form') as HTMLFormElement;
      await user.click(dayButton(19));
      await user.click(apply());
      await user.click(dayButton(25));
      expect(submitted(form)).toEqual([['departure', '2025-09-19']]);

      await user.click(screen.getByRole('button', { name: 'Reset' }));
      expect(selectedDays()).toEqual(['7']);
      expect(submitted(form)).toEqual([['departure', '2025-09-07']]);
    });

    it('does not submit the form with its own buttons', async () => {
      const user = userEvent.setup();
      const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
      render(
        <form onSubmit={onSubmit}>
          <DatePicker {...base} />
        </form>,
      );
      await user.click(dayButton(19));
      await user.click(apply());
      await user.click(cancel());
      await user.click(screen.getByRole('button', { name: 'Next month' }));
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe('accessibility', () => {
    const props: DatePickerProps[] = [
      { ...base, defaultValue: day(2025, 9, 17), 'aria-label': 'Departure' },
      { ...base, size: 'sm', defaultValue: day(2025, 9, 17), name: 'departure', 'aria-label': 'Departure' },
      { ...base, min: day(2025, 9, 5), max: day(2025, 9, 25), 'aria-label': 'Departure' },
      {
        ...base,
        mode: 'range',
        'aria-label': 'Period',
        defaultMonth: day(2025, 8, 1),
        defaultValue: { start: day(2025, 8, 7), end: day(2025, 8, 12) },
        startName: 'from',
        endName: 'to',
        shortcuts: [
          { label: 'First week', value: { start: day(2025, 8, 1), end: day(2025, 8, 7) } },
          { label: 'Selected', value: { start: day(2025, 8, 7), end: day(2025, 8, 12) } },
        ],
      },
    ];

    it.each(props.map((entry, index) => [index, entry] as const))(
      'has no accessibility violations (case %i)',
      async (_, entry) => {
        const { container } = render(<DatePicker {...entry} />);
        await expectNoA11yViolations(container);
      },
    );

    it('exposes a grid of rows, column headers and cells', () => {
      renderSingle({ defaultValue: day(2025, 9, 17) });
      const rows = within(grid()).getAllByRole('row');
      expect(within(rows[0] as HTMLElement).getAllByRole('columnheader')).toHaveLength(7);
      for (const row of rows.slice(1)) expect(within(row).getAllByRole('gridcell')).toHaveLength(7);
      expect(within(grid()).getByRole('gridcell', { selected: true })).toHaveTextContent('17');
    });

    it('does not fire a change when focus only moves', () => {
      const onValueChange = vi.fn();
      renderSingle({ onValueChange });
      fireEvent.keyDown(dayButton(10), { key: 'ArrowRight' });
      expect(onValueChange).not.toHaveBeenCalled();
      expect(within(grid()).queryAllByRole('gridcell', { selected: true })).toHaveLength(0);
    });
  });
});
