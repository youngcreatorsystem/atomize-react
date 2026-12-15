# Using the kit in a project

For the people and the AI agents who build products with the Atomize UI kit. How the kit itself is made is in [CONTRIBUTING.md](../CONTRIBUTING.md).

## Install

```bash
pnpm add github:youngcreatorsystem/atomize-react#dist
```

No registry and no token: the `dist` branch of this repository holds the built package of the latest release. Setup (styles, fonts, `ThemeProvider`, Next.js notes) and one page per component are in the package itself, in `node_modules/@youngcreatorsystem/atomize-react/llms.txt`.

## Stay on the newest release

The kit is a dependency: a project gets a new release when it updates, and its lockfile pins the exact commit in between.

```bash
pnpm update @youngcreatorsystem/atomize-react
```

### Automatically

Put this workflow in the project as `.github/workflows/atomize-update.yml`. Every morning, and whenever you run it by hand, it updates the kit, builds the project, and commits the new lockfile to the default branch only if the build passes. A release that breaks the project leaves it untouched and the run red.

```yaml
name: Update Atomize UI kit

on:
  schedule:
    - cron: '0 5 * * *'
  workflow_dispatch:

permissions:
  contents: write

jobs:
  update:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: pnpm/action-setup@v6
      - uses: actions/setup-node@v7
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm update @youngcreatorsystem/atomize-react
      - name: Build, then commit the update
        run: |
          if git diff --quiet; then
            echo "Already on the newest release."
            exit 0
          fi
          pnpm build
          version=$(node -p "require('./node_modules/@youngcreatorsystem/atomize-react/package.json').version")
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git commit -am "chore: Atomize UI kit $version"
          git push
```

## Tell AI agents about it

Add this to the project's `CLAUDE.md` or `AGENTS.md`, so that "use our UI kit" needs no explanation:

```md
## UI

The interface is built with our UI kit, Atomize (`@youngcreatorsystem/atomize-react`), used as a library.

- Before UI work, run `pnpm update @youngcreatorsystem/atomize-react`, then read `node_modules/@youngcreatorsystem/atomize-react/llms.txt` and the page of each component you use.
- Use the kit's components and tokens as they are. No other UI library, no local restyling, no copies of its source.
- If the kit lacks something, say so and record it; changes are made in the kit (https://github.com/youngcreatorsystem/atomize-react), not here.
```

With Claude Code there is also a skill that does this on its own whenever a prompt mentions the kit: copy [`skills/atomize-ui-kit`](../skills/atomize-ui-kit) into `~/.claude/skills/`.

## Ask for a change

Open an issue on this repository, or use **Feedback** in the [explorer](https://atomize-react-explorer.vercel.app) on the component in question: it opens the issue with the component, story, props, theme and viewport already filled in.
