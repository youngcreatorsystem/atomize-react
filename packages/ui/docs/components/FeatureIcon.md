# FeatureIcon

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-featureicon)

An icon in a decorated square, to mark a feature, a section or the subject of a message. Seven levels of emphasis and five sizes.

## When and how

- Use it as the visual anchor of a card, an alert, a modal header or an empty state. It is not interactive: for an action use IconButton.
- Pass the icon as children. The container sets its size and colour, so do not size the icon yourself.
- It is decorative by default, because the text next to it says the same thing. When it stands alone, give the icon a label: <IconLock label="Private" />.

## Import

```tsx
import { FeatureIcon } from '@youngcreatorsystem/atomize-react';
```

Also exported: `featureIconSizes`, `featureIconVariants`.

Types: `FeatureIconProps`, `FeatureIconSize`, `FeatureIconVariant`.

## Props

### FeatureIcon

An icon in a decorated square, to mark a feature, a section or the subject of a message. Seven levels of emphasis and five sizes; it is not interactive.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The icon; pass an `Icon*` component, sized and coloured by the container. It is decorative unless the icon is given a `label`. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `md` | Side of the square, with the radius and the icon size that follow it. |
| `variant` | `"primary" \| "primary-light" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "primary-flat"` | `primary` | Visual emphasis of the container and colour of the icon (Figma "Type"). |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-featureicon--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-featureicon--sizes): xs 32px, sm 40px, md 48px, lg 56px, xl 64px. Radius and icon size (20, 22, 28, 32, 36px) follow.
- [All variants](https://atomize-react-explorer.vercel.app/?path=atoms-featureicon--all-variants): The seven variants side by side, in every size.
- [With a label](https://atomize-react-explorer.vercel.app/?path=atoms-featureicon--with-a-label): On its own the icon needs a name: pass label to the icon.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/FeatureIcon/FeatureIcon.stories.tsx
