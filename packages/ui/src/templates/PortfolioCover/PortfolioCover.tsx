import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { Picture, SiteHeader } from '../shared';
import { frameWidth, navLinks, overlap, works, type Work } from './data';
import { portrait } from './images';
import styles from './PortfolioCover.module.css';

export type PortfolioCoverProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

/**
 * What the stylesheet needs to place a piece, as plain numbers of Figma px.
 * A rotated square takes the room of its bounding box in the row, as in Figma's
 * auto layout: side × (cos + sin) of the angle.
 */
function placement(work: Work) {
  const angle = (Math.abs(work.rotation) * Math.PI) / 180;
  const box = Math.round(work.side * (Math.cos(angle) + Math.sin(angle)) * 10) / 10;
  return { '--_side': work.side, '--_box': box, '--_rotate': `${work.rotation}deg` } as CSSProperties;
}

const rowSize = { '--_frame-w': frameWidth, '--_overlap': overlap } as CSSProperties;

/**
 * "Example 3 — Portfolio": the cover of an illustrator's portfolio. A header
 * with a portrait and three links, a greeting next to one sentence about the
 * author, and a row of four large, overlapping pieces of work that runs off
 * the end of the screen.
 */
export const PortfolioCover = forwardRef<HTMLDivElement, PortfolioCoverProps>(function PortfolioCover(
  { className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={clsx(styles.root, className)} {...rest}>
      <SiteHeader
        variant="plain"
        start={<Picture className={styles.portrait} src={portrait} />}
        end={
          // Figma pins the pill to the "Bright_Light" theme: dark text on the brand colour.
          <ThemeProvider theme="bright-light" asChild>
            <nav aria-label="Main" className={styles.nav}>
              <ul className={styles.navList}>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a className={styles.navLink} href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </ThemeProvider>
        }
      />
      <main className={styles.main}>
        {/* Figma pins the two texts of the hero to "Typeface_2". */}
        <ThemeProvider typeface="2" asChild>
          <div id="about" className={styles.hero}>
            <p className={styles.greeting}>
              <span className={styles.greetingText}>Hola!</span>
            </p>
            <h1 className={styles.statement}>
              Maya Ray specializes in crafting 3D illustrations and animations for global brands and
              organizations.
            </h1>
          </div>
        </ThemeProvider>
        <div id="illustrations" className={styles.works}>
          <ul aria-label="Illustrations" className={styles.row} style={rowSize}>
            {works.map((work) => (
              <li
                key={work.id}
                className={clsx(styles.work, work.shape === 'round' && styles.round)}
                style={placement(work)}
              >
                <Picture className={styles.picture} src={work.src} alt={work.alt} />
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
});
