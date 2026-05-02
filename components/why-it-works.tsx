"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"

const reasons = [
  "Base própria com +2M de contatos B2B validados",
  "IA que aprende com cada interação e melhora a taxa de conversão",
  "Cadência multicanal integrada: e-mail, ligação, WhatsApp",
  "Qualificação real antes de agendar — nada de lead frio",
  "Setup em 48h, sem integração complexa",
  "Você paga por resultado, não por ferramenta"
]

// Microcards absorvendo outcomes únicos do Value (Eduardo: REVISE → consolida Value aqui)
// "Custo por reunião" e "Escala sob demanda" são outcomes operacionais que não duplicam os 6 bullets
const outcomeCards = [
  {
    title: "Custo por reunião transparente",
    description: "Você sabe exatamente quanto paga por cada conversa — sem surpresa no fim do mês."
  },
  {
    title: "Escala sob demanda",
    description: "Aumenta o volume na alta temporada, reduz quando precisar. Sem multa, sem renegociação."
  }
]

export function WhyItWorks() {
  return (
    <section id="por-que-funciona" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left: 3D Glass Panel Effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative rounded-xl border border-border bg-card/30 p-8 backdrop-blur-sm lg:p-12">
              {/* Subtle glow */}
              <div className="absolute -inset-px rounded-xl bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-50" />

              {/* Corner accents */}
              <div className="absolute left-0 top-0 h-16 w-px bg-gradient-to-b from-primary/50 to-transparent" />
              <div className="absolute left-0 top-0 h-px w-16 bg-gradient-to-r from-primary/50 to-transparent" />
              <div className="absolute bottom-0 right-0 h-16 w-px bg-gradient-to-t from-primary/30 to-transparent" />
              <div className="absolute bottom-0 right-0 h-px w-16 bg-gradient-to-l from-primary/30 to-transparent" />

              <div className="relative">
                <p className="text-xs font-medium uppercase tracking-widest text-primary">Por que funciona</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  Prospecção que escala.<br />Sem escalar equipe.
                </h2>
                {/* Subhead REFINADO: incorpora número datado (Eduardo pediu 1 stat no painel) */}
                <p className="mt-6 text-muted-foreground">
                  A Fetcherz combina tecnologia proprietária com inteligência de mercado pra entregar reuniões qualificadas de forma consistente. Em 2025, <strong className="text-foreground">+120 clientes</strong> rodaram em média <strong className="text-foreground">4.8x ROI</strong> sem contratar um único SDR.
                </p>
              </div>
            </div>

            {/* Floating element */}
            <div className="absolute -bottom-6 -right-6 h-24 w-24 rounded-xl border border-primary/20 bg-background"
              style={{ transform: 'rotate(12deg)' }}
            />
          </motion.div>

          {/* Right: Bullet Points + outcome microcards */}
          <div className="flex flex-col justify-center">
            <ul className="space-y-5">
              {reasons.map((reason, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="flex items-start gap-4"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-primary/30 bg-primary/10">
                    <Check className="h-3.5 w-3.5 text-primary" />
                  </span>
                  <span className="text-foreground">{reason}</span>
                </motion.li>
              ))}
            </ul>

            {/* Microcards de outcomes (NOVO — absorvendo do Value) */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {outcomeCards.map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: 0.3 + index * 0.08, duration: 0.4 }}
                  className="rounded-xl border border-border bg-card/30 p-5"
                >
                  <h4 className="text-sm font-semibold text-foreground">{card.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{card.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
