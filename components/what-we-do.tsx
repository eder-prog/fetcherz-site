import { Phone, Mail, Database, Users } from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Reuniões qualificadas",
    description: "Leads pré-aquecidos direto na sua agenda. Só aparece quem tem fit."
  },
  {
    icon: Phone,
    title: "Ligações em escala",
    description: "Discador próprio com IA. Centenas de calls por dia, sem contratar SDR."
  },
  {
    icon: Database,
    title: "Base própria",
    description: "Mais de 2 milhões de contatos B2B validados. Sem comprar lista."
  },
  {
    icon: Mail,
    title: "Pré-vendas completa",
    description: "E-mail, WhatsApp, LinkedIn. Multicanal integrado que converte."
  }
]

export function WhatWeDo() {
  return (
    <section id="o-que-fazemos" className="relative py-24">
      {/* Decorative line */}
      <div className="absolute left-0 top-1/2 h-px w-20 bg-gradient-to-r from-primary/50 to-transparent" />
      
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16">
          <p className="text-xs font-medium uppercase tracking-widest text-primary">O que fazemos</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Prospecção que funciona.<br />Sem complicação.
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative border border-border bg-card/30 p-6 transition-all hover:border-primary/30 hover:bg-card/50"
            >
              {/* Corner accent */}
              <div className="absolute right-0 top-0 h-8 w-8 border-r border-t border-primary/20 opacity-0 transition-opacity group-hover:opacity-100" />
              
              <feature.icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
              <h3 className="mt-4 text-lg font-medium text-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
