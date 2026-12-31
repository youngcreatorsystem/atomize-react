---
'@youngcreatorsystem/atomize-react': patch
---

`asChild` works from a Server Component wherever the element sits in the page. React sends part of a server-rendered page in separate chunks, and the kit did not recognise a child that arrived that way: `<Button asChild><a href="…">` came out as a `<button>` with the link inside, followed by a hydration error. Fixed in `Button`, `IconButton`, `Link`, `ListItem`, `TopNav.Item`, `SidebarNav.Item`, `MobileNav.Item` and `Sidebar.Item`.

`Input` and `FloatingInput` recognise a `Button` passed to `button` by a Server Component, and give it the variant and size of the field, as they do in a Client Component.
