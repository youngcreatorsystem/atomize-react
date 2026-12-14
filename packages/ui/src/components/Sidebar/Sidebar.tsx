import {
  Children,
  cloneElement,
  createContext,
  forwardRef,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react';
import clsx from 'clsx';
import { IconPanel } from '../../icons';
import { Button, type ButtonVariant } from '../Button';
import { IconButton } from '../IconButton';
import { ListItem } from '../ListItem';
import { Scroller } from '../Scroller';
import { SidebarNav, type SidebarNavActiveVariant, type SidebarNavItemProps } from '../SidebarNav';
import { Switcher } from '../Switcher';
import styles from './Sidebar.module.css';

/** What the parts of a sidebar, and your own content inside it, can read with `useSidebar`. */
export interface SidebarState {
  /** Whether the sidebar is reduced to its rail of icons. */
  collapsed: boolean;
  /** Collapses or expands the sidebar; calls `onCollapsedChange`. */
  setCollapsed: (collapsed: boolean) => void;
}

interface SidebarContextValue extends SidebarState {
  activeVariant: SidebarNavActiveVariant;
}

const SidebarContext = createContext<SidebarContextValue>({
  collapsed: false,
  setCollapsed: () => {},
  activeVariant: 'tertiary',
});

/**
 * The state of the sidebar around the caller: use it to adapt your own content
 * (the profile, a custom action) to the collapsed rail. Outside a `Sidebar` it
 * reports an expanded one.
 */
export function useSidebar(): SidebarState {
  const { collapsed, setCollapsed } = useContext(SidebarContext);
  return { collapsed, setCollapsed };
}

export interface SidebarProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Whether the sidebar is reduced to its rail, when controlled (Figma "State"). Use with `onCollapsedChange`. */
  collapsed?: boolean;
  /** Whether the sidebar starts reduced to its rail, when uncontrolled. */
  defaultCollapsed?: boolean;
  /** Called with the new state when the user collapses or expands the sidebar. */
  onCollapsedChange?: (collapsed: boolean) => void;
  /**
   * The brand mark at the start of the header: a `Logomark` with `size="100%"`,
   * an `Avatar`, a `Token`. The sidebar sizes its box: 36px, 28px on the rail.
   */
  logo?: ReactNode;
  /** The name next to the mark, e.g. the product or the workspace. Not shown on the rail. */
  title?: ReactNode;
  /**
   * Icon of the button that collapses the sidebar. Figma leaves the placeholder
   * there; the panel icon by default. Without a `logo` it also stands in for the
   * mark on the rail.
   */
  collapseIcon?: ReactNode;
  /** Accessible name of the button that collapses the sidebar. */
  collapseLabel?: string;
  /** Accessible name of the button that expands the rail: the header itself. */
  expandLabel?: string;
  /**
   * The main actions, under the header (Figma "CTAs"): one or more
   * `Sidebar.Action`, which turn into icon buttons on the rail.
   */
  actions?: ReactNode;
  /** The navigation: `Sidebar.Section` elements. It scrolls when it does not fit. */
  children?: ReactNode;
  /**
   * Content pinned to the bottom (Figma "Bottom"): typically a `Sidebar.Section`
   * without a heading and a `Sidebar.Theme`.
   */
  footer?: ReactNode;
  /**
   * The signed-in user, under the footer (Figma "Show_profile"): an `Avatar`,
   * or the trigger of a profile menu. Figma draws it on the rail only; it is
   * rendered in both states, centred. Read `useSidebar` to adapt it.
   */
  profile?: ReactNode;
  /**
   * How the current item of every section is painted. Figma draws the sidebar
   * with `tertiary`; an item can override it.
   */
  activeVariant?: SidebarNavActiveVariant;
  /** Names the landmark for assistive technology. */
  'aria-label'?: string;
}

export interface SidebarSectionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * Heading of the group, e.g. "General". It names the navigation; on the rail
   * it is hidden visually and keeps its room, so the items do not move.
   */
  heading?: ReactNode;
  /** The destinations: `Sidebar.Item` elements. */
  children?: ReactNode;
  /** Names the navigation of a section without a `heading`, e.g. "Support". */
  'aria-label'?: string;
  /** Id of the element that names the navigation, instead of the heading. */
  'aria-labelledby'?: string;
}

/**
 * The props of `SidebarNav.Item`. On the rail only `leftIcon` is drawn; the
 * label, the secondary text and the tag stay in the accessible name.
 */
export type SidebarItemProps = SidebarNavItemProps;

export interface SidebarActionProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Icon after the label, and the only content of the button on the rail. Pass an `Icon*` component. */
  icon: ReactNode;
  /** Label of the button. On the rail it becomes the accessible name, when it is a string. */
  children: ReactNode;
  /** Visual emphasis. Figma draws the action as `primary`. */
  variant?: ButtonVariant;
  /**
   * Accessible name on the rail, when the label is not a plain string. Expanded,
   * the visible label is the name and this is not applied.
   */
  'aria-label'?: string;
}

export interface SidebarThemeProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'defaultValue' | 'onChange'
> {
  /** Text before the switcher. It names the group of options, also on the rail, where it is not shown. */
  label?: ReactNode;
  /** Value of the selected option, when controlled. Use with `onValueChange`. */
  value?: string;
  /** Value of the option selected at first, when uncontrolled. */
  defaultValue?: string;
  /** Called with the value of the option the user selects. */
  onValueChange?: (value: string) => void;
  /** Name the selected value is submitted under, inside a form. */
  name?: string;
  /** Id of the form the switcher belongs to, when it is rendered outside of it. */
  form?: string;
  /** Disables every option. */
  disabled?: boolean;
  /**
   * The options: `Switcher.Item` elements, as direct children, typically with
   * an icon and an `aria-label` each. On the rail only the selected one is drawn.
   */
  children?: ReactNode;
}

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

const SidebarRoot = forwardRef<HTMLElement, SidebarProps>(function Sidebar(
  {
    collapsed: collapsedProp,
    defaultCollapsed = false,
    onCollapsedChange,
    logo,
    title,
    collapseIcon = <IconPanel />,
    collapseLabel = 'Collapse sidebar',
    expandLabel = 'Expand sidebar',
    actions,
    footer,
    profile,
    activeVariant = 'tertiary',
    'aria-label': ariaLabel = 'Sidebar',
    id: idProp,
    className,
    children,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const [uncontrolled, setUncontrolled] = useState(defaultCollapsed);
  const controlled = collapsedProp !== undefined;
  const collapsed = controlled ? collapsedProp : uncontrolled;

  const setCollapsed = useCallback(
    (next: boolean) => {
      if (!controlled) setUncontrolled(next);
      onCollapsedChange?.(next);
    },
    [controlled, onCollapsedChange],
  );
  const context = useMemo(
    () => ({ collapsed, setCollapsed, activeVariant }),
    [collapsed, setCollapsed, activeVariant],
  );

  // The two states draw the control in two places (an icon button in the
  // header, the header itself on the rail): the one that was focused goes away
  // when it is used, so the focus is handed to the one that takes its place.
  const toggleRef = useRef<HTMLButtonElement>(null);
  const refocus = useRef<boolean | null>(null);
  const toggle = () => {
    refocus.current = document.activeElement === toggleRef.current ? !collapsed : null;
    setCollapsed(!collapsed);
  };
  useEffect(() => {
    if (refocus.current === collapsed) toggleRef.current?.focus();
    refocus.current = null;
  }, [collapsed]);

  const hasLogo = isFilled(logo);
  const mark = hasLogo ? <span className={styles.logo}>{logo}</span> : undefined;

  return (
    <aside
      ref={ref}
      id={id}
      aria-label={ariaLabel}
      data-state={collapsed ? 'collapsed' : 'expanded'}
      className={clsx(styles.root, collapsed && styles.collapsed, className)}
      {...rest}
    >
      <SidebarContext.Provider value={context}>
        <div className={styles.top}>
          <div className={styles.header}>
            <div className={styles.brand}>
              {collapsed ? (
                <ListItem
                  asChild
                  size="md"
                  className={styles.brandRow}
                  lead={mark}
                  leftIcon={hasLogo ? undefined : collapseIcon}
                >
                  <button
                    ref={toggleRef}
                    type="button"
                    aria-label={expandLabel}
                    aria-expanded={false}
                    aria-controls={id}
                    onClick={toggle}
                  />
                </ListItem>
              ) : (
                <ListItem
                  size="md"
                  leadSize="lg"
                  className={styles.brandRow}
                  lead={mark}
                  right={
                    <IconButton
                      ref={toggleRef}
                      variant="tertiary"
                      size="sm"
                      aria-label={collapseLabel}
                      aria-expanded
                      aria-controls={id}
                      onClick={toggle}
                    >
                      {collapseIcon}
                    </IconButton>
                  }
                >
                  {title}
                </ListItem>
              )}
            </div>
          </div>
          {isFilled(actions) ? <div className={styles.actions}>{actions}</div> : null}
          {/* The links inside reach every part of the area: it needs no tab stop of its own. */}
          <Scroller className={styles.scroller} focusable={false}>
            <div className={styles.sections}>{children}</div>
          </Scroller>
        </div>
        {isFilled(footer) || isFilled(profile) ? (
          <div className={styles.bottom}>
            {isFilled(footer) ? <div className={styles.footer}>{footer}</div> : null}
            {isFilled(profile) ? <div className={styles.profile}>{profile}</div> : null}
          </div>
        ) : null}
      </SidebarContext.Provider>
    </aside>
  );
});

/**
 * A group of destinations: an optional heading over a `SidebarNav`, which is a
 * navigation landmark named by the heading. The ref, `className` and other
 * attributes go to the wrapper; `aria-label` and `aria-labelledby` to the navigation.
 */
export const SidebarSection = forwardRef<HTMLDivElement, SidebarSectionProps>(function SidebarSection(
  { heading, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledby, className, children, ...rest },
  ref,
) {
  const { collapsed, activeVariant } = useContext(SidebarContext);
  const headingId = useId();
  const hasHeading = isFilled(heading);
  const labelledby = ariaLabelledby ?? (hasHeading && !ariaLabel ? headingId : undefined);

  return (
    <div ref={ref} className={clsx(styles.section, className)} {...rest}>
      {hasHeading ? (
        <div className={styles.heading}>
          <span id={headingId} className={collapsed ? styles.srOnly : styles.headingText}>
            {heading}
          </span>
        </div>
      ) : null}
      <SidebarNav size="md" activeVariant={activeVariant} aria-label={ariaLabel} aria-labelledby={labelledby}>
        {children}
      </SidebarNav>
    </div>
  );
});

/**
 * One destination: a `SidebarNav.Item` that follows the sidebar. Expanded, it
 * is the item as it is. On the rail it draws only its `leftIcon`, and keeps the
 * label, the secondary text and the tag in its accessible name. An item
 * without an icon keeps its label, cut to the width of the rail.
 */
export const SidebarItem = forwardRef<HTMLAnchorElement, SidebarItemProps>(function SidebarItem(props, ref) {
  const { collapsed } = useContext(SidebarContext);
  if (!collapsed) return <SidebarNav.Item ref={ref} {...props} />;

  // `rightIcon` is decorative and has no place on the rail: it is dropped.
  const { leftIcon, rightIcon: _rightIcon, secondaryText, tag, asChild = false, children, ...rest } = props;
  const child =
    asChild && isValidElement(children) ? (children as ReactElement<{ children?: ReactNode }>) : null;
  const label = child ? child.props.children : children;
  const hasIcon = isFilled(leftIcon);
  // What the rail does not draw, kept for assistive technology. The spaces keep
  // the parts apart in the accessible name.
  const extras = (
    <>
      {isFilled(secondaryText) ? <> {secondaryText}</> : null}
      {isFilled(tag) ? <> {tag}</> : null}
    </>
  );
  const hasExtras = isFilled(secondaryText) || isFilled(tag);
  const icon = hasIcon ? (
    <>
      {leftIcon}
      <span className={styles.srOnly}>
        {label}
        {extras}
      </span>
    </>
  ) : undefined;
  const text = hasIcon ? null : hasExtras ? (
    <>
      {label} <span className={styles.srOnly}>{extras}</span>
    </>
  ) : (
    label
  );

  return child ? (
    <SidebarNav.Item ref={ref} asChild leftIcon={icon} {...rest}>
      {cloneElement(child, undefined, text)}
    </SidebarNav.Item>
  ) : (
    <SidebarNav.Item ref={ref} leftIcon={icon} {...rest}>
      {text}
    </SidebarNav.Item>
  );
});

/**
 * A main action of the sidebar (Figma "CTAs"): a full-width `Button` with the
 * icon after its label, and an `IconButton` with the same icon on the rail.
 * The ref and every button attribute go to the button.
 */
export const SidebarAction = forwardRef<HTMLButtonElement, SidebarActionProps>(function SidebarAction(
  { icon, variant = 'primary', 'aria-label': ariaLabel, children, ...rest },
  ref,
) {
  const { collapsed } = useContext(SidebarContext);
  if (collapsed) {
    return (
      <IconButton
        ref={ref}
        variant={variant}
        size="md"
        aria-label={ariaLabel ?? (typeof children === 'string' ? children : '')}
        {...rest}
      >
        {icon}
      </IconButton>
    );
  }
  return (
    <Button ref={ref} variant={variant} size="md" fullWidth rightIcon={icon} {...rest}>
      {children}
    </Button>
  );
});

/**
 * The theme switch of the footer (Figma "Theme"): a label and a small
 * `Switcher`, which is a radio group named by the label. On the rail only the
 * selected option is drawn, as in Figma: expand the sidebar to change it.
 */
export const SidebarTheme = forwardRef<HTMLDivElement, SidebarThemeProps>(function SidebarTheme(
  { label = 'Theme', value, defaultValue, onValueChange, name, form, disabled, className, children, ...rest },
  ref,
) {
  const { collapsed } = useContext(SidebarContext);
  const labelId = useId();
  // Mirrors the selection of an uncontrolled switcher, to know which option the rail shows.
  const [mirror, setMirror] = useState(defaultValue);
  const selected = value ?? mirror;
  const handleValueChange = (next: string) => {
    setMirror(next);
    onValueChange?.(next);
  };

  const options = Children.toArray(children);
  const current =
    options.find((option) => isValidElement<{ value?: string }>(option) && option.props.value === selected) ??
    options[0];

  return (
    <div ref={ref} className={clsx(styles.theme, className)} {...rest}>
      <span id={labelId} className={collapsed ? styles.srOnly : styles.themeLabel}>
        {label}
      </span>
      <Switcher
        className={styles.switcher}
        variant="default"
        size="sm"
        aria-labelledby={labelId}
        value={value}
        defaultValue={defaultValue}
        onValueChange={handleValueChange}
        name={name}
        form={form}
        disabled={disabled}
      >
        {collapsed ? current : options}
      </Switcher>
    </div>
  );
});

/**
 * The side panel of an app: a header with the brand and the control that
 * collapses it, the main actions, sections of navigation that scroll, and a
 * footer with secondary links, the theme switch and the profile. Collapsed, it
 * becomes a rail of icons. It is a complementary landmark; each section is a
 * navigation landmark.
 */
export const Sidebar = Object.assign(SidebarRoot, {
  Section: SidebarSection,
  Item: SidebarItem,
  Action: SidebarAction,
  Theme: SidebarTheme,
});
