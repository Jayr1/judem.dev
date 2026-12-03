import type { FC, ReactNode } from 'react'

import { Fragment } from 'react'
import { ArrowRight, Download } from 'lucide-react'
import { profile } from '@/constants/profile'
import ClosingPlasma from '@/components/landing/closing-plasma'
import CursorDrivenParticleTypography from '@/components/landing/particle-typography'
import MarqueeBand from '@/components/landing/marquee-band'

const HeroSection: FC = (): ReactNode => {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate min-h-[min(820px,94vh)] overflow-hidden bg-hero text-chrome"
    >
      {/* Background WebGL Plasma Shader */}
      <div aria-hidden className="pointer-events-auto absolute inset-0 z-0 opacity-70">
        <ClosingPlasma
          themeMode="dark"
          speed={0.8}
          turbulence={1.1}
          mouseInfluence={1.2}
          grain={0.8}
          sparkle={0.6}
          vignette={1.1}
          opacity={0.75}
          interactive
        />
      </div>

      <div className="v2-container relative z-10 flex min-h-[min(720px,calc(94vh-100px))] flex-col justify-end pb-28 pt-16 sm:pb-32 sm:pt-24">
        <p className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.22em] text-chrome/70">
          Portfolio &amp; CV · 2026
        </p>

        {/* Accessible hidden title for SEO & Screen Readers */}
        <h1 id="hero-title" className="sr-only">
          {profile.name} — {profile.roles.join(', ')}
        </h1>

        {/* Interactive Particle Typography */}
        <div className="relative mt-3 h-[120px] w-full max-w-4xl sm:h-[160px] md:h-[190px]">
          <CursorDrivenParticleTypography
            text="JUDE MULISYA"
            fontSize={120}
            fontFamily="Tanker, sans-serif"
            fontWeight={900}
            particleSize={1.8}
            particleDensity={4}
            dispersionStrength={20}
            returnSpeed={0.08}
            color="#FAF6EE"
            className="absolute inset-0"
          />
        </div>

        <p className="mt-4 flex max-w-3xl flex-wrap gap-x-3 gap-y-2 font-sans text-xs font-bold uppercase tracking-[0.14em] text-chrome/90 sm:text-sm">
          {profile.roles.map((role, index) => (
            <Fragment key={role}>
              {index > 0 && <span aria-hidden className="text-lime">·</span>}
              <span>{role}</span>
            </Fragment>
          ))}
        </p>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-chrome/80 sm:text-lg">
          <strong className="font-semibold text-chrome">{profile.summaryLead}</strong>{' '}
          {profile.summaryRest}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-bold text-ink transition hover:bg-lime/90 hover:scale-[1.02] active:scale-[0.98]"
          >
            Get in touch
            <ArrowRight className="size-4" aria-hidden />
          </a>
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-chrome/30 bg-chrome/10 px-6 py-3 text-sm font-semibold text-chrome backdrop-blur-md transition hover:border-chrome/50 hover:bg-chrome/15"
          >
            Download CV
            <Download className="size-4" aria-hidden />
          </a>
        </div>
      </div>

      {/* Marquee Ribbon on Lime Accent */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 z-20 border-t-2 border-ink/20 bg-lime py-3.5 shadow-sm"
      >
        <MarqueeBand
          duration={36}
          fontSize={30}
          asteriskSize={28}
          gap={24}
          color="#141414"
        />
      </div>
    </section>
  )
}

export default HeroSection
