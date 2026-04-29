"use client"

import { motion } from "framer-motion"
import { 
  Search, 
  Brain, 
  Mail, 
  MessageSquare, 
  Linkedin, 
  CalendarCheck,
  ArrowRight
} from "lucide-react"

const flowSteps = [
  {
    icon: Search,
    label: "Identificação",
    description: "IA mapeia empresas e decisores com fit ideal"
  },
  {
    icon: Brain,
    label: "Intent Data",
    description: "Análise de sinais de compra em tempo real"
  },
  {
    icon: Mail,
    label: "E-mail",
    description: "Cadências personalizadas com IA contextual"
  },
  {
    icon: MessageSquare,
    label: "WhatsApp",
    description: "Mensagens automatizadas com timing perfeito"
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    description: "Conexões e mensagens em escala inteligente"
  },
  {
    icon: CalendarCheck,
    label: "Reunião",
    description: "Qualificação e agendamento automático"
  }
]

export function SDRFlow() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">SDR Autônomo</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Como a IA opera seu funil
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Da identificação do lead até a reunião marcada. Tudo automático, tudo inteligente.
          </p>
        </motion.div>

        {/* Flow Visualization */}
        <div className="mt-16 relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent -translate-y-1/2" />
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {flowSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step Card */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-card shadow-lg shadow-primary/5">
                    <step.icon className="h-7 w-7 text-primary" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {index + 1}
                  </div>
                </div>
                
                <h3 className="mt-6 text-sm font-semibold text-foreground">
                  {step.label}
                </h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {step.description}
                </p>

                {/* Arrow - Mobile/Tablet */}
                {index < flowSteps.length - 1 && (
                  <div className="lg:hidden mt-4 text-primary/50">
                    <ArrowRight className="h-5 w-5 rotate-90 sm:rotate-0" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Result Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-16 mx-auto max-w-2xl rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-transparent p-8 text-center"
        >
          <h3 className="text-xl font-bold text-foreground">Resultado</h3>
          <p className="mt-3 text-muted-foreground">
            Você recebe reuniões qualificadas no calendário. 
            Sem esforço operacional. Sem equipe de SDRs. Sem ferramentas complexas.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 text-primary font-semibold">
            <CalendarCheck className="h-5 w-5" />
            <span>Reuniões toda semana com previsibilidade</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
