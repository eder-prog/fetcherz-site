"use client"

import Image from "next/image"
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
        {/* Section header — padrão centralizado consistente com Process / UseCases */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-primary">Por que funciona</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Prospecção que escala.<br />Sem escalar equipe.
          </h2>
          {/* Subhead REFINADO: incorpora número datado (Eduardo pediu 1 stat no painel) */}
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            A Fetcherz combina tecnologia proprietária com inteligência de mercado pra entregar reuniões qualificadas de forma consistente. Em 2025, <strong className="text-foreground">+120 clientes</strong> rodaram em média <strong className="text-foreground">4.8x ROI</strong> sem contratar um único SDR.
          </p>
        </motion.div>

        {/* Conteúdo 2-col: image v14 (esquerda) + bullets + microcards (direita) */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: wireframe character image v14 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border/50 shadow-2xl shadow-primary/15"
          >
            <Image
              src="/character/v14-wireframe-build.png"
              alt="Personagem Fetcherz construindo a máquina autônoma de prospecção"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            {/* Subtle orange wireframe glow accent */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-primary/0 via-transparent to-primary/15" />

            {/* Pulse glow loop reinforcing "máquina sendo construída" */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              animate={{ opacity: [0.15, 0.4, 0.15] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{
                background:
                  "radial-gradient(ellipse at 30% 50%, rgba(249, 115, 22, 0.25) 0%, transparent 65%)",
              }}
            />
          </motion.div>

          {/* Right: bullets + microcards */}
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
                  whileHover={{ y: -3 }}
                  className="rounded-xl border border-border bg-card/30 p-5 transition-colors hover:border-primary/40"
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
