"use client"

import { motion } from "framer-motion"
import { 
  Layers, 
  Cpu, 
  Workflow, 
  Database,
  Lock,
  Plug
} from "lucide-react"

const features = [
  {
    icon: Layers,
    title: "Arquitetura Modular",
    description: "Plataforma Sales OS com camadas independentes que se adaptam ao seu processo de vendas existente."
  },
  {
    icon: Cpu,
    title: "IA Contextualizada",
    description: "Modelos treinados para vendas B2B que entendem contexto, persona e momento de cada prospect."
  },
  {
    icon: Workflow,
    title: "Automações Avançadas",
    description: "Fluxos multicanal que reagem a comportamentos em tempo real. Cada interação é uma oportunidade."
  },
  {
    icon: Database,
    title: "Data Layer Proprietário",
    description: "Mais de 50 fontes de dados consolidadas para Intent Data único no mercado brasileiro."
  },
  {
    icon: Lock,
    title: "Segurança Enterprise",
    description: "Criptografia end-to-end, compliance com LGPD e infraestrutura auditada regularmente."
  },
  {
    icon: Plug,
    title: "Integração Silenciosa",
    description: "Conecta-se ao seu CRM (HubSpot, Salesforce, Pipedrive) sem fricção. Dados fluem automaticamente."
  }
]

export function Technical() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Tecnologia</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Infraestrutura de elite
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Por trás da simplicidade, uma plataforma robusta construída para escala enterprise.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-6 transition-all hover:border-primary/30 hover:bg-card"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-foreground">
                  {feature.title}
                </h3>
              </div>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Architecture Visual */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 rounded-2xl border border-border bg-card p-8 lg:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-4">
            {[
              { label: "Data Layer", sublabel: "Intent Data + Enrichment" },
              { label: "AI Engine", sublabel: "Personalização + Decisão" },
              { label: "Execution Layer", sublabel: "Multicanal + Automação" },
              { label: "Analytics", sublabel: "Insights + Otimização" }
            ].map((layer, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 text-2xl font-bold text-primary">
                  {index + 1}
                </div>
                <h4 className="mt-4 font-semibold text-foreground">{layer.label}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{layer.sublabel}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
