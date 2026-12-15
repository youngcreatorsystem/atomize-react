# Logo

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-logo)

The full logo: mark and wordmark side by side.

## When and how

- Use the full logo wherever there is room for it: headers, sign-in screens, emails.
- It is composed of Logomark and Logotype; variant picks the mark. Figma draws the logo with the default mark.
- Give it a label naming the brand unless a visible name sits next to it.

## Import

```tsx
import { Logo, Logomark, Logotype } from '@youngcreatorsystem/atomize-react';
```

Also exported: `logomarkVariants`.

Types: `LogoProps`, `LogomarkProps`, `LogomarkVariant`, `LogotypeProps`.

## Props

### Logo

The full logo: mark and wordmark side by side.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` |  | Accessible name, e.g. the brand. Without it the logo is decorative. |
| `size` | `string \| number` |  | Height; the width follows. A number is treated as px. Defaults to the 192px Figma draws. |
| `variant` | `"default" \| "placeholder" \| "naked" \| "plus" \| "custom"` | `default` | Variant of the mark. Figma draws the logo with `default`. |

### Logomark

The brand symbol on its own.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` |  | Accessible name, e.g. the brand. Without it the mark is decorative. |
| `size` | `string \| number` |  | Height and width. A number is treated as px. Defaults to the 192px Figma draws. |
| `variant` | `"default" \| "placeholder" \| "naked" \| "plus" \| "custom"` | `default` | Figma "type". `default`, `plus` and `custom` sit on a tile (neutral, brand colour, or the colour in the `--az-logomark-color` custom property); `naked` is the glyph alone; `placeholder` stands in until a brand mark exists. |

### Logotype

The brand name as a wordmark.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` |  | Accessible name, e.g. the brand. Without it the wordmark is decorative. |
| `size` | `string \| number` |  | Height; the width follows. A number is treated as px. Defaults to the 192px Figma draws. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-logo--playground)
- [Marks](https://atomize-react-explorer.vercel.app/?path=atoms-logo--marks): The same wordmark with each mark.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-logo--sizes)

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Logo/Logo.stories.tsx
