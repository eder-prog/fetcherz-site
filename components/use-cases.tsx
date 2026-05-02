"use client"

import { motion } from "framer-motion"
import {
  Megaphone,
  Lightbulb,
  Code,
  Building2,
  ArrowRight
} from "lucide-react"

const useCases = [
  {
    icon: Megaphone,
    title: "Agências",
    description: "Escale a prospecção dos seus clientes sem aumentar equipe. Ofereça geração de pipeline como serviço com margem superior.",
    benefits: [
      "Atenda mais clientes com a mesma estrutura",
      "Resultados previsíveis pra reportar",
      "Diferenciação competitiva no mercado"
    ]
  },
  {
    icon: Lightbulb,
    title: "Consultorias",
    description: "Pare de depender de indicações. Gere demanda ativa pros seus serviços com prospecção inteligente e personalizada.",
    benefits: [
      "Pipeline constante de oportunidades",
      "Abordagem consultiva automatizada",
      "Foco em fechar, não em prospectar"
    ]
  },
  {
    icon: Code,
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
    icon: Building2,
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
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
              className="group relative rounded-xl border border-border bg-card p-8 transition-all hover:border-primary/50"
            >
              <div className="flex items-start gap-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <useCase.icon className="h-7 w-7" />
                </div>
                <div className="flex-1">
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
