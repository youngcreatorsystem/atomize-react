---
'@youngcreatorsystem/atomize-react': patch
---

The type declarations no longer import a stylesheet: `dist/index.d.ts` carried `import './styles/index.css'`, a file the package does not ship, which failed a type check with `skipLibCheck` off.
