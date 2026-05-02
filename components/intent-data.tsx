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
    description: "Contratações em áreas específicas revelam prioridades estratégicas e budget disponível pra investimento."
  },
  {
    icon: Globe,
    title: "Comportamento Digital",
    description: "Visitas a sites, downloads de conteúdo e interações em redes sociais mostram interesse ativo em soluções."
  },
  {
    icon: Activity,
    title: "Notícias e Eventos",
    // REFINADO: "criam" → "abrem" (verbo mais ativo)
    description: "Fusões, aquisições, rodadas de investimento e expansões abrem janelas de oportunidade únicas."
  },
  {
    icon: Users,
    title: "Mudanças de Cargo",
    // REFINADO: "tendem a" → "costumam" (menos hedged)
    description: "Novos executivos em posições-chave costumam buscar novas soluções nos primeiros 90 dias."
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
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span className="text-xs font-medium uppercase tracking-widest text-primary">Intent Data</span>
            {/* H2 REFINADO: anti-pattern + payoff "agora" (cria urgência implícita sem fake-scarcity) */}
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              <strong className="font-semibold">Não prospectamos no escuro.</strong>
              <br />
              Sabemos quem está pronto pra comprar — agora.
            </h2>
            {/* Subhead REFINADO: "outros" → "a maioria"; "analisa" → "cruza" */}
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Enquanto a maioria vende <strong className="text-foreground">listas frias</strong>, a Fetcherz identifica empresas com <strong className="text-foreground">sinais reais de intenção de compra</strong>. Nossa IA cruza centenas de fontes pra encontrar o momento certo de cada abordagem.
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
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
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
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {signals.map((signal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                <signal.icon className="h-5 w-5 text-primary" />
                <h3 className="mt-3 text-sm font-semibold text-foreground">
                  {signal.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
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
