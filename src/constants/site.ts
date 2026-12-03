import type { NavItem, SiteConfig } from '@/types'

import { getOrigin } from '@/lib/window'

export const siteConfig: SiteConfig = {
  name: 'Jude Mulisya',
  description:
    'Creative technologist and full-stack product engineer — product strategy, design systems, web & mobile, and agentic AI.',
  url: getOrigin(),
  links: {
    github: 'https://github.com/Judem7',
  },
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]