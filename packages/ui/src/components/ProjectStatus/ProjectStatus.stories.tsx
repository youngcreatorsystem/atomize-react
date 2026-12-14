import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import {
  ProjectStatus,
  projectStatusLabels,
  projectStatuses,
  type ProjectStatusProps,
  type ProjectStatusValue,
} from './ProjectStatus';

const statusNotes: Record<ProjectStatusValue, string> = {
  'in-progress': 'Work is under way: warning-coloured indicator.',
  completed: 'The project is done: success-coloured indicator.',
  deprecated: 'The project is no longer maintained: danger-coloured indicator.',
  experimental: 'An early, unstable project: multicolour gradient indicator.',
};

const statusStories: Story<ProjectStatusProps>[] = projectStatuses.map((status) => ({
  name: projectStatusLabels[status],
  description: statusNotes[status],
  controls: false,
  render: () => <ProjectStatus status={status} />,
}));

export default defineStories<ProjectStatusProps>({
  title: 'ProjectStatus',
  level: 'atoms',
  component: ProjectStatus,
  description:
    'Shows the stage a project is in — in progress, completed, deprecated or experimental — as a large pill with a coloured indicator and a label.',
  usage: [
    'Use it on a project cover or header, once per project, to say where the project stands. For the state of a person, a row or a service use Status or Tag instead.',
    'It is a static display: it is not a button and it does not announce changes. The label carries the meaning, the coloured indicator only reinforces it.',
    'Each status has a default English label taken from Figma. Pass children to translate or reword it; keep it short, the label stays on one line and is truncated when there is no room.',
  ],
  figma: { page: 'Project Thumbnail', components: ['Project_status'] },
  args: { status: 'in-progress' },
  controls: {
    status: { type: 'select', options: projectStatuses },
    children: {
      type: 'text',
      description: 'Label. Leave it empty to use the default label of the status.',
    },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...statusStories,
    {
      name: 'All statuses',
      description: 'The four statuses side by side. The pill hugs its label.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row>
          {projectStatuses.map((status) => (
            <ProjectStatus key={status} status={status} />
          ))}
        </Row>
      ),
    },
    {
      name: 'Custom label',
      description: 'children replace the default label, for translations or a different wording.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Translated">
            <Row>
              <ProjectStatus status="in-progress">In corso</ProjectStatus>
              <ProjectStatus status="completed">Completato</ProjectStatus>
              <ProjectStatus status="deprecated">Deprecato</ProjectStatus>
              <ProjectStatus status="experimental">Sperimentale</ProjectStatus>
            </Row>
          </Labeled>
          <Labeled label="Reworded">
            <Row>
              <ProjectStatus status="completed">Shipped</ProjectStatus>
              <ProjectStatus status="experimental">Beta</ProjectStatus>
            </Row>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Truncation',
      description:
        'In a container narrower than the label, the pill shrinks and the label is cut with an ellipsis.',
      layout: 'padded',
      controls: false,
      render: () => (
        <div style={{ inlineSize: 'min(100%, 16rem)' }}>
          <ProjectStatus status="experimental">Experimental, do not use in production</ProjectStatus>
        </div>
      ),
    },
  ],
});
