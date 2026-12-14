import { useState } from 'react';
import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { Button } from '../Button';
import {
  DatePicker,
  datePickerModes,
  datePickerSizes,
  type DatePickerProps,
  type DatePickerShortcut,
  type DateRange,
} from './DatePicker';

/*
 * Every date here is fixed, "today" included, so the canvases never change
 * from one day to the next. Months are written as on a calendar: 9 is September.
 */
const day = (year: number, month: number, date: number) => new Date(year, month - 1, date);
const today = day(2025, 9, 12);
const august = day(2025, 8, 1);
const september = day(2025, 9, 1);

/** The dates Figma draws: 17 September in Single, 7–12 August in Range. */
const figmaDay = day(2025, 9, 17);
const figmaRange: DateRange = { start: day(2025, 8, 7), end: day(2025, 8, 12) };

/** The list Figma draws, resolved against the fixed "today" above. */
const shortcuts: DatePickerShortcut[] = [
  { label: 'Today', value: { start: today, end: today } },
  { label: 'Last 7 days', value: { start: day(2025, 9, 6), end: today } },
  { label: 'Last 14 days', value: { start: day(2025, 8, 30), end: today } },
  { label: 'Last 30 days', value: { start: day(2025, 8, 14), end: today } },
  { label: 'Last 3 months', value: { start: day(2025, 6, 13), end: today } },
  { label: 'All time', value: null },
];

const fixed = { locale: 'en-US', today } as const;

const text = (value: unknown) => (
  <span style={{ color: 'var(--az-text-med-em)', font: 'var(--az-type-body-1-medium)' }}>
    {String(value)}
  </span>
);
const iso = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

function Controlled() {
  const [value, setValue] = useState<Date | null>(figmaDay);
  return (
    <Stack>
      <DatePicker
        {...fixed}
        size="sm"
        aria-label="Delivery date"
        defaultMonth={september}
        value={value}
        onValueChange={setValue}
      />
      {text(`Applied value: ${value ? iso(value) : 'none'}`)}
      <Row>
        <Button variant="secondary" size="sm" onClick={() => setValue(day(2025, 9, 1))}>
          Set 1 September
        </Button>
        <Button variant="secondary" size="sm" onClick={() => setValue(null)}>
          Clear
        </Button>
      </Row>
    </Stack>
  );
}

function ControlledRange() {
  const [value, setValue] = useState<DateRange | null>(figmaRange);
  const [month, setMonth] = useState(august);
  return (
    <Stack>
      <DatePicker
        {...fixed}
        mode="range"
        aria-label="Reporting period"
        shortcuts={shortcuts}
        month={month}
        onMonthChange={setMonth}
        value={value}
        onValueChange={setValue}
      />
      {text(`Applied value: ${value ? `${iso(value.start)} → ${iso(value.end)}` : 'none'}`)}
      {text(`First month on screen: ${iso(month).slice(0, 7)}`)}
    </Stack>
  );
}

function InForm() {
  const [submitted, setSubmitted] = useState('Nothing submitted yet.');
  return (
    <form
      style={{ display: 'grid', gap: 'var(--az-space-3xl)', justifyItems: 'start' }}
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
      }}
      onReset={() => setSubmitted('Nothing submitted yet.')}
    >
      <DatePicker
        {...fixed}
        size="sm"
        aria-label="Departure"
        name="departure"
        required
        defaultMonth={september}
        defaultValue={figmaDay}
      />
      <Row>
        <Button type="submit">Submit</Button>
        <Button type="reset" variant="secondary">
          Reset
        </Button>
      </Row>
      {text(submitted)}
    </form>
  );
}

export default defineStories<DatePickerProps>({
  title: 'DatePicker',
  level: 'organisms',
  component: DatePicker,
  description:
    'A calendar panel to pick one day or a range of days, with a Cancel / Apply footer. Three layouts: a single date with a large summary, a compact single date with a date field, and a range over two months with date fields and optional shortcuts.',
  usage: [
    'The panel only: Figma draws no field that opens it. Put it in a page, or in a popover or dialog of your own (set role and aria-label on it; every other attribute reaches the root).',
    'Clicking a day changes the pending selection; the value changes when the user presses Apply, and Cancel goes back to it. value / defaultValue / onValueChange are about the applied value; onApply and onCancel tell you when to close a popover.',
    'Days are plain local Dates and their time is ignored. A range is { start, end }, both included; it takes two clicks, in either order, and a third click starts a new one.',
    'Month, weekday and date names come from Intl.DateTimeFormat for the locale prop (the browser language by default), which also gives the order of the date fields and the first day of the week. The strings the picker writes itself are replaced with labels.',
    'Limit what can be picked with min, max and isDateDisabled. Disabled days stay reachable with the arrow keys so that they are announced, but cannot be selected.',
    'Keyboard: arrows move by a day or a week, Home and End go to the ends of the week, PageUp and PageDown change month (with Shift, year), Enter or Space select the focused day.',
    'In a form pass name (startName and endName for a range): the applied value is submitted as YYYY-MM-DD, required is enforced and a reset goes back to defaultValue.',
  ],
  figma: { page: 'Date Picker', components: ['Datepicker'] },
  args: {
    mode: 'single',
    size: 'md',
    dateField: true,
    required: false,
    locale: 'en-US',
    today,
    defaultMonth: september,
    defaultValue: figmaDay,
    'aria-label': 'Date',
  },
  controls: {
    mode: { type: 'radio', options: datePickerModes },
    size: { type: 'radio', options: datePickerSizes, description: 'Only for a single date.' },
    dateField: { type: 'boolean', description: 'Only in size sm.' },
    locale: { type: 'text', description: 'BCP 47 language tag, e.g. it-IT, de-DE, ja-JP.' },
    weekStartsOn: {
      type: 'number',
      min: 0,
      max: 6,
      step: 1,
      description: '0 is Sunday, 1 Monday… 6 Saturday.',
    },
    required: { type: 'boolean' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    {
      name: 'Single',
      description:
        'Figma "Single": the selected day in a large summary, a divider between weekdays and days, 40px days.',
      controls: false,
      render: () => (
        <DatePicker {...fixed} aria-label="Date" defaultMonth={september} defaultValue={figmaDay} />
      ),
    },
    {
      name: 'Single sm',
      description:
        'Figma "Single_sm": 32px days and a date field above the buttons, where the date can be typed.',
      controls: false,
      render: () => (
        <DatePicker {...fixed} size="sm" aria-label="Date" defaultMonth={september} defaultValue={figmaDay} />
      ),
    },
    {
      name: 'Range',
      description:
        'Figma "Range": two months, the range drawn across them, two date fields and the shortcuts. The shortcut equal to the selection is marked as current.',
      layout: 'padded',
      controls: false,
      render: () => (
        <DatePicker
          {...fixed}
          mode="range"
          aria-label="Period"
          shortcuts={shortcuts}
          defaultMonth={august}
          defaultValue={figmaRange}
        />
      ),
    },
    {
      name: 'Range without shortcuts',
      description: 'Figma "Shortcuts" off: leave the shortcuts prop out and the panel hugs the two months.',
      layout: 'padded',
      controls: false,
      render: () => (
        <DatePicker
          {...fixed}
          mode="range"
          aria-label="Period"
          defaultMonth={august}
          defaultValue={figmaRange}
        />
      ),
    },
    {
      name: 'Range shapes',
      description:
        'How a range is drawn: within a week, across week rows (rounded where a row starts and ends), across the two months, half picked and one day long.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Across week rows and months">
            <DatePicker
              {...fixed}
              mode="range"
              aria-label="Across months"
              defaultMonth={august}
              defaultValue={{ start: day(2025, 8, 20), end: day(2025, 9, 12) }}
            />
          </Labeled>
          <Labeled label="One day">
            <DatePicker
              {...fixed}
              mode="range"
              aria-label="One day"
              defaultMonth={august}
              defaultValue={{ start: day(2025, 8, 7), end: day(2025, 8, 7) }}
            />
          </Labeled>
          <Labeled label="Nothing selected">
            <DatePicker {...fixed} mode="range" aria-label="Empty" defaultMonth={august} />
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Without date field',
      description: 'Figma "Date_field" off, in size sm: the footer keeps the two buttons only.',
      controls: false,
      render: () => (
        <DatePicker
          {...fixed}
          size="sm"
          dateField={false}
          aria-label="Date"
          defaultMonth={september}
          defaultValue={figmaDay}
        />
      ),
    },
    {
      name: 'Empty',
      description:
        'No value yet. The summary of size md says so (Figma does not draw this state); the date field shows today as an example of the format.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row align="flex-start">
          <Labeled label="md">
            <DatePicker {...fixed} aria-label="Date, md" defaultMonth={september} />
          </Labeled>
          <Labeled label="sm">
            <DatePicker {...fixed} size="sm" aria-label="Date, sm" defaultMonth={september} />
          </Labeled>
        </Row>
      ),
    },
    {
      name: 'Limits and disabled days',
      description:
        'min and max bound the days and the months that can be reached; isDateDisabled refuses single days, here the weekends. Disabled days look like the days of the neighbouring months.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row align="flex-start">
          <Labeled label="min 5 Sep, max 20 Oct">
            <DatePicker
              {...fixed}
              size="sm"
              aria-label="Bounded date"
              defaultMonth={september}
              defaultValue={figmaDay}
              min={day(2025, 9, 5)}
              max={day(2025, 10, 20)}
            />
          </Labeled>
          <Labeled label="No weekends">
            <DatePicker
              {...fixed}
              size="sm"
              aria-label="Working day"
              defaultMonth={september}
              defaultValue={figmaDay}
              isDateDisabled={(date) => date.getDay() === 0 || date.getDay() === 6}
            />
          </Labeled>
        </Row>
      ),
    },
    {
      name: 'Locales',
      description:
        'Names, numerals, the order of the date field and the first day of the week follow the locale; weekStartsOn overrides the latter. The footer and field names come from labels.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row align="flex-start">
          <Labeled label="it-IT, with labels">
            <DatePicker
              {...fixed}
              locale="it-IT"
              size="sm"
              aria-label="Data"
              defaultMonth={september}
              defaultValue={figmaDay}
              labels={{
                previousMonth: 'Mese precedente',
                nextMonth: 'Mese successivo',
                cancel: 'Annulla',
                apply: 'Applica',
                date: 'Data',
              }}
            />
          </Labeled>
          <Labeled label="de-DE">
            <DatePicker
              {...fixed}
              locale="de-DE"
              aria-label="Datum"
              defaultMonth={september}
              defaultValue={figmaDay}
            />
          </Labeled>
          <Labeled label="ja-JP">
            <DatePicker
              {...fixed}
              locale="ja-JP"
              size="sm"
              aria-label="日付"
              defaultMonth={september}
              defaultValue={figmaDay}
            />
          </Labeled>
          <Labeled label="en-US, weekStartsOn 1">
            <DatePicker
              {...fixed}
              size="sm"
              weekStartsOn={1}
              aria-label="Date, Monday first"
              defaultMonth={september}
              defaultValue={figmaDay}
            />
          </Labeled>
        </Row>
      ),
    },
    {
      name: 'Controlled',
      description:
        'value and onValueChange: the value changes on Apply, and a value set from outside replaces the pending selection.',
      layout: 'padded',
      controls: false,
      render: () => <Controlled />,
    },
    {
      name: 'Controlled range and month',
      description:
        'A controlled range with a controlled month: shortcuts and the keyboard ask for the month through onMonthChange.',
      layout: 'padded',
      controls: false,
      render: () => <ControlledRange />,
    },
    {
      name: 'In a form',
      description:
        'name submits the applied day as YYYY-MM-DD, required blocks the submit until there is one, and a reset goes back to defaultValue.',
      layout: 'padded',
      controls: false,
      render: () => <InForm />,
    },
  ],
});
