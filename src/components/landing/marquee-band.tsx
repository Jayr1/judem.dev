'use client'

import React, { useId } from 'react'

export interface MarqueeBandProps {
  items?: string[]
  duration?: number
  fontSize?: number
  asteriskSize?: number
  gap?: number
  itemPaddingX?: number
  color?: string
  className?: string
  style?: React.CSSProperties
}

const DEFAULT_ITEMS = [
  'PRODUCT STRATEGY',
  '*',
  'UI/UX DESIGN SYSTEMS',
  '*',
  'WEB & MOBILE ENGINEERING',
  '*',
  'AGENTIC AI',
  '*',
  '3D & MOTION',
  '*',
  'CREATIVE CODING',
  '*',
]

function renderSegments(
  items: string[],
  fontSize: number,
  asteriskSize: number,
  itemPaddingX: number,
  color: string,
  keyPrefix: string
) {
  return items
    .filter((s) => s && s.length > 0)
    .map((item, index) => {
      const isStar = item.trim() === '*'
      if (isStar) {
        return (
          <span
            key={`${keyPrefix}-star-${index}`}
            style={{
              fontSize: asteriskSize,
              fontWeight: 900,
              lineHeight: 1,
              color,
              flexShrink: 0,
            }}
          >
            *
          </span>
        )
      }
      return (
        <span
          key={`${keyPrefix}-item-${index}`}
          style={{
            fontSize,
            fontWeight: 900,
            lineHeight: 1,
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            paddingLeft: itemPaddingX,
            paddingRight: itemPaddingX,
            color,
            flexShrink: 0,
            fontFamily: 'Tanker, Geist, system-ui, sans-serif',
          }}
        >
          {item}
        </span>
      )
    })
}

export default function MarqueeBand({
  items = DEFAULT_ITEMS,
  duration = 48,
  fontSize = 36,
  asteriskSize = 32,
  gap = 20,
  itemPaddingX = 0,
  color = '#141414',
  className,
  style,
}: MarqueeBandProps) {
  const rawId = useId()
  const animId = rawId.replace(/[^a-zA-Z0-9]/g, '')

  const segmentsA = renderSegments(items, fontSize, asteriskSize, itemPaddingX, color, 'a')
  const segmentsB = renderSegments(items, fontSize, asteriskSize, itemPaddingX, color, 'b')

  return (
    <div
      aria-hidden
      className={className}
      style={{
        width: '100%',
        overflow: 'hidden',
        position: 'relative',
        ...style,
      }}
    >
      <style>{`
        @keyframes marquee-${animId} {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .marquee-track-${animId} {
          display: flex;
          flex-direction: row;
          width: max-content;
          will-change: transform;
          animation: marquee-${animId} ${duration}s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track-${animId} {
            animation: none !important;
          }
        }
      `}</style>
      <div className={`marquee-track-${animId}`}>
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap, flexShrink: 0 }}>
          {segmentsA}
        </div>
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap, flexShrink: 0 }}>
          {segmentsB}
        </div>
      </div>
    </div>
  )
}
