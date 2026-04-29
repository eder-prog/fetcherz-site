import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { WhatWeDo } from "@/components/what-we-do"
import { Process } from "@/components/process"
import { WhyItWorks } from "@/components/why-it-works"
import { Value } from "@/components/value"
import { WhoUses } from "@/components/who-uses"
import { Positioning } from "@/components/positioning"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-[100dvh]">
      <Header />
      <Hero />
      <WhatWeDo />
      <Process />
      <WhyItWorks />
      <Value />
      <WhoUses />
      <Positioning />
      <CTA />
      <Footer />
    </main>
  )
}
