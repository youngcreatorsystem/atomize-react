import type { PictureSurface } from '../shared';
import { work1, work2, work3, work4, work5, work6, work7 } from './images';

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
  /** Colour Figma paints under the image. */
  surface?: PictureSurface;
  /** Left edge in the collage, in Figma px from the left edge of the collage. */
  x: number;
  /** Top edge in the collage, in Figma px from the top edge of the collage. */
  y: number;
  /** Width Figma draws the image at, in px. */
  width: number;
  /** Height Figma draws the image at, in px. */
  height: number;
}

/** The three items of the Top_nav. Figma draws none of them as the current page. */
export const navLinks: NavLink[] = [
  { label: 'INFO', href: '#info' },
  { label: 'WORK', href: '#work' },
  { label: 'CONTACT', href: '#contact' },
];

/**
 * The collage Figma lays out freely in the 1728px frame: the box that holds
 * the seven images starts at x 24, y 464 and measures 1680×536.
 */
export const collage = { width: 1680, height: 536 } as const;

/** The seven images, in reading order, placed where Figma draws them. */
export const works: Work[] = [
  {
    id: 'work-1',
    src: work1,
    alt: 'A black crocodile with its jaws open, on a red background',
    x: 0,
    y: 0,
    width: 360,
    height: 200,
  },
  {
    id: 'work-2',
    src: work2,
    alt: 'A glossy flower with pink and green petals',
    x: 880,
    y: 0,
    width: 320,
    height: 192,
  },
  {
    id: 'work-3',
    src: work3,
    alt: 'Jelly desserts and lipsticks in pink and green',
    x: 1464,
    y: 0,
    width: 216,
    height: 168,
  },
  { id: 'work-4', src: work4, alt: 'White clouds in a blue sky', x: 472, y: 272, width: 312, height: 176 },
  {
    id: 'work-5',
    src: work5,
    alt: 'A clay figure in a green jumper, waving and carrying a box of doughnuts',
    surface: 'brand',
    x: 0,
    y: 344,
    width: 184,
    height: 176,
  },
  {
    id: 'work-6',
    src: work6,
    alt: 'A frog in headphones and yellow sunglasses at a desk covered in spray cans',
    x: 1040,
    y: 376,
    width: 200,
    height: 120,
  },
  {
    id: 'work-7',
    src: work7,
    alt: 'A frog in a knitted jumper on a purple background',
    x: 1440,
    y: 376,
    width: 240,
    height: 160,
  },
];
