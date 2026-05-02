"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

// Placeholders até receber depoimentos reais (Camila marcou data-pending="true")
const testimonials = [
  {
    quote: "Em 3 meses com a Fetcherz, geramos mais pipeline do que em 1 ano com nossa equipe de SDRs. A IA realmente entende o contexto de cada prospect.",
    author: "Ricardo Mendes",
    role: "CEO",
    company: "TechSolutions",
  },
  {
    quote: "Zero configuração não é exagero. Eles ativaram nossa máquina de vendas em menos de 2 semanas. Hoje recebemos reuniões qualificadas toda semana.",
    author: "Amanda Costa",
    role: "Head de Vendas",
    company: "GrowthHub",
  },
  {
    quote: "O Intent Data da Fetcherz é outro nível. Conseguimos abordar empresas no momento exato em que estavam buscando nossa solução.",
    author: "Fernando Alves",
    role: "Diretor Comercial",
    company: "DataDriven",
  }
]

export function SocialProofTestimonials() {
  return (
    <section
      data-pending="true"
      className="relative py-24 lg:py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-12 text-center"
        >
          <span className="text-xs font-medium uppercase tracking-widest text-primary">Depoimentos</span>
          {/* H2 REFINADO: claim de retenção implícita */}
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Quem opera com Fetcherz já não opera sem.
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
              className="relative rounded-xl border border-border bg-card p-8"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="mt-6 leading-relaxed text-foreground">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
                  <span className="text-lg font-bold text-primary">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
