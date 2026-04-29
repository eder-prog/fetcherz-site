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
      "Resultados previsíveis para reportar",
      "Diferenciação competitiva no mercado"
    ]
  },
  {
    icon: Lightbulb,
    title: "Consultorias",
    description: "Pare de depender de indicações. Gere demanda ativa para seus serviços com prospecção inteligente e personalizada.",
    benefits: [
      "Pipeline constante de oportunidades",
      "Abordagem consultiva automatizada",
      "Foco em fechar, não em prospectar"
    ]
  },
  {
    icon: Code,
    title: "SaaS",
    description: "Acelere o crescimento B2B com prospecção outbound escalável. Encontre ICPs com sinais de compra ativos.",
    benefits: [
      "CAC menor que paid media",
      "Leads com intent real",
      "Escala sem limite de equipe"
    ]
  },
  {
    icon: Building2,
    title: "PMEs B2B",
    description: "Tenha uma operação de vendas de enterprise sem o custo. SDR Autônomo que trabalha 24/7 por você.",
    benefits: [
      "Operação enterprise acessível",
      "Sem contratação de SDRs",
      "ROI mensurável desde o primeiro mês"
    ]
  }
]

export function UseCases() {
  return (
    <section id="casos-de-uso" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Casos de Uso</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Para quem é a Fetcherz
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Empresas que querem escalar vendas B2B sem escalar complexidade.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50"
            >
              <div className="flex items-start gap-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <useCase.icon className="h-7 w-7" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground">
                    {useCase.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    {useCase.description}
                  </p>
                  
                  <ul className="mt-6 space-y-3">
                    {useCase.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm">
                        <ArrowRight className="h-4 w-4 text-primary shrink-0" />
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
