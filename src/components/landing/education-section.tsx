'use client'

import React, { type CSSProperties, type FC, type ReactNode } from 'react'

const TEXT = '#ffffff'
const CARD = '#141414'
const MUTED = 'rgba(255, 255, 255, 0.68)'
const LABEL = 'rgba(255, 255, 255, 0.5)'
const ACCENT_A = 'rgba(255,255,255,0.06)'
const ACCENT_B = 'rgba(255,255,255,0.05)'

const EDUCATION = [
  {
    title: 'BSc, Creative Media & Game Technologies',
    institution: 'Saxion University of Applied Sciences, Netherlands',
    period: '2017 – 2020',
  },
  {
    title: 'Design & Architecture (INDA)',
    institution: 'Chulalongkorn University, International Program',
    period: '2016 – 2017',
  },
  {
    title: 'International Baccalaureate (IB) Diploma',
    institution: 'Diploma Programme',
    period: '2014 – 2016',
  },
] as const

const CERTIFICATIONS = [
  { title: 'The Data Analyst Course: Complete Data Analyst Bootcamp' },
  { title: 'Learning Data Analytics', issuer: 'LinkedIn Learning' },
] as const

const LANGUAGES = [
  { language: 'English', level: 'Native', score: 4 },
  { language: 'Dutch', level: 'Working proficiency', score: 3 },
  { language: 'French', level: 'Intermediate', score: 2 },
  { language: 'Italian', level: 'Elementary', score: 1 },
] as const

const mono: CSSProperties = {
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.16em',
}

const panelShell: CSSProperties = {
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 20,
  background: CARD,
  boxShadow: 'none',
  overflow: 'hidden',
}

function GraduationIcon() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 1 2 3 6 3s6-2 6-3v-5" />
    </svg>
  )
}

function LanguagesIcon() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path d="m5 8 6 6" />
      <path d="m4 14 6-6 2-3" />
      <path d="M2 5h12" />
      <path d="M7 2h1" />
      <path d="m22 22-5-10-5 10" />
      <path d="M14 18h6" />
    </svg>
  )
}

function AwardIcon() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
      <circle cx="12" cy="8" r="6" />
    </svg>
  )
}

function BadgeCheckIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function Panel({
  title,
  accent,
  icon,
  children,
  className,
}: {
  title: string
  accent: string
  icon: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <div className={className} style={panelShell}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          padding: '14px 20px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          background: accent,
        }}
      >
        <h3
          style={{
            margin: 0,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: TEXT,
          }}
        >
          {icon}
          {title}
        </h3>
      </div>
      <div>{children}</div>
    </div>
  )
}

function DashedRow({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <li
      style={{
        listStyle: 'none',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        ...style,
      }}
    >
      {children}
    </li>
  )
}

export interface EducationSectionProps {
  sectionIndex?: string
  title?: string
  description?: string
  className?: string
  style?: CSSProperties
}

const EducationSection: FC<EducationSectionProps> = ({
  sectionIndex = '04',
  title = 'Education & languages',
  description = 'A BSc from Saxion, a design and architecture year at Chulalongkorn, the IB Diploma, and four languages.',
  className,
  style,
}) => {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className={className}
      style={{
        width: '100%',
        boxSizing: 'border-box',
        color: '#ffffff',
        ...style,
      }}
    >
      <div className="mx-auto w-full max-w-content px-5 py-20 sm:px-8 sm:py-28">
        <header className="max-w-2xl">
          <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white/60">
            <span className="rounded-md border border-white/20 bg-white/5 px-2 py-0.5 text-white">
              {sectionIndex}
            </span>
            Education
          </p>
          <h2
            id="education-title"
            className="mt-5 font-heading text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {title}
          </h2>
          <p className="mt-5 text-base font-normal leading-relaxed text-white/60 sm:text-lg">
            {description}
          </p>
        </header>

        <div className="mt-14 grid grid-cols-1 items-start gap-6 lg:mt-16 lg:grid-cols-12">
          <Panel
            title="Education & honors"
            accent={ACCENT_A}
            icon={<GraduationIcon />}
            className="lg:col-span-7"
          >
            <ol style={{ margin: 0, padding: 0 }}>
              {EDUCATION.map((item) => (
                <DashedRow key={item.title}>
                  <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div>
                      <h4
                        style={{
                          margin: 0,
                          fontSize: 18,
                          fontWeight: 600,
                          lineHeight: 1.35,
                          letterSpacing: '-0.02em',
                          color: TEXT,
                        }}
                      >
                        {item.title}
                      </h4>
                      <p style={{ margin: '4px 0 0', color: MUTED, fontSize: 15, lineHeight: 1.5 }}>
                        {item.institution}
                      </p>
                    </div>
                    <span
                      style={{
                        ...mono,
                        fontSize: 11,
                        letterSpacing: '0.1em',
                        textTransform: 'none',
                        whiteSpace: 'nowrap',
                        alignSelf: 'flex-start',
                        border: '1px solid rgba(255,255,255,0.14)',
                        background: 'rgba(255,255,255,0.06)',
                        borderRadius: 6,
                        padding: '4px 8px',
                        color: MUTED,
                      }}
                    >
                      {item.period}
                    </span>
                  </div>
                </DashedRow>
              ))}
            </ol>

            <div
              style={{
                borderTop: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.03)',
                padding: '20px',
              }}
            >
              <h4
                style={{
                  ...mono,
                  fontSize: 11,
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  color: LABEL,
                }}
              >
                <AwardIcon />
                Certifications
              </h4>
              <ul style={{ margin: '16px 0 0', padding: 0, listStyle: 'none' }}>
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.title} style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                    <BadgeCheckIcon />
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5, color: TEXT }}>
                      <span style={{ fontWeight: 600 }}>{cert.title}</span>
                      {'issuer' in cert && cert.issuer ? (
                        <span style={{ color: MUTED }}>
                          {', '}
                          {cert.issuer}
                        </span>
                      ) : null}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Panel>

          <Panel
            title="Languages"
            accent={ACCENT_B}
            icon={<LanguagesIcon />}
            className="lg:col-span-5"
          >
            <ul style={{ margin: 0, padding: 0 }}>
              {LANGUAGES.map((item) => (
                <DashedRow key={item.language}>
                  <div style={{ padding: '20px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 16,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 18,
                          fontWeight: 600,
                          letterSpacing: '-0.02em',
                          color: TEXT,
                        }}
                      >
                        {item.language}
                      </span>
                      <span
                        style={{
                          ...mono,
                          fontSize: 10,
                          letterSpacing: '0.12em',
                          textAlign: 'right',
                          border: '1px solid rgba(255,255,255,0.14)',
                          background: 'rgba(255,255,255,0.06)',
                          borderRadius: 6,
                          padding: '4px 8px',
                          color: MUTED,
                        }}
                      >
                        {item.level}
                      </span>
                    </div>
                    <div
                      aria-hidden
                      style={{
                        marginTop: 12,
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: 6,
                      }}
                    >
                      {[1, 2, 3, 4].map((step) => (
                        <span
                          key={step}
                          style={{
                            height: 10,
                            borderRadius: 999,
                            border: '1px solid rgba(255,255,255,0.14)',
                            background:
                              step <= item.score ? '#9debb3' : 'rgba(255,255,255,0.08)',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </DashedRow>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </section>
  )
}

export default EducationSection
