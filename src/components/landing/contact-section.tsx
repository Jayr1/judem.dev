'use client'

import React, { useEffect, useRef, useState, type CSSProperties, type FC, type ReactNode } from 'react'

const EMAIL = 'judemulisya@gmail.com'
const CV_URL = '/jude-mulisya-cv.pdf'
const LINKEDIN_HREF = 'https://www.linkedin.com/in/jdmul/'
const LINKEDIN_LABEL = 'linkedin.com/in/jdmul'

const TEXT = '#ffffff'
const ON_INVERSE = '#0a0a0a'
const SURFACE = '#141414'
const ACCENT = '#b8f4d0'
const MUTED = 'rgba(255, 255, 255, 0.68)'
const LABEL = 'rgba(255, 255, 255, 0.5)'

const mono: CSSProperties = {
  fontFamily: 'Geist, system-ui, sans-serif',
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
}

const btnBase: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  minHeight: 48,
  padding: '10px 24px',
  borderRadius: 9999,
  border: '1px solid rgba(255,255,255,0.16)',
  fontSize: 16,
  fontWeight: 600,
  textDecoration: 'none',
  cursor: 'pointer',
  transition: 'transform 150ms ease, box-shadow 150ms ease, background 150ms ease',
}

function MailIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
      <rect x={2} y={4} width={20} height={16} rx={2} />
    </svg>
  )
}

function CopyIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <rect width={14} height={14} x={8} y={8} rx={2} />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1={12} x2={12} y1={15} y2={3} />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width={4} height={12} x={2} y={9} />
      <circle cx={4} cy={4} r={2} />
    </svg>
  )
}

function ArrowUpRight() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  )
}

function AsteriskDecor() {
  return (
    <svg
      width={256}
      height={256}
      viewBox="0 0 24 24"
      fill="none"
      stroke={ACCENT}
      strokeWidth={2.5}
      aria-hidden
      style={{
        position: 'absolute',
        top: -40,
        right: -40,
        opacity: 0.9,
        animation: 'contact-cta-spin 18s linear infinite',
      }}
    >
      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07 19.07 4.93" />
    </svg>
  )
}

export interface ContactSectionProps {
  sectionIndex?: string
  title?: string
  description?: string
  email?: string
  cvUrl?: string
  linkedinHref?: string
  linkedinLabel?: string
  className?: string
  style?: CSSProperties
}

const ContactSection: FC<ContactSectionProps> = ({
  sectionIndex = '05',
  title = "Got a product to build? Let's talk.",
  description = 'The quickest way to reach me is by email. You can also connect on LinkedIn.',
  email = EMAIL,
  cvUrl = CV_URL,
  linkedinHref = LINKEDIN_HREF,
  linkedinLabel = LINKEDIN_LABEL,
  className,
  style,
}) => {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [emailUser, emailDomain] = email.split('@')

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 1280,
        margin: '0 auto',
        padding: '64px 20px 80px',
        boxSizing: 'border-box',
        ...style,
      }}
    >
      <style>{`
        @keyframes contact-cta-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .contact-cta-asterisk { animation: none !important; }
        }
      `}</style>

      <div
        style={{
          position: 'relative',
          isolation: 'isolate',
          overflow: 'hidden',
          borderRadius: 20,
          border: '1px solid rgba(255,255,255,0.1)',
          background: SURFACE,
          color: TEXT,
          padding: '56px 32px',
          boxShadow: 'none',
        }}
      >
        <div
          aria-hidden
          style={{
            pointerEvents: 'none',
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            opacity: 0.08,
          }}
        />

        <div className="contact-cta-asterisk" style={{ display: 'block' }}>
          <AsteriskDecor />
        </div>

        <header style={{ position: 'relative', zIndex: 1, maxWidth: 768 }}>
          <p style={{ ...mono, color: LABEL, display: 'flex', alignItems: 'center', gap: 12, margin: 0 }}>
            <span
              style={{
                border: '1px solid rgba(255,255,255,0.14)',
                background: 'rgba(255,255,255,0.08)',
                color: TEXT,
                borderRadius: 6,
                padding: '2px 8px',
              }}
            >
              {sectionIndex}
            </span>
            Contact
          </p>

          <h2
            id="contact-title"
            style={{
              margin: '20px 0 0',
              fontSize: 'clamp(2rem, 5vw, 3.75rem)',
              fontFamily: 'Tanker, Geist, system-ui, sans-serif',
              fontWeight: 500,
              lineHeight: 0.95,
              letterSpacing: '-0.03em',
              color: TEXT,
            }}
          >
            {title}
          </h2>

          <p style={{ margin: '20px 0 0', fontSize: 18, lineHeight: 1.6, color: MUTED, maxWidth: 640 }}>
            {description}
          </p>
        </header>

        <a
          href={`mailto:${email}`}
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'inline-block',
            marginTop: 40,
            fontSize: 'clamp(2rem, 9vw, 3.75rem)',
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            color: TEXT,
            textDecoration: 'underline',
            textDecorationColor: 'rgba(255,255,255,0.35)',
            textDecorationThickness: 2,
            textUnderlineOffset: '0.16em',
          }}
        >
          {emailUser}@{emailDomain}
        </a>

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            marginTop: 40,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <a
            href={`mailto:${email}`}
            style={{
              ...btnBase,
              border: 'none',
              background: TEXT,
              color: ON_INVERSE,
              fontWeight: 700,
              boxShadow: 'none',
            }}
          >
            <MailIcon />
            Email me
          </a>

          <button
            type="button"
            onClick={copyEmail}
            style={{
              ...btnBase,
              borderColor: 'rgba(255,255,255,0.28)',
              background: 'rgba(255,255,255,0.04)',
              color: TEXT,
            }}
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
            {copied ? 'Copied' : 'Copy email'}
          </button>

          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              ...btnBase,
              borderColor: 'rgba(255,255,255,0.28)',
              background: 'rgba(255,255,255,0.04)',
              color: TEXT,
            }}
          >
            <DownloadIcon />
            Download CV
          </a>
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            marginTop: 48,
            paddingTop: 32,
            borderTop: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <a
            href={linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              ...mono,
              fontSize: 14,
              letterSpacing: '0.06em',
              textTransform: 'none',
              color: 'rgba(255,255,255,0.75)',
              textDecoration: 'none',
            }}
          >
            <LinkedinIcon />
            {linkedinLabel}
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
