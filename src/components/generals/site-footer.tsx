import type { FC, ReactNode } from 'react'
import Link from 'next/link'

import { ArrowUp } from 'lucide-react'
import { profile } from '@/constants/profile'
import WavesShaderBackground from '@/components/generals/waves-shader-background'

const SiteFooter: FC = (): ReactNode => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#1A1423] text-white">
      {/* Animated WebGL Waves Shader Background */}
      <WavesShaderBackground />

      {/* Gentle vignette to ensure pristine contrast while keeping the waves shader vibrant */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/40"
      />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="inline-flex flex-col gap-1 rounded-2xl border border-white/10 bg-black/40 px-5 py-3.5 backdrop-blur-md">
          <p className="font-heading text-lg font-black uppercase tracking-tight text-white drop-shadow-sm">
            {profile.name}
          </p>

          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
            &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> &middot; {profile.roles.join(' & ')}
          </p>
        </div>

        <Link
          href="/#hero"
          className="inline-flex h-11 items-center gap-2 self-start rounded-full border border-white/20 bg-black/50 px-5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/50 hover:bg-black/70 sm:self-auto"
        >
          Back to top
          <ArrowUp className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </footer>
  )
}

export default SiteFooter
