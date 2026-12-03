import type { FC, ReactNode } from 'react'
import ExperienceSectionPanels from '@/components/landing/experience-section-panels'

const ExperienceSection: FC = (): ReactNode => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-b border-white/10 bg-[#030303] py-20 text-white sm:py-28"
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-8">
        <header className="max-w-2xl">
          <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white/60">
            <span className="rounded-md border border-white/20 bg-white/5 px-2 py-0.5 text-white">
              02
            </span>
            EXPERIENCE
          </p>
          <h2
            id="experience-title"
            className="mt-5 font-heading text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Experience
          </h2>
          <p className="mt-5 text-base font-normal leading-relaxed text-white/60 sm:text-lg">
            Founding a product, shaping a startup brand, and years of freelance 3D, code and writing.
          </p>
        </header>

        <div className="mt-12 sm:mt-16">
          <ExperienceSectionPanels />
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection
