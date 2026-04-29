"use client"

import { motion } from "framer-motion"
import { Check, X, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const comparisonData = [
  {
    feature: "Pipeline pronto para vendas",
    others: false,
    fetcherz: true
  },
  {
    feature: "SDR Autônomo com IA contextual",
    others: false,
    fetcherz: true
  },
  {
    feature: "Intent Data avançado (50+ sinais)",
    others: false,
    fetcherz: true
  },
  {
    feature: "Prospecção multicanal integrada",
    others: false,
    fetcherz: true
  },
  {
    feature: "Zero configuração técnica",
    others: false,
    fetcherz: true
  },
  {
    feature: "Escala sem equipe humana grande",
    others: false,
    fetcherz: true
  },
  {
    feature: "Reuniões qualificadas toda semana",
    others: false,
    fetcherz: true
  },
  {
    feature: "Previsibilidade de resultados",
    others: false,
    fetcherz: true
  }
]

export function Comparison() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Comparativo</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Por que ferramentas e agências não escalam
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Ferramentas entregam listas. Agências entregam leads frios. 
            A Fetcherz entrega reuniões com quem está pronto para comprar.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-16 overflow-hidden rounded-2xl border border-border"
        >
          {/* Header */}
          <div className="grid grid-cols-3 bg-card border-b border-border">
            <div className="p-6 font-semibold text-foreground">Capacidade</div>
            <div className="p-6 text-center border-l border-border">
              <span className="text-muted-foreground">Ferramentas e Agências</span>
            </div>
            <div className="p-6 text-center border-l border-primary/30 bg-primary/5">
              <span className="font-semibold text-primary">Fetcherz</span>
            </div>
          </div>

          {/* Rows */}
          {comparisonData.map((row, index) => (
            <div 
              key={index}
              className={`grid grid-cols-3 ${index < comparisonData.length - 1 ? 'border-b border-border' : ''}`}
            >
              <div className="p-4 lg:p-6 text-sm lg:text-base text-muted-foreground">
                {row.feature}
              </div>
              <div className="p-4 lg:p-6 flex items-center justify-center border-l border-border">
                {row.others ? (
                  <Check className="h-5 w-5 text-green-500" />
                ) : (
                  <X className="h-5 w-5 text-muted-foreground/50" />
                )}
              </div>
              <div className="p-4 lg:p-6 flex items-center justify-center border-l border-primary/30 bg-primary/5">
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
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Ver como funciona na prática
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
