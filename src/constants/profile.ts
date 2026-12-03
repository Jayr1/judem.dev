import type {
    Certification,
    Discipline,
    EducationItem,
    ExperienceItem,
    LanguageItem,
    Profile,
    StackGroup
} from '@/types'

import {
    CodeXml,
    Compass,
    Palette,
    PenTool,
    Sparkles,
    Terminal,
    Workflow
} from 'lucide-react'

export const profile: Profile = {
    name: "Jude Mulisya",
    firstName: "Jude",
    lastName: "Mulisya",
    roles: ["Creative Technologist", "Full-Stack Product Engineer"],
    summaryLead: "Interdisciplinary creative technologist and full-stack product engineer",
    summaryRest: "bridging product strategy, UI/UX design systems, modern web & mobile engineering, and agentic AI.",
    email: "judemulisya@gmail.com",
    linkedin: {
        label: "linkedin.com/in/jdmul",
        href: "https://www.linkedin.com/in/jdmul/"
    },
    cvUrl: "https://jude-mulisya.cdn.modulify.website/documents/jude-mulisya-cv.pdf"
}

export const aboutParagraphs: string[] = [
    "I work across the whole product: strategy, brand, interface and code. As the founder of Clariflow, I took a product from wireframes to a live web app and a Google Play release, with sign-in, billing and growth systems built in.",
    "Before that I spent years freelancing in 3D, motion design, creative coding and technical writing, alongside a BSc in Creative Media & Game Technologies from Saxion University of Applied Sciences in the Netherlands."
]

export const disciplines: Discipline[] = [
    {
        title: "Product strategy",
        description: "Research, positioning and venture framing: testing assumptions and risks, mapping competitors, and sharpening the message around use case, audience and differentiation.",
        tools: ["Market research", "Positioning", "Pitch & copy"],
        accent: 'butter',
        icon: Compass
    },
    {
        title: "UI/UX design systems",
        description: "Brand identities and product design, from wireframes to high-fidelity Figma prototypes, carried through to responsive desktop and mobile experiences.",
        tools: ["Figma", "Framer", "Illustrator", "InDesign"],
        accent: 'lilac',
        icon: PenTool
    },
    {
        title: "Web & mobile engineering",
        description: "End-to-end apps on Next.js, React, TypeScript and Supabase, plus Android releases with native sign-in, deep links and in-app billing.",
        tools: ["Next.js", "Supabase", "Capacitor", "Stripe"],
        accent: 'lime',
        icon: CodeXml
    },
    {
        title: "Agentic AI & automation",
        description: "Prompt engineering, MCP, agent tooling like OpenClaw and Hermes, and the Vercel AI SDK, plus crawling and automation with Apify, Firecrawl, Make and Zapier.",
        tools: ["MCP", "Vercel AI SDK", "OpenClaw", "Firecrawl"],
        accent: 'peach',
        icon: Sparkles
    }
]

export const marqueeItems: string[] = [
    "Product strategy",
    "UI/UX design systems",
    "Web & mobile engineering",
    "Agentic AI",
    "3D & motion",
    "Creative coding"
]

export const experience: ExperienceItem[] = [
    {
        company: "Clariflow",
        role: "Founder & Full-Stack Product Engineer",
        period: "2026 – Present",
        mode: "Remote",
        href: "https://clariflow.net",
        accent: 'lime',
        tags: ["TypeScript", "Next.js", "Supabase", "Vercel", "Capacitor", "Polar (Stripe)", "RevenueCat", "Figma", "Notion CMS"],
        showcase: {
            src: "/media/clariflow-landing-scroll.mp4",
            caption: "Landing page scroll-through — Clariflow marketing site"
        },
        highlights: [
            {
                title: "Full-Stack Web Architecture",
                description: "Engineered and deployed an end-to-end web application on Vercel with Next.js, React and TypeScript, using Supabase as the PostgreSQL database and auth layer."
            },
            {
                title: "Visual Identity & UI/UX Systems",
                description: "Directed the complete brand identity and product design, from wireframes to high-fidelity Figma prototypes, and built responsive, full-featured desktop and mobile experiences."
            },
            {
                title: "Mobile Client & Google Play Release",
                description: "Packaged and published the mobile app with Android Studio and Capacitor, with native Google OAuth and Capgo social login, deep links, and Google Play release management with ASO."
            },
            {
                title: "Billing & Webhook Infrastructure",
                description: "Set up billing and payment channels with Polar.sh, powered by Stripe, for web subscriptions and RevenueCat for Google Play in-app purchases."
            },
            {
                title: "Growth Operations & Content CMS",
                description: "Designed a Notion-based CMS for content scheduling, performance feedback and goal tracking, and used web crawling (Apify, Firecrawl) and lead generation (Explee) to drive targeted campaigns across reels, statics, SEO, AEO and ASO."
            }
        ]
    },
    {
        company: "Catabatics",
        qualifier: "Hydrotech startup",
        role: "Creative Lead",
        period: "2026",
        mode: "Contract",
        href: "https://catabatics.framer.website/",
        accent: 'lilac',
        tags: ["Brand Identity", "Figma", "Framer", "Illustrator", "InDesign", "Market Research"],
        showcase: {
            src: "/media/catabatics-site-scroll.mp4",
            caption: "Site scroll-through — Catabatics marketing site (Framer)"
        },
        highlights: [
            {
                title: "Brand & Visual Systems",
                description: "Developed logo direction, visual-system exploration and presentation assets for a greenhouse-cooling hydrotech venture."
            },
            {
                title: "Web, Pitch & Copy",
                description: "Designed the website and investor-facing materials in Figma, Framer, Illustrator and InDesign, shaping hierarchy, narrative flow and copy across web, pitch and positioning."
            },
            {
                title: "Research & Venture Framing",
                description: "Assessed core technology assumptions, risks and practical implications, ran competitor and market-positioning research, and refined product messaging around use case, audience and differentiation."
            }
        ]
    },
    {
        company: "Creative Freelance & Writing",
        period: "2016 – 2023",
        mode: "Freelance",
        accent: 'butter',
        tags: [
            "Blender 3D",
            "Cinema 4D",
            "Motion Graphics",
            "Clip Studio Paint",
            "Adobe Suite",
            "Creative Coding",
            "Product Marketing",
            "Technical Writing"
        ],
        highlights: [
            {
                title: "3D & Digital Media",
                description: "Produced commissioned digital art, visual brand assets, motion design and concept art with Blender 3D, Cinema 4D, After Effects and Photoshop."
            },
            {
                title: "Creative Coding & Prototyping",
                description: "Built generative visual experiments and interactive browser prototypes with p5.js and Processing.js."
            },
            {
                title: "Academic & Technical Writing",
                description: "Delivered specialized research, academic ghost-writing and editing for university students and professionals via Expwrite.com, and maintained technical essay publications."
            }
        ]
    }
]

export const stackGroups: StackGroup[] = [
    {
        title: "Engineering (Web & Mobile)",
        accent: 'lilac',
        icon: Terminal,
        items: [
            "TypeScript",
            "JavaScript",
            "React",
            "Next.js",
            "Supabase",
            "PostgreSQL",
            "Tailwind CSS",
            "Vercel",
            "Python",
            "Django",
            "Flask",
            "MongoDB",
            "VS Code",
            "Cursor",
            "Codex",
            "Claude",
            "Git/GitHub",
            "Authentication",
            "APIs",
            "Server actions",
            "Deployment",
            "Vitest",
            "Playwright",
            "Resend",
            "Remotion",
            "Android Studio",
            "Google Play Console",
            "Stripe",
            "Polar",
            "RevenueCat"
        ]
    },
    {
        title: "Design, 3D & Media",
        accent: 'peach',
        icon: Palette,
        items: [
            "Figma",
            "Framer",
            "Webflow",
            "Illustrator",
            "InDesign",
            "Photoshop",
            "Canva",
            "Clip Studio Paint",
            "Blender 3D",
            "Cinema 4D",
            "After Effects"
        ]
    },
    {
        title: "AI & Automation",
        accent: 'lime',
        icon: Workflow,
        items: [
            "Prompt engineering",
            "MCP Protocol",
            "OpenClaw",
            "Hermes",
            "Apify",
            "Firecrawl",
            "Notion integration",
            "Make & Zapier automation",
            "Vercel AI SDK"
        ]
    }
]

export const education: EducationItem[] = [
    {
        title: "BSc, Creative Media & Game Technologies",
        institution: "Saxion University of Applied Sciences, Netherlands",
        period: "2017 – 2020"
    },
    {
        title: "Design & Architecture (INDA)",
        institution: "Chulalongkorn University, International Program",
        period: "2016 – 2017"
    },
    {
        title: "International Baccalaureate (IB) Diploma",
        institution: "Diploma Programme",
        period: "2014 – 2016"
    }
]

export const certifications: Certification[] = [
    {
        title: "The Data Analyst Course: Complete Data Analyst Bootcamp"
    },
    {
        title: "Learning Data Analytics",
        issuer: "LinkedIn Learning"
    }
]

export const languages: LanguageItem[] = [
    {
        language: "English",
        level: "Native",
        score: 4
    },
    {
        language: "Dutch",
        level: "Working proficiency",
        score: 3
    },
    {
        language: "French",
        level: "Intermediate",
        score: 2
    },
    {
        language: "Italian",
        level: "Elementary",
        score: 1
    }
]
