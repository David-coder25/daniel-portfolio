import { useState } from "react"

import { SiteFooter } from "./components/layout/SiteFooter"

import { SiteNavigation } from "./components/layout/SiteNavigation"

import {
  AboutSection,
  SocialSection,
  ThumbnailsSection,
  ToolsSection,
} from "./components/sections/CreativeSections"

import { CollaborationSection } from "./components/sections/CollaborationSection"

import { ContactSection } from "./components/sections/ContactSection"

import { FAQSection } from "./components/sections/FAQSection"

import { FinalCTASection } from "./components/sections/FinalCTASection"

import { HeroSection } from "./components/sections/HeroSection"

import { IntroSection } from "./components/sections/IntroSection"

import { PricingSection } from "./components/sections/PricingSection"

import {
  EditingApproachSection,
  ProcessSection,
  WhySection,
} from "./components/sections/ProofSections"

import { ServicesSection } from "./components/sections/ServicesSection"

import { ShowreelSection } from "./components/sections/ShowreelSection"

import { TestimonialsSection } from "./components/sections/TestimonialsSection"

import { WorkSection } from "./components/sections/WorkSection"

import type { ProjectFilter } from "./data/portfolio"

import { useReveal } from "./hooks/useReveal"

function App() {
  const [filter, setFilter] = useState<ProjectFilter>("ALL")

  useReveal(filter)

  return (
    <main>
      <SiteNavigation />
      <HeroSection />
      <IntroSection />
      <WorkSection filter={filter} onFilterChange={setFilter} />
      {/* <ShowreelSection /> */}
      <ServicesSection />
      <PricingSection />
      <WhySection />
      <ProcessSection />
      {/* <EditingApproachSection /> */}
      {/* <ThumbnailsSection /> */}
      {/* <SocialSection /> */}
      <AboutSection />
      <ToolsSection />
      {/* <CollaborationSection /> */}
      {/* <TestimonialsSection /> */}
      <FAQSection />
      {/* <FinalCTASection /> */}
      <ContactSection />
      <SiteFooter />
    </main>
  )
}

export default App
