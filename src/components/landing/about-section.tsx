import type { FC, ReactNode } from 'react'

import { cn } from '@/lib/utils'
import SectionHeading from '@/components/landing/section-heading'
import Tag from '@/components/landing/tag'
import { ACCENT_BG } from '@/constants/accents'
import { aboutParagraphs, disciplines } from '@/constants/profile'

const AboutSection: FC = (): ReactNode => {
    return (
        <section id='about' aria-labelledby='about-title' className='border-b border-white/10 bg-[#030303] py-20 text-white sm:py-28'>
            <div className='mx-auto max-w-7xl px-5 sm:px-8'>
                <div className='grid gap-8 lg:grid-cols-12 lg:gap-12'>
                    <SectionHeading
                        index='01'
                        label="About"
                        title="From first sketch to shipped product."
                        titleId='about-title'
                        tone='dark'
                        className='lg:col-span-7'
                    />

                    <div className='reveal space-y-5 text-lg leading-relaxed text-white/60 text-pretty lg:col-span-5 lg:pt-12'>
                        {aboutParagraphs.map(paragraph => (
                            <p key={paragraph}>
                                {paragraph}
                            </p>
                        ))}
                    </div>
                </div>

                <ul className='mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4'>
                    {disciplines.map((discipline, index) => {
                        const Icon = discipline.icon

                        return (
                            <li key={discipline.title} className='reveal'>
                                <article
                                    className='flex h-full flex-col rounded-2xl border border-white/10 bg-[#0e0e0e] p-6 transition duration-200 hover:border-white/25 hover:bg-[#121212] motion-reduce:transition-none'
                                >
                                    <div className='flex items-start justify-between gap-4'>
                                        <span className='grid size-12 place-items-center rounded-xl border border-white/15 bg-white/5 text-white'>
                                            <Icon className='size-6' aria-hidden='true' />
                                        </span>

                                        <span aria-hidden='true' className='font-mono text-sm font-bold text-white/40'>
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                    </div>

                                    <h3 className='mt-8 font-heading text-2xl font-bold uppercase leading-tight tracking-tight text-white'>
                                        {discipline.title}
                                    </h3>

                                    <p className='mt-3 text-[0.95rem] leading-relaxed text-white/60'>
                                        {discipline.description}
                                    </p>

                                    <ul aria-label="Key tools" className='mt-auto flex flex-wrap gap-1.5 pt-6'>
                                        {discipline.tools.map(tool => (
                                            <li key={tool}>
                                                <Tag>{tool}</Tag>
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </section>
    )
}

export default AboutSection
