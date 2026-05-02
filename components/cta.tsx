"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="relative py-24 lg:py-32">
      {/* Background gradient sutil */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          {/* H2 REESCRITA: retoma diretamente o H1 do Hero ("Reuniões qualificadas. Toda semana.") em formato imperativo
              CTA repete o verbo "Agendar" do Hero — fecha o loop da promessa */}
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Coloque reuniões qualificadas
            <br />
            <span className="text-primary">no seu calendário toda semana.</span>
          </h2>

          {/* Subhead PRESERVADO: microcopy de objeção cirúrgica */}
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Agende uma demonstração de 30 minutos. Sem compromisso, sem enrolação.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="rounded-lg bg-primary text-primary-foreground hover:bg-primary/90">
              Agendar demonstração
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-lg border-border text-foreground hover:bg-card">
              Falar com especialista
            </Button>
          </div>

          {/* Microcopy de fechamento PRESERVADA */}
          <p className="mt-8 text-sm text-muted-foreground">
            Resposta em até 24h. Reunião com quem entende do seu mercado.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
