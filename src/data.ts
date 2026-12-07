import type { NavItem, OrderEvent, ProjectRow } from './types'

export const navItems: NavItem[] = [
  { label: 'Dashboard', icon: 'layout-grid', path: '/' },
  { label: 'Tables', icon: 'list', path: '/tables' },
  { label: 'Billing', icon: 'credit-card', path: '/billing' },
  { label: 'Notifications', icon: 'bell', path: '/notifications' },
]

export const accountItems: NavItem[] = [
  { label: 'Profile', icon: 'user', path: '/profile' },
  { label: 'Sign In', icon: 'log-in', path: '/sign-in' },
  { label: 'Sign Up', icon: 'plus', path: '/sign-up' },
]

export const stats = [
  {
    title: "Today's Money",
    value: '$53k',
    hint: '+55% than last week',
    iconName: 'credit-card',
    tone: 'neutral' as const,
  },
  {
    title: "Today's Users",
    value: '2,300',
    hint: '+3% than last month',
    iconName: 'users',
    tone: 'primary' as const,
  },
  {
    title: 'New Clients',
    value: '3,462',
    hint: '-2% than yesterday',
    iconName: 'user',
    tone: 'danger' as const,
  },
  {
    title: 'Sales',
    value: '$103,430',
    hint: '+5% than yesterday',
    iconName: 'shopping-cart',
    tone: 'success' as const,
  },
]

export const projects: ProjectRow[] = [
  {
    company: 'Material XD Version',
    logo: 'XD',
    logoTone: 'danger',
    members: [
      { initials: 'AL', label: 'Ada Lovelace' },
      { initials: 'GH', label: 'Grace Hopper' },
      { initials: 'AT', label: 'Alan Turing' },
      { initials: 'MJ', label: 'Margaret J.' },
    ],
    budget: '$14,000',
    completion: 60,
    progressTone: 'info',
  },
  {
    company: 'Add Progress Track',
    logo: 'AT',
    logoTone: 'primary',
    members: [
      { initials: 'AL', label: 'Ada Lovelace' },
      { initials: 'GH', label: 'Grace Hopper' },
    ],
    budget: '$3,000',
    completion: 10,
    progressTone: 'info',
  },
  {
    company: 'Fix Platform Errors',
    logo: 'FX',
    logoTone: 'success',
    members: [
      { initials: 'AT', label: 'Alan Turing' },
      { initials: 'MJ', label: 'Margaret J.' },
    ],
    budget: 'Not set',
    completion: 100,
    progressTone: 'success',
  },
  {
    company: 'Launch our Mobile App',
    logo: 'SP',
    logoTone: 'warning',
    members: [
      { initials: 'AL', label: 'Ada Lovelace' },
      { initials: 'GH', label: 'Grace Hopper' },
      { initials: 'AT', label: 'Alan Turing' },
      { initials: 'MJ', label: 'Margaret J.' },
    ],
    budget: '$20,500',
    completion: 100,
    progressTone: 'success',
  },
  {
    company: 'Add the New Pricing Page',
    logo: 'PR',
    logoTone: 'info',
    members: [
      { initials: 'AL', label: 'Ada Lovelace' },
      { initials: 'GH', label: 'Grace Hopper' },
    ],
    budget: '$500',
    completion: 25,
    progressTone: 'info',
  },
  {
    company: 'Redesign New Online Shop',
    logo: 'IN',
    logoTone: 'danger',
    members: [
      { initials: 'AL', label: 'Ada Lovelace' },
      { initials: 'GH', label: 'Grace Hopper' },
      { initials: 'AT', label: 'Alan Turing' },
    ],
    budget: '$2,000',
    completion: 40,
    progressTone: 'info',
  },
]

export const orders: OrderEvent[] = [
  {
    title: '$2400, Design changes',
    time: '22 DEC 7:20 PM',
    icon: 'bell',
    tone: 'success',
  },
  {
    title: 'New order #1832412',
    time: '21 DEC 11:00 PM',
    icon: 'code',
    tone: 'danger',
  },
  {
    title: 'Server payments for April',
    time: '21 DEC 9:34 PM',
    icon: 'shopping-cart',
    tone: 'info',
  },
  {
    title: 'New card added for order #4395133',
    time: '20 DEC 2:20 AM',
    icon: 'credit-card',
    tone: 'warning',
  },
  {
    title: 'Unlock packages for development',
    time: '18 DEC 4:54 AM',
    icon: 'key',
    tone: 'primary',
  },
  {
    title: 'New order #9583120',
    time: '17 DEC',
    icon: 'shopping-cart',
    tone: 'info',
  },
]
