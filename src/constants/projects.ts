import type { ProjectItem } from '@/types'

/** Deliverables grouped by experience `company` name in profile. */
export const experienceDeliverables: Record<string, ProjectItem[]> = {
    Clariflow: [
        {
            slug: 'clariflow-web',
            title: 'Web development & design',
            description:
                'Full-stack SaaS marketing site — Next.js, React, TypeScript, and Vercel deployment with energy-aware product storytelling.',
            cover: '/projects/clariflow-web.webp',
            mediaCount: 5,
            href: 'https://clariflow.net',
        },
        {
            slug: 'mobile-ui-ux',
            title: 'Mobile app UI / UX design',
            description:
                'Clariflow Android experience — Today flow, Reset tools, dark-mode systems, and playful micro-interactions across core loops.',
            cover: '/projects/mobile-ui-ux.png',
            mediaCount: 4,
            href: 'https://clariflow.net',
        },
        {
            slug: 'app-store-promo',
            title: 'Mobile promo & app store creatives',
            description:
                'Store listing and launch assets for Google Play — screenshot systems, feature callouts, and promo framing for conversion.',
            cover: '/projects/app-store-promo.png',
            mediaCount: 4,
            href: 'https://play.google.com/store/apps/details?id=net.clariflow.app',
        },
        {
            slug: 'clariflow-brand',
            title: 'Branded visual design',
            description:
                'End-to-end identity — logo, chromatic star motif, premium tier marks, and launch banner systems.',
            cover: '/projects/clariflow-brand.png',
            mediaCount: 2,
            href: 'https://clariflow.net',
        },
        {
            slug: 'video-ad',
            title: 'Video ad content',
            description:
                'Short-form paid and organic video for product launches — motion direction, captions, and variant cuts for social and app campaigns.',
            cover: '/projects/video-ad.webp',
            mediaCount: 4,
        },
    ],
    Catabatics: [
        {
            slug: 'catabatics-web',
            title: 'Catabatics web design',
            description:
                'Investor-facing site architecture, brand visuals, and production layouts in Framer and Figma for a greenhouse cooling startup.',
            cover: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80',
            mediaCount: 2,
            href: 'https://catabatics.framer.website/',
        },
    ],
}

export function deliverablesForExperience(company: string): ProjectItem[] {
    return experienceDeliverables[company] ?? []
}