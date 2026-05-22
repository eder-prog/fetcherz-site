"use client"

import { motion } from "framer-motion"
import { Check, X, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WHATSAPP_URL } from "@/lib/site"

// Linhas REFINADAS: 4 ganharam qualificadores numéricos / redução de jargão
const comparisonData = [
  {
    feature: "Pipeline pronto pra vendas",
    others: false,
    fetcherz: true
  },
  {
    feature: "SDR autônomo com IA contextual",
    others: false,
    fetcherz: true
  },
  {
    // REFINADO: qualificador numérico
    feature: "Intent Data avançado — +50 sinais por prospect",
    others: false,
    fetcherz: true
  },
  {
    // REFINADO: lista de canais explícita
    feature: "Prospecção multicanal integrada — e-mail + ligação + WhatsApp",
    others: false,
    fetcherz: true
  },
  {
    feature: "Zero configuração técnica",
    others: false,
    fetcherz: true
  },
  {
    // REFINADO: redução de jargão
    feature: "Escala sem aumentar equipe",
    others: false,
    fetcherz: true
  },
  {
    // PRESERVADO — rima intencional com H1 do Hero
    feature: "Reuniões qualificadas toda semana",
    others: false,
    fetcherz: true
  },
  {
    // REFINADO
    feature: "Previsibilidade mês a mês",
    others: false,
    fetcherz: true
  }
]

export function Comparison() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          <span className="text-xs font-medium uppercase tracking-widest text-primary">Comparativo</span>
          {/* H2 REFINADO: declaração competitiva (frame "param onde X começa") */}
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Ferramentas e agências param onde a Fetcherz começa.
          </h2>
          {/* Subhead REFINADO: tríade com verbos ativos diferenciados */}
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Ferramentas entregam listas. Agências entregam leads frios. A Fetcherz entrega <strong className="text-foreground">reuniões com quem está pronto pra comprar</strong>.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.15, duration: 0.5, ease: "easeOut" }}
          className="mt-16 overflow-hidden rounded-xl border border-border"
        >
          {/* Header */}
          <div className="grid grid-cols-3 border-b border-border bg-card">
            <div className="p-6 font-semibold text-foreground">Capacidade</div>
            <div className="border-l border-border p-6 text-center">
              <span className="text-muted-foreground">Ferramentas e Agências</span>
            </div>
            <div className="border-l border-primary/30 bg-primary/5 p-6 text-center">
              <span className="font-semibold text-primary">Fetcherz</span>
            </div>
          </div>

          {/* Rows */}
          {comparisonData.map((row, index) => (
            <div
              key={index}
              className={`grid grid-cols-3 ${index < comparisonData.length - 1 ? 'border-b border-border' : ''}`}
            >
              <div className="p-4 text-sm text-muted-foreground lg:p-6 lg:text-base">
                {row.feature}
              </div>
              <div className="flex items-center justify-center border-l border-border p-4 lg:p-6">
                {row.others ? (
                  <Check className="h-5 w-5 text-green-500" />
                ) : (
                  <X className="h-5 w-5 text-muted-foreground/50" />
                )}
              </div>
              <div className="flex items-center justify-center border-l border-primary/30 bg-primary/5 p-4 lg:p-6">
                {row.fetcherz ? (
                  <Check className="h-5 w-5 text-primary" />
                ) : (
                  <X className="h-5 w-5 text-muted-foreground/50" />
                )}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
          className="mt-12 text-center"
        >
          {/* CTA WhatsApp — falar direto com especialista + bounce */}
          <Button
            asChild
            size="lg"
            className="cta-bounce rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />
              Falar com especialista
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
