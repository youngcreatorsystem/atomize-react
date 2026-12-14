import { useState } from 'react';
import { defineStories, Labeled, Stack, type Story } from '@atomize/story';
import { IconAlert, IconInfo, IconTick } from '../../icons';
import { Button } from '../Button';
import { Link } from '../Link';
import { Alert, alertTones, type AlertProps, type AlertTone } from './Alert';

const toneNotes: Record<AlertTone, string> = {
  default: 'A neutral message in the brand colour. Announced politely.',
  info: 'Background information that does not ask for anything. Announced politely.',
  success: 'Confirms that something went well. Announced politely.',
  warning: 'Something needs attention before going on. Announced at once.',
  danger: 'Something failed or is about to be lost. Announced at once.',
};

/** The copy Figma uses for each tone. */
const toneCopy: Record<AlertTone, { title: string; description: string; action: string }> = {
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
    action: 'Share this',
  },
  warning: {
    title: 'Action needed to continue',
    description: 'Looks like you have exceeded your limit.',
    action: 'Upgrade',
  },
  danger: {
    title: 'Uh oh! Something went wrong',
    description: 'We apologize for the inconvenience you experienced.',
    action: 'Continue',
  },
};

const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

/** The width Figma draws the alert at; in a page it fills its container. */
const column = { inlineSize: '100%', maxInlineSize: 400 } as const;
const fill = { inlineSize: '100%' } as const;

/** The last button of the row takes the tone of the alert where Figma draws one. */
function ToneAction({ tone }: { tone: AlertTone }) {
  const label = toneCopy[tone].action;
  return tone === 'success' || tone === 'danger' ? (
    <Button variant="primary-light" tone={tone} size="sm">
      {label}
    </Button>
  ) : (
    <Button variant="primary-light" size="sm">
      {label}
    </Button>
  );
}

/** The complete alert of the Figma sheet for one tone. */
function FullAlert({ tone, onClose = () => {} }: { tone: AlertTone; onClose?: () => void }) {
  return (
    <Alert
      tone={tone}
      title={toneCopy[tone].title}
      description={toneCopy[tone].description}
      icon={<IconInfo />}
      onClose={onClose}
      leftActions={
        <>
          <Button variant="tertiary" size="sm">
            Retry
          </Button>
          <Link href="#details" variant="secondary" size="sm">
            Link
          </Link>
        </>
      }
      rightActions={
        <>
          <Button variant="secondary" size="sm">
            Learn more
          </Button>
          <ToneAction tone={tone} />
        </>
      }
      style={fill}
    />
  );
}

/** Closing removes the alert; the button under it brings it back. */
function Dismissible() {
  const [open, setOpen] = useState(true);
  return (
    <Stack style={column}>
      {open ? (
        <Alert
          tone="success"
          title="Changes saved"
          description="Your profile is up to date."
          icon={<IconTick />}
          onClose={() => setOpen(false)}
          style={fill}
        />
      ) : (
        <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>
          Show the alert again
        </Button>
      )}
    </Stack>
  );
}

const toneStories: Story<AlertProps>[] = alertTones.map((tone) => ({
  name: title(tone),
  description: toneNotes[tone],
  layout: 'padded',
  controls: false,
  render: () => (
    <Stack style={column}>
      <Labeled label="With every part">
        <FullAlert tone={tone} />
      </Labeled>
      <Labeled label="Message only">
        <Alert
          tone={tone}
          title={toneCopy[tone].title}
          description={toneCopy[tone].description}
          icon={<IconInfo />}
          style={fill}
        />
      </Labeled>
    </Stack>
  ),
}));

export default defineStories<AlertProps>({
  title: 'Alert',
  level: 'molecules',
  component: Alert,
  description:
    'A message that stays in the page until it is dealt with: a title with optional icon, description, actions and close button, in five tones.',
  usage: [
    'Use it for something the user has to read or act on in the place where it happens: a failed save, a limit reached, a result. For a short aside without actions use InfoNote; for feedback that goes away by itself use Toast.',
    'The alert is a live region. Warning and danger have role="alert" and interrupt the screen reader when they are rendered; default, info and success have role="status" and wait their turn. Render it when the event happens, not hidden in advance.',
    'Icon, description, actions and close button are slots: what you do not pass is not drawn. Figma uses the Info icon for every tone; pick one that matches the message.',
    'Actions are real Button and Link components in size sm: tertiary button and secondary link at the start, secondary and primary-light buttons at the end. Give the last one tone="success" or tone="danger" in the alerts of that tone.',
    'onClose adds the close button. The alert does not hide itself: remove it from the page in the handler, and move focus somewhere sensible if the alert held it.',
  ],
  figma: { page: 'Alerts', components: ['Alert'] },
  args: {
    title: 'General information',
    description: 'Something you might like to know.',
    tone: 'default',
    icon: 'info',
    closeLabel: 'Close',
    onClose: () => {},
    style: column,
  },
  controls: {
    tone: { type: 'select', options: alertTones },
    title: { type: 'text', description: 'The message in a few words.' },
    description: { type: 'text' },
    icon: { type: 'icon' },
    closeLabel: { type: 'text', description: 'Accessible name of the close button.' },
  },
  stories: [
    {
      name: 'Playground',
      description: 'Every prop, editable from the Controls panel. Actions are content: see the tone stories.',
    },
    ...toneStories,
    {
      name: 'Content',
      description: 'Each part is optional. Without an icon the title keeps clear of the close button.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack style={column}>
          <Labeled label="Title only">
            <Alert title="Your trial ends in 3 days" style={fill} />
          </Labeled>
          <Labeled label="Title and close button">
            <Alert title="Your trial ends in 3 days" onClose={() => {}} style={fill} />
          </Labeled>
          <Labeled label="Icon and description">
            <Alert
              tone="warning"
              title="Storage almost full"
              description="You have used 90% of the space included in your plan."
              icon={<IconAlert />}
              style={fill}
            />
          </Labeled>
          <Labeled label="Start actions only">
            <Alert
              tone="danger"
              title="We could not save your changes"
              description="Check your connection and try again."
              icon={<IconAlert />}
              onClose={() => {}}
              leftActions={
                <Button variant="tertiary" size="sm">
                  Retry
                </Button>
              }
              style={fill}
            />
          </Labeled>
          <Labeled label="End actions only">
            <Alert
              tone="success"
              title="Invitation sent"
              description="We will let you know when they accept."
              icon={<IconTick />}
              rightActions={
                <>
                  <Button variant="secondary" size="sm">
                    Undo
                  </Button>
                  <Button variant="primary-light" tone="success" size="sm">
                    Invite another
                  </Button>
                </>
              }
              style={fill}
            />
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Dismissible',
      description: 'onClose adds the close button; the owner decides what closing means.',
      layout: 'padded',
      controls: false,
      render: () => <Dismissible />,
    },
    {
      name: 'Widths',
      description:
        'The alert fills its container. In a narrow one the text wraps and the two groups of actions stack.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="280px">
            <div style={{ inlineSize: '100%', maxInlineSize: 280 }}>
              <FullAlert tone="danger" />
            </div>
          </Labeled>
          <Labeled label="640px">
            <div style={{ inlineSize: '100%', maxInlineSize: 640 }}>
              <FullAlert tone="info" />
            </div>
          </Labeled>
        </Stack>
      ),
    },
  ],
});
