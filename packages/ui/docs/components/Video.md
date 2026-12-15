# Video

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-video)

A video behind its poster, with the kit's play button. Once it starts, the browser's own controls take over.

## When and how

- Always set a poster: it is what people see before they press play. Without one the frame shows a neutral gradient.
- Give every video with speech a captions track (<track kind="captions">) as a child, and name the video with aria-label when the page around it does not.
- autoPlay only works together with muted, and it is ignored for people who ask for reduced motion: they get the poster and the play button.
- The frame is 16:9 and shrinks with its container; size sets the largest width, the radius and the play button.

## Import

```tsx
import { Video } from '@youngcreatorsystem/atomize-react';
```

Also exported: `videoSizes`.

Types: `VideoProps`, `VideoSize`.

## Props

### Video

A video behind its poster, with the kit's play button. Until it starts only the button is shown; once it plays the browser's own controls take over. The ref and every native attribute go to the `<video>`; `className` and `style` go to the frame around it.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `autoPlay` | `boolean` | `false` | Start playing as soon as the video is ready. Ignored when the user asks for reduced motion: the poster and the play button are shown instead. Browsers only allow it together with `muted`. |
| `children` | `ReactNode` |  | The media: `<source>` elements, and a `<track kind="captions">` for every video with speech. A single file can go in `src` instead. |
| `className` | `string` |  | Class of the root element, the frame around the `<video>`. |
| `onPlayingChange` | `((playing: boolean) => void)` |  | Called when playback starts or stops, whoever caused it: the play button, the browser's controls, the end of the video or the `playing` prop. |
| `playing` | `boolean` |  | Controlled playback: `true` plays, `false` pauses. Pair it with `onPlayingChange`. Leave it out to let the video manage itself. |
| `playLabel` | `string` | `Play video` | Accessible name of the play button. |
| `size` | `"sm" \| "md"` | `md` | Largest width, corner radius and size of the play button: `sm` is 256px wide, `md` 640px. The video is 16:9 and shrinks with its container. |
| `style` | `CSSProperties` |  | Inline style of the root element. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-video--playground): Every prop, editable from the Controls panel.
- [Without poster](https://atomize-react-explorer.vercel.app/?path=molecules-video--without-poster): No poster and nothing loaded yet: the frame shows Figma's placeholder gradient.
- [Autoplay](https://atomize-react-explorer.vercel.app/?path=molecules-video--autoplay): Muted and looping, it starts on its own and shows the browser controls. With reduced motion it waits behind the poster.
- [Controlled](https://atomize-react-explorer.vercel.app/?path=molecules-video--controlled): playing and onPlayingChange keep the video in step with other controls of the page.
- [Responsive](https://atomize-react-explorer.vercel.app/?path=molecules-video--responsive): In a column narrower than its size the video shrinks and keeps its 16:9 ratio.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Video/Video.stories.tsx
