import { useState } from 'react';
import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { IconArrowRight, IconCheck, IconPlus } from '../../icons';
import { Button } from '../Button';
import { Chip, chipSizes, type ChipProps } from './Chip';
import { Avatar } from '../Avatar';

const portrait =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#7b6cf6"/><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 40a14 14 0 0 1 28 0z" fill="#fff"/></svg>',
  );

const avatar = <Avatar src={portrait} />;

const roles = ['Creator', 'Founder', 'Freelance', 'Student', 'Other'];

/** A question of a form answered with pills: one answer, then many. */
function AnswerPills() {
  const [role, setRole] = useState<string>('Founder');
  const [topics, setTopics] = useState<string[]>(['Brand']);
  const toggle = (topic: string) =>
    setTopics((list) => (list.includes(topic) ? list.filter((t) => t !== topic) : [...list, topic]));
  return (
    <Stack>
      <Labeled label="One answer">
        <div
          role="group"
          aria-label="What do you do?"
          style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--az-space-md)' }}
        >
          {roles.map((r) => (
            <Chip key={r} size="lg" selected={role === r} onSelectedChange={() => setRole(r)}>
              {r}
            </Chip>
          ))}
        </div>
      </Labeled>
      <Labeled label="Many answers">
        <div
          role="group"
          aria-label="What interests you?"
          style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--az-space-md)' }}
        >
          {['Brand', 'Growth', 'Product', 'Community', 'Content'].map((t) => (
            <Chip key={t} size="lg" selected={topics.includes(t)} onSelectedChange={() => toggle(t)}>
              {t}
            </Chip>
          ))}
        </div>
      </Labeled>
    </Stack>
  );
}

/** One state of the chip in every size, with its optional parts. */
function StateSheet({ selected }: { selected: boolean }) {
  return (
    <Stack>
      <Labeled label="Sizes">
        <Row>
          {chipSizes.map((size) => (
            <Chip key={size} size={size} defaultSelected={selected}>
              Chip {size}
            </Chip>
          ))}
        </Row>
      </Labeled>
      <Labeled label="Icons, image and secondary text">
        <Row>
          <Chip defaultSelected={selected} leftIcon={<IconCheck />}>
            Verified
          </Chip>
          <Chip defaultSelected={selected} rightIcon={<IconArrowRight />}>
            Details
          </Chip>
          <Chip defaultSelected={selected} imageSrc={portrait}>
            Acme
          </Chip>
          <Chip defaultSelected={selected} secondaryText="12">
            Comments
          </Chip>
        </Row>
      </Labeled>
      <Labeled label="With avatar">
        <Row>
          {chipSizes.map((size) => (
            <Chip key={size} size={size} defaultSelected={selected} avatar={avatar}>
              Ada Lovelace
            </Chip>
          ))}
        </Row>
      </Labeled>
      <Labeled label="Dragging">
        <Row>
          <Chip defaultSelected={selected} dragging>
            Being moved
          </Chip>
        </Row>
      </Labeled>
      <Labeled label="Disabled">
        <Row>
          <Chip defaultSelected={selected} disabled>
            Unavailable
          </Chip>
          <Chip defaultSelected={selected} disabled avatar={avatar}>
            Ada Lovelace
          </Chip>
        </Row>
      </Labeled>
    </Stack>
  );
}

const topics = ['Design', 'Engineering', 'Product', 'Research'] as const;

/** Several chips sharing state kept by the parent. */
function FilterDemo() {
  const [active, setActive] = useState<readonly string[]>(['Design']);
  return (
    <Row>
      {topics.map((topic) => (
        <Chip
          key={topic}
          selected={active.includes(topic)}
          onSelectedChange={(on) =>
            setActive((current) => (on ? [...current, topic] : current.filter((item) => item !== topic)))
          }
        >
          {topic}
        </Chip>
      ))}
    </Row>
  );
}

const team = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing'] as const;

/** Chips that can be switched and removed; "Reset" brings them back. */
function RemovableDemo() {
  const [people, setPeople] = useState<readonly string[]>(team);
  return (
    <Stack>
      <Row>
        {people.map((person) => (
          <Chip
            key={person}
            size="sm"
            avatar={avatar}
            onRemove={() => setPeople((current) => current.filter((item) => item !== person))}
          >
            {person}
          </Chip>
        ))}
        {people.length < team.length ? (
          <Button size="sm" variant="quaternary" onClick={() => setPeople(team)}>
            Reset
          </Button>
        ) : null}
      </Row>
      <Labeled label="Sizes, selected and disabled">
        <Row>
          {chipSizes.map((size) => (
            <Chip key={size} size={size} onRemove={() => {}}>
              Chip {size}
            </Chip>
          ))}
          <Chip defaultSelected onRemove={() => {}}>
            Selected
          </Chip>
          <Chip disabled onRemove={() => {}}>
            Disabled
          </Chip>
        </Row>
      </Labeled>
    </Stack>
  );
}

export default defineStories<ChipProps>({
  title: 'Chip',
  level: 'atoms',
  component: Chip,
  description:
    'A compact toggle for filters and multiple choices: pressing it switches it on or off. Three sizes, with optional icons, image, avatar, secondary text and a remove button.',
  usage: [
    'Use chips for filters and for picking several options from a short set. For a static label use Tag; for a single action use Button.',
    'A chip is a toggle button: it announces pressed or not pressed. Keep its own state with defaultSelected, or drive it with selected and onSelectedChange.',
    'onRemove adds a remove button next to the toggle, reachable with Tab and named after the chip ("Remove Design"). Translate it with removeLabel.',
    'dragging only paints the lifted look. Reordering is up to your drag-and-drop code: set the prop while the chip is being moved.',
    'A chip with only an icon needs an accessible name: pass aria-label.',
  ],
  figma: { page: 'Chips', components: ['Chip', 'Chip_special'] },
  args: { children: 'Chip', size: 'md' },
  controls: {
    size: { type: 'radio', options: chipSizes },
    selected: {
      type: 'boolean',
      description: 'Controlled state. Leave it untouched and the chip keeps its own state when pressed.',
    },
    children: { type: 'text', description: 'Primary label.' },
    secondaryText: { type: 'text' },
    leftIcon: { type: 'icon' },
    rightIcon: { type: 'icon' },
    imageSrc: { type: 'text' },
    dragging: { type: 'boolean' },
    disabled: { type: 'boolean', description: 'Native disabled state.' },
    removeLabel: { type: 'text', description: 'Used when onRemove is set.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    {
      name: 'Unselected',
      description: 'The resting chip: a neutral surface. Press any of them to switch it on.',
      layout: 'padded',
      controls: false,
      render: () => <StateSheet selected={false} />,
    },
    {
      name: 'Selected',
      description: 'Switched on: tinted with the brand colour and exposed as a pressed toggle button.',
      layout: 'padded',
      controls: false,
      render: () => <StateSheet selected />,
    },
    {
      name: 'Sizes',
      description: 'xs 24px, sm 32px, md 40px. Paddings, radius, icon size and type scale follow.',
      controls: false,
      render: () => (
        <Row>
          {chipSizes.map((size) => (
            <Chip key={size} size={size} leftIcon={<IconPlus />}>
              Size {size}
            </Chip>
          ))}
        </Row>
      ),
    },
    {
      name: 'With avatar',
      description:
        'Figma "Chip_special": a pill with an avatar at the start. The chip sizes whatever fills the slot.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {([false, true] as const).map((selected) => (
            <Labeled key={String(selected)} label={selected ? 'Selected' : 'Unselected'}>
              <Row>
                {chipSizes.map((size) => (
                  <Chip
                    key={size}
                    size={size}
                    defaultSelected={selected}
                    avatar={avatar}
                    secondaryText="Admin"
                  >
                    Ada
                  </Chip>
                ))}
              </Row>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Answer pills',
      description:
        'The size of a choice in a form: 44px, text at reading size. The selected pill takes the accent of the project, black by default: switch Accent in the toolbar.',
      layout: 'padded',
      controls: false,
      render: () => <AnswerPills />,
    },
    {
      name: 'Filter group',
      description: 'Controlled chips: the parent keeps the list of active filters.',
      controls: false,
      render: () => <FilterDemo />,
    },
    {
      name: 'Removable',
      description:
        'onRemove adds a second button after the label. Tab reaches the toggle first, then the remove button.',
      layout: 'padded',
      controls: false,
      render: () => <RemovableDemo />,
    },
    {
      name: 'Dragging',
      description:
        'The Figma "drag" state as a visual: the hover fill plus a lift. No drag-and-drop behaviour is built in.',
      controls: false,
      render: () => (
        <Row>
          <Chip dragging>Unselected</Chip>
          <Chip dragging defaultSelected>
            Selected
          </Chip>
          <Chip dragging avatar={avatar}>
            Ada Lovelace
          </Chip>
        </Row>
      ),
    },
    {
      name: 'Disabled',
      description: 'Selected or not, a disabled chip looks the same and cannot be pressed or removed.',
      controls: false,
      render: () => (
        <Row>
          <Chip disabled>Unselected</Chip>
          <Chip disabled defaultSelected>
            Selected
          </Chip>
          <Chip disabled avatar={avatar}>
            Ada Lovelace
          </Chip>
          <Chip disabled onRemove={() => {}}>
            Removable
          </Chip>
        </Row>
      ),
    },
  ],
});
