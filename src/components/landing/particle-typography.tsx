'use client'

import React, { useCallback, useEffect, useRef } from 'react'

interface Particle {
  ox: number
  oy: number
  x: number
  y: number
  vx: number
  vy: number
}

export interface ParticleTypographyProps {
  text?: string
  fontSize?: number
  fontFamily?: string
  fontWeight?: number
  particleSize?: number
  particleDensity?: number
  dispersionStrength?: number
  returnSpeed?: number
  color?: string
  className?: string
  style?: React.CSSProperties
}

export default function CursorDrivenParticleTypography({
  text = 'JUDE MULISYA',
  fontSize = 112,
  fontFamily = 'Inter, sans-serif',
  fontWeight = 700,
  particleSize = 1.6,
  particleDensity = 5,
  dispersionStrength = 18,
  returnSpeed = 0.09,
  color = '#F5F5F0',
  className,
  style,
}: ParticleTypographyProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ x: -9999, y: -9999, active: false })
  const rafRef = useRef<number | null>(null)
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1, ox: 0, oy: 0 })

  const buildParticles = useCallback(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas || !text.trim()) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const rect = container.getBoundingClientRect()
    const w = Math.max(Math.floor(rect.width), 280)
    const h = Math.max(Math.floor(fontSize * 1.35), 80)

    canvas.width = Math.floor(w * dpr)
    canvas.height = Math.floor(h * dpr)
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    sizeRef.current = { w, h, dpr, ox: 0, oy: 0 }

    const off = document.createElement('canvas')
    const ctx = off.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    let fs = fontSize
    ctx.font = `${fontWeight} ${fs}px ${fontFamily}`
    let tw = ctx.measureText(text).width
    const maxW = w * 0.96
    if (tw > maxW) {
      fs = Math.floor((fs * maxW) / tw)
      ctx.font = `${fontWeight} ${fs}px ${fontFamily}`
      tw = ctx.measureText(text).width
    }

    const pad = 24
    off.width = Math.ceil(tw + pad * 2)
    off.height = Math.ceil(fs * 1.2 + pad * 2)
    ctx.font = `${fontWeight} ${fs}px ${fontFamily}`
    ctx.fillStyle = '#fff'
    ctx.textBaseline = 'middle'
    ctx.textAlign = 'left'
    ctx.fillText(text, pad, off.height / 2)

    const img = ctx.getImageData(0, 0, off.width, off.height)
    const data = img.data
    const step = Math.max(2, Math.floor(particleDensity))
    const targets: { x: number; y: number }[] = []

    for (let y = 0; y < off.height; y += step) {
      for (let x = 0; x < off.width; x += step) {
        const i = (y * off.width + x) * 4
        if (data[i + 3] > 120) {
          targets.push({
            x: x + (Math.random() - 0.5) * 0.6,
            y: y + (Math.random() - 0.5) * 0.6,
          })
        }
      }
    }

    const ox = 0
    const oy = (h - off.height) / 2
    sizeRef.current.ox = ox
    sizeRef.current.oy = oy

    const prev = particlesRef.current
    const next: Particle[] = []
    for (let i = 0; i < targets.length; i++) {
      const t = targets[i]
      const homeX = ox + t.x
      const homeY = oy + t.y
      const old = prev[i]
      next.push({
        ox: homeX,
        oy: homeY,
        x: old ? old.x : homeX,
        y: old ? old.y : homeY,
        vx: old ? old.vx * 0.4 : 0,
        vy: old ? old.vy * 0.4 : 0,
      })
    }
    particlesRef.current = next
  }, [text, fontSize, fontFamily, fontWeight, particleDensity])

  useEffect(() => {
    buildParticles()
    const el = containerRef.current
    if (!el) return
    const ro = new ResizeObserver(() => buildParticles())
    ro.observe(el)
    return () => ro.disconnect()
  }, [buildParticles])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const damp = 0.86
    const radius = 90

    const frame = () => {
      const { w, h, dpr } = sizeRef.current
      if (!w) {
        rafRef.current = requestAnimationFrame(frame)
        return
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const mouse = mouseRef.current
      const particles = particlesRef.current
      const push = dispersionStrength * 0.12

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        let ax = (p.ox - p.x) * returnSpeed
        let ay = (p.oy - p.y) * returnSpeed

        if (mouse.active) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < radius && dist > 0.001) {
            const f = (1 - dist / radius) ** 2 * push
            ax += (dx / dist) * f
            ay += (dy / dist) * f
          }
        }

        p.vx = (p.vx + ax) * damp
        p.vy = (p.vy + ay) * damp
        p.x += p.vx
        p.y += p.vy

        ctx.beginPath()
        ctx.arc(p.x, p.y, particleSize, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.fill()
      }

      rafRef.current = requestAnimationFrame(frame)
    }

    rafRef.current = requestAnimationFrame(frame)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [color, particleSize, dispersionStrength, returnSpeed])

  const setPointer = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseRef.current = {
      x: clientX - rect.left,
      y: clientY - rect.top,
      active: true,
    }
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={text}
      onPointerMove={(e) => setPointer(e.clientX, e.clientY)}
      onPointerLeave={() => {
        mouseRef.current.active = false
      }}
      className={className}
      style={{
        width: '100%',
        minHeight: fontSize * 1.25,
        position: 'relative',
        touchAction: 'none',
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ display: 'block', width: '100%', height: '100%' }}
      />
    </div>
  )
}
