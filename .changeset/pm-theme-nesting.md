---
'@youngcreatorsystem/atomize-react': patch
---

Piccoli Mondi: an element with the brand but without a theme of its own (a nested `ThemeProvider` with `data-az-theme={undefined}`) now follows the theme of its ancestor. Before, it took the light-theme field and chip fill and the light brand colours inside a dark page.
