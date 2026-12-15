# ProjectStatus

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-projectstatus)

Shows the stage a project is in — in progress, completed, deprecated or experimental — as a large pill with a coloured indicator and a label.

## When and how

- Use it on a project cover or header, once per project, to say where the project stands. For the state of a person, a row or a service use Status or Tag instead.
- It is a static display: it is not a button and it does not announce changes. The label carries the meaning, the coloured indicator only reinforces it.
- Each status has a default English label taken from Figma. Pass children to translate or reword it; keep it short, the label stays on one line and is truncated when there is no room.

## Import

```tsx
import { ProjectStatus } from '@youngcreatorsystem/atomize-react';
```

Also exported: `projectStatusLabels`, `projectStatuses`.

Types: `ProjectStatusProps`, `ProjectStatusValue`.

## Props

### ProjectStatus

Shows the stage a project is in — in progress, completed, deprecated or experimental — as a large pill with a coloured indicator and a label. It is a static display, not a control and not a live region.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | Label shown next to the indicator. Defaults to the Figma label of the status ("In Progress", "Completed", "Deprecated", "Experimental"); pass your own to translate or reword it. The label is what assistive technology reads: the coloured indicator is decorative. |
| `status` | `"in-progress" \| "completed" \| "deprecated" \| "experimental"` | `in-progress` | Stage of the project (Figma "status"). Picks the colour of the indicator: warning for `in-progress`, success for `completed`, danger for `deprecated`, a multicolour gradient for `experimental`. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-projectstatus--playground): Every prop, editable from the Controls panel.
- [All statuses](https://atomize-react-explorer.vercel.app/?path=atoms-projectstatus--all-statuses): The four statuses side by side. The pill hugs its label.
- [Custom label](https://atomize-react-explorer.vercel.app/?path=atoms-projectstatus--custom-label): children replace the default label, for translations or a different wording.
- [Truncation](https://atomize-react-explorer.vercel.app/?path=atoms-projectstatus--truncation): In a container narrower than the label, the pill shrinks and the label is cut with an ellipsis.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/ProjectStatus/ProjectStatus.stories.tsx
