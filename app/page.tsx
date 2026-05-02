import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { SocialProofLogos } from "@/components/social-proof-logos"
import { Positioning } from "@/components/positioning"
import { WhatWeDo } from "@/components/what-we-do"
import { Process } from "@/components/process"
import { IntentData } from "@/components/intent-data"
import { WhyItWorks } from "@/components/why-it-works"
import { Comparison } from "@/components/comparison"
import { UseCases } from "@/components/use-cases"
import { SocialProofTestimonials } from "@/components/social-proof-testimonials"
import { FAQ } from "@/components/faq"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-[100dvh]">
      <Header />
      <Hero />
      {/* SocialProofLogos: faixa fina de prova social acima da dobra-2 */}
      <SocialProofLogos />
      {/* Positioning movido para slot 4 — emoldura toda leitura abaixo */}
      <Positioning />
      <WhatWeDo />
      <Process />
      {/* IntentData ATIVADO — diferenciador técnico que justifica premium */}
      <IntentData />
      {/* WhyItWorks REVISE — absorve outcomes únicos do Value */}
      <WhyItWorks />
      {/* Comparison ATIVADO — tabela "ferramentas/agências vs Fetcherz" */}
      <Comparison />
      {/* UseCases ATIVADO — substitui WhoUses (mais profundidade) */}
      <UseCases />
      {/* SocialProofTestimonials ATIVADO — split do social-proof original */}
      <SocialProofTestimonials />
      {/* FAQ ATIVADO — antes do CTA final, reduz fricção LGPD/preço/equipe */}
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}
