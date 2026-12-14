import { useState, type CSSProperties, type ReactNode } from 'react';
import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { IconCopy, IconEdit, IconInfo, IconSearch, IconSettings, IconShare } from '../../icons';
import { Button } from '../Button';
import { IconButton } from '../IconButton';
import { Link } from '../Link';
import {
  Tooltip,
  TooltipProvider,
  tooltipAligns,
  tooltipSides,
  type TooltipAlign,
  type TooltipProps,
  type TooltipSide,
} from './Tooltip';

/** Stand-in for the Figma "Video" preview, which is not a component yet. */
const preview =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 144"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f4b"/><stop offset="1" stop-color="#14161c"/></linearGradient></defs><rect width="256" height="144" fill="url(#g)"/><circle cx="128" cy="72" r="22" fill="#fff" fill-opacity=".16"/><path d="M121 60v24l20-12z" fill="#fff"/></svg>',
  );

const media = (
  <img
    src={preview}
    alt="Preview of the feature"
    style={{ display: 'block', inlineSize: '100%', blockSize: 'auto', borderRadius: 'var(--az-radius-md)' }}
  />
);

/** Room around a trigger, so that an open tooltip does not cover the next example. */
function Stage({ children, room = '9rem' }: { children: ReactNode; room?: CSSProperties['padding'] }) {
  return (
    <div style={{ display: 'grid', placeItems: 'center', inlineSize: '100%', padding: room }}>{children}</div>
  );
}

const helpButton = (
  <IconButton variant="tertiary" size="sm" aria-label="About this field">
    <IconInfo />
  </IconButton>
);

/** The Figma variant each placement corresponds to: Figma names the edge that holds the pointer. */
const figmaDirection: Record<TooltipSide, Partial<Record<TooltipAlign, string>>> = {
  top: { start: 'botom_left', center: 'bottom_center', end: 'botom_right' },
  bottom: { start: 'top_left', center: 'top_center', end: 'top_right' },
  left: { center: 'right_center' },
  right: { center: 'left_center' },
};

const sideNotes: Record<TooltipSide, string> = {
  top: 'Above the trigger, the default. Figma: Direction bottom_center, botom_left and botom_right.',
  bottom: 'Under the trigger. Figma: Direction top_center, top_left and top_right.',
  left: 'Before the trigger. Figma: Direction right_center.',
  right: 'After the trigger. Figma: Direction left_center.',
};

const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

/** One side with every alignment Figma draws for it, kept open. */
function SideSheet({ side }: { side: TooltipSide }) {
  const aligns = tooltipAligns.filter((align) => figmaDirection[side][align]);
  return (
    <Stack>
      {aligns.map((align) => (
        <Labeled key={align} label={`align="${align}" · Figma ${figmaDirection[side][align]}`}>
          <Stage room={side === 'top' || side === 'bottom' ? '7rem 10rem' : '4rem 19rem'}>
            <Tooltip
              open
              side={side}
              align={align}
              title="General information"
              description="Something you might like to know."
              icon={<IconInfo />}
            >
              {helpButton}
            </Tooltip>
          </Stage>
        </Labeled>
      ))}
    </Stack>
  );
}

const sideStories: Story<TooltipProps>[] = tooltipSides.map((side) => ({
  name: title(side),
  description: sideNotes[side],
  layout: 'padded',
  controls: false,
  render: () => <SideSheet side={side} />,
}));

/** A toolbar whose tooltips share one provider: after the first, the others open at once. */
function Toolbar() {
  const actions = [
    { label: 'Search', icon: <IconSearch /> },
    { label: 'Copy link', icon: <IconCopy /> },
    { label: 'Share', icon: <IconShare /> },
    { label: 'Edit', icon: <IconEdit /> },
    { label: 'Settings', icon: <IconSettings /> },
  ];
  return (
    <TooltipProvider delayDuration={700} skipDelayDuration={300}>
      <Row style={{ gap: 'var(--az-space-md)' }}>
        {actions.map((action) => (
          <Tooltip key={action.label} title={action.label}>
            <IconButton variant="tertiary" size="sm" aria-label={action.label}>
              {action.icon}
            </IconButton>
          </Tooltip>
        ))}
      </Row>
    </TooltipProvider>
  );
}

/** The owner decides when the tooltip shows; hover and focus only report. */
function Controlled() {
  const [open, setOpen] = useState(true);
  return (
    <Stage room="6rem 10rem">
      <Row>
        <Tooltip
          open={open}
          onOpenChange={setOpen}
          title="Saved to your library"
          description="Press Escape to hide."
        >
          <Button variant="secondary">Target</Button>
        </Tooltip>
        <Button variant="quaternary" onClick={() => setOpen((value) => !value)}>
          {open ? 'Hide' : 'Show'} the tooltip
        </Button>
      </Row>
    </Stage>
  );
}

export default defineStories<TooltipProps>({
  title: 'Tooltip',
  level: 'molecules',
  component: Tooltip,
  description:
    'A short description that appears next to an element while it is hovered or focused: a title with optional icon, description and illustration, and a pointer towards the element.',
  usage: [
    'Wrap the element the tip is about. It must be focusable and forward its ref and props, as Button, IconButton and Link do: the tooltip opens after the pointer rests on it for 700ms or as soon as it takes keyboard focus, and closes on leave, blur, Escape, press and scroll.',
    'The tooltip describes its trigger (aria-describedby); it does not name it. An icon-only trigger still needs its own aria-label.',
    'Keep it to text. A tooltip cannot be focused, so nothing in it can be operated: the buttons Figma draws under the text need a component that opens on press and moves focus inside, which is not this one.',
    'side and align place it; it flips and shifts by itself to stay in the viewport. Figma names its variants after the edge that holds the pointer, so Direction top_center is side="bottom".',
    'Tooltips work on their own. Put a TooltipProvider around the app (or a toolbar) to share the timing: after one tooltip has been shown, the next ones open without waiting.',
    'Do not put essential information in a tooltip: touch users do not get one.',
  ],
  figma: { page: 'Tooltip', components: ['Tooltip'] },
  args: {
    children: (
      <Button variant="secondary" rightIcon={<IconInfo />}>
        Hover or focus me
      </Button>
    ),
    title: 'General information',
    description: 'Something you might like to know.',
    icon: 'info',
    side: 'top',
    align: 'center',
    sideOffset: 0,
    delayDuration: 700,
    disableHoverableContent: false,
    defaultOpen: true,
  },
  controls: {
    title: { type: 'text', description: 'The tip itself, in a few words.' },
    description: { type: 'text' },
    icon: { type: 'icon' },
    side: { type: 'radio', options: tooltipSides },
    align: { type: 'radio', options: tooltipAligns },
    sideOffset: { type: 'number', min: 0, max: 24, step: 1 },
    delayDuration: { type: 'number', min: 0, max: 2000, step: 100 },
    disableHoverableContent: { type: 'boolean' },
  },
  stories: [
    {
      name: 'Playground',
      description:
        'Every prop, editable from the Controls panel. It starts open; afterwards it follows hover and focus.',
    },
    ...sideStories,
    {
      name: 'Content',
      description:
        'Only the title is required. A short one hugs its text; longer content wraps at 280px, the width Figma draws.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Title only">
            <Stage room="4rem 10rem 1rem">
              <Tooltip open title="Copy link">
                <IconButton variant="tertiary" size="sm" aria-label="Copy link">
                  <IconCopy />
                </IconButton>
              </Tooltip>
            </Stage>
          </Labeled>
          <Labeled label="Title and description">
            <Stage room="6rem 10rem 1rem">
              <Tooltip open title="General information" description="Something you might like to know.">
                {helpButton}
              </Tooltip>
            </Stage>
          </Labeled>
          <Labeled label="With icon">
            <Stage room="9rem 10rem 1rem">
              <Tooltip
                open
                title="General information"
                description="Something you might like to know."
                icon={<IconInfo />}
              >
                {helpButton}
              </Tooltip>
            </Stage>
          </Labeled>
          <Labeled label="With icon and illustration">
            <Stage room="19rem 10rem 1rem">
              <Tooltip
                open
                title="General information"
                description="Something you might like to know."
                icon={<IconInfo />}
                media={media}
              >
                {helpButton}
              </Tooltip>
            </Stage>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Triggers',
      description:
        'Any focusable component that forwards its ref. Hover them, or reach them with Tab: focus opens the tooltip at once.',
      controls: false,
      render: () => (
        <Stage room="5rem 2rem">
          <Row>
            <Tooltip title="Creates a copy in your drafts">
              <Button variant="secondary">Duplicate</Button>
            </Tooltip>
            <Tooltip title="Share" description="Anyone with the link can view.">
              <IconButton variant="tertiary" aria-label="Share">
                <IconShare />
              </IconButton>
            </Tooltip>
            <Tooltip title="Opens the pricing page" side="bottom">
              <Link href="#pricing">See pricing</Link>
            </Tooltip>
          </Row>
        </Stage>
      ),
    },
    {
      name: 'Provider',
      description:
        'One TooltipProvider around a toolbar: the first tooltip waits 700ms, the ones reached within 300ms of leaving it open at once.',
      controls: false,
      render: () => (
        <Stage room="5rem 2rem">
          <Toolbar />
        </Stage>
      ),
    },
    {
      name: 'Controlled',
      description: 'open and onOpenChange hand the state to the owner.',
      layout: 'padded',
      controls: false,
      render: () => <Controlled />,
    },
  ],
});
