import type { FC, ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import type { AccentColor } from '@/types'

import { cn } from '@/lib/utils'
import { ACCENT_BG } from '@/constants/accents'

interface PanelProps {
  title: string
  icon?: LucideIcon
  accent?: AccentColor
  meta?: ReactNode
  className?: string
  children: ReactNode
}

const Panel: FC<PanelProps> = ({
  title,
  icon: Icon,
  accent = 'lime',
  meta,
  className,
  children,
}): ReactNode => {
  return (
    <article
      className={cn(
        'flex h-full flex-col rounded-2xl border border-white/10 bg-[#0e0e0e] p-6 transition duration-200 hover:border-white/25 hover:bg-[#121212] motion-reduce:transition-none',
        className
      )}
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          {Icon && (
            <span
              className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/5 text-white"
            >
              <Icon className="size-5 text-white" aria-hidden="true" />
            </span>
          )}
          <h3 className="font-heading text-xl font-bold uppercase leading-tight tracking-tight text-white">
            {title}
          </h3>
        </div>

        {meta && <div>{meta}</div>}
      </div>

      <div className="pt-6">{children}</div>
    </article>
  )
}

export default Panel
