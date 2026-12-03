import type { FC, ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface SectionHeadingProps {
    index: string
    label: string
    title: ReactNode
    titleId?: string
    description?: ReactNode
    tone?: 'light' | 'dark'
    className?: string
}

const SectionHeading: FC<SectionHeadingProps> = ({
    index,
    label,
    title,
    titleId,
    description,
    tone = 'dark',
    className
}): ReactNode => {
    const isDark = tone === 'dark'

    return (
        <div className={cn('reveal max-w-3xl', className)}>
            <p className={cn('flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.2em]', isDark ? 'text-white/70' : 'text-ink')}>
                <span className={cn('rounded-md border px-2 py-0.5', isDark ? 'border-white/20 bg-white/5 text-white' : 'border-ink bg-card border-2')}>
                    {index}
                </span>

                {label}
            </p>

            <h2
                id={titleId}
                className={cn('mt-5 font-heading text-4xl font-black leading-[0.95] tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl', isDark ? 'text-white' : 'text-ink')}
            >
                {title}
            </h2>

            {description && (
                <p className={cn('mt-5 max-w-2xl text-lg leading-relaxed text-pretty', isDark ? 'text-white/60' : 'text-muted-foreground')}>
                    {description}
                </p>
            )}
        </div>
    )
}

export default SectionHeading
