import { forwardRef, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './Picture.module.css';

/**
 * Colour painted under the image, and alone until the image exists. `neutral`
 * is the translucent surface Figma puts under a cut-out image
 * (`Inverse_white/alpha_12`), `brand` the brand colour it puts under another
 * (`Color/Brand/400`), `none` nothing: a cut-out placed straight on the page.
 */
export const pictureSurfaces = ['neutral', 'brand', 'none'] as const;

export type PictureSurface = (typeof pictureSurfaces)[number];

export interface PictureProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /**
   * URL of the image. It covers the box, cropped around its centre (Figma
   * "Fill"). Without it only the surface is painted: the example screens ship
   * without their photographs.
   */
  src?: string;
  /** What the image shows. Leave it out for a decorative image. */
  alt?: string;
  /** Colour under the image. It shows through a cut-out image and stands in for a missing one. */
  surface?: PictureSurface;
}

/**
 * An image fill of an example screen: a box that crops its image, or a
 * token-coloured surface while the image is missing. The template gives it its
 * size, radius and shadow through `className`.
 */
export const Picture = forwardRef<HTMLSpanElement, PictureProps>(function Picture(
  { src, alt, surface = 'neutral', className, ...rest },
  ref,
) {
  // A named picture stays announced while its file is missing.
  const placeholder = !src && alt ? ({ role: 'img', 'aria-label': alt } as const) : undefined;
  return (
    <span ref={ref} className={clsx(styles.root, styles[surface], className)} {...placeholder} {...rest}>
      {src ? <img className={styles.image} src={src} alt={alt ?? ''} /> : null}
    </span>
  );
});
