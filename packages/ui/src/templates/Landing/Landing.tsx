import { forwardRef, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { Avatar } from '../../components/Avatar';
import { AvatarGroup } from '../../components/AvatarGroup';
import { Button } from '../../components/Button';
import { Chart } from '../../components/Chart';
import { Checkbox } from '../../components/Checkbox';
import { DatePicker } from '../../components/DatePicker';
import { FeatureIcon } from '../../components/FeatureIcon';
import { FloatingInput } from '../../components/FloatingInput';
import { IconButton } from '../../components/IconButton';
import { IconButtonGroup } from '../../components/IconButtonGroup';
import { Input } from '../../components/Input';
import { ListItem } from '../../components/ListItem';
import { Logo } from '../../components/Logo';
import { MenuPanel } from '../../components/Menu';
import { Switcher } from '../../components/Switcher';
import { Tag } from '../../components/Tag';
import { ToastCard } from '../../components/Toast';
import { Toggle } from '../../components/Toggle';
import { Token } from '../../components/Token';
import { TokenPair } from '../../components/TokenPair';
import { TopNav } from '../../components/TopNav';
import { Wallet } from '../../components/Wallet';
import {
  IconActivity,
  IconArrowRightCircle,
  IconArrowRightUpCircle,
  IconCashMoney,
  IconEditNote,
  IconFigma,
  IconInfo,
  IconLogout,
  IconPieChart,
  IconSearch,
  IconSettings,
  IconText,
  IconTextCenter,
  IconTextLeft,
  IconTextRight,
  IconUser,
} from '../../icons';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { Picture, SiteHeader } from '../shared';
import { chartRanges, earnings, navLinks, pickedDay } from './data';
import { avatarPortrait, collagePicture, heroCutout, profilePortrait } from './images';
import styles from './Landing.module.css';

export type LandingProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

/**
 * What the collage shows, for whoever cannot see it. Figma draws the collage
 * as one picture ("Atomize_hero_image") and gives it no caption: the text is ours.
 */
export const landingShowcaseLabel =
  'A sample of the components of the design system: a notification, a line chart of earnings, a profile ' +
  'row, a view switcher, a picture, a username field, a switch, a checkbox, alignment buttons, a typography ' +
  'sample, a menu, wallet, token and avatar marks, and a calendar.';

/**
 * "Atomize_hero_image": four columns of real components. It is a picture of
 * the kit, not a part of the page to operate: the whole frame is `inert` and
 * hidden from assistive technology, and the element around it carries the
 * text alternative. Nothing in it takes focus, a click or a landmark.
 */
function Showcase() {
  return (
    <div className={styles.showcase} role="img" aria-label={landingShowcaseLabel}>
      <div className={styles.collage} aria-hidden="true" inert>
        {/* Wrap_1. The toast is a picture of the component: `ToastCard`, which announces nothing. */}
        <div className={clsx(styles.column, styles.column1)}>
          <ToastCard
            className={styles.stretch}
            icon={<IconInfo />}
            title="General information"
            description="Something you might like to know."
            supportText="This message will automatically close in 12 sec"
          />
          <Chart
            className={styles.stretch}
            data={earnings}
            label="Total earnings:"
            value="$226.88"
            change="+24%"
            formatValue={(value) => `$${value.toFixed(2)}`}
            tableHeaders={['Day', 'Earnings']}
            nav={
              <TopNav size="sm" aria-label="Time range">
                {chartRanges.map((range, index) => (
                  <TopNav.Item key={range} href={`#${range.toLowerCase()}`} current={index === 0}>
                    {range}
                  </TopNav.Item>
                ))}
              </TopNav>
            }
          />
        </div>

        {/* Wrap_3 */}
        <div className={clsx(styles.column, styles.column2)}>
          <div className={styles.profile}>
            <ListItem
              size="lg"
              leadSize="lg"
              // Figma "Lead_item_lg": a round picture. Until the raster exists a surface stands in for it.
              {...(profilePortrait
                ? { imageSrc: profilePortrait }
                : { lead: <Picture className={styles.portrait} /> })}
              description="akashtyagi027@gmail.com"
              rightIcon={<IconEditNote />}
            >
              Akash Tyagi
            </ListItem>
          </div>
          <Switcher size="lg" aria-label="View" defaultValue="chart">
            <Switcher.Item value="chart" leftIcon={<IconPieChart />}>
              Chart view
            </Switcher.Item>
            <Switcher.Item value="table">Table view</Switcher.Item>
          </Switcher>
          <div className={styles.pictureCard}>
            <Picture className={styles.picture} src={collagePicture} />
          </div>
          <FloatingInput
            label="Username"
            placeholder="Enter username"
            leftIcon={<IconUser />}
            autoComplete="off"
            button={
              <Button variant="primary-flat" rightIcon={<IconArrowRightCircle />}>
                Continue
              </Button>
            }
          />
          <div className={styles.tray}>
            <Toggle size="lg" aria-label="Sample switch" />
            {/* Figma pins the checkbox to the "Regular" radius, whatever the radius of the page. */}
            <ThemeProvider radius="regular" asChild>
              <span className={styles.pinned}>
                <Checkbox size="lg" defaultChecked aria-label="Sample checkbox" />
              </span>
            </ThemeProvider>
            <IconButtonGroup size="lg" aria-label="Text alignment">
              <IconButton aria-label="Align left">
                <IconTextLeft />
              </IconButton>
              <IconButton aria-label="Align center">
                <IconTextCenter />
              </IconButton>
              <IconButton aria-label="Align right">
                <IconTextRight />
              </IconButton>
            </IconButtonGroup>
            <FeatureIcon variant="primary-light" size="sm">
              <IconActivity />
            </FeatureIcon>
          </div>
        </div>

        {/* Wrap_4. The Dropmenu is a picture of the component too: `MenuPanel`, with "Activity" as Figma draws it, hovered. */}
        <div className={clsx(styles.column, styles.column3)}>
          <div className={styles.typeCard}>
            <div className={styles.typeSample}>
              <span className={styles.typeLabel}>Typography</span>
              <span className={styles.typeGlyphs}>Abc</span>
            </div>
          </div>
          <div className={clsx(styles.chip, styles.chipS3)}>
            <span className={styles.chipLead}>
              <IconText />
            </span>
            <span className={styles.chipText}>
              <span className={styles.chipKey}>display_weight.</span>
              <span className={styles.chipValue}>semibold</span>
            </span>
          </div>
          <MenuPanel
            className={styles.stretch}
            search={<Input size="sm" aria-label="Search" placeholder="Search" leftIcon={<IconSearch />} />}
          >
            <ListItem variant="menu" leftIcon={<IconUser />}>
              Profile
            </ListItem>
            <ListItem
              variant="menu"
              interactive
              data-highlighted=""
              leftIcon={<IconActivity />}
              right={
                <Tag variant="tertiary" size="sm">
                  02
                </Tag>
              }
            >
              Activity
            </ListItem>
            <ListItem variant="menu" leftIcon={<IconSettings />}>
              Settings
            </ListItem>
            <ListItem variant="menu" leftIcon={<IconCashMoney />}>
              Plans &amp; Billing
            </ListItem>
            <ListItem variant="menu" leftIcon={<IconLogout />}>
              Logout
            </ListItem>
          </MenuPanel>
        </div>

        {/* Wrap_4 (the second frame with that name) */}
        <div className={clsx(styles.column, styles.column4)}>
          <div className={clsx(styles.tray, styles.trayMarks)}>
            <Wallet name="metamask" size="var(--az-space-12xl)" />
            <TokenPair size="xl">
              <Token name="usdc" />
              <Token name="usdt" />
            </TokenPair>
            <AvatarGroup size="md" total={5} moreProps={{ 'aria-label': '2 more people' }}>
              <Avatar src={avatarPortrait} />
              <Avatar>AT</Avatar>
              <Avatar />
            </AvatarGroup>
          </div>
          <DatePicker
            size="sm"
            dateField={false}
            defaultValue={pickedDay}
            // The copy Figma shows: "September 2025", weeks from Sunday.
            locale="en-US"
            weekStartsOn={0}
          />
          <div className={clsx(styles.chip, styles.chipS2)}>
            <span className={styles.chipLead}>
              <span className={styles.swatch} />
            </span>
            <span className={styles.chipText}>
              <span className={styles.chipKey}>theme.surface.</span>
              <span className={styles.chipValue}>primary_med_em</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * "Example 5 — Landing": the landing page of the kit itself. A floating
 * header with the logo, the navigation and two actions, a headline with two
 * calls to action, and a collage of the library's own components.
 */
export const Landing = forwardRef<HTMLDivElement, LandingProps>(function Landing(
  { className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={clsx(styles.root, className)} {...rest}>
      {/* Figma pins the header to the dark theme, whatever the theme of the page. */}
      <ThemeProvider theme="dark" asChild>
        <SiteHeader
          variant="raised"
          start={<Logo size="var(--az-space-8xl)" label="Atomize" />}
          center={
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
              <Button variant="secondary" rightIcon={<IconArrowRightUpCircle />}>
                Preview
              </Button>
              <span className={styles.headerAction}>
                <Button variant="neutral" fullWidth>
                  Get it now!
                </Button>
              </span>
            </>
          }
        />
      </ThemeProvider>
      <main className={styles.main}>
        {/* "image 1" and "image 2": the same cut-out picture behind the hero, the second mirrored. */}
        <Picture className={clsx(styles.cutout, styles.cutoutStart)} src={heroCutout} surface="none" />
        <Picture className={clsx(styles.cutout, styles.cutoutEnd)} src={heroCutout} surface="none" />
        <div className={styles.intro}>
          <h1 className={styles.title}>
            The most advanced <br className={styles.break} />
            Design System for Figma
          </h1>
          <div className={styles.actions}>
            <span className={styles.action}>
              <Button
                variant="tertiary"
                size="lg"
                leftIcon={<IconFigma />}
                rightIcon={<IconArrowRightUpCircle />}
                secondaryText="in Figma"
              >
                Preview V3.0
              </Button>
            </span>
            <span className={clsx(styles.action, styles.actionWide)}>
              <Button variant="neutral" size="lg" fullWidth>
                Get it now!
              </Button>
            </span>
          </div>
        </div>
        <Showcase />
      </main>
    </div>
  );
});
