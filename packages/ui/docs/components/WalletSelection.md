# WalletSelection

Organism · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=organisms-walletselection)

One wallet to connect with: its mark and name in a row that is a button. What pressing it does is written at the end while the row is hovered, focused or pressed.

## When and how

- Stack one row per wallet in a "Connect wallet" dialog or panel. The row fills the width of its container; Figma draws it 360px wide.
- Pass wallet for a mark of the kit, or lead for a mark of your own. The name is the children.
- The action text ("Connect") is always part of the accessible name, so the button reads "MetaMask Connect" even while the text is not shown. Change it with action, or pass null to remove it.
- It is a native button: onClick, disabled and the other button attributes work as usual.

## Import

```tsx
import {  } from '@youngcreatorsystem/atomize-react';
```

## Props

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=organisms-walletselection--playground): Every prop, editable from the Controls panel. The row is put in a 360px column, as Figma draws it.
- [States](https://atomize-react-explorer.vercel.app/?path=organisms-walletselection--states): Figma State=default and State=hover: hovering the row tints it, strengthens the name and shows the action. Keyboard focus and pressing show the action too; Figma draws neither, nor a disabled row.
- [Wallets](https://atomize-react-explorer.vercel.app/?path=organisms-walletselection--wallets): A row for each wallet of the kit, stacked as in a connect dialog.
- [Custom mark and action](https://atomize-react-explorer.vercel.app/?path=organisms-walletselection--custom-mark-and-action): A mark of your own in lead, another action text, and a row without an action.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/WalletSelection/WalletSelection.stories.tsx
