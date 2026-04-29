"use client"

import { motion } from "framer-motion"
import { 
  TrendingUp, 
  Users, 
  Briefcase, 
  Globe,
  Activity,
  Target
} from "lucide-react"

const signals = [
  {
    icon: TrendingUp,
    title: "Movimentações Societárias",
    description: "Alterações de quadro societário, mudanças de capital e novas filiais indicam crescimento e necessidade de soluções."
  },
  {
    icon: Briefcase,
    title: "Vagas Abertas",
    description: "Contratações em áreas específicas revelam prioridades estratégicas e budget disponível para investimento."
  },
  {
    icon: Globe,
    title: "Comportamento Digital",
    description: "Visitas a sites, downloads de conteúdo e interações em redes sociais mostram interesse ativo em soluções."
  },
  {
    icon: Activity,
    title: "Notícias e Eventos",
    description: "Fusões, aquisições, rodadas de investimento e expansões criam janelas de oportunidade únicas."
  },
  {
    icon: Users,
    title: "Mudanças de Cargo",
    description: "Novos executivos em posições-chave tendem a buscar novas soluções nos primeiros 90 dias."
  },
  {
    icon: Target,
    title: "Sinais Tecnográficos",
    description: "Adoção de tecnologias complementares ou concorrentes indica maturidade e fit técnico."
  }
]

export function IntentData() {
  return (
    <section id="intent-data" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium text-primary uppercase tracking-wider">Intent Data</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              Sabemos quem está pronto para comprar
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Enquanto outros vendem listas frias, nós identificamos empresas com <strong className="text-foreground">sinais reais de intenção de compra</strong>. 
              Nossa IA analisa centenas de fontes para encontrar o momento certo de abordar cada prospect.
            </p>
            
            <div className="mt-8 space-y-4">
              {[
                "Análise em tempo real de +50 fontes de dados",
                "Score de intenção atualizado diariamente",
                "Priorização automática por probabilidade de conversão",
                "Alertas de janelas de oportunidade"
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-muted-foreground">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Signal Cards */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {signals.map((signal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                <signal.icon className="h-5 w-5 text-primary" />
                <h3 className="mt-3 text-sm font-semibold text-foreground">
                  {signal.title}
                </h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {signal.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
