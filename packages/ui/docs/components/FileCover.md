# FileCover

Organism · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=organisms-filecover)

The cover of a design file, the thumbnail shown in the file browser: the name of the project, its stage, the people on it and the brand mark.

## When and how

- Use it as the thumbnail of a project or of one of its pages, in a list of files or at the top of a project page. Variant 1 presents the project, variant 2 one page of it.
- status, avatars and logo are slots. The defaults are the "Experimental" ProjectStatus and the placeholder Logomark, as in Figma; pass an AvatarGroup of size xl as avatars, your own Logomark as logo (80px on variant 1, 192px on variant 2), or null to leave one out.
- The texts are real text, not a picture: they are read in order and can be selected. The cover has no role of its own; when it stands for a link to the file, wrap it in the link and name the link.
- Figma draws it 1728×960. It is that wide at most; in a narrower container the whole cover scales down like a thumbnail, keeping every proportion, so its texts are small in a small cover. Long names wrap inside the cover and are clipped at its edge.

## Import

```tsx
import { FileCover } from '@youngcreatorsystem/atomize-react';
```

Also exported: `fileCoverVariants`.

Types: `FileCoverProps`, `FileCoverVariant`.

## Props

### FileCover

The cover of a design file — the thumbnail shown in the file browser — with the name of the project, its stage, the people on it and the brand mark. Figma draws it 1728×960; in a narrower container the whole cover scales down.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `avatars` | `ReactNode` |  | The people working on the file: pass an `AvatarGroup` of size `xl`, as Figma draws. Nothing is drawn without it. |
| `logo` | `ReactNode` |  | The mark of the brand. Defaults to the placeholder `Logomark`, 80px on variant `1` and 192px on variant `2`; pass your own at that size, or `null` to leave it out. |
| `pageName` | `ReactNode` | `Homepage` | The name of the page the file holds: the 176px title of variant `2`. Defaults to "Homepage", as in Figma. Variant `1` has no such line. |
| `projectName` | `ReactNode` | `Project name` | The name of the project. The 176px title of variant `1`; the line above the title of variant `2`. Defaults to "Project name", as in Figma. |
| `status` | `ReactNode` | `defaultStatus` | The stage of the project (Figma "Show_project_status"). Defaults to `<ProjectStatus status="experimental" />`; pass another `ProjectStatus`, or `null` to leave it out. |
| `variant` | `"1" \| "2"` | `1` | The layout of the cover (Figma "Type"). `1` centres the project name between a row with the status and the people and a row with the website and the logo. `2` is for one page of a project: the logo at the top, the project name over the name of the page, the status and the people at the bottom. |
| `website` | `ReactNode` | `atomizedesign.com` | The address in the pill at the bottom of variant `1`. Defaults to "atomizedesign.com", as in Figma; pass `null` to leave the pill out. Variant `2` has no such pill. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=organisms-filecover--playground): Every prop, editable from the Controls panel.
- [Status](https://atomize-react-explorer.vercel.app/?path=organisms-filecover--status): The status slot takes any ProjectStatus, or null to leave it out.
- [Own content](https://atomize-react-explorer.vercel.app/?path=organisms-filecover--own-content): A real project: its name, its page, its website and its mark.
- [In a narrow container](https://atomize-react-explorer.vercel.app/?path=organisms-filecover--in-a-narrow-container): Never wider than what it is put in: below 1728px the cover scales down as a whole, which is how it is used as a thumbnail.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/FileCover/FileCover.stories.tsx
