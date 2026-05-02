"use client"

import Image from "next/image"
import { motion } from "framer-motion"

const steps = [
  {
    number: "01",
    title: "Definição de ICP",
    description: "Mapeamos seu cliente ideal. Cargo, setor, tamanho, região.",
    image: "/character/v9-step-01-icp.png",
    imageAlt: "Personagem Fetcherz mapeando perfil de cliente ideal"
  },
  {
    number: "02",
    title: "Construção de lista",
    description: "Extraímos da nossa base os contatos que fazem sentido.",
    image: "/character/v10-step-02-list.png",
    imageAlt: "Personagem Fetcherz extraindo contatos da base de dados"
  },
  {
    number: "03",
    title: "Cadência multicanal",
    description: "E-mail, ligação, WhatsApp. Sequência personalizada por perfil.",
    image: "/character/v11-step-03-cadence.png",
    imageAlt: "Personagem Fetcherz orquestrando cadência multicanal"
  },
  {
    number: "04",
    title: "Qualificação",
    description: "Filtramos quem tem interesse real. Nada de reunião furada.",
    image: "/character/v12-step-04-qualification.png",
    imageAlt: "Personagem Fetcherz filtrando leads qualificados"
  },
  {
    number: "05",
    title: "Agendamento",
    description: "Lead qualificado vai direto pra sua agenda. Você só fecha.",
    image: "/character/v13-step-05-scheduling.png",
    imageAlt: "Personagem Fetcherz agendando reunião na agenda"
  }
]

export function Process() {
  return (
    // id="processo" — destino do CTA secundário do Hero ("Ver como funciona")
    <section id="processo" className="relative py-24 lg:py-32">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-16 text-center"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-primary">Processo</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            5 passos. Pipeline cheio.
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connection line */}
          <div className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent lg:left-1/2 lg:block" />

          <div className="space-y-8 lg:space-y-24">
            {steps.map((step, index) => {
              const isReversed = index % 2 !== 0
              // Image entra do lado oposto ao conteúdo: even → image direita (x:30), odd → image esquerda (x:-30)
              const imageInitialX = isReversed ? -30 : 30
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                  className={`relative flex flex-col lg:flex-row lg:items-center ${
                    isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isReversed ? "lg:pl-16" : "lg:pr-16 lg:text-right"}`}>
                    <div className={`overflow-hidden rounded-xl border border-border bg-card/50 ${isReversed ? "lg:ml-0 lg:mr-auto" : "lg:ml-auto lg:mr-0"} max-w-md`}>
                      {/* Mobile-only image — top of card (lg esconde porque imagem vai pro side via zigzag) */}
                      {step.image && (
                        <motion.div
                          initial={{ opacity: 0, scale: 1.04 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, margin: "-50px" }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                          className="relative aspect-[4/3] w-full lg:hidden"
                        >
                          <Image
                            src={step.image}
                            alt={step.imageAlt}
                            fill
                            sizes="(max-width: 1023px) 100vw, 0px"
                            className="object-cover"
                          />
                          {/* Gradient bottom-edge sutil */}
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-card/40" />
                        </motion.div>
                      )}

                      <div className="p-6">
                        <div className="flex items-center gap-4 lg:hidden">
                          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-sm font-semibold text-primary">
                            {step.number}
                          </span>
                          <h3 className="text-lg font-medium text-foreground">{step.title}</h3>
                        </div>
                        <h3 className="hidden text-lg font-medium text-foreground lg:block">{step.title}</h3>
                        <p className="mt-2 text-sm text-muted-foreground lg:mt-3">{step.description}</p>
                      </div>
                    </div>
                  </div>

                  {/* Center node - desktop */}
                  <div className="hidden lg:flex lg:flex-shrink-0 lg:items-center lg:justify-center">
                    <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-lg border border-primary/40 bg-background text-sm font-semibold text-primary">
                      {step.number}
                    </span>
                  </div>

                  {/* Image side (or empty space if no image) */}
                  <div className={`hidden flex-1 lg:flex ${isReversed ? "lg:justify-end lg:pr-16" : "lg:justify-start lg:pl-16"}`}>
                    {step.image && (
                      <motion.div
                        initial={{ opacity: 0, x: imageInitialX, scale: 0.95 }}
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: index * 0.1 + 0.15, ease: "easeOut" }}
                        whileHover={{ scale: 1.04 }}
                        className="relative aspect-square w-full max-w-[280px] overflow-hidden rounded-xl border border-border/50 shadow-xl shadow-primary/10"
                      >
                        <Image
                          src={step.image}
                          alt={step.imageAlt}
                          fill
                          sizes="280px"
                          className="object-cover"
                        />
                        {/* Subtle orange glow accent */}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-primary/0 via-transparent to-primary/15" />
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
