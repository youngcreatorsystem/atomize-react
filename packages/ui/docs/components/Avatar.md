# Avatar

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-avatar)

Represents a person or an entity with a picture, initials or an icon, in six sizes, with an optional corner icon and status.

## When and how

- The content decides the type: pass src for a picture, children for initials, nothing for the user icon. Pass src and children together, so the initials show while the picture loads and if it fails.
- Next to a visible name the avatar is decorative: leave alt out. On its own (a stack of members, a profile button) give it alt, the name of who it represents.
- The corner icon and the status are slots: pass an icon such as IconVerificationTick, and a Status. Give them a label when they carry meaning nothing else conveys.
- Use one or two characters of text; xxs fits a single one.

## Import

```tsx
import { Avatar } from '@youngcreatorsystem/atomize-react';
```

Also exported: `avatarSizes`.

Types: `AvatarProps`, `AvatarSize`.

## Props

### Avatar

Represents a person or an entity with a picture, initials or an icon, in six sizes, with optional corner icon and status. The picture falls back to the initials or the icon while it loads and when it fails.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `alt` | `string` | `` | Accessible name: who the avatar represents. Leave it out when the name is already visible next to the avatar, which is then decorative. |
| `children` | `ReactNode` |  | Text shown when there is no picture, typically one or two initials (Figma Type "text"). Without it the avatar shows the user icon (Type "icon"). |
| `icon` | `ReactNode` |  | Icon over the top end corner, e.g. `<IconVerificationTick />` (Figma "Icon" and "Select_icon"). Sized by the avatar. Not drawn at `xxs`, where Figma has none. |
| `size` | `"xxs" \| "xs" \| "sm" \| "md" \| "lg" \| "xl"` | `md` | Diameter, with the type scale of the text and the size of the icons that follow it. |
| `src` | `string` |  | URL of the picture (Figma Type "image"). Until it has loaded, and if it fails, the avatar shows `children` when given, otherwise the user icon. |
| `status` | `ReactNode` |  | Content of the bottom end corner, e.g. a `Status` dot (Figma "Status"). The avatar places it and reserves the box Figma draws for it. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-avatar--playground): Every prop, editable from the Controls panel.
- [Image](https://atomize-react-explorer.vercel.app/?path=atoms-avatar--image): A picture, cropped to the circle. Pass src.
- [Text](https://atomize-react-explorer.vercel.app/?path=atoms-avatar--text): Initials on the brand gradient. Pass children.
- [Icon](https://atomize-react-explorer.vercel.app/?path=atoms-avatar--icon): The user icon, when there is neither a picture nor initials.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-avatar--sizes): xxs 20px, xs 24px, sm 32px, md 40px, lg 48px, xl 56px. Text style, icons and status follow.
- [Icon and status](https://atomize-react-explorer.vercel.app/?path=atoms-avatar--icon-and-status): The icon overlaps the top end corner (not drawn at xxs); the status sits inside the bottom end corner.
- [Image fallback](https://atomize-react-explorer.vercel.app/?path=atoms-avatar--image-fallback): While the picture loads, and when it fails, the avatar shows the initials if given, otherwise the user icon.
- [Accessible name](https://atomize-react-explorer.vercel.app/?path=atoms-avatar--accessible-name): Decorative next to a visible name (no alt); named with alt when the avatar is all there is.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Avatar/Avatar.stories.tsx
