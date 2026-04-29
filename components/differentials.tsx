"use client"

import { motion } from "framer-motion"
import { 
  Zap, 
  Bot, 
  Brain, 
  Radio, 
  Settings, 
  CalendarCheck 
} from "lucide-react"

const differentials = [
  {
    icon: Zap,
    title: "Pipeline pronto, não listas",
    description: "Entregamos reuniões qualificadas. Não planilhas com milhares de contatos que você nunca vai abordar."
  },
  {
    icon: Bot,
    title: "SDR Autônomo com IA",
    description: "Inteligência artificial que escreve, personaliza e executa cadências completas. Não apenas mensagens automáticas."
  },
  {
    icon: Brain,
    title: "Intent Data aprofundado",
    description: "Movimentações societárias, sinais de compra, vagas abertas, comportamento digital. Sabemos quem está pronto para comprar."
  },
  {
    icon: Radio,
    title: "Prospecção multicanal autônoma",
    description: "E-mail, WhatsApp, LinkedIn e eventos comportamentais operando em sincronia. Sem intervenção manual."
  },
  {
    icon: Settings,
    title: "Zero configuração",
    description: "Você não precisa de equipe técnica. Nós ativamos, otimizamos e escalamos sua máquina de vendas."
  },
  {
    icon: CalendarCheck,
    title: "Reuniões toda semana",
    description: "Previsibilidade real. Saiba quantas reuniões qualificadas vão aparecer no seu calendário a cada semana."
  }
]

export function Differentials() {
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
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Por que a Fetcherz</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            O que nos torna diferentes
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Não somos uma ferramenta de prospecção nem uma agência de agendamento. 
            Somos uma força de vendas autônoma.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:bg-card/80"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
