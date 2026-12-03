'use client'
/* eslint-disable @next/next/no-img-element */

import React, { useCallback, useEffect, useRef, useState } from 'react'

export type Experience = {
  company: string
  qualifier?: string
  role?: string
  period: string
  mode: string
  href?: string
  accent: string
  tags: string[]
  videoSrc?: string
  videoPosition?: string
  videoFit?: 'cover' | 'contain'
  mediaCaption?: string
  highlights: [string, string][]
  images: string[]
  stepMedia?: Record<
    number,
    | {
        type: 'slideshow'
        slides: string[]
      }
    | {
        type: 'image'
        imageSrc: string
      }
  >
}

export const EXPERIENCES: Experience[] = [
  {
    company: 'Clariflow',
    role: 'Founder & Full-Stack Product Engineer',
    period: '2026 – Present',
    mode: 'Remote',
    href: 'https://clariflow.net',
    accent: '#d4f58a',
    tags: [
      'TypeScript',
      'Next.js',
      'Supabase',
      'Vercel',
      'Capacitor',
      'Polar (Stripe)',
      'RevenueCat',
      'Figma',
      'Notion CMS',
    ],
    videoSrc: '/media/clariflow-landing-scroll.mp4',
    videoPosition: 'top center',
    mediaCaption: 'Landing page scroll-through — Clariflow marketing site',
    stepMedia: {
      1: {
        type: 'slideshow',
        slides: [
          '/projects/clariflow/slide-1.jpg',
          '/projects/clariflow/slide-2.png',
          '/projects/clariflow/slide-3.png',
          '/projects/clariflow/slide-4.png',
        ],
      },
      2: {
        type: 'slideshow',
        slides: [
          '/projects/clariflow/mobile-slide-1.jpg',
          '/projects/clariflow/mobile-slide-2.jpg',
          '/projects/clariflow/mobile-slide-3.jpg',
        ],
      },
      4: {
        type: 'image',
        imageSrc: '/projects/clariflow/growth-operations-pipeline.jpg',
      },
    },
    images: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556742049-0cfed4f6b45d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    ],
    highlights: [
      [
        'Full-Stack Web Architecture',
        'Engineered and deployed an end-to-end web application on Vercel with Next.js, React and TypeScript, using Supabase as the PostgreSQL database and auth layer.',
      ],
      [
        'Visual Identity & UI/UX Systems',
        'Directed the complete brand identity and product design, from wireframes to high-fidelity Figma prototypes, and built responsive, full-featured desktop and mobile experiences.',
      ],
      [
        'Mobile Client & Google Play Release',
        'Packaged and published the mobile app with Android Studio and Capacitor, with native Google OAuth and Capgo social login, deep links, and Google Play release management with ASO.',
      ],
      [
        'Billing & Webhook Infrastructure',
        'Set up billing and payment channels with Polar.sh, powered by Stripe, for web subscriptions and RevenueCat for Google Play in-app purchases.',
      ],
      [
        'Growth Operations & Content CMS',
        'Designed a Notion-based CMS for content scheduling, performance feedback and goal tracking, and used web crawling (Apify, Firecrawl) and lead generation (Explee) to drive targeted campaigns across reels, statics, SEO, AEO and ASO.',
      ],
    ],
  },
  {
    company: 'Catabatics',
    qualifier: 'Hydrotech startup',
    role: 'Creative Lead',
    period: '2026',
    mode: 'Contract',
    href: 'https://catabatics.framer.website/',
    accent: '#d8dbff',
    tags: [
      'Brand Identity',
      'Figma',
      'Framer',
      'Illustrator',
      'InDesign',
      'Market Research',
    ],
    videoSrc: '/media/catabatics-site-scroll.mp4',
    videoPosition: 'center',
    videoFit: 'contain',
    mediaCaption: 'Site scroll-through — Catabatics marketing site (Framer)',
    images: [
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=1200&q=80',
    ],
    highlights: [
      [
        'Brand & Visual Systems',
        'Developed logo direction, visual-system exploration and presentation assets for a greenhouse-cooling hydrotech venture.',
      ],
      [
        'Web, Pitch & Copy',
        'Designed the website and investor-facing materials in Figma, Framer, Illustrator and InDesign, shaping hierarchy, narrative flow and copy across web, pitch and positioning.',
      ],
      [
        'Research & Venture Framing',
        'Assessed core technology assumptions, risks and practical implications, ran competitor and market-positioning research, and refined product messaging around use case, audience and differentiation.',
      ],
    ],
  },
  {
    company: 'Creative Freelance & Writing',
    period: '2016 – 2023',
    mode: 'Freelance',
    accent: '#fbe68a',
    tags: [
      'Blender 3D',
      'Cinema 4D',
      'Motion Graphics',
      'Clip Studio Paint',
      'Adobe Suite',
      'Creative Coding',
      'Product Marketing',
      'Technical Writing',
    ],
    videoSrc: '/media/creative-freelance-loop.mp4',
    videoPosition: 'center',
    images: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1455395578943-5ab162264988?auto=format&fit=crop&w=1200&q=80',
    ],
    highlights: [
      [
        '3D & Digital Media',
        'Produced commissioned digital art, visual brand assets, motion design and concept art with Blender 3D, Cinema 4D, After Effects and Photoshop.',
      ],
      [
        'Creative Coding & Prototyping',
        'Built generative visual experiments and interactive browser prototypes with p5.js and Processing.js.',
      ],
      [
        'Academic & Technical Writing',
        'Delivered specialized research, academic ghost-writing and editing for university students and professionals via Expwrite.com, and maintained technical essay publications.',
      ],
    ],
  },
]

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n))
}

const CARD_CSS = `
.exp-track {
  position: relative;
  width: 100%;
}

.exp-pin {
  position: sticky;
  width: 100%;
  z-index: 10;
}

.exp-card {
  width: 100%;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  background: #0e0e0e;
  overflow: hidden;
  color: #ffffff;
  box-shadow: 0 20px 48px -12px rgba(0, 0, 0, 0.65);
}

.exp-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.6);
}

.exp-split {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(320px, 0.95fr);
  width: 100%;
  min-height: min(62vh, 33rem);
}

.exp-left {
  position: relative;
  background: #0e0e0e;
  padding: 1.75rem 1.5rem;
  display: flex;
  flex-direction: column;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
}

@media (min-width: 640px) {
  .exp-left {
    padding: 2rem 2.25rem;
  }
}

.exp-eyebrow {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
  margin-bottom: 0.75rem;
}

.exp-header h3 {
  margin: 0;
  font-family: "Tanker", "Geist", system-ui, sans-serif;
  font-size: 1.85rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.15;
  color: #ffffff;
}

.exp-header h3 a {
  color: inherit;
  text-decoration: none;
}

.exp-header h3 a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.exp-qualifier {
  margin: 0.35rem 0 0;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
}

.exp-role {
  margin: 0.45rem 0 0;
  font-size: 1.05rem;
  font-weight: 500;
  line-height: 1.35;
  color: rgba(255, 255, 255, 0.85);
}

.exp-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  margin: 0.75rem 0 1.25rem;
  padding: 0;
  list-style: none;
}

.exp-tags li {
  padding: 0.25rem 0.65rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.625rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.8);
}

.exp-steps {
  margin-top: auto;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.exp-step {
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.exp-step-btn {
  appearance: none;
  border: none;
  background: transparent;
  width: 100%;
  display: grid;
  grid-template-columns: 2rem 1fr 1.25rem;
  column-gap: 0.75rem;
  align-items: center;
  padding: 0.85rem 0;
  cursor: pointer;
  text-align: left;
  color: rgba(255, 255, 255, 0.5);
  transition: color 0.25s ease;
  font-family: inherit;
}

.exp-step.is-open .exp-step-btn {
  color: #ffffff;
}

.exp-step:not(.is-open):hover .exp-step-btn {
  color: rgba(255, 255, 255, 0.8);
}

.exp-step-num {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.5);
}

.exp-step.is-open .exp-step-num {
  color: #ffffff;
}

.exp-step-title {
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.25;
}

.exp-step-icon {
  position: relative;
  width: 0.875rem;
  height: 0.875rem;
  justify-self: end;
  display: inline-block;
}

.exp-step-icon-v,
.exp-step-icon-h {
  position: absolute;
  background: rgba(255, 255, 255, 0.85);
  transition: transform 0.3s ease;
}

.exp-step-icon-v {
  left: 50%;
  top: 0;
  width: 2px;
  height: 100%;
  transform: translateX(-50%);
}

.exp-step-icon-h {
  left: 0;
  top: 50%;
  width: 100%;
  height: 2px;
  transform: translateY(-50%);
}

.exp-step.is-open .exp-step-icon-v {
  transform: translateX(-50%) rotate(90deg);
}

.exp-step.is-open .exp-step-icon-h {
  transform: translateY(-50%) rotate(180deg);
}

.exp-step-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.exp-step.is-open .exp-step-body {
  grid-template-rows: 1fr;
}

.exp-step-content {
  overflow: hidden;
  min-height: 0;
}

.exp-step-content p {
  padding: 0 0 1rem 2.75rem;
  margin: 0;
  font-size: 0.885rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.65);
}

.exp-right {
  position: relative;
  overflow: hidden;
  background: #050505;
  min-height: 16rem;
}

.exp-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  background: #0c0c0c;
}

.exp-img-stack {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.exp-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  filter: blur(8px) saturate(1.1);
  transform: scale(1.08);
  transition:
    opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1),
    filter 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}

.exp-img.is-active {
  opacity: 1;
  filter: blur(0px) saturate(1.05);
  transform: scale(1);
}

.exp-caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 5;
  padding: 0.65rem 1rem;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.75);
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.85));
  pointer-events: none;
}

@media (max-width: 900px) {
  .exp-split {
    grid-template-columns: 1fr;
    grid-template-rows: auto min(36vh, 22rem);
  }

  .exp-left {
    border-right: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }
}
`

function AutoSlideshow({
  slides,
  accent,
}: {
  slides: string[]
  accent?: string
}) {
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 1800)
    return () => clearInterval(timer)
  }, [slides.length, isPaused])

  return (
    <div
      className="absolute inset-0 w-full h-full overflow-hidden bg-[#070707] flex items-center justify-center select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_0%,transparent_70%)] pointer-events-none" />

      {slides.map((src, i) => {
        const isActive = i === current
        return (
          <img
            key={src}
            src={src}
            alt="Clariflow UI mockup screen"
            loading="eager"
            className="absolute inset-0 w-full h-full object-contain p-2 sm:p-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              opacity: isActive ? 1 : 0,
              transform: isActive ? 'scale(1)' : 'scale(1.025)',
              pointerEvents: isActive ? 'auto' : 'none',
            }}
          />
        )
      })}

      {slides.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: i === current ? '1.25rem' : '0.375rem',
                backgroundColor:
                  i === current ? (accent || '#ffffff') : 'rgba(255,255,255,0.3)',
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function ExperienceCardTrack({
  exp,
  index,
}: {
  exp: Experience
  index: number
}) {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const pinRef = useRef<HTMLDivElement | null>(null)
  const [activeStep, setActiveStep] = useState(0)
  const [cardHeight, setCardHeight] = useState(0)
  const [pinTopPx, setPinTopPx] = useState(72)

  const stepsCount = exp.highlights.length
  // 24vh of scroll per step while pinned provides comfortable, responsive scrub speed
  const VH_PER_STEP = 24

  useEffect(() => {
    const pin = pinRef.current
    if (!pin) return

    const syncMetrics = () => {
      const h = pin.offsetHeight
      setCardHeight(h)
      // Vertically center the card within the viewport (with a 72px minimum top below the site header)
      const vh = window.innerHeight
      const idealTop = Math.max(72, Math.floor((vh - h) / 2))
      setPinTopPx(idealTop)
    }

    syncMetrics()
    const ro = new ResizeObserver(syncMetrics)
    ro.observe(pin)
    window.addEventListener('resize', syncMetrics)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', syncMetrics)
    }
  }, [])

  useEffect(() => {
    const track = trackRef.current
    const pin = pinRef.current
    if (!track || !pin) return

    let ticking = false
    const sync = () => {
      ticking = false
      const rect = track.getBoundingClientRect()
      const totalScroll = track.offsetHeight - pin.offsetHeight
      if (totalScroll <= 0) return

      // When track.top reaches pinTopPx, the card locks into its sticky position.
      // Further scrolling is halted on this card while progress goes from 0 to 1.
      const scrolled = pinTopPx - rect.top
      const progress = clamp(scrolled / totalScroll, 0, 1)

      const stepFloat = progress * stepsCount
      const stepIdx = clamp(Math.floor(stepFloat), 0, stepsCount - 1)
      setActiveStep(stepIdx)
    }

    const onScrollOrResize = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(sync)
      }
    }

    sync()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize)
    return () => {
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [pinTopPx, stepsCount])

  const scrollToStep = useCallback(
    (stepIdx: number) => {
      setActiveStep(stepIdx)
      const track = trackRef.current
      const pin = pinRef.current
      if (!track || !pin) return

      const totalScroll = track.offsetHeight - pin.offsetHeight
      if (totalScroll <= 0) return

      // Center within the step's scroll slice
      const targetProgress = (stepIdx + 0.5) / stepsCount
      const targetY =
        window.scrollY + (track.getBoundingClientRect().top - pinTopPx) + targetProgress * totalScroll
      window.scrollTo({
        top: targetY,
        behavior: 'smooth',
      })
    },
    [pinTopPx, stepsCount]
  )

  const imageIndex = activeStep % (exp.images.length || 1)

  return (
    <div
      ref={trackRef}
      className="exp-track"
      style={{
        // Total track height equals the card height plus the exact scroll distance needed to scrub through its steps
        height:
          cardHeight > 0
            ? `calc(${cardHeight}px + ${stepsCount * VH_PER_STEP}vh)`
            : `${stepsCount * VH_PER_STEP + 80}vh`,
      }}
    >
      <div
        ref={pinRef}
        className="exp-pin"
        style={{ top: `${pinTopPx}px` }}
      >
        <article className="exp-card">
          <div className="exp-bar">
            <div className="flex items-center gap-3">
              <span>{exp.period}</span>
              <span className="opacity-40">/</span>
              <span>{exp.mode}</span>
            </div>
            <span className="text-white/80">
              Step 0{activeStep + 1} / 0{exp.highlights.length}
            </span>
          </div>

          <div className="exp-split">
            {/* Left copy & interactive accordion */}
            <div className="exp-left">
              <div className="exp-eyebrow">
                0{index + 1} · Selected work
              </div>

              <div className="exp-header">
                <h3>
                  {exp.href ? (
                    <a href={exp.href} target="_blank" rel="noopener noreferrer">
                      {exp.company}
                    </a>
                  ) : (
                    exp.company
                  )}
                </h3>
                {exp.qualifier ? <p className="exp-qualifier">{exp.qualifier}</p> : null}
                {exp.role ? <p className="exp-role">{exp.role}</p> : null}
                <ul className="exp-tags" aria-label="Tools and skills">
                  {exp.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>

              <div className="exp-steps">
                {exp.highlights.map(([title, answer], i) => {
                  const isOpen = i === activeStep
                  return (
                    <div
                      key={title}
                      className={`exp-step${isOpen ? ' is-open' : ''}`}
                    >
                      <button
                        type="button"
                        className="exp-step-btn"
                        onClick={() => scrollToStep(i)}
                        aria-expanded={isOpen}
                      >
                        <span className="exp-step-num">0{i + 1}</span>
                        <span className="exp-step-title">{title}</span>
                        <span className="exp-step-icon" aria-hidden="true">
                          <span className="exp-step-icon-v" />
                          <span className="exp-step-icon-h" />
                        </span>
                      </button>

                      <div className="exp-step-body">
                        <div className="exp-step-content">
                          <p>{answer}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Right media stage */}
            <aside className="exp-right">
              {exp.stepMedia?.[activeStep]?.type === 'slideshow' &&
              exp.stepMedia[activeStep].slides?.length ? (
                <AutoSlideshow
                  key={`${exp.company}-slideshow-${activeStep}`}
                  slides={exp.stepMedia[activeStep].slides}
                  accent={exp.accent}
                />
              ) : exp.stepMedia?.[activeStep]?.type === 'image' &&
                exp.stepMedia[activeStep].imageSrc ? (
                <div
                  key={`${exp.company}-img-${activeStep}`}
                  className="absolute inset-0 w-full h-full overflow-hidden bg-[#070707] flex items-center justify-center p-2 sm:p-4 select-none"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_0%,transparent_70%)] pointer-events-none" />
                  <img
                    src={exp.stepMedia[activeStep].imageSrc}
                    alt="Growth Operations Editorial Pipeline"
                    loading="eager"
                    className="w-full h-full object-contain rounded-lg border border-white/10 shadow-2xl transition-all duration-500"
                  />
                </div>
              ) : exp.videoSrc ? (
                <video
                  key={exp.videoSrc}
                  className="exp-video"
                  src={exp.videoSrc}
                  style={{
                    objectFit: exp.videoFit || 'cover',
                    objectPosition: exp.videoPosition || 'top center',
                  }}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                />
              ) : (
                <div className="exp-img-stack">
                  {exp.images.map((img, i) => (
                    <img
                      key={img}
                      className={`exp-img${i === imageIndex ? ' is-active' : ''}`}
                      src={img}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                  {exp.mediaCaption ? (
                    <p className="exp-caption">{exp.mediaCaption}</p>
                  ) : null}
                </div>
              )}
            </aside>
          </div>
        </article>
      </div>
    </div>
  )
}

export default function ExperienceSectionPanels() {
  return (
    <div className="flex flex-col gap-12 sm:gap-20">
      <style>{CARD_CSS}</style>
      {EXPERIENCES.map((exp, index) => (
        <ExperienceCardTrack key={exp.company} exp={exp} index={index} />
      ))}
    </div>
  )
}
