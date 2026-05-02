"use client"

import { motion } from "framer-motion"

export function Positioning() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative rounded-xl border border-border bg-card/30 p-8 lg:p-12"
        >
          {/* Corner decorations preservadas */}
          <div className="absolute left-0 top-0 h-20 w-px bg-gradient-to-b from-primary to-transparent" />
          <div className="absolute left-0 top-0 h-px w-20 bg-gradient-to-r from-primary to-transparent" />

          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-widest text-primary">Posicionamento</p>

            {/* H2 PRESERVADO — hook editorial forte (Camila veto) */}
            <blockquote className="mt-8 text-2xl font-semibold leading-relaxed text-foreground sm:text-3xl lg:text-4xl">
              &ldquo;Não vendemos ferramenta.<br />
              Vendemos reuniões.&rdquo;
            </blockquote>

            {/* Body REFINADO — 3 movimentos: anti-marketing → o que somos → ponte aspiracional */}
            <div className="mt-10 space-y-4 text-muted-foreground">
              <p>
                A maioria das soluções de prospecção te entrega uma plataforma — e a operação fica com você. Mais uma ferramenta pra aprender, configurar, manter rodando.
              </p>
              <p>
                A Fetcherz vai pelo caminho oposto. Você define o ICP. A gente cuida do resto: lista, cadência, ligações, follow-ups, qualificação. Reunião agendada chega direto na sua agenda.
              </p>
              <p>
                Sem promessas mirabolantes. Sem &ldquo;revolucionar&rdquo; nada. Só pipeline previsível, semana após semana — pra você fechar.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
