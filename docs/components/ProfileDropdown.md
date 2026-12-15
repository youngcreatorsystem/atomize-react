# ProfileDropdown

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-profiledropdown)

The trigger of a profile menu: a picture, a name with an optional secondary text such as a wallet address, and a chevron.

## When and how

- Put it in a top bar or a sidebar for the signed-in profile or the connected wallet, and pass it to Menu.Trigger to open the account menu.
- It is one button: the round chevron badge is decoration, not a second control. Pass icon to change it, or null to remove it.
- The name is the children; secondaryText follows it in a lower emphasis. Long texts are cut with an ellipsis when the trigger runs out of room, the secondary text first.
- Figma draws one look and no states: the trigger has the kit focus ring and no hover or open look of its own.

## Import

```tsx
import {  } from '@youngcreatorsystem/atomize-react';
```

## Props

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-profiledropdown--playground): Every prop, editable from the Controls panel.
- [Content](https://atomize-react-explorer.vercel.app/?path=molecules-profiledropdown--content): The Figma booleans: Left (the picture), Secondary_text and Right (the chevron badge).
- [Custom lead](https://atomize-react-explorer.vercel.app/?path=molecules-profiledropdown--custom-lead): An Avatar with initials or a wallet mark in place of the picture, sized by the trigger.
- [As a menu trigger](https://atomize-react-explorer.vercel.app/?path=molecules-profiledropdown--as-a-menu-trigger): Passed to Menu.Trigger: press it, or focus it and press Enter, Space or Arrow Down.
- [In a narrow container](https://atomize-react-explorer.vercel.app/?path=molecules-profiledropdown--in-a-narrow-container): Never wider than its container: the secondary text is cut first, then the name.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/ProfileDropdown/ProfileDropdown.stories.tsx
