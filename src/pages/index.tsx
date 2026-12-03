import type { FC, ReactNode } from 'react'

import { Layout } from '@/components/generals/layout'
import { Seo } from '@/components/generals/seo'
import HeroSection from '@/components/landing/hero-section'
import AboutSection from '@/components/landing/about-section'
import ExperienceSection from '@/components/landing/experience-section'
import StackSection from '@/components/landing/stack-section'
import EducationSection from '@/components/landing/education-section'
import MoreProjectsSection from '@/components/landing/more-projects-section'
import ContactSection from '@/components/landing/contact-section'

const Home: FC = (): ReactNode => {
  return (
    <Layout>
      <Seo />

      <HeroSection />

      <AboutSection />

      <ExperienceSection />

      <StackSection />

      <div className="border-b border-white/10 bg-[#030303]">
        <EducationSection />
      </div>

      <MoreProjectsSection />

      <div className="bg-[#030303]">
        <ContactSection sectionIndex="06" />
      </div>
    </Layout>
  )
}

export default Home