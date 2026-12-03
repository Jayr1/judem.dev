import type { FC, ReactNode } from 'react'

import { cn } from '@/lib/utils'
import SectionHeading from '@/components/landing/section-heading'
import Panel from '@/components/landing/panel'
import Tag from '@/components/landing/tag'
import { ACCENT_HOVER_BG } from '@/constants/accents'
import { stackGroups } from '@/constants/profile'

const StackSection: FC = (): ReactNode => {
    const total = stackGroups.reduce((sum, group) => sum + group.items.length, 0)

    return (
        <section id='stack' aria-labelledby='stack-title' className='border-b border-white/10 bg-[#030303] py-20 text-white sm:py-28'>
            <div className='mx-auto max-w-7xl px-5 sm:px-8'>
                <div className='flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between'>
                    <SectionHeading
                        index='03'
                        label="Stack"
                        title="Stack & skills"
                        titleId='stack-title'
                        tone='dark'
                        description="The tools behind the work, across engineering, design, 3D and AI."
                    />

                    <p className='reveal flex items-end gap-3 lg:shrink-0'>
                        <span className='font-heading text-7xl font-bold leading-[0.8] tracking-[-0.04em] text-white sm:text-8xl'>
                            {total}
                        </span>

                        <span className='max-w-[9rem] pb-1 font-mono text-xs font-bold uppercase leading-snug tracking-[0.14em] text-white/60'>
                            Tools &amp; skills across the stack
                        </span>
                    </p>
                </div>

                <div className='mt-14 grid items-start gap-6 lg:mt-16 lg:grid-cols-3'>
                    {stackGroups.map(group => (
                        <Panel
                            key={group.title}
                            title={group.title}
                            icon={group.icon}
                            accent={group.accent}
                            className='reveal'
                            meta={(
                                <span className='rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-xs font-bold text-white/80'>
                                    {group.items.length}
                                </span>
                            )}
                        >
                            <ul className='flex flex-wrap gap-2'>
                                {group.items.map(tool => (
                                    <li key={tool}>
                                        <Tag>
                                            {tool}
                                        </Tag>
                                    </li>
                                ))}
                            </ul>
                        </Panel>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default StackSection
