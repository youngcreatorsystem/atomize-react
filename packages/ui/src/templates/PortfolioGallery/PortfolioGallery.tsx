import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { Button } from '../../components/Button';
import { Switcher } from '../../components/Switcher';
import { TopNav } from '../../components/TopNav';
import { IconDarkTheme, IconLightTheme } from '../../icons';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { Picture, SiteHeader } from '../shared';
import { collage, navLinks, works, type Work } from './data';
import styles from './PortfolioGallery.module.css';

/** The two options of the theme switcher in the header. */
export const portfolioGalleryThemes = ['light', 'dark'] as const;

export type PortfolioGalleryTheme = (typeof portfolioGalleryThemes)[number];

export interface PortfolioGalleryProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Option selected in the theme switcher, when controlled. Use with `onThemeChange`. */
  theme?: PortfolioGalleryTheme;
  /** Option selected in the theme switcher at first, when uncontrolled. Figma draws `light`. */
  defaultTheme?: PortfolioGalleryTheme;
  /**
   * Called with the option the visitor picks in the theme switcher. The screen
   * does not change theme by itself: apply the value to your `ThemeProvider`.
   */
  onThemeChange?: (theme: PortfolioGalleryTheme) => void;
}

/** Where Figma draws a piece, handed to the stylesheet as plain numbers of Figma px. */
const placement = (work: Work) =>
  ({ '--_x': work.x, '--_y': work.y, '--_w': work.width, '--_h': work.height }) as CSSProperties;

const collageSize = { '--_collage-w': collage.width, '--_collage-h': collage.height } as CSSProperties;

/**
 * "Example 1 — Portfolio": the home of a designer's portfolio. A header with
 * the navigation, a theme switcher and a call to action, three lines of
 * introduction and a loose collage of seven pieces of work.
 */
export const PortfolioGallery = forwardRef<HTMLDivElement, PortfolioGalleryProps>(function PortfolioGallery(
  { theme, defaultTheme = 'light', onThemeChange, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={clsx(styles.root, className)} {...rest}>
      <SiteHeader
        variant="bar"
        start={
          <TopNav aria-label="Main">
            {navLinks.map((link) => (
              <TopNav.Item key={link.href} href={link.href}>
                {link.label}
              </TopNav.Item>
            ))}
          </TopNav>
        }
        end={
          <>
            <Switcher
              size="sm"
              aria-label="Theme"
              value={theme}
              defaultValue={defaultTheme}
              onValueChange={onThemeChange as ((value: string) => void) | undefined}
            >
              <Switcher.Item value="light" aria-label="Light theme" leftIcon={<IconLightTheme />} />
              <Switcher.Item value="dark" aria-label="Dark theme" leftIcon={<IconDarkTheme />} />
            </Switcher>
            {/* Figma pins this button to "Typeface_1", whatever the typeface of the page. */}
            <ThemeProvider typeface="1" asChild>
              <Button variant="neutral">Get in touch!</Button>
            </ThemeProvider>
          </>
        }
      />
      <main className={styles.main}>
        <div id="info" className={styles.intro}>
          <h1 className={styles.name}>MAYA RAY</h1>
          <div className={styles.details}>
            <p className={styles.line}>MOTION DESIGNER &amp; ILLUSTRATOR</p>
            <p className={clsx(styles.line, styles.quiet)}>— AVAILABLE FOR PROJECTS</p>
          </div>
          <p id="contact" className={clsx(styles.line, styles.email)}>
            MAYARAY57@GMAIL.COM
          </p>
        </div>
        <ul id="work" aria-label="Work" className={styles.collage} style={collageSize}>
          {works.map((work) => (
            <li key={work.id} className={styles.work} style={placement(work)}>
              <Picture className={styles.picture} src={work.src} alt={work.alt} surface={work.surface} />
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
});
