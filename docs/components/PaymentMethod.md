# PaymentMethod

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-paymentmethod)

The mark of a payment method on a small card.

## When and how

- Use it in checkouts, payment selectors and footers to show which methods are accepted or selected.
- It is announced with the brand name. When the name is written next to it, pass an empty label so it is not read twice.
- The card is 32px tall and as wide as its mark; the surface, outline and radius follow the theme, the marks keep the colours Figma gives them.

## Import

```tsx
import {  } from '@youngcreatorsystem/atomize-react';
```

## Props

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-paymentmethod--playground)
- [All](https://atomize-react-explorer.vercel.app/?path=atoms-paymentmethod--all): The four methods in the kit, side by side as in a checkout footer.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/PaymentMethod/PaymentMethod.stories.tsx
