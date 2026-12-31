# @youngcreatorsystem/atomize-react

## 0.3.2

### Patch Changes

- ef2abd8: `asChild` works from a Server Component wherever the element sits in the page. React sends part of a server-rendered page in separate chunks, and the kit did not recognise a child that arrived that way: `<Button asChild><a href="…">` came out as a `<button>` with the link inside, followed by a hydration error. Fixed in `Button`, `IconButton`, `Link`, `ListItem`, `TopNav.Item`, `SidebarNav.Item`, `MobileNav.Item` and `Sidebar.Item`.
  
  `Input` and `FloatingInput` recognise a `Button` passed to `button` by a Server Component, and give it the variant and size of the field, as they do in a Client Component.

## 0.3.1

### Patch Changes

- 18842f1: Piccoli Mondi: an element with the brand but without a theme of its own (a nested `ThemeProvider` with `data-az-theme={undefined}`) now follows the theme of its ancestor. Before, it took the light-theme field and chip fill and the light brand colours inside a dark page.

## 0.3.0

### Minor Changes

- 7c1cbda: Piccoli Mondi is the default brand. Breaking for the look: a page without `data-az-brand` is now black and white on Suisse Int'l, no longer violet on Open Sauce. `brand="atomize"` brings the old look back.
  
  - Brands written in code (`tokens/brands/*.css`) next to the Figma ones; the build adds them to the `brand` axis.
  - `accent` axis: `nero` (default) and the eleven Piccoli Mondi colours, through `--az-accent`, `--az-accent-hover`, `--az-accent-soft` and `--az-text-on-accent`.
  - Radius by role: `--az-radius-control-*`, `--az-radius-field-*`, `--az-radius-container-*`. Buttons and chips ask for the control radius.
  - Motion tokens (`--az-motion-*`) and motion everywhere: overlays enter and leave, press scale on buttons and chips, error messages drop in, the toggle thumb moves with a spring. Reduced motion turns all of it off.
  - Fields: value in full ink at rest, autofill keeps the kit colours, focus is an ink border with a soft halo, errors have a coral border and an alert icon, error with focus has a coral halo, read-only has its own look. Input, FloatingInput, Select and DigitInput agree.
  - Chip `size="lg"`: the 44px answer pill of a form. Selected chips take the accent.
  - Hints read at text weight (400); the error message stays at 500.

## 0.2.0

### Minor Changes

- f7d7dbd: Ready to be used from other projects.
  
  - React Server Components: every component module carries `'use client'`, so the kit works in the Next.js App Router. `themeAttributes`, `defaultTheme`, the token values and the icons carry no directive and stay usable in a Server Component.
  - A reference for AI coding agents ships in the package: `llms.txt` (setup, rules, index) and `docs/` (one page per component with its props, the icon names, the tokens), generated from the stories and the TSDoc.
  - The built package is also on the `dist` branch of the repository, tagged `v<version>`: `pnpm add github:youngcreatorsystem/atomize-react#dist` installs it with no registry and no token.

## 0.1.1

### Patch Changes

- 3652a09: The type declarations no longer import a stylesheet: `dist/index.d.ts` carried `import './styles/index.css'`, a file the package does not ship, which failed a type check with `skipLibCheck` off.

## 0.1.0

### Minor Changes

- 451f898: Atoms, first block: `IconButton`, `Link`, `Tag`, `Chip`, `Avatar`, `FeatureIcon`, `Status`, `Indicator`, `Divider`, `Scroller`, `ProjectStatus`, the brand marks `Logo`, `Logomark`, `Logotype`, and the Web3 marks `Token`, `Network`, `Wallet`.
  
  `Button`: hover and pressed states no longer lose the label colour on variants that keep their resting colour, `primary-light` gains its hover shadow, and buttons with and without icons now align in inline flow.
- 6aff778: Atoms, second block: `Checkbox`, `Radio` with `RadioGroup`, `Toggle`, `InputLabel`, `HintLabel`, `Input`, `Textarea`, `FloatingInput`, `FloatingTextarea`, `DigitInput`, `PaymentMethod`, `QRCode` (encodes a real value, in the square and round styles of the kit) and `Pepemoji` (32 stickers, each loaded on first use, with `preloadPepemoji`).
  
  Mobile chrome atoms: `KeyboardKey`, `NavIndicator`, `StatusBar`, `ModalDragger`, `ModalOverlay`.
  
  Fixes in generated artwork: the outline of the Token, Network and Wallet marks was drawn at a fraction of its opacity (the alpha of a colour variable was applied twice), and the `PieChart` and `XCom` icons had their cut-outs filled in.
- 840d294: `DatePicker` organism: a single date in two sizes or a range over two months, with shortcuts, typed dates, limits, locales and form submission.
- 79f9d28: Feedback molecules: `Tooltip`, `Alert`, `InfoNote`, `Toast` with `Toaster` and `useToast`. Overlays share a stacking order through the `--az-layer-*` custom properties.
- 9881466: Foundations: design tokens generated from the Atomize PRO 3.0 Figma variables (five theme axes: theme, brand, accent, radius, typeface), `ThemeProvider`, 175 icons and the `Button` component.
- a3137ac: `ListItem` takes `variant="menu"`: the tighter, rounded rows Figma draws inside a Dropmenu, for a panel of links or actions of your own. `Menu` and `Select` now use it for their items instead of restyling the row.
- 3c21523: Mobile type scale on a subtree: `data-az-scale="mobile"` pins the kit's mobile text sizes whatever the window measures. `MobileDevice` sets it on its screen, so a phone mocked up on a desktop page shows the sizes a phone would.
- 6a269e0: `Modal` organism with `Modal.Header`, `Modal.Title`, `Modal.Description`, `Modal.Body`, `Modal.Actions`, `Modal.Trigger` and `Modal.Close`.
- 526433e: Molecules: `ListItem`, `Menu`, `Select`, `TableCell`.
- 01199c0: Molecules, first block: `TopNav`, `SidebarNav`, `MobileNav`; `AvatarGroup`, `ButtonGroup`, `IconButtonGroup`, `NetworkGroup`, `WalletGroup`, `TokenWithNetwork`, `TokenWithIcon`, `TokenPair`; `CheckboxField`, `RadioField`, `ToggleField`, `TextField`, `TextareaField`, `FloatingTextField`, `OtpField`.
- f7db1a0: Device organisms: `Keyboard`, `MobileDevice`, `BrowserWindow`, `MobileBrowserWindow`, `FileCover`.
- b5174f0: `Video`, `PlanFeature`, `PriceCard`, `DashboardInfo` and `Chart`.
- 2e549c5: `ProfileDropdown` and `WalletSelection`. `Avatar` can be sized by its parent through `--az-avatar-size`; the lead slot of `ListItem` and `TableCell` now sizes an avatar like any other mark.
- d9bdff0: `Sidebar` (with `Sidebar.Section`, `Sidebar.Item`, `Sidebar.Action`, `Sidebar.Theme` and `useSidebar`) and `Table` (with `Table.Head`, `Table.Body` and `Table.Row`). Inside a `Table`, a `TableCell` takes its `size` from the table and is a header in `Table.Head`.
- cfc306e: Molecules: `Switcher`, `Tabs`, `Pagination`.
- 40c2341: `ToastCard` and `MenuPanel`: the look of a toast and the panel of a menu on their own, in the flow of the page. `ToastCard` is not announced and does not close by itself; `MenuPanel` has no menu role or keyboard behaviour and holds `ListItem` rows with `variant="menu"`. For a picture of the components in documentation or on a marketing page, or for a panel you open and place yourself.
