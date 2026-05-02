"use client"

import { motion } from "framer-motion"

// Placeholders neutros (Inês alertou: logos fake = liability)
// Substituir por logos reais quando disponíveis. data-pending="true" sinaliza essa pendência.
const logoPlaceholders = [
  { id: 1, label: "Cliente 01" },
  { id: 2, label: "Cliente 02" },
  { id: 3, label: "Cliente 03" },
  { id: 4, label: "Cliente 04" },
  { id: 5, label: "Cliente 05" },
  { id: 6, label: "Cliente 06" },
]

export function SocialProofLogos() {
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
          className="text-center"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Equipes comerciais B2B que já operam com Fetcherz
          </p>

          {/* Faixa de logos placeholder grayscale uniformes */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {logoPlaceholders.map((logo, index) => (
              <motion.div
                key={logo.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                className="flex h-10 items-center justify-center rounded-xl border border-border/50 bg-card/30 px-6 text-sm font-medium tracking-wide text-muted-foreground/60 transition-colors hover:text-muted-foreground"
                aria-label={`Logo placeholder — ${logo.label}`}
              >
                {/* Placeholder neutro até receber assets reais */}
                {logo.label}
              </motion.div>
            ))}
          </div>

          {/* Microstat opcional abaixo dos logos */}
          <p className="mt-10 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">+120 empresas</span> em{" "}
            <span className="font-semibold text-foreground">14 verticais</span> · Brasil + LATAM
          </p>
        </motion.div>
      </div>
    </section>
  )
}
