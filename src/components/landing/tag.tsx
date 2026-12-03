import type { FC, ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface TagProps {
    children: ReactNode
    className?: string
}

const Tag: FC<TagProps> = ({ children, className }): ReactNode => {
    return (
        <span className={cn('inline-flex items-center rounded-lg border border-white/10 bg-white/[0.04] text-white/80 px-2.5 py-1 font-mono text-xs font-medium leading-tight transition-colors hover:border-white/20 hover:text-white', className)}>
            {children}
        </span>
    )
}

export default Tag
