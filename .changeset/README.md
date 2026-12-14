# Changesets

Every pull request that changes what the published package does needs a changeset:

```bash
pnpm changeset
```

Pick the bump (patch for fixes, minor for new components or props, major for breaking changes) and describe the change for someone reading the changelog. Merging to `main` opens a "Version Packages" pull request; merging that one publishes to GitHub Packages.
