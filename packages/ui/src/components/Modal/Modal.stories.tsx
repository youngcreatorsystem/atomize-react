import { useState, type CSSProperties, type ReactNode } from 'react';
import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { IconArrowRight, IconBin, IconLock, IconStar, IconUsers, IconWallet } from '../../icons';
import { Button } from '../Button';
import { Link } from '../Link';
import {
  Modal,
  modalActionsVariants,
  modalHeaderSpacings,
  modalLayouts,
  modalSizes,
  modalTitleSizes,
  type ModalActionsVariant,
  type ModalContentProps,
  type ModalLayout,
  type ModalProps,
  type ModalSize,
} from './Modal';

/*
 * Every story shows the control that opens the modal: the Docs page renders
 * all the stories together, and a modal that started open would cover them.
 */

const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1).replace(/-/g, ' ');

const paragraph: CSSProperties = { margin: 0 };

const termsLink = (
  <Link href="#terms" variant="secondary" size="md" rightIcon={<IconArrowRight />}>
    Read the terms
  </Link>
);

/** The actions Figma draws in the modal: two buttons side by side, with a note. */
const defaultActions = (
  <Modal.Actions
    description="You can change this later."
    link={
      <Link href="#settings" variant="secondary" size="sm" rightIcon={<IconArrowRight />}>
        Settings
      </Link>
    }
  >
    <Modal.Close asChild>
      <Button variant="secondary">Learn more</Button>
    </Modal.Close>
    <Modal.Close asChild>
      <Button>Accept</Button>
    </Modal.Close>
  </Modal.Actions>
);

/** The modal as Figma draws it: header with icon, title, description and link, a body and two actions. */
function Example({
  trigger,
  children,
  ...content
}: Omit<ModalContentProps, 'children'> & { trigger: string; children?: ReactNode }) {
  return (
    <Modal>
      <Modal.Trigger asChild>
        <Button variant="secondary">{trigger}</Button>
      </Modal.Trigger>
      <Modal.Content {...content}>
        {children ?? (
          <>
            <Modal.Header icon={<IconStar />}>
              <Modal.Title>Medium Heading</Modal.Title>
              <Modal.Description link={termsLink}>A short description goes here.</Modal.Description>
            </Modal.Header>
            <Modal.Body>Modal body</Modal.Body>
            {defaultActions}
          </>
        )}
      </Modal.Content>
    </Modal>
  );
}

const sizeNotes: Record<ModalSize, string> = {
  compact:
    'The default. 20px radius, Elevation/e4, 20px of padding in the body. The header is compact: a 48px icon, Title 2 for the title, a small back button.',
  large:
    '24px radius, Elevation/e5, 24px of padding in the body. The header is large: 72px above the content, a 64px icon, Heading 1 for the title, a medium back button.',
};

const sizeStories: Story<ModalProps>[] = modalSizes.map((size) => ({
  name: title(size),
  description: sizeNotes[size],
  controls: false,
  render: () => <Example trigger={`Open the ${size} modal`} size={size} />,
}));

const layoutNotes: Record<ModalLayout, string> = {
  auto: 'The default: a sheet below 768px, a panel from there up. Resize the viewport to see it switch.',
  desktop: 'Always the panel, 480px wide, in the middle of the viewport.',
  mobile:
    'Always the sheet: as wide as the viewport, attached to its bottom edge, 28px radius on the top corners, with the dragger in the header.',
};

const actionsNotes: Record<ModalActionsVariant, string> = {
  'vertical-ctas': 'Figma "Vertical_CTAs", the default: side by side, sharing the width. Main action last.',
  'horizontal-ctas': 'Figma "Horizontal_CTAs": stacked, each as wide as the modal. Main action first.',
  'cta-group':
    'Figma "CTA_group": every button at its own width, quieter actions at the start and the main ones at the end.',
};

function ActionsExample({ variant }: { variant: ModalActionsVariant }) {
  const note = { description: 'A short description goes here.' };
  return (
    <Example trigger={title(variant)}>
      <Modal.Header>
        <Modal.Title>{title(variant)}</Modal.Title>
        <Modal.Description>{actionsNotes[variant]}</Modal.Description>
      </Modal.Header>
      {variant === 'cta-group' ? (
        <Modal.Actions
          variant="cta-group"
          left={
            <>
              <Button variant="tertiary">Try again</Button>
              <Link href="#help" variant="secondary" size="md">
                Link
              </Link>
            </>
          }
        >
          <Modal.Close asChild>
            <Button variant="secondary">Learn more</Button>
          </Modal.Close>
          <Modal.Close asChild>
            <Button variant="primary-light">Accept</Button>
          </Modal.Close>
        </Modal.Actions>
      ) : variant === 'horizontal-ctas' ? (
        <Modal.Actions variant="horizontal-ctas" {...note}>
          <Modal.Close asChild>
            <Button>Accept</Button>
          </Modal.Close>
          <Modal.Close asChild>
            <Button variant="secondary">Learn more</Button>
          </Modal.Close>
        </Modal.Actions>
      ) : (
        <Modal.Actions variant="vertical-ctas" {...note}>
          <Modal.Close asChild>
            <Button variant="secondary">Learn more</Button>
          </Modal.Close>
          <Modal.Close asChild>
            <Button>Accept</Button>
          </Modal.Close>
        </Modal.Actions>
      )}
    </Example>
  );
}

const terms = [
  'These terms cover your use of the workspace and of everything you publish in it.',
  'You keep the rights on your content. You give us the permissions we need to store it, show it to the people you share it with and back it up.',
  'You are responsible for the people you invite, and for what they do with the access you give them.',
  'We may suspend a workspace that puts other customers at risk. We tell you first whenever we can.',
  'Paid plans renew at the end of each period, at the price shown in the billing page at that moment.',
  'You can export your content and close the workspace at any time. Closed workspaces are deleted after thirty days.',
  'We change these terms from time to time. When the change matters, we write to the owners of the workspace thirty days before it applies.',
  'If something in these terms cannot be enforced, the rest still applies.',
];

/** The owner keeps the state: the modal reports, the page decides. */
function Controlled() {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState('No answer yet');
  const close = (value: string) => () => {
    setAnswer(value);
    setOpen(false);
  };
  return (
    <Row>
      <Modal open={open} onOpenChange={setOpen}>
        <Modal.Trigger asChild>
          <Button variant="secondary">Delete the project</Button>
        </Modal.Trigger>
        <Modal.Content>
          <Modal.Header icon={<IconBin />}>
            <Modal.Title>Delete the project?</Modal.Title>
            <Modal.Description>Its files and its history are removed for everyone.</Modal.Description>
          </Modal.Header>
          <Modal.Actions>
            <Button variant="secondary" onClick={close('Kept')}>
              Keep it
            </Button>
            <Button tone="danger" onClick={close('Deleted')}>
              Delete
            </Button>
          </Modal.Actions>
        </Modal.Content>
      </Modal>
      <span style={{ color: 'var(--az-text-med-em)', font: 'var(--az-type-body-1-normal)' }}>
        {open ? 'Open' : 'Closed'} · {answer}
      </span>
    </Row>
  );
}

/** Two steps in one modal: the back button of the header returns to the first. */
function Steps() {
  const [step, setStep] = useState(1);
  return (
    <Modal onOpenChange={(open) => (open ? setStep(1) : undefined)}>
      <Modal.Trigger asChild>
        <Button variant="secondary">Connect a wallet</Button>
      </Modal.Trigger>
      <Modal.Content size="large">
        {step === 1 ? (
          <>
            <Modal.Header icon={<IconWallet />}>
              <Modal.Title>Connect a wallet</Modal.Title>
              <Modal.Description>Step 1 of 2. Choose how you want to connect.</Modal.Description>
            </Modal.Header>
            <Modal.Actions variant="horizontal-ctas">
              <Button onClick={() => setStep(2)}>Continue</Button>
              <Modal.Close asChild>
                <Button variant="secondary">Not now</Button>
              </Modal.Close>
            </Modal.Actions>
          </>
        ) : (
          <>
            <Modal.Header icon={<IconLock />} onBack={() => setStep(1)}>
              <Modal.Title>Confirm in your wallet</Modal.Title>
              <Modal.Description>Step 2 of 2. Approve the request to finish.</Modal.Description>
            </Modal.Header>
            <Modal.Actions variant="horizontal-ctas">
              <Modal.Close asChild>
                <Button>Done</Button>
              </Modal.Close>
            </Modal.Actions>
          </>
        )}
      </Modal.Content>
    </Modal>
  );
}

export default defineStories<ModalProps>({
  title: 'Modal',
  level: 'organisms',
  component: Modal,
  description:
    'A dialog over the page that asks for a decision or a short task. A panel on desktop, a bottom sheet on mobile, built from a header, a body and actions.',
  usage: [
    'Use a modal when the answer cannot wait: confirming something destructive, a short form, a step the flow depends on. For information that does not block, prefer an inline message or a toast.',
    'Compose it from its parts: Modal.Trigger opens it, Modal.Content is the panel, and inside go Modal.Header (with Modal.Title and Modal.Description), Modal.Body and Modal.Actions. Wrap what dismisses it in Modal.Close.',
    'Every modal needs a Modal.Title: it is what assistive technology announces when the modal opens. If the design shows no title, keep one with visuallyHidden.',
    'While it is open the page behind is inert and does not scroll, focus stays inside and returns to the trigger on close. Escape, the close button and a press outside all close it; to keep it open, call preventDefault in onEscapeKeyDown or onPointerDownOutside of Modal.Content.',
    'Keep the content short. A long body scrolls inside the modal, between a header and actions that stay in place.',
    'Below 768px the modal becomes a sheet attached to the bottom of the screen; layout forces one presentation or the other.',
  ],
  figma: { page: 'Modals', components: ['Modal', 'Modal_header', 'Modal_actions'] },
  args: {
    children: (
      <>
        <Modal.Trigger asChild>
          <Button variant="secondary">Open the modal</Button>
        </Modal.Trigger>
        <Modal.Content>
          <Modal.Header icon={<IconStar />}>
            <Modal.Title>Medium Heading</Modal.Title>
            <Modal.Description link={termsLink}>A short description goes here.</Modal.Description>
          </Modal.Header>
          <Modal.Body>Modal body</Modal.Body>
          {defaultActions}
        </Modal.Content>
      </>
    ),
  },
  controls: {
    open: {
      type: 'boolean',
      description:
        'Controlled state. Once set, the trigger and Escape only report: reset the controls to hand the state back to the modal.',
    },
    defaultOpen: {
      type: 'boolean',
      description: 'Initial state of an uncontrolled modal. Read once, on mount.',
    },
  },
  stories: [
    {
      name: 'Playground',
      description:
        'The props of the root. Size, layout and the content of header and actions belong to the parts: the stories below show each of them.',
    },
    ...sizeStories,
    {
      name: 'Layouts',
      description:
        'The panel of the desktop and the sheet of the mobile. Figma draws the sheet in one example screen only; the dragger is a mark, it does not drag.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {modalLayouts.map((layout) => (
            <Labeled key={layout} label={`layout="${layout}" · ${layoutNotes[layout]}`}>
              <Row>
                {modalSizes.map((size) => (
                  <Example key={size} trigger={`${title(layout)}, ${size}`} layout={layout} size={size} />
                ))}
              </Row>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Header titles',
      description:
        'The three title sizes (Figma "Heading_sm", "Heading_md", "Heading_lg") in both spacings. Only the medium title takes an icon.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {modalHeaderSpacings.map((spacing) => (
            <Labeled key={spacing} label={`${title(spacing)} spacing`}>
              <Row>
                {modalTitleSizes.map((size) => (
                  <Example key={size} trigger={`Title ${size}`} size={spacing}>
                    <Modal.Header>
                      <Modal.Title
                        size={size}
                      >{`${title(size === 'sm' ? 'small' : size === 'md' ? 'medium' : 'large')} Heading`}</Modal.Title>
                      <Modal.Description>A short description goes here.</Modal.Description>
                    </Modal.Header>
                    <Modal.Body>Modal body</Modal.Body>
                  </Example>
                ))}
                <Example trigger="Title md, with icon" size={spacing}>
                  <Modal.Header>
                    <Modal.Title icon={<IconUsers />}>Medium Heading</Modal.Title>
                    <Modal.Description link={termsLink}>A short description goes here.</Modal.Description>
                  </Modal.Header>
                  <Modal.Body>Modal body</Modal.Body>
                </Example>
              </Row>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Header controls',
      description:
        'The icon above the title, the back button (shown when onBack is given) and the close button, which can be left out when the actions already dismiss the modal.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {modalHeaderSpacings.map((spacing) => (
            <Labeled key={spacing} label={`${title(spacing)} spacing`}>
              <Row>
                <Example trigger="Title only" size={spacing}>
                  <Modal.Header>
                    <Modal.Title>Medium Heading</Modal.Title>
                  </Modal.Header>
                  <Modal.Body>Modal body</Modal.Body>
                </Example>
                <Example trigger="With icon" size={spacing}>
                  <Modal.Header icon={<IconStar />}>
                    <Modal.Title>Medium Heading</Modal.Title>
                    <Modal.Description>A short description goes here.</Modal.Description>
                  </Modal.Header>
                  <Modal.Body>Modal body</Modal.Body>
                </Example>
                <Example trigger="With back button" size={spacing}>
                  <Modal.Header icon={<IconStar />} onBack={() => {}}>
                    <Modal.Title>Medium Heading</Modal.Title>
                    <Modal.Description>A short description goes here.</Modal.Description>
                  </Modal.Header>
                  <Modal.Body>Modal body</Modal.Body>
                </Example>
                <Example trigger="Without close button" size={spacing}>
                  <Modal.Header icon={<IconStar />} closeButton={false}>
                    <Modal.Title>Medium Heading</Modal.Title>
                    <Modal.Description>A short description goes here.</Modal.Description>
                  </Modal.Header>
                  <Modal.Actions variant="horizontal-ctas">
                    <Modal.Close asChild>
                      <Button>Got it</Button>
                    </Modal.Close>
                  </Modal.Actions>
                </Example>
              </Row>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Actions',
      description:
        'The three arrangements of Modal.Actions, with the names Figma gives them. The first two take a note and a link under the buttons.',
      controls: false,
      render: () => (
        <Row>
          {modalActionsVariants.map((variant) => (
            <ActionsExample key={variant} variant={variant} />
          ))}
        </Row>
      ),
    },
    {
      name: 'Scrolling body',
      description:
        'A body taller than the viewport allows scrolls inside the modal, with the Atomize scrollbar; header and actions stay in place. The scrolling area becomes a tab stop, named by the title.',
      controls: false,
      render: () => (
        <Example trigger="Read the terms">
          <Modal.Header>
            <Modal.Title>Terms of service</Modal.Title>
            <Modal.Description>Last updated on 1 March.</Modal.Description>
          </Modal.Header>
          <Modal.Body>
            <div style={{ display: 'grid', gap: 'var(--az-space-3xl)', textAlign: 'start' }}>
              {[...terms, ...terms].map((text, index) => (
                <p key={index} style={paragraph}>
                  {text}
                </p>
              ))}
            </div>
          </Modal.Body>
          <Modal.Actions>
            <Modal.Close asChild>
              <Button variant="secondary">Decline</Button>
            </Modal.Close>
            <Modal.Close asChild>
              <Button>Accept</Button>
            </Modal.Close>
          </Modal.Actions>
        </Example>
      ),
    },
    {
      name: 'Hidden title',
      description:
        'A modal always has a title. When the design shows none, as in the Figma mobile example, the title stays for assistive technology with visuallyHidden.',
      controls: false,
      render: () => (
        <Example trigger="Show the deposit address" layout="mobile">
          <Modal.Header closeButton={false}>
            <Modal.Title visuallyHidden>Your deposit address</Modal.Title>
          </Modal.Header>
          <Modal.Body>Send only supported assets to this address.</Modal.Body>
          <Modal.Actions description="You can send and receive on all the supported networks.">
            <Modal.Close asChild>
              <Button variant="secondary" size="lg">
                Share
              </Button>
            </Modal.Close>
            <Modal.Close asChild>
              <Button size="lg">Copy</Button>
            </Modal.Close>
          </Modal.Actions>
        </Example>
      ),
    },
    {
      name: 'Controlled',
      description:
        'open and onOpenChange keep the state in the page. The actions close the modal themselves, after recording the answer.',
      controls: false,
      render: () => <Controlled />,
    },
    {
      name: 'Steps',
      description: 'A flow in one modal: onBack shows the back button of the header on the second step.',
      controls: false,
      render: () => <Steps />,
    },
  ],
});
