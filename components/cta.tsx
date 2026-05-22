"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import { WHATSAPP_URL } from "@/lib/site"

export function CTA() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      {/* Background gradient sutil */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Card único: v7 full + texto sobreposto no lado do calendário (direita) em lg+ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative w-full overflow-hidden rounded-xl border border-border/50 shadow-2xl shadow-primary/10 lg:aspect-video"
        >
          {/* Image — desktop: full background; mobile: hidden (texto sai abaixo no flow) */}
          <Image
            src="/character/v7-cta-calendar.png"
            alt="Operador Fetcherz preenchendo um calendário com reuniões qualificadas"
            fill
            sizes="(min-width: 1024px) 100vw, 0px"
            priority={false}
            className="hidden object-cover lg:block"
          />

          {/* Gradient mask sobre o calendário (lado direito) — escurece pra texto ficar legível */}
          <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-l from-background/90 via-background/60 to-transparent lg:block" />

          {/* Pulse glow loop sobre o calendário — efeito "slots se preenchendo" */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 lg:block"
            animate={{
              opacity: [0.25, 0.55, 0.25],
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              background:
                "radial-gradient(ellipse at 70% 50%, rgba(249, 115, 22, 0.35) 0%, transparent 60%)",
            }}
          />

          {/* Drifting particles sobre o calendário — movimento sutil contínuo */}
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 overflow-hidden lg:block">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="absolute h-1.5 w-1.5 rounded-full bg-primary/70 shadow-[0_0_10px_rgba(249,115,22,0.8)]"
                initial={{ x: "5%", y: "70%", opacity: 0 }}
                animate={{
                  x: ["5%", "85%"],
                  y: ["70%", "20%"],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 4.5,
                  delay: i * 1.4,
                  repeat: Infinity,
                  ease: "easeOut",
                  times: [0, 0.15, 0.85, 1],
                }}
              />
            ))}
          </div>

          {/* Texto sobreposto no lado direito (sobre o calendário) — desktop */}
          <div className="hidden lg:absolute lg:inset-0 lg:flex lg:items-center lg:justify-end lg:p-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              className="max-w-md"
            >
              {/* H2 REESCRITA: retoma diretamente o H1 do Hero ("Reuniões qualificadas. Toda semana.") em formato imperativo */}
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Coloque reuniões qualificadas
                <br />
                <span className="text-primary">no seu calendário toda semana.</span>
              </h2>

              {/* Subhead PRESERVADO: microcopy de objeção cirúrgica */}
              <p className="mt-6 text-lg text-muted-foreground">
                Fale agora com um especialista pelo WhatsApp. Sem compromisso, sem enrolação.
              </p>

              <div className="mt-8">
                <Button
                  asChild
                  size="lg"
                  className="cta-bounce rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    Falar com especialista
                  </a>
                </Button>
              </div>

              {/* Microcopy de fechamento PRESERVADA */}
              <p className="mt-6 text-sm text-muted-foreground">
                Resposta rápida pelo WhatsApp. Atendimento com quem entende do seu mercado.
              </p>
            </motion.div>
          </div>

          {/* Mobile fallback: texto + imagem v7 + buttons (stack vertical) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative px-6 py-12 text-center lg:hidden"
          >
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Coloque reuniões qualificadas
              <br />
              <span className="text-primary">no seu calendário toda semana.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
              Fale agora com um especialista pelo WhatsApp. Sem compromisso, sem enrolação.
            </p>

            {/* Mobile-only image — between sub e buttons */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="relative my-8 aspect-video w-full overflow-hidden rounded-xl border border-border/50 shadow-xl shadow-primary/10"
            >
              <Image
                src="/character/v7-cta-calendar.png"
                alt="Operador Fetcherz preenchendo um calendário com reuniões qualificadas"
                fill
                sizes="(max-width: 1023px) 100vw, 0px"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-primary/0 via-transparent to-primary/10" />
            </motion.div>

            <div className="mt-2 flex justify-center">
              <Button
                asChild
                size="lg"
                className="cta-bounce rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Falar com especialista
                </a>
              </Button>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              Resposta rápida pelo WhatsApp. Atendimento com quem entende do seu mercado.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
