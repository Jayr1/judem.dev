import { siteConfig } from '@/constants/site'

export function projectImageUrl(cover: string): string {
    if (cover.startsWith('http')) return cover
    const base = siteConfig.url.replace(/\/$/, '')
    return `${base}${cover.startsWith('/') ? cover : `/${cover}`}`
}