"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

const useCases = [
  {
    image: "/character/v3-agencia.png",
    title: "Agências",
    description: "Escale a prospecção dos seus clientes sem aumentar equipe. Ofereça geração de pipeline como serviço com margem superior.",
    benefits: [
      "Atenda mais clientes com a mesma estrutura",
      "Resultados previsíveis pra reportar",
      "Diferenciação competitiva no mercado"
    ]
  },
  {
    image: "/character/v4-consultoria.png",
    title: "Consultorias",
    description: "Pare de depender de indicações. Gere demanda ativa pros seus serviços com prospecção inteligente e personalizada.",
    benefits: [
      "Pipeline constante de oportunidades",
      "Abordagem consultiva automatizada",
      "Foco em fechar, não em prospectar"
    ]
  },
  {
    image: "/character/v5-saas-b2b.png",
    // REFINADO: "SaaS" → "SaaS B2B" (elimina ambiguidade)
    title: "SaaS B2B",
    // REFINADO: frame anti-paid + "sem queimar CAC em paid"
    description: "Acelere o crescimento outbound com prospecção escalável. Encontre ICPs com sinais ativos de compra — sem queimar CAC em paid.",
    benefits: [
      "CAC menor que paid media",
      "Leads com intent real",
      // REFINADO: "Sem teto de equipe" > "Sem limite de equipe"
      "Escala sem teto de equipe"
    ]
  },
  {
    image: "/character/v6-pme-b2b.png",
    title: "PMEs B2B",
    // REFINADO: paralelismo "enterprise sem custo de enterprise"
    description: "Operação de vendas enterprise sem o custo de enterprise. SDR autônomo trabalhando 24/7 por você.",
    benefits: [
      "Operação enterprise acessível",
      // REFINADO: "Sem contratar SDR" (singular, mais direto)
      "Sem contratar SDR",
      "ROI mensurável desde o primeiro mês"
    ]
  }
]

export function UseCases() {
  return (
    <section id="casos-de-uso" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          <span className="text-xs font-medium uppercase tracking-widest text-primary">Casos de Uso</span>
          {/* H2 REFINADO: declaração simétrica que reforça frame "máquina única que se adapta" */}
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Quatro perfis. Mesma máquina.
          </h2>
          {/* Subhead REFINADO: "times" > "empresas" + pré-anúncia de conteúdo */}
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Times que escalam vendas B2B sem escalar complexidade — em quatro frentes diferentes.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-xl border border-border bg-card transition-[border-color,box-shadow] duration-300 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/20"
            >
              <div className="grid sm:grid-cols-[220px_1fr]">
                {/* Character image — top on mobile, left side on sm+ */}
                <div className="relative aspect-[4/5] sm:aspect-auto sm:min-h-full">
                  <Image
                    src={useCase.image}
                    alt={`Personagem Fetcherz representando ${useCase.title}`}
                    fill
                    sizes="(min-width: 640px) 220px, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  {/* Subtle gradient on the right edge (sm+) so image blends into card */}
                  <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent to-card/30 sm:block" />
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8">
                  <h3 className="text-xl font-semibold text-foreground">
                    {useCase.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {useCase.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {useCase.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm">
                        <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
