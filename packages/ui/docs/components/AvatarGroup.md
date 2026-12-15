# AvatarGroup

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-avatargroup)

A row of overlapping avatars for the people behind something, in five sizes. When there are more people than avatars shown, a "+N" button closes the row.

## When and how

- Use it where the people matter less than their number: the members of a project, the viewers of a file, the participants of a thread. Pass Avatar elements as children; the group sets their size, so leave size off the avatars.
- Each avatar overlaps the one before it. Keep the row short with max: the avatars left out are counted by the "+N" button. When only the first few people are loaded, pass total and the button counts up to it.
- The "+N" button is a real button. Give it something to do through moreProps (onClick to open the full list) and an aria-label that says what the number counts, such as "5 more members".
- Name the group with aria-label or aria-labelledby when the context does not already say whose avatars these are; it then becomes a group for assistive technology. Give each avatar an alt, unless the names are listed next to the group.
- Figma draws no "+N" button in the xs group: at that size the surplus is not shown, so do not rely on it there.

## Import

```tsx
import { AvatarGroup } from '@youngcreatorsystem/atomize-react';
```

Also exported: `avatarGroupSizes`.

Types: `AvatarGroupProps`, `AvatarGroupSize`.

## Props

### AvatarGroup

A row of overlapping avatars for the people behind something, in five sizes. When there are more people than avatars shown, a "+N" button closes the row.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The avatars, in order: each one overlaps the one before it. Pass `Avatar` elements as direct children; the group sets their `size`. |
| `max` | `number` |  | The most avatars to draw. The ones left out are counted by the "+N" button. Without it every avatar is drawn. |
| `moreProps` | `Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">` |  | Attributes for the "+N" button: `onClick` to reveal the rest, an `aria-label` that says what the number counts, `aria-expanded`… |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `md` | Diameter of the avatars, how much they overlap and the size of the "+N" button: xs 20px, sm 32px, md 40px, lg 48px, xl 56px. |
| `total` | `number` |  | How many people the group stands for, when that is more than the avatars passed (a long list of which only the first few are loaded). The "+N" button counts up to it. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-avatargroup--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-avatargroup--sizes): The five sizes side by side. The avatars follow the group: 20, 32, 40, 48 and 56px. The "+N" button matches them from sm up.
- [Overflow](https://atomize-react-explorer.vercel.app/?path=molecules-avatargroup--overflow): max caps the avatars drawn and the button counts the rest; total counts people that were never passed as avatars. Without a surplus there is no button.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/AvatarGroup/AvatarGroup.stories.tsx
