import { useState, type ReactNode } from 'react';
import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { IconAlert, IconInfo, IconTick } from '../../icons';
import { Button } from '../Button';
import {
  Toast,
  ToastCard,
  Toaster,
  toastTones,
  toastTypes,
  toasterPositions,
  useToast,
  type ToastProps,
  type ToastTone,
  type ToasterPosition,
} from './Toast';

const toneNotes: Record<ToastTone, string> = {
  default: 'A neutral message in the brand colour, on the neutral frame.',
  info: 'Background information. The icon turns blue; the frame stays neutral.',
  success: 'Confirms that something went well. Icon and frame turn green.',
  warning: 'Something needs attention. Icon and frame turn yellow.',
  danger: 'Something failed. Icon and frame turn red.',
};

/** The copy Figma uses for each tone. */
const toneCopy: Record<ToastTone, { title: string; description: string; action: string }> = {
  default: {
    title: 'General information',
    description: 'Something you might like to know.',
    action: 'Accept',
  },
  info: {
    title: 'General information',
    description: 'Something you might like to know.',
    action: 'View details',
  },
  success: {
    title: 'Congratulations 🎉',
    description: 'You have successfully completed the task.',
    action: 'Share',
  },
  warning: {
    title: 'Action needed to continue',
    description: 'Looks like you have exceeded your limit.',
    action: 'Upgrade',
  },
  danger: {
    title: 'Uh oh! Something went wrong',
    description: 'We apologize for the inconvenience you experienced.',
    action: 'Retry',
  },
};

const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1).replace('-', ' ');

/** The two buttons Figma draws: a secondary and a tertiary, size sm. */
const actionsFor = (tone: ToastTone) => (
  <>
    <Toast.Action altText={`${toneCopy[tone].action} from the notifications page`}>
      <Button variant="secondary" size="sm">
        {toneCopy[tone].action}
      </Button>
    </Toast.Action>
    <Toast.Action altText="Learn more in the help centre">
      <Button variant="tertiary" size="sm">
        Learn more
      </Button>
    </Toast.Action>
  </>
);

/**
 * A Toaster laid out in the page instead of over it, whose toasts never time
 * out: it shows toasts side by side with their captions. Not how an app uses it.
 */
function Sheet({ label, children }: { label: string; children: ReactNode }) {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  return (
    <div ref={setHost} style={{ inlineSize: '100%', maxInlineSize: 592 }}>
      {host ? (
        <Toaster
          container={host}
          duration={Infinity}
          viewportLabel={`${label} ({hotkey})`}
          style={{ position: 'static', maxInlineSize: 'none', padding: 0 }}
        >
          {children}
        </Toaster>
      ) : null}
    </div>
  );
}

/** A toast that can be closed and brought back, so that the sheet never ends up empty. */
function Sample(props: ToastProps) {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Toast {...props} open={open} onOpenChange={setOpen} />
      {open ? null : (
        <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>
          Show “{props.title}” again
        </Button>
      )}
    </>
  );
}

const toneStories: Story<ToastProps>[] = toastTones.map((tone) => ({
  name: title(tone),
  description: toneNotes[tone],
  layout: 'padded',
  controls: false,
  render: () => (
    <Stack>
      <Labeled label="With every part">
        <Sheet label={`${title(tone)} toast, complete`}>
          <Sample
            tone={tone}
            title={toneCopy[tone].title}
            secondaryText="• Secondary"
            description={toneCopy[tone].description}
            icon={<IconInfo />}
            actions={actionsFor(tone)}
            supportText="This message will automatically close in 5 seconds."
          />
        </Sheet>
      </Labeled>
      <Labeled label="Message only">
        <Sheet label={`${title(tone)} toast, message only`}>
          <Sample
            tone={tone}
            title={toneCopy[tone].title}
            description={toneCopy[tone].description}
            icon={<IconInfo />}
          />
        </Sheet>
      </Labeled>
    </Stack>
  ),
}));

/** One button per tone; each press stacks a toast in the corner. */
function Triggers() {
  const { toast, dismiss } = useToast();
  return (
    <Row>
      {toastTones.map((tone) => (
        <Button
          key={tone}
          variant="secondary"
          onClick={() =>
            toast({
              tone,
              title: toneCopy[tone].title,
              description: toneCopy[tone].description,
              icon: <IconInfo />,
              actions: actionsFor(tone),
            })
          }
        >
          {title(tone)}
        </Button>
      ))}
      <Button variant="quaternary" onClick={() => dismiss()}>
        Dismiss all
      </Button>
    </Row>
  );
}

/** Shows where each position stacks the toasts. */
function Positions() {
  const [position, setPosition] = useState<ToasterPosition>('bottom-right');
  return (
    <Toaster position={position} viewportLabel="Positioned notifications ({hotkey})">
      <PositionButtons position={position} onChange={setPosition} />
    </Toaster>
  );
}

function PositionButtons({
  position,
  onChange,
}: {
  position: ToasterPosition;
  onChange: (position: ToasterPosition) => void;
}) {
  const { toast } = useToast();
  return (
    <Row>
      {toasterPositions.map((value) => (
        <Button
          key={value}
          variant={value === position ? 'primary-light' : 'secondary'}
          aria-pressed={value === position}
          onClick={() => {
            onChange(value);
            toast({
              id: 'position',
              title: `Toasts stack at ${value.replace('-', ' ')}`,
              icon: <IconInfo />,
            });
          }}
        >
          {title(value)}
        </Button>
      ))}
    </Row>
  );
}

/** One toast that follows a task: the same id updates it in place. */
function Progress() {
  const { toast } = useToast();
  return (
    <Button
      variant="secondary"
      onClick={() => {
        toast({ id: 'upload', title: 'Uploading report.pdf…', icon: <IconInfo />, duration: Infinity });
        window.setTimeout(
          () =>
            toast({
              id: 'upload',
              tone: 'success',
              title: 'Upload complete',
              description: 'report.pdf is in your library.',
              icon: <IconTick />,
            }),
          2000,
        );
      }}
    >
      Upload a file
    </Button>
  );
}

/** A toast rendered as an element and driven by the state of its owner. */
function Declarative() {
  const [open, setOpen] = useState(false);
  return (
    <Toaster viewportLabel="Declarative notifications ({hotkey})">
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Save changes
      </Button>
      <Toast
        tone="success"
        open={open}
        onOpenChange={setOpen}
        title="Changes saved"
        description="Your profile is up to date."
        icon={<IconTick />}
      />
    </Toaster>
  );
}

export default defineStories<ToastProps>({
  title: 'Toast',
  level: 'molecules',
  component: Toast,
  description:
    'Brief feedback that appears over the page and goes away by itself: a title with optional icon, description, actions, close button and support text, in five tones. The Toaster stacks, times and announces the toasts.',
  usage: [
    'Put one Toaster around the app. Anywhere inside, const { toast, dismiss } = useToast() shows a toast from an event handler: toast({ title: "Saved" }) returns its id, dismiss(id) closes it, dismiss() closes all. Showing a toast with the id of an open one updates it in place.',
    'A Toast can also be rendered as an element inside the Toaster, controlled with open and onOpenChange or left to its own state. Both ways end up in the same stack.',
    'Use it to confirm something the user just did or to report something that happened by itself (type="background"). It closes after 5 seconds, so nothing in it may be the only way to do something: for a message that must be dealt with use Alert.',
    'Every toast is read out when it appears, without moving focus. F8 moves focus to the stack, Tab walks through the toasts and their buttons, Escape closes the focused one. The timer stops while the pointer or the focus is on the stack.',
    'Wrap each action in Toast.Action and give it an altText that says how to do the same thing elsewhere: it is read instead of the button, which a screen reader user may not reach in time. The action closes the toast after running.',
    'Icon, texts, actions and close button are slots: what you do not pass is not drawn. Figma uses the Info icon for every tone and writes the bullet of the secondary text in the text itself.',
  ],
  figma: { page: 'Toasts', components: ['Toast'] },
  args: {
    title: 'General information',
    secondaryText: '',
    description: 'Something you might like to know.',
    supportText: 'This message will automatically close in 5 seconds.',
    tone: 'default',
    icon: 'info',
    closable: true,
    closeLabel: 'Close',
    type: 'foreground',
  },
  controls: {
    tone: { type: 'select', options: toastTones },
    title: { type: 'text', description: 'The message in a few words.' },
    secondaryText: { type: 'text' },
    description: { type: 'text' },
    supportText: { type: 'text' },
    icon: { type: 'icon' },
    closable: { type: 'boolean' },
    closeLabel: { type: 'text', description: 'Accessible name of the close button.' },
    type: { type: 'radio', options: toastTypes },
  },
  stories: [
    {
      name: 'Playground',
      description:
        'Every prop, editable from the Controls panel. The toast is laid out in the page and does not time out here; actions are content, see the tone stories.',
      layout: 'padded',
      render: (args) => (
        <Sheet label="Playground toast">
          <Sample {...args} />
        </Sheet>
      ),
    },
    ...toneStories,
    {
      name: 'Content',
      description:
        'Only the title is required. Alone, it is centred on the icon and the buttons; the support text sits under the card.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Sheet label="Content of a toast">
          <Sample title="Link copied" />
          <Sample title="Link copied" icon={<IconTick />} tone="success" closable={false} />
          <Sample title="New comment" secondaryText="• 2 min ago" icon={<IconInfo />} tone="info" />
          <Sample
            tone="warning"
            title="Storage almost full"
            description="You have used 90% of the space included in your plan."
            icon={<IconAlert />}
            actions={
              <Toast.Action altText="Upgrade from the billing page">
                <Button variant="secondary" size="sm">
                  Upgrade
                </Button>
              </Toast.Action>
            }
          />
          <Sample
            tone="danger"
            title="We could not save your changes"
            description="Check your connection and try again."
            icon={<IconAlert />}
            supportText="This message stays until you close it."
          />
        </Sheet>
      ),
    },
    {
      name: 'Narrow',
      description:
        'Below the width Figma draws, the actions wrap under the text; icon and close button stay in the corners.',
      layout: 'padded',
      controls: false,
      render: () => (
        <div style={{ inlineSize: '100%', maxInlineSize: 354 }}>
          <Sheet label="Narrow toast">
            <Sample
              tone="danger"
              title={toneCopy.danger.title}
              description={toneCopy.danger.description}
              icon={<IconInfo />}
              actions={actionsFor('danger')}
              supportText="This message will automatically close in 5 seconds."
            />
          </Sheet>
        </div>
      ),
    },
    {
      name: 'Toaster',
      description:
        'The real thing: useToast shows toasts in the bottom right corner for 5 seconds. Hover or focus them to hold the timer; swipe one to the right, or press Escape on it, to close it.',
      controls: false,
      render: () => (
        <Toaster viewportLabel="Demo notifications ({hotkey})">
          <Triggers />
        </Toaster>
      ),
    },
    {
      name: 'Positions',
      description:
        'position picks the corner or edge. The newest toast is the closest to it, and the swipe that closes a toast points to the nearest edge.',
      controls: false,
      render: () => <Positions />,
    },
    {
      name: 'Updating',
      description:
        'A toast shown with the id of an open one replaces its content: here an upload that stays until it completes.',
      controls: false,
      render: () => (
        <Toaster viewportLabel="Upload notifications ({hotkey})">
          <Progress />
        </Toaster>
      ),
    },
    {
      name: 'Card on its own',
      description:
        'ToastCard is the look of a toast in the flow of the page, outside a Toaster: for a picture of the component in documentation or on a marketing page. It is not announced, has no timer and does not close; onClose only reports the button.',
      layout: 'padded',
      controls: false,
      render: () => (
        <div style={{ maxInlineSize: '24rem' }}>
          <ToastCard
            icon={<IconInfo />}
            title="General information"
            supportText="This toast will close in 5 seconds"
          />
        </div>
      ),
    },
    {
      name: 'Declarative',
      description: 'A Toast element inside the Toaster, controlled with open and onOpenChange.',
      controls: false,
      render: () => <Declarative />,
    },
  ],
});
