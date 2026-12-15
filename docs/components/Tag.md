# Tag

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-tag)

A static label that classifies or qualifies the content next to it. Nine variants and three sizes, with optional icons, image, avatar and secondary text.

## When and how

- Use a tag to label, categorise or show a status. It is not interactive: for something the user switches on and off, or removes, use Chip.
- Pick the variant by meaning: info, success, warning and danger carry a status, the other five are levels of emphasis. Do not rely on colour alone, the text has to say it.
- Pass an avatar to turn the tag into a pill that represents a person or an entity. That shape exists in sm and md only.
- disabled only dims the tag. Nothing is announced to assistive technology, so make the reason clear in the surrounding content.

## Import

```tsx
import { Tag } from '@youngcreatorsystem/atomize-react';
```

Also exported: `tagAvatarSizes`, `tagSizes`, `tagVariants`.

Types: `TagAvatarSize`, `TagProps`, `TagSize`, `TagVariant`.

## Props

### Tag

A static label that classifies or qualifies the content next to it. Nine variants and three sizes, with optional icons, image, avatar and secondary text.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `avatar` | `ReactNode` |  | Avatar shown at the start (Figma "Tag_special"). The tag becomes a pill and sizes the avatar; pass an `Avatar` or an `<img>`. Takes the place of `leftIcon` and `imageSrc`, and needs `size` `sm` or `md`. |
| `children` | `ReactNode` |  | Primary label. |
| `disabled` | `boolean` | `false` | Paints the tag as unavailable. A tag is a static label, so this is visual only: the reason must also be clear from the text around it. |
| `imageSrc` | `string` |  | URL of a small round image shown before the label (logo, flag…). |
| `leftIcon` | `ReactNode` |  | Icon before the label. Sized by the tag; pass an `Icon*` component. |
| `rightIcon` | `ReactNode` |  | Icon after the label. Sized by the tag; pass an `Icon*` component. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the label, e.g. a count. |
| `size` | `"xs" \| "sm" \| "md"` | `md` | Height, paddings, radius and type scale. `xs` is not available with an `avatar`. |
| `variant` | `"info" \| "success" \| "warning" \| "danger" \| "primary" \| "primary-light" \| "secondary" \| "tertiary" \| "neutral"` | `primary` | Colour and emphasis (Figma "Type"): five neutral or brand levels and four semantic tones. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-tag--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-tag--sizes): xs 20px, sm 24px, md 28px. Paddings, radius, icon size and type scale follow.
- [With avatar](https://atomize-react-explorer.vercel.app/?path=atoms-tag--with-avatar): Figma "Tag_special": a pill with an avatar at the start, in sm and md. The tag sizes whatever fills the slot.
- [Disabled](https://atomize-react-explorer.vercel.app/?path=atoms-tag--disabled): Every variant shares one disabled look. It is visual only.
- [Status](https://atomize-react-explorer.vercel.app/?path=atoms-tag--status): The four semantic variants, with an icon that repeats the meaning.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Tag/Tag.stories.tsx
