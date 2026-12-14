# Changesets

Every change to what the published package does needs a changeset:

```bash
pnpm changeset
```

Pick the bump (patch for fixes, minor for new components or props, major for breaking changes) and describe the change for someone reading the changelog. Changesets pile up on `main`; running the **Release** workflow turns them into a version, a changelog entry and a published package.
