"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Como a Fetcherz escala sem aumentar custos exponencialmente?",
    answer: "Nossa arquitetura é IA + automação, não mão de obra. Dobrar seu volume de prospecção não dobra o seu custo. A IA otimiza cada campanha continuamente, e a infraestrutura é elástica por design — você paga pelo volume entregue, não pelo cap da equipe."
  },
  {
    question: "Qual a qualidade das reuniões geradas?",
    answer: "Usamos Intent Data avançado pra priorizar prospects com sinais reais de compra. Reuniões saem com decisores que já demonstraram interesse ou necessidade. Taxa de no-show menor que 15% e conversão em pipeline 3x maior que cold outreach tradicional."
  },
  {
    question: "Como funciona a segurança e compliance com LGPD?",
    answer: "Toda a infraestrutura é auditada e certificada. Dados criptografados em trânsito e em repouso. Seguimos rigorosamente a LGPD — opt-out automático, registros de consentimento e políticas de retenção configuráveis. Relatórios de compliance disponíveis sob demanda."
  },
  {
    question: "A IA realmente personaliza as mensagens?",
    answer: "Sim. Nossa IA analisa o contexto de cada prospect: cargo, empresa, setor, momento, sinais de intent. Cada mensagem é única e relevante. Não são templates com merge fields — é personalização real baseada em inteligência de dados."
  },
  {
    // Resposta REFINADA: mais específica, calibragem mensal
    question: "Quanto tempo leva pra ver resultados?",
    answer: "Onboarding completo em 1 a 2 semanas. As primeiras reuniões aparecem entre a segunda e a terceira semana de operação. Em 90 dias, você tem uma máquina de vendas estabilizada e previsível — com volume mensal calibrado pro seu ICP."
  },
  {
    question: "Preciso de equipe técnica pra implementar?",
    answer: "Não. Zero configuração do seu lado. Nós cuidamos de tudo: setup técnico, warmup de domínios, configuração de canais, integração com CRM. Você só nos passa o ICP e a proposta de valor."
  },
  {
    question: "Como funciona a entregabilidade de e-mails?",
    answer: "Infraestrutura dedicada de envio com warmup automatizado, rotação de domínios e monitoramento de reputação em tempo real. Taxa de entrega em inbox superior a 98%. Blacklists monitoradas 24/7."
  },
  {
    question: "Posso integrar com meu CRM atual?",
    answer: "Sim. Integrações nativas com HubSpot, Salesforce, Pipedrive e outros. Leads e reuniões fluem automaticamente pro seu CRM com todos os dados de contexto e histórico de interações."
  },
  {
    // Resposta REFINADA: CTA inline + transparência
    question: "Qual o modelo de precificação?",
    answer: "Trabalhamos com modelos flexíveis — por volume de prospecção ou por resultado entregue. Sem custos ocultos, sem fee de implementação. Agende uma demo pra receber uma proposta calibrada pro seu cenário."
  },
  {
    question: "Vocês atendem empresas de qualquer tamanho?",
    answer: "De startups a enterprises. A plataforma é modular e escala conforme a necessidade. O que importa é ter um produto/serviço B2B com ticket médio que justifique prospecção ativa."
  }
]

export function FAQ() {
  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-xs font-medium uppercase tracking-widest text-primary">FAQ</span>
          {/* H2 REFINADO: hook editorial em vez de rótulo */}
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Antes de você perguntar.
          </h2>
          {/* Subhead REFINADO: prova social implícita + frame de respeito ao tempo */}
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            As 10 dúvidas que aparecem em toda demo — respondidas aqui pra você decidir se vale o seu tempo.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.15, duration: 0.5, ease: "easeOut" }}
          className="mx-auto mt-12 max-w-3xl"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-xl border border-border bg-card px-6 data-[state=open]:border-primary/30"
              >
                <AccordionTrigger className="py-5 text-left text-foreground hover:text-primary hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
