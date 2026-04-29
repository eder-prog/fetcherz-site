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
    answer: "Nossa arquitetura é baseada em IA e automação, não em mão de obra. Isso significa que dobrar seu volume de prospecção não dobra seus custos. A IA otimiza continuamente cada campanha, e a infraestrutura é elástica por design."
  },
  {
    question: "Qual a qualidade das reuniões geradas?",
    answer: "Usamos Intent Data avançado para priorizar prospects com sinais reais de compra. Isso significa que as reuniões são com decisores que já demonstraram interesse ou necessidade. Nossa taxa de no-show é menor que 15% e a conversão em pipeline é 3x maior que cold outreach tradicional."
  },
  {
    question: "Como funciona a segurança e compliance com LGPD?",
    answer: "Toda a infraestrutura é auditada e certificada. Os dados são criptografados em trânsito e em repouso. Seguimos rigorosamente a LGPD, com opt-out automático, registros de consentimento e políticas de retenção configuráveis. Relatórios de compliance estão disponíveis sob demanda."
  },
  {
    question: "A IA realmente personaliza as mensagens?",
    answer: "Sim. Nossa IA analisa o contexto de cada prospect: cargo, empresa, setor, momento, sinais de intent. Cada mensagem é única e relevante. Não são templates com merge fields. É personalização real baseada em inteligência de dados."
  },
  {
    question: "Quanto tempo leva para ver resultados?",
    answer: "O onboarding completo leva de 1 a 2 semanas. As primeiras reuniões começam a aparecer na segunda ou terceira semana de operação. Em 90 dias, você tem uma máquina de vendas estabilizada e previsível."
  },
  {
    question: "Preciso de equipe técnica para implementar?",
    answer: "Não. Zero configuração do seu lado. Nós cuidamos de tudo: setup técnico, warmup de domínios, configuração de canais, integração com CRM. Você só precisa nos passar o ICP e a proposta de valor."
  },
  {
    question: "Como funciona a entregabilidade de e-mails?",
    answer: "Temos infraestrutura dedicada de envio com warmup automatizado, rotação de domínios e monitoramento de reputação em tempo real. Nossa taxa de entrega em inbox é superior a 98%. Blacklists são monitoradas 24/7."
  },
  {
    question: "Posso integrar com meu CRM atual?",
    answer: "Sim. Temos integrações nativas com HubSpot, Salesforce, Pipedrive e outros. Os leads e reuniões fluem automaticamente para seu CRM com todos os dados de contexto e histórico de interações."
  },
  {
    question: "Qual o modelo de precificação?",
    answer: "Trabalhamos com modelos flexíveis baseados em volume de prospecção ou resultados. Não há custos ocultos. Agenda uma demo para receber uma proposta personalizada para o seu cenário."
  },
  {
    question: "Vocês atendem empresas de qualquer tamanho?",
    answer: "Atendemos de startups a enterprises. A plataforma é modular e escala conforme sua necessidade. O importante é ter um produto/serviço B2B com ticket médio que justifique prospecção ativa."
  }
]

export function FAQ() {
  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">FAQ</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Perguntas frequentes
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Tudo que você precisa saber sobre a Fetcherz.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-12"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="rounded-xl border border-border bg-card px-6 data-[state=open]:border-primary/30"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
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
