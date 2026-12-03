import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export type AccentColor = 'lilac' | 'lime' | 'butter' | 'peach'

export interface NavItem {
    id: string
    label: string
}

export interface SiteConfig {
    name: string
    description: string
    url: string
    links: {
        github: string
    }
}

export interface LayoutProps {
    children?: ReactNode
}

export interface SeoProps {
    title?: string
    description?: string
    ogImage?: string
}

export interface Profile {
    name: string
    firstName: string
    lastName: string
    roles: string[]
    summaryLead: string
    summaryRest: string
    email: string
    linkedin: {
        label: string
        href: string
    }
    cvUrl: string
}

export interface Discipline {
    title: string
    description: string
    tools: string[]
    accent: AccentColor
    icon: LucideIcon
}

export interface ExperienceHighlight {
    title: string
    description: string
}

export interface ExperienceShowcase {
    src: string
    caption?: string
}

export interface ProjectItem {
    slug: string
    title: string
    description: string
    cover: string
    /** Shown in the corner badge (deliverables / frames in the set). */
    mediaCount: number
    href?: string
}

export interface ExperienceItem {
    company: string
    qualifier?: string
    role?: string
    period: string
    mode: string
    href?: string
    accent: AccentColor
    tags: string[]
    highlights: ExperienceHighlight[]
    showcase?: ExperienceShowcase
}

export interface StackGroup {
    title: string
    accent: AccentColor
    icon: LucideIcon
    items: string[]
}

export interface EducationItem {
    title: string
    institution: string
    period: string
}

export interface Certification {
    title: string
    issuer?: string
}

export interface LanguageItem {
    language: string
    level: string
    score: number
}
