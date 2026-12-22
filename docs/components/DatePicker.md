# DatePicker

Organism · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=organisms-datepicker)

A calendar panel to pick one day or a range of days, with a Cancel / Apply footer. Three layouts: a single date with a large summary, a compact single date with a date field, and a range over two months with date fields and optional shortcuts.

## When and how

- The panel only: Figma draws no field that opens it. Put it in a page, or in a popover or dialog of your own (set role and aria-label on it; every other attribute reaches the root).
- Clicking a day changes the pending selection; the value changes when the user presses Apply, and Cancel goes back to it. value / defaultValue / onValueChange are about the applied value; onApply and onCancel tell you when to close a popover.
- Days are plain local Dates and their time is ignored. A range is { start, end }, both included; it takes two clicks, in either order, and a third click starts a new one.
- Month, weekday and date names come from Intl.DateTimeFormat for the locale prop (the browser language by default), which also gives the order of the date fields and the first day of the week. The strings the picker writes itself are replaced with labels.
- Limit what can be picked with min, max and isDateDisabled. Disabled days stay reachable with the arrow keys so that they are announced, but cannot be selected.
- Keyboard: arrows move by a day or a week, Home and End go to the ends of the week, PageUp and PageDown change month (with Shift, year), Enter or Space select the focused day.
- In a form pass name (startName and endName for a range): the applied value is submitted as YYYY-MM-DD, required is enforced and a reset goes back to defaultValue.

## Import

```tsx
import { DatePicker } from '@youngcreatorsystem/atomize-react';
```

Also exported: `datePickerDefaultLabels`, `datePickerModes`, `datePickerSizes`.

Types: `DatePickerLabels`, `DatePickerMode`, `DatePickerProps`, `DatePickerRangeProps`, `DatePickerShortcut`, `DatePickerSingleProps`, `DatePickerSize`, `DatePickerWeekday`, `DateRange`.

## Props

### DatePicker

A calendar panel to pick one day or a range of days, with a Cancel / Apply footer. Three layouts, as in Figma: a single date with a large summary, a compact single date with a date field, and a range over two months with date fields and optional shortcuts. Days are plain local `Date`s; every name comes from `Intl.DateTimeFormat`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dateField` | `boolean` | `true` | Shows the date field above the footer buttons, where a date can be typed. Only in size `sm`. |
| `defaultMonth` | `Date` |  | Month shown at first when `month` is not controlled. Defaults to the month of the value, or of today when there is none. |
| `defaultValue` | `Date \| DateRange \| null` |  | Value applied at first when uncontrolled. A form reset goes back to it. Range applied at first when uncontrolled. A form reset goes back to it. |
| `endName` | `string` |  | Name the last day of the applied range is submitted under, as `YYYY-MM-DD`. |
| `isDateDisabled` | `((date: Date) => boolean)` |  | Return `true` for a day that cannot be selected, e.g. weekends or booked days. |
| `labels` | `Partial<DatePickerLabels>` |  | Replaces the strings the picker writes itself (buttons, field names). Missing keys keep the English default. |
| `locale` | `string` |  | BCP 47 language tag for month and weekday names, numerals, the order of the date fields and the first day of the week, e.g. `it-IT`. Defaults to the language of the browser. |
| `max` | `Date` |  | Latest day that can be selected. Later months cannot be reached. |
| `min` | `Date` |  | Earliest day that can be selected. Earlier months cannot be reached. |
| `mode` | `"single" \| "range"` | `single` | What is selected: one day (`single`) or two days and everything between them (`range`). `range` picks two days and everything between them, over two months (Figma "Range"). |
| `month` | `Date` |  | The month on screen (the first of the two in `range` mode), as any day of it. Pair it with `onMonthChange`; leave it out to let the picker keep it. |
| `name` | `string` |  | Name the applied day is submitted under, as `YYYY-MM-DD` (empty when there is none). |
| `onApply` | `((value: Date \| null) => void) \| ((value: DateRange \| null) => void)` |  | Called with the selection every time the user presses Apply, changed or not. |
| `onCancel` | `(() => void)` |  | Called when the user presses Cancel, after the pending selection went back to the value. |
| `onMonthChange` | `((month: Date) => void)` |  | Called with the first day of the new month when the user moves the calendar. |
| `onValueChange` | `((value: Date \| null) => void) \| ((value: DateRange \| null) => void)` |  | Called with the new value when the user applies a different selection. Called with the new range when the user applies a different selection. |
| `required` | `boolean` | `false` | A value must be applied before the surrounding form can be submitted. |
| `shortcuts` | `readonly DatePickerShortcut[]` |  | Ready-made ranges listed beside the calendar (Figma "Shortcuts"). The one equal to the pending selection is marked as current. Leave it out to hide the list. |
| `size` | `"sm" \| "md"` | `md` | `md` shows the selected day in a large summary above the calendar (Figma "Single"); `sm` is the compact calendar with a date field in the footer (Figma "Single_sm"). Only for a single date. |
| `startName` | `string` |  | Name the first day of the applied range is submitted under, as `YYYY-MM-DD`. |
| `today` | `Date` |  | The day exposed as today (`aria-current="date"`) and used for the first month when there is no value. Defaults to the day the picker was mounted. |
| `value` | `Date \| DateRange \| null` |  | The applied value. Pass it together with `onValueChange` to control the picker; `null` is "no date". Days are local calendar days: the time is ignored. The applied range. Pass it together with `onValueChange` to control the picker; `null` is "no range". Days are local calendar days: the time is ignored. |
| `weekStartsOn` | `0 \| 5 \| 6 \| 3 \| 2 \| 4 \| 1` |  | First column of the week: 0 is Sunday, 1 Monday… 6 Saturday. Defaults to the first day of the week of `locale` where the browser knows it, Sunday otherwise. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=organisms-datepicker--playground): Every prop, editable from the Controls panel.
- [Single](https://atomize-react-explorer.vercel.app/?path=organisms-datepicker--single): Figma "Single": the selected day in a large summary, a divider between weekdays and days, 40px days.
- [Single sm](https://atomize-react-explorer.vercel.app/?path=organisms-datepicker--single-sm): Figma "Single_sm": 32px days and a date field above the buttons, where the date can be typed.
- [Range](https://atomize-react-explorer.vercel.app/?path=organisms-datepicker--range): Figma "Range": two months, the range drawn across them, two date fields and the shortcuts. The shortcut equal to the selection is marked as current.
- [Range without shortcuts](https://atomize-react-explorer.vercel.app/?path=organisms-datepicker--range-without-shortcuts): Figma "Shortcuts" off: leave the shortcuts prop out and the panel hugs the two months.
- [Range shapes](https://atomize-react-explorer.vercel.app/?path=organisms-datepicker--range-shapes): How a range is drawn: within a week, across week rows (rounded where a row starts and ends), across the two months, half picked and one day long.
- [Without date field](https://atomize-react-explorer.vercel.app/?path=organisms-datepicker--without-date-field): Figma "Date_field" off, in size sm: the footer keeps the two buttons only.
- [Empty](https://atomize-react-explorer.vercel.app/?path=organisms-datepicker--empty): No value yet. The summary of size md says so (Figma does not draw this state); the date field shows today as an example of the format.
- [Limits and disabled days](https://atomize-react-explorer.vercel.app/?path=organisms-datepicker--limits-and-disabled-days): min and max bound the days and the months that can be reached; isDateDisabled refuses single days, here the weekends. Disabled days look like the days of the neighbouring months.
- [Locales](https://atomize-react-explorer.vercel.app/?path=organisms-datepicker--locales): Names, numerals, the order of the date field and the first day of the week follow the locale; weekStartsOn overrides the latter. The footer and field names come from labels.
- [Controlled](https://atomize-react-explorer.vercel.app/?path=organisms-datepicker--controlled): value and onValueChange: the value changes on Apply, and a value set from outside replaces the pending selection.
- [Controlled range and month](https://atomize-react-explorer.vercel.app/?path=organisms-datepicker--controlled-range-and-month): A controlled range with a controlled month: shortcuts and the keyboard ask for the month through onMonthChange.
- [In a form](https://atomize-react-explorer.vercel.app/?path=organisms-datepicker--in-a-form): name submits the applied day as YYYY-MM-DD, required blocks the submit until there is one, and a reset goes back to defaultValue.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/DatePicker/DatePicker.stories.tsx
