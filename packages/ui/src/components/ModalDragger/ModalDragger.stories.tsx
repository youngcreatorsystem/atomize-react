import { defineStories } from '@atomize/story';
import { ModalDragger, type ModalDraggerProps } from './ModalDragger';

export default defineStories<ModalDraggerProps>({
  title: 'ModalDragger',
  level: 'atoms',
  component: ModalDragger,
  description: 'The small pill at the top of a mobile sheet or modal that hints the surface can be dragged.',
  usage: [
    'Centre it at the top edge of a sheet or of a modal header on mobile. One per surface.',
    'It is only the mark. It is decorative and hidden from assistive tech, it cannot be focused and it drags nothing by itself: the gesture belongs to the sheet, which must also offer a way to close that does not need dragging.',
    'It has no variants and no states. Its fill is translucent and blurs what is behind it, so it reads on any surface.',
  ],
  figma: { page: 'Miscellaneous', components: ['Modal_dragger'] },
  stories: [
    { name: 'Playground', description: 'The component has no props of its own.' },
    {
      name: 'On a sheet',
      description: 'Centred at the top of a surface, where a mobile sheet shows it.',
      layout: 'padded',
      controls: false,
      render: () => (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--az-space-3xl)',
            inlineSize: 'min(100%, 25rem)',
            padding: 'var(--az-space-md) var(--az-space-7xl) var(--az-space-7xl)',
            boxSizing: 'border-box',
            borderRadius: 'var(--az-radius-component-5xl)',
            background: 'var(--az-surface-special-light-s0-dark-s4)',
            boxShadow: 'var(--az-effect-elevation-e3)',
            color: 'var(--az-text-high-em)',
            font: 'var(--az-type-body-2-medium)',
          }}
        >
          <ModalDragger />
          <span style={{ alignSelf: 'stretch' }}>Sheet content</span>
        </div>
      ),
    },
  ],
});
