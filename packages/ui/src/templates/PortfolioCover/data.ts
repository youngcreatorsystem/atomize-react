import { work1, work2, work3, work4 } from './images';

export interface NavLink {
  /** Text of the link, as Figma writes it. */
  label: string;
  /** Where the link goes. */
  href: string;
}

export interface Work {
  /** Stable key of the piece. */
  id: string;
  /** URL of the image, generated from the Figma file (images.ts). */
  src: string | undefined;
  /** What the image shows. Figma gives the pieces no caption: the text is ours. */
  alt?: string;
  /** Side of the square Figma draws, in px of the 1728px frame. */
  side: number;
  /** Rotation in degrees, clockwise when positive. */
  rotation: number;
  /** Corners: `rounded` is Radius/radius_10xl, `round` a circle (Radius/radius_round). */
  shape: 'rounded' | 'round';
}

/** The three links Figma writes in the pill at the end of the header. */
export const navLinks: NavLink[] = [
  { label: 'ILLUSTRATIONS', href: '#illustrations' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
];

/** Width of the Figma frame the sizes below are measured in, in px. */
export const frameWidth = 1728;

/** How far each image slides under the next one (Figma: gap -120), in px of the frame. */
export const overlap = 120;

/** The four images of the "Work_images" row, first to last; a later one covers the one before. */
export const works: Work[] = [
  {
    id: 'work-1',
    src: work1,
    alt: 'A furry green character in a peach space suit, waving',
    side: 488,
    rotation: -10,
    shape: 'rounded',
  },
  {
    id: 'work-2',
    src: work2,
    alt: 'A character made of bright ribbed rings, with a pink bow and a basket of sweets',
    side: 520,
    rotation: 4,
    shape: 'rounded',
  },
  {
    id: 'work-3',
    src: work3,
    alt: 'A frog in a pink hat, round glasses and a floral shirt',
    side: 564,
    rotation: 0,
    shape: 'round',
  },
  {
    id: 'work-4',
    src: work4,
    alt: 'A purple character smiling inside an astronaut helmet',
    side: 532,
    rotation: -4,
    shape: 'rounded',
  },
];
