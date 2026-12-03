'use client'

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react'

export type SplitPanelItem = {
  num: string
  question: string
  answer: string
  /** Poster / cross-fade image (used when no video). */
  img: string
  /** Optional portfolio showcase video for the right panel. */
  videoSrc?: string
}

type Props = {
  eyebrow?: string
  header?: ReactNode
  items?: SplitPanelItem[]
  defaultOpen?: number
  /** Shown when the active item uses video. */
  mediaCaption?: string
  /** Pin the panel and advance highlights while scrolling (Clariflow “three loops” style). */
  scrollLinked?: boolean
  /** Scroll runway height per highlight when `scrollLinked` (vh). */
  scrollStepVh?: number
}

function getScrollRoot(start: HTMLElement): Window | HTMLElement {
  let node: HTMLElement | null = start.parentElement
  while (node) {
    const { overflowY } = getComputedStyle(node)
    if (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') {
      return node
    }
    node = node.parentElement
  }
  return window
}

function getPinTopPx(stack: HTMLElement): number {
  const pin = stack.querySelector<HTMLElement>('.cue-scroll-stack__pin')
  if (!pin) return 80
  const raw = getComputedStyle(pin).top
  const vh = window.innerHeight
  if (raw.endsWith('vh')) return (parseFloat(raw) / 100) * vh
  if (raw.endsWith('px')) return parseFloat(raw)
  return 80
}

function useNarrowViewport() {
  const [narrow, setNarrow] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)')
    const sync = () => setNarrow(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return narrow
}

function useScrollLinkedHighlights(
  enabled: boolean,
  count: number,
  stackRef: RefObject<HTMLDivElement | null>,
  defaultOpen: number,
  scrollStepVh: number
) {
  const [activeIndex, setActiveIndex] = useState(defaultOpen)

  useEffect(() => {
    if (!enabled || count === 0) return

    const stack = stackRef.current
    if (!stack) return

    const scrollRoot = getScrollRoot(stack)

    const updateActiveFromScroll = () => {
      const el = stackRef.current
      if (!el) return

      const stackTop = el.getBoundingClientRect().top
      const pinTop = getPinTopPx(el)
      const viewport =
        scrollRoot === window
          ? window.innerHeight
          : (scrollRoot as HTMLElement).clientHeight
      const stepPx = (scrollStepVh / 100) * viewport

      if (stackTop > pinTop) {
        setActiveIndex(defaultOpen)
        return
      }

      const intoStack = pinTop - stackTop
      const idx = Math.min(count - 1, Math.max(0, Math.floor(intoStack / stepPx)))
      setActiveIndex(idx)
    }

    updateActiveFromScroll()
    scrollRoot.addEventListener('scroll', updateActiveFromScroll, { passive: true })
    window.addEventListener('resize', updateActiveFromScroll)

    return () => {
      scrollRoot.removeEventListener('scroll', updateActiveFromScroll)
      window.removeEventListener('resize', updateActiveFromScroll)
    }
  }, [enabled, count, defaultOpen, scrollStepVh, stackRef])

  return activeIndex
}

export default function CueSplitPanelImageSyncedFaqFeatures({
  eyebrow = 'Highlights',
  header,
  items = [],
  defaultOpen = 0,
  mediaCaption,
  scrollLinked = false,
  scrollStepVh = 52,
}: Props) {
  const stackRef = useRef<HTMLDivElement | null>(null)
  const sentinelRefs = useRef<(HTMLDivElement | null)[]>([])
  const narrow = useNarrowViewport()
  const scrollLinkActive = scrollLinked && !narrow

  const scrollActive = useScrollLinkedHighlights(
    scrollLinkActive,
    items.length,
    stackRef,
    defaultOpen,
    scrollStepVh
  )

  const [manualActive, setManualActive] = useState<number | null>(
    items.length > 0 ? defaultOpen : null
  )
  const [tapOverride, setTapOverride] = useState<number | null>(null)
  const [lastMedia, setLastMedia] = useState<number>(
    items.length > 0 ? defaultOpen : 0
  )

  const active = scrollLinkActive
    ? (tapOverride ?? scrollActive)
    : manualActive

  useEffect(() => {
    if (tapOverride !== null && scrollActive === tapOverride) {
      setTapOverride(null)
    }
  }, [scrollActive, tapOverride])

  useEffect(() => {
    if (typeof active === 'number') {
      setLastMedia(active)
    }
  }, [active])

  const onClick = (i: number) => {
    if (scrollLinkActive) {
      setTapOverride(i)
      setLastMedia(i)
      const step = sentinelRefs.current[i]
      const reduceMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      step?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'center',
      })
      return
    }
    if (narrow && scrollLinked) {
      if (manualActive === i) {
        setManualActive(null)
        return
      }
      setManualActive(i)
      setLastMedia(i)
      return
    }
    if (manualActive === i) {
      setManualActive(null)
      return
    }
    setManualActive(i)
    setLastMedia(i)
  }

  if (items.length === 0) return null

  const activeItem = items[lastMedia]
  const showVideo =
    Boolean(activeItem?.videoSrc) &&
    items.some((it) => it.videoSrc === activeItem?.videoSrc)

  const panel = (
    <div className='cue-split-panel'>
      <aside className='cue-split-panel__left'>
        {eyebrow ? <span className='cue-split-panel__eyebrow'>{eyebrow}</span> : null}
        {header ? <div className='cue-split-panel__header'>{header}</div> : null}

        <div className='cue-split-panel__faq'>
          {items.map((it, i) => (
            <div
              key={it.num}
              className={`cue-split-panel__item${active === i ? ' is-open' : ''}`}
            >
              <button
                className='cue-split-panel__row'
                type='button'
                onClick={() => onClick(i)}
                aria-expanded={active === i}
              >
                <span className='cue-split-panel__num'>{it.num}</span>
                <span className='cue-split-panel__q'>{it.question}</span>
                <span className='cue-split-panel__icon' aria-hidden>
                  <span className='cue-split-panel__icon-v' />
                  <span className='cue-split-panel__icon-h' />
                </span>
              </button>
              <div className='cue-split-panel__body'>
                <span aria-hidden />
                <div className='cue-split-panel__content-wrap'>
                  <div className='cue-split-panel__content'>
                    <p>{it.answer}</p>
                  </div>
                </div>
                <span aria-hidden />
              </div>
            </div>
          ))}
        </div>
      </aside>

      <aside className='cue-split-panel__right' aria-hidden={active === null}>
        {items.map((it, i) =>
          it.videoSrc ? (
            <video
              key={it.num}
              className={`cue-split-panel__right-media cue-split-panel__right-media--video${
                lastMedia === i ? ' is-active' : ''
              }`}
              src={it.videoSrc}
              autoPlay={lastMedia === i}
              muted
              loop
              playsInline
              preload='metadata'
            />
          ) : (
            <img
              key={it.num}
              className={`cue-split-panel__right-media cue-split-panel__right-media--image${
                lastMedia === i ? ' is-active' : ''
              }`}
              src={it.img}
              alt=''
              draggable={false}
            />
          )
        )}
        {showVideo && mediaCaption ? (
          <p className='cue-split-panel__caption'>{mediaCaption}</p>
        ) : null}
      </aside>
    </div>
  )

  if (!scrollLinkActive) return panel

  return (
    <div
      ref={stackRef}
      className='cue-scroll-stack'
      style={
        {
          '--cue-scroll-step': `${scrollStepVh}vh`,
        } as CSSProperties
      }
    >
      <div className='cue-scroll-stack__pin'>{panel}</div>
      {items.map((it, i) => (
        <div
          key={it.num}
          ref={(el) => {
            sentinelRefs.current[i] = el
          }}
          className='cue-scroll-stack__step'
          data-index={i}
          aria-hidden
        />
      ))}
    </div>
  )
}