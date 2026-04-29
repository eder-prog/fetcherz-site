"use client"

import { motion } from "framer-motion"
import { 
  Upload, 
  Cpu, 
  Rocket, 
  BarChart3,
  ArrowDown
} from "lucide-react"

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Onboarding rápido",
    description: "Você nos passa seu ICP (Perfil de Cliente Ideal), proposta de valor e diferenciais. Nós cuidamos de toda configuração técnica."
  },
  {
    icon: Cpu,
    step: "02",
    title: "IA ativa o motor",
    description: "Nossa IA constrói listas dinâmicas com Intent Data, cria cadências personalizadas e configura todos os canais de prospecção."
  },
  {
    icon: Rocket,
    step: "03",
    title: "Operação autônoma",
    description: "O SDR Autônomo executa prospecção multicanal 24/7: e-mail, WhatsApp, LinkedIn. Cada mensagem é contextualizada pela IA."
  },
  {
    icon: BarChart3,
    step: "04",
    title: "Reuniões no calendário",
    description: "Leads qualificados são agendados automaticamente. Você foca apenas em fechar negócios com prospects prontos para comprar."
  }
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="relative py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5" />
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Como Funciona</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Motor de Vendas Autônomo
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Da ativação às reuniões em semanas. Sem complexidade. Sem equipe grande.
          </p>
        </motion.div>

        <div className="mt-16 relative">
          {/* Vertical Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-border via-primary/30 to-border -translate-x-1/2" />
          
          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className={`relative lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center ${
                  index % 2 === 0 ? '' : 'lg:direction-rtl'
                }`}
              >
                {/* Content */}
                <div className={`${index % 2 === 0 ? 'lg:text-right lg:pr-16' : 'lg:text-left lg:pl-16 lg:col-start-2'}`}>
                  <div className={`flex items-center gap-4 ${index % 2 === 0 ? 'lg:justify-end' : 'lg:justify-start'}`}>
                    <span className="text-5xl font-bold text-primary/20">{step.step}</span>
                    <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                  </div>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Icon - Center */}
                <div className={`hidden lg:flex absolute left-1/2 -translate-x-1/2 ${
                  index === 0 ? 'top-0' : 'top-1/2 -translate-y-1/2'
                }`}>
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/30 bg-card shadow-lg shadow-primary/10">
                    <step.icon className="h-7 w-7 text-primary" />
                  </div>
                </div>

                {/* Mobile Icon */}
                <div className="lg:hidden mt-6 flex justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-primary/30 bg-card">
                    <step.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>

                {/* Arrow */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-6">
                    <ArrowDown className="h-6 w-6 text-primary/30" />
                  </div>
                )}

                {/* Spacer for alternating layout */}
                <div className={`hidden lg:block ${index % 2 === 0 ? 'lg:col-start-2' : 'lg:col-start-1 lg:row-start-1'}`} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
