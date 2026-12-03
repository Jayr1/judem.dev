import type { ExperienceItem } from '@/types'
import type { SplitPanelItem } from '@/components/ui/cue-split-panel-image-synced-faq-features'
import { deliverablesForExperience } from '@/constants/projects'
import { projectImageUrl } from '@/lib/project-media'

/** Unsplash — hero stills when a highlight has no deliverable cover. */
const FREELANCE_IMAGES = [
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1455395578943-5ab162264988?auto=format&fit=crop&w=1200&q=80',
] as const

const BRAND_STILLS: Record<string, readonly string[]> = {
  Clariflow: [
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1556742049-0cfed4f6b45d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  ],
  Catabatics: [
    'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=1200&q=80',
  ],
}

export function experienceToSplitPanelItems(
  item: ExperienceItem
): SplitPanelItem[] {
  const deliverables = deliverablesForExperience(item.company)
  const stills = BRAND_STILLS[item.company] ?? FREELANCE_IMAGES
  const videoSrc = item.showcase?.src

  return item.highlights.map((highlight, index) => {
    const cover = deliverables[index]?.cover
    const img = cover
      ? projectImageUrl(cover)
      : (stills[index % stills.length] ?? FREELANCE_IMAGES[0])

    return {
      num: String(index + 1).padStart(2, '0'),
      question: highlight.title,
      answer: highlight.description,
      img,
      ...(videoSrc ? { videoSrc } : {}),
    }
  })
}