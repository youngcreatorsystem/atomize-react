import {
  IconActivity,
  IconAll,
  IconCashMoney,
  IconDoc,
  IconEditNote,
  IconFolder,
  IconHelp,
  IconLineChart,
  IconLock,
  IconUser,
  IconUserRound,
  IconUsers,
  type IconComponent,
} from '../../icons';
import { emilyAnderson, jordanBlake, rosalieBrooks } from './images';

export interface NavItem {
  /** Text of the link. */
  label: string;
  /** Where the link goes. */
  href: string;
  /** Icon before the text, and the only thing drawn on the rail. */
  icon: IconComponent;
  /** The page the user is on. */
  current?: boolean;
}

export interface NavSection {
  /** Stable key of the section. */
  id: string;
  /** Heading over the links, as Figma writes it. */
  heading: string;
  items: NavItem[];
}

/**
 * The destinations of the app, on the rail. Figma draws the icons only: the
 * labels are ours, taken from the names of the icons.
 */
export const appNav: NavItem[] = [
  { label: 'Activity', href: '#activity', icon: IconActivity },
  { label: 'All', href: '#all', icon: IconAll },
  { label: 'Line chart', href: '#line-chart', icon: IconLineChart },
  { label: 'Folder', href: '#folder', icon: IconFolder },
  { label: 'User', href: '#user', icon: IconUserRound, current: true },
];

/** The two links pinned to the bottom of the rail. Icons only in Figma, as above. */
export const supportNav: NavItem[] = [
  { label: 'Doc', href: '#doc', icon: IconDoc },
  { label: 'Help', href: '#help', icon: IconHelp },
];

/** The pages of the settings, in the panel next to the rail. */
export const settingsNav: NavSection[] = [
  {
    id: 'general',
    heading: 'General',
    items: [
      { label: 'Edit profile', href: '#edit-profile', icon: IconUser },
      { label: 'Account settings', href: '#account-settings', icon: IconLock },
    ],
  },
  {
    id: 'workspace',
    heading: 'WORKSPACE',
    items: [
      { label: 'Plans & Billing', href: '#plans-billing', icon: IconCashMoney },
      { label: 'Personalization', href: '#personalization', icon: IconEditNote },
      { label: 'Team', href: '#team', icon: IconUsers, current: true },
    ],
  },
];

/** The signed-in user, as the account menu writes it. */
export const account = { name: 'Akash Tyagi', handle: '@akashtyagi' } as const;

/** The roles Figma writes in the selects of the table. */
export const roles = [
  { value: 'admin', label: 'Admin' },
  { value: 'editor', label: 'Editor' },
] as const;

export type MemberRole = (typeof roles)[number]['value'];

/** What Figma draws before the name of a member: a photograph, initials or the user icon. */
export type MemberPicture =
  { type: 'image'; src: string | undefined } | { type: 'initials'; text: string } | { type: 'icon' };

export interface Member {
  name: string;
  email: string;
  /** When the invitation was sent, as Figma writes it. */
  invited: string;
  /** Left out while the invitation is pending. */
  role?: MemberRole;
  picture: MemberPicture;
}

/** The five rows of the table. */
export const members: Member[] = [
  {
    name: 'Rosalie Brooks',
    email: 'rosaliebrooks@gmail.com',
    invited: '2 days ago',
    picture: { type: 'image', src: rosalieBrooks },
  },
  {
    name: 'Ashley Robinson',
    email: 'ashleyrobinson@gmail.com',
    invited: '4 days ago',
    role: 'admin',
    picture: { type: 'initials', text: 'AR' },
  },
  {
    name: 'Jordan Blake',
    email: 'jordan97@gmail.com',
    invited: '29 Jan 2025',
    role: 'editor',
    picture: { type: 'image', src: jordanBlake },
  },
  {
    name: 'Ryan Anscher',
    email: 'ryananscher@gmail.com',
    invited: '3 Jan 2025',
    role: 'editor',
    picture: { type: 'icon' },
  },
  {
    name: 'Emily Anderson',
    email: 'emilyanderson@gmail.com',
    invited: '2 days ago',
    role: 'editor',
    picture: { type: 'image', src: emilyAnderson },
  },
];

/** The pagination under the table: ten pages, and the page sizes Figma writes (10 in the component, 5 here). */
export const pagination = { pages: 10, pageSizes: [5, 10], pageSize: 5 } as const;
