import { defineStories, Labeled, Stack, type Story } from '@atomize/story';
import { Avatar } from '../Avatar';
import { AvatarGroup } from '../AvatarGroup';
import { Logomark } from '../Logo';
import { ProjectStatus, projectStatuses } from '../ProjectStatus';
import { FileCover, fileCoverVariants, type FileCoverProps, type FileCoverVariant } from './FileCover';

/** The people Figma draws at the end of the row: an AvatarGroup of size xl. */
const people = (
  <AvatarGroup size="xl" aria-label="Team">
    <Avatar alt="Ada Lovelace">AL</Avatar>
    <Avatar alt="Brian Kernighan">BK</Avatar>
    <Avatar alt="Chen Wei" />
  </AvatarGroup>
);

const variantNotes: Record<FileCoverVariant, { name: string; description: string }> = {
  '1': {
    name: 'Variant 1',
    description:
      'The cover of a project: the status and the people at the top, the project name in the middle, the website and the mark at the bottom.',
  },
  '2': {
    name: 'Variant 2',
    description:
      'The cover of one page of a project: the mark at the top, the project name over the name of the page, the status and the people at the bottom.',
  },
};

const variantStories: Story<FileCoverProps>[] = fileCoverVariants.map((variant) => ({
  name: variantNotes[variant].name,
  description: variantNotes[variant].description,
  layout: 'padded',
  controls: false,
  render: () => <FileCover variant={variant} avatars={people} />,
}));

export default defineStories<FileCoverProps>({
  title: 'FileCover',
  level: 'organisms',
  component: FileCover,
  description:
    'The cover of a design file, the thumbnail shown in the file browser: the name of the project, its stage, the people on it and the brand mark.',
  usage: [
    'Use it as the thumbnail of a project or of one of its pages, in a list of files or at the top of a project page. Variant 1 presents the project, variant 2 one page of it.',
    'status, avatars and logo are slots. The defaults are the "Experimental" ProjectStatus and the placeholder Logomark, as in Figma; pass an AvatarGroup of size xl as avatars, your own Logomark as logo (80px on variant 1, 192px on variant 2), or null to leave one out.',
    'The texts are real text, not a picture: they are read in order and can be selected. The cover has no role of its own; when it stands for a link to the file, wrap it in the link and name the link.',
    'Figma draws it 1728×960. It is that wide at most; in a narrower container the whole cover scales down like a thumbnail, keeping every proportion, so its texts are small in a small cover. Long names wrap inside the cover and are clipped at its edge.',
  ],
  figma: { page: 'Project Thumbnail', components: ['File_cover'] },
  args: { variant: '1', projectName: 'Project name', pageName: 'Homepage', website: 'atomizedesign.com' },
  controls: {
    variant: { type: 'select', options: fileCoverVariants },
    projectName: { type: 'text', description: 'The name of the project.' },
    pageName: { type: 'text', description: 'The name of the page: the title of variant 2.' },
    website: { type: 'text', description: 'The address in the pill of variant 1.' },
  },
  stories: [
    {
      name: 'Playground',
      description: 'Every prop, editable from the Controls panel.',
      layout: 'padded',
    },
    ...variantStories,
    {
      name: 'Status',
      description: 'The status slot takes any ProjectStatus, or null to leave it out.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {projectStatuses.map((status) => (
            <Labeled key={status} label={status}>
              <div style={{ inlineSize: 480, maxInlineSize: '100%' }}>
                <FileCover status={<ProjectStatus status={status} />} avatars={people} />
              </div>
            </Labeled>
          ))}
          <Labeled label="status={null}">
            <div style={{ inlineSize: 480, maxInlineSize: '100%' }}>
              <FileCover status={null} avatars={people} />
            </div>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Own content',
      description: 'A real project: its name, its page, its website and its mark.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <FileCover
            projectName="Atomize"
            website="atomizedesign.com"
            status={<ProjectStatus status="in-progress" />}
            avatars={people}
            logo={<Logomark size="5rem" label="Atomize" />}
          />
          <FileCover
            variant="2"
            projectName="Atomize"
            pageName="Pricing"
            status={<ProjectStatus status="in-progress" />}
            avatars={people}
            logo={<Logomark label="Atomize" />}
          />
        </Stack>
      ),
    },
    {
      name: 'In a narrow container',
      description:
        'Never wider than what it is put in: below 1728px the cover scales down as a whole, which is how it is used as a thumbnail.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {[640, 320, 160].map((width) => (
            <Labeled key={width} label={`${width}px`}>
              <div style={{ inlineSize: width, maxInlineSize: '100%' }}>
                <FileCover avatars={people} />
              </div>
            </Labeled>
          ))}
        </Stack>
      ),
    },
  ],
});
