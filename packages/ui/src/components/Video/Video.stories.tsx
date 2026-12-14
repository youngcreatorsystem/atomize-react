import { useState } from 'react';
import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { Button } from '../Button';
import { Video, videoSizes, type VideoProps, type VideoSize } from './Video';

/*
 * Stories never load remote media. The poster is an inline SVG and the clip is
 * a three-second, 160×90, silent H.264 gradient (3 KB) generated for this file.
 */
const poster =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6f61ff"/><stop offset="1" stop-color="#0a0c11"/></linearGradient></defs><rect width="640" height="360" fill="url(#g)"/><circle cx="500" cy="90" r="140" fill="#fff" opacity=".08"/><circle cx="120" cy="320" r="180" fill="#fff" opacity=".06"/></svg>',
  );
const clip =
  'data:video/mp4;base64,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';

const sizeNotes: Record<VideoSize, string> = {
  sm: 'Up to 256px wide, 8px radius, a 40px play button. For tooltips, cards and lists.',
  md: 'Up to 640px wide, 16px radius, a 56px play button. For the body of a page.',
};

const sizeStories: Story<VideoProps>[] = videoSizes.map((size) => ({
  name: `Size ${size}`,
  description: sizeNotes[size],
  layout: 'padded',
  controls: false,
  render: () => <Video size={size} poster={poster} src={clip} muted playsInline aria-label="Gradient loop" />,
}));

/** Playback owned by the page: the buttons and the video stay in step. */
function ControlledVideo() {
  const [playing, setPlaying] = useState(false);
  return (
    <Stack>
      <Video
        size="sm"
        poster={poster}
        src={clip}
        muted
        loop
        playsInline
        aria-label="Gradient loop"
        playing={playing}
        onPlayingChange={setPlaying}
      />
      <Row>
        <Button
          variant="secondary"
          size="sm"
          aria-pressed={playing}
          onClick={() => setPlaying((value) => !value)}
        >
          {playing ? 'Pause' : 'Play'}
        </Button>
      </Row>
    </Stack>
  );
}

export default defineStories<VideoProps>({
  title: 'Video',
  level: 'molecules',
  component: Video,
  description:
    "A video behind its poster, with the kit's play button. Once it starts, the browser's own controls take over.",
  usage: [
    'Always set a poster: it is what people see before they press play. Without one the frame shows a neutral gradient.',
    'Give every video with speech a captions track (<track kind="captions">) as a child, and name the video with aria-label when the page around it does not.',
    'autoPlay only works together with muted, and it is ignored for people who ask for reduced motion: they get the poster and the play button.',
    'The frame is 16:9 and shrinks with its container; size sets the largest width, the radius and the play button.',
  ],
  figma: { page: 'Media', components: ['Video'] },
  args: { size: 'md', poster, src: clip, muted: true, playsInline: true, playLabel: 'Play video' },
  controls: {
    size: { type: 'radio', options: videoSizes },
    playLabel: { type: 'text' },
    poster: { type: 'text', description: 'URL of the image shown before playback.' },
    src: { type: 'text', description: 'URL of the video file.' },
    autoPlay: { type: 'boolean' },
    muted: { type: 'boolean', description: 'Native attribute: start without sound.' },
    loop: { type: 'boolean', description: 'Native attribute: start again at the end.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...sizeStories,
    {
      name: 'Without poster',
      description: "No poster and nothing loaded yet: the frame shows Figma's placeholder gradient.",
      layout: 'padded',
      controls: false,
      render: () => (
        <Row align="start">
          {videoSizes.map((size) => (
            <Labeled key={size} label={`Size ${size}`}>
              <div style={{ inlineSize: size === 'sm' ? 256 : 640, maxInlineSize: '100%' }}>
                <Video size={size} preload="none" aria-label="Placeholder" />
              </div>
            </Labeled>
          ))}
        </Row>
      ),
    },
    {
      name: 'Autoplay',
      description:
        'Muted and looping, it starts on its own and shows the browser controls. With reduced motion it waits behind the poster.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Video
          size="sm"
          poster={poster}
          src={clip}
          autoPlay
          muted
          loop
          playsInline
          aria-label="Gradient loop"
        />
      ),
    },
    {
      name: 'Controlled',
      description: 'playing and onPlayingChange keep the video in step with other controls of the page.',
      layout: 'padded',
      controls: false,
      render: () => <ControlledVideo />,
    },
    {
      name: 'Responsive',
      description: 'In a column narrower than its size the video shrinks and keeps its 16:9 ratio.',
      layout: 'padded',
      controls: false,
      render: () => (
        <div style={{ inlineSize: '100%', maxInlineSize: 320 }}>
          <Video size="md" poster={poster} src={clip} muted playsInline aria-label="Gradient loop" />
        </div>
      ),
    },
  ],
});
