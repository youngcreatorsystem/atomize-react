# Divider

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-divider)

A thin line that separates content, horizontal or vertical. It occupies 8px across, so it brings its own spacing, and align moves the line inside it.

## When and how

- Use a divider between groups of related content: sections of a menu, blocks of a card, clusters of a toolbar. Prefer white space when the groups are already clear.
- A horizontal divider fills the width of its container. A vertical one stretches to the height of its flex or grid row; anywhere else, or for a shorter line, give it a block-size.
- align moves the line to one edge of the 8px box, to sit flush against the content on that side: top, center or bottom when horizontal; left, center or right when vertical.
- Set decorative when the line is only visual, for example between items that are already a list. Otherwise it is announced as a separator.

## Import

```tsx
import { Divider } from '@youngcreatorsystem/atomize-react';
```

Also exported: `dividerEnds`, `dividerHorizontalAligns`, `dividerOrientations`, `dividerVerticalAligns`.

Types: `DividerAlign`, `DividerEnds`, `DividerHorizontalAlign`, `DividerOrientation`, `DividerProps`, `DividerVerticalAlign`.

## Props

### Divider

A thin line that separates content, horizontal or vertical. It occupies 8px across, so it brings its own spacing, and `align` moves the line inside it.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"left" \| "right" \| "top" \| "center" \| "bottom"` | `center` | Where the 1px line sits inside the 8px the divider occupies: `top`, `center` or `bottom` when horizontal, `left`, `center` or `right` when vertical (`left` is the start side, so it mirrors in right-to-left layouts). Where the 1px line sits inside the 8px the divider occupies: `left`, `center` or `right`. |
| `decorative` | `boolean` | `false` | Marks the divider as purely visual: it is removed from the accessibility tree. Leave it off when the divider separates two groups of content, so assistive tech announces a separator. |
| `ends` | `"pointed" \| "rounded"` | `pointed` | Shape of the two ends of the line: cut square (`pointed`) or `rounded`. |
| `orientation` | `"horizontal" \| "vertical"` | `horizontal` | Direction of the line. A horizontal divider is as wide as its container; a vertical one stretches to the height of its flex or grid row (give it a `block-size` anywhere else). Direction of the line. A vertical divider stretches to the height of its flex or grid row. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-divider--playground): Every prop, editable from the Controls panel.
- [Horizontal](https://atomize-react-explorer.vercel.app/?path=atoms-divider--horizontal): As wide as its container, 8px tall, with the line in the middle by default.
- [Vertical](https://atomize-react-explorer.vercel.app/?path=atoms-divider--vertical): As tall as the row it is in, 8px wide.
- [Align](https://atomize-react-explorer.vercel.app/?path=atoms-divider--align): The line can sit on either edge of the 8px box or in the middle. The blocks touch the box, so the gap that is left shows the alignment.
- [Ends](https://atomize-react-explorer.vercel.app/?path=atoms-divider--ends): Pointed ends are cut square, rounded ends are capped with a half circle. On a 1px line the difference is half a pixel.
- [Fixed length](https://atomize-react-explorer.vercel.app/?path=atoms-divider--fixed-length): A vertical divider shorter than its row: set block-size and centre it. Figma does this in Pagination, with a 16px line.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Divider/Divider.stories.tsx
