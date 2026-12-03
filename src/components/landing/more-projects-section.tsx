'use client'

import React, { useState, useEffect, useRef, type FC, type ReactNode } from 'react'
import { Megaphone, Palette, Sparkles, ChevronLeft, ChevronRight, Play, Volume2, VolumeX } from 'lucide-react'

const CONCEPT_ART_SET_1 = [
  '/projects/concept-art/concept-1.jpg',
  '/projects/concept-art/concept-2.jpg',
  '/projects/concept-art/concept-3.jpg',
  '/projects/concept-art/concept-4.jpg',
  '/projects/concept-art/concept-5.jpg',
]

const CONCEPT_ART_SET_2 = [
  '/projects/concept-art/character-1.jpg',
  '/projects/concept-art/character-2.jpg',
  '/projects/concept-art/character-3.jpg',
  '/projects/concept-art/character-4.jpg',
]

interface SlideshowProps {
  slides: string[]
  accent?: string
  interval?: number
  altPrefix?: string
}

function ProjectSlideshow({
  slides,
  accent = '#e8c2f8',
  interval = 2000,
  altPrefix = 'Concept art slide',
}: SlideshowProps) {
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, interval)
    return () => clearInterval(timer)
  }, [slides.length, isPaused, interval])

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <div
      className="group/slide relative aspect-square w-full overflow-hidden rounded-xl border border-white/10 bg-[#070707] flex items-center justify-center select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at center, ${accent}15 0%, transparent 75%)`,
        }}
      />

      {slides.map((src, i) => {
        const isActive = i === current
        return (
          <img
            key={src}
            src={src}
            alt={`${altPrefix} ${i + 1}`}
            loading="eager"
            className="absolute inset-0 w-full h-full object-contain p-2 sm:p-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              opacity: isActive ? 1 : 0,
              transform: isActive ? 'scale(1)' : 'scale(1.03)',
              pointerEvents: isActive ? 'auto' : 'none',
            }}
          />
        )
      })}

      {/* Manual Arrow Controls (visible on hover) */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 flex size-7 items-center justify-center rounded-full bg-black/70 text-white/80 backdrop-blur-md border border-white/15 opacity-0 group-hover/slide:opacity-100 transition-opacity hover:bg-black/90 hover:text-white"
          >
            <ChevronLeft className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 flex size-7 items-center justify-center rounded-full bg-black/70 text-white/80 backdrop-blur-md border border-white/15 opacity-0 group-hover/slide:opacity-100 transition-opacity hover:bg-black/90 hover:text-white"
          >
            <ChevronRight className="size-3.5" />
          </button>
        </>
      )}

      {/* Bottom Dot Indicators */}
      {slides.length > 1 && (
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md border border-white/10">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="h-1 rounded-full transition-all duration-300"
              style={{
                width: i === current ? '1rem' : '0.3rem',
                backgroundColor:
                  i === current ? accent : 'rgba(255,255,255,0.3)',
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

interface VideoPlayerProps {
  src: string
  accent?: string
}

function ProjectVideoPlayer({
  src,
  accent = '#b8f4d0',
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)

  const togglePlay = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!videoRef.current) return
    videoRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  return (
    <div
      onClick={togglePlay}
      className="group/video relative aspect-square w-full cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#070707] flex items-center justify-center select-none"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at center, ${accent}15 0%, transparent 75%)`,
        }}
      />

      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="relative z-10 w-full h-full object-contain p-2 sm:p-2.5 transition-transform duration-300 group-hover/video:scale-[1.02]"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Floating Mute/Unmute Pill (visible on hover) */}
      <div className="absolute bottom-2.5 right-2.5 z-20 flex items-center gap-1.5 opacity-0 group-hover/video:opacity-100 transition-opacity duration-200">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          className="flex size-7 items-center justify-center rounded-full bg-black/75 text-white/80 backdrop-blur-md border border-white/15 hover:bg-black/90 hover:text-white transition-colors"
        >
          {isMuted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
        </button>
      </div>

      {/* Center Play Indicator when Paused */}
      {!isPlaying && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
          <div className="flex size-11 items-center justify-center rounded-full bg-black/80 text-white border border-white/20 shadow-lg">
            <Play className="size-5 fill-white translate-x-0.5" />
          </div>
        </div>
      )}
    </div>
  )
}

interface ProjectCardProps {
  index: string
  category: string
  title: string
  description: string
  tags: string[]
  accent: string
  icon: ReactNode
  children?: ReactNode
}

function ProjectCard({
  index,
  category,
  title,
  description,
  tags,
  accent,
  icon,
  children,
}: ProjectCardProps) {
  return (
    <div
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0e0e0e] p-6 sm:p-8 transition-all duration-300 hover:border-white/20 hover:bg-[#121212]"
      style={{
        boxShadow: 'none',
      }}
    >
      {/* Top Meta Header */}
      <div>
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span
              className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/5"
              style={{ color: accent }}
            >
              {icon}
            </span>
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white/50">
                {category}
              </p>
              <h3 className="font-heading text-2xl font-bold uppercase leading-tight tracking-tight text-white sm:text-3xl">
                {title}
              </h3>
            </div>
          </div>

          <span className="font-mono text-xs font-bold text-white/40">
            {index}
          </span>
        </div>

        {/* Description */}
        <p className="mt-5 text-base font-normal leading-relaxed text-white/70">
          {description}
        </p>

        {/* Tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs font-medium text-white/80"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Visual / Media Container */}
      <div className="mt-8">
        {children ? (
          children
        ) : (
          <div className="flex aspect-square w-full flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-[#070707] p-8 text-center">
            <div className="flex size-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 mb-3">
              <Sparkles className="size-5" />
            </div>
            <p className="text-sm font-medium text-white/80">
              Media Showcase Ready
            </p>
            <p className="mt-1 max-w-xs text-xs text-white/40">
              Upload marketing images or slideshow frames to display this project gallery.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export interface MoreProjectsSectionProps {
  sectionIndex?: string
  title?: string
  description?: string
}

const MoreProjectsSection: FC<MoreProjectsSectionProps> = ({
  sectionIndex = '05',
  title = 'More projects',
  description = 'Selected creative deliverables spanning digital concept art, 3D explorations, and growth marketing collateral.',
}) => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-b border-white/10 bg-[#030303] py-20 text-white sm:py-28"
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-8">
        <header className="max-w-2xl">
          <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white/60">
            <span className="rounded-md border border-white/20 bg-white/5 px-2 py-0.5 text-white">
              {sectionIndex}
            </span>
            MORE PROJECTS
          </p>
          <h2
            id="projects-title"
            className="mt-5 font-heading text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {title}
          </h2>
          <p className="mt-5 text-base font-normal leading-relaxed text-white/60 sm:text-lg">
            {description}
          </p>
        </header>

        {/* 2 Featured Project Cards */}
        <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:mt-16 lg:grid-cols-2">
          {/* Project 1: Marketing Material */}
          <ProjectCard
            index="01"
            category="Campaign & Growth Collateral"
            title="Marketing Material"
            description="Campaign creatives, launch promotional assets, social video motion cuts, ad variants, and conversion-optimized graphic design."
            tags={['Ad Creatives', 'Motion Graphics', 'Figma', 'After Effects', 'Social Cuts']}
            accent="#b8f4d0"
            icon={<Megaphone className="size-5" />}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
              {/* Video 1: Launch Promo */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between px-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white/50">
                    Video 01 &bull; Launch Promo
                  </span>
                  <span className="font-mono text-[10px] font-medium text-white/40">
                    16:9 Cut
                  </span>
                </div>
                <ProjectVideoPlayer
                  src="/projects/marketing/clariflow-promo.mp4"
                  accent="#b8f4d0"
                />
              </div>

              {/* Video 2: Mobile Social Ad Flow */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between px-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white/50">
                    Video 02 &bull; Ad Flow Motion
                  </span>
                  <span className="font-mono text-[10px] font-medium text-white/40">
                    9:16 Social
                  </span>
                </div>
                <ProjectVideoPlayer
                  src="/projects/marketing/ad-flow-1.mp4"
                  accent="#b8f4d0"
                />
              </div>
            </div>
          </ProjectCard>

          {/* Project 2: Concept Art (dual slideshow: 3D Artifacts + Characters & Worlds) */}
          <ProjectCard
            index="02"
            category="Visual Development & 3D"
            title="Concept Art"
            description="World-building illustrations, 3D digital environments, stylized key art, character explorations, and visual storytelling."
            tags={['Blender 3D', 'Cinema 4D', 'Photoshop', 'Key Art', 'World Building']}
            accent="#e8c2f8"
            icon={<Palette className="size-5" />}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
              {/* Set 1: 3D Geometric Artifacts */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between px-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white/50">
                    Set 01 &bull; 3D Artifacts
                  </span>
                  <span className="font-mono text-[10px] font-medium text-white/40">
                    5 renders
                  </span>
                </div>
                <ProjectSlideshow
                  slides={CONCEPT_ART_SET_1}
                  accent="#e8c2f8"
                  interval={2000}
                  altPrefix="3D Concept Art Artifact"
                />
              </div>

              {/* Set 2: Characters & Worlds */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between px-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white/50">
                    Set 02 &bull; Worlds & Figures
                  </span>
                  <span className="font-mono text-[10px] font-medium text-white/40">
                    4 artworks
                  </span>
                </div>
                <ProjectSlideshow
                  slides={CONCEPT_ART_SET_2}
                  accent="#b8f4d0"
                  interval={2400}
                  altPrefix="Sci-Fi Character & World Concept Art"
                />
              </div>
            </div>
          </ProjectCard>
        </div>
      </div>
    </section>
  )
}

export default MoreProjectsSection
