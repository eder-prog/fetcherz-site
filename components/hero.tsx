"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView, useMotionValue, useScroll, useTransform, animate } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import { WHATSAPP_URL } from "@/lib/site"

function AnimatedNumber({
  to,
  format,
  duration = 1.6,
}: {
  to: number
  format: (n: number) => string
  duration?: number
}) {
  const count = useMotionValue(0)
  const display = useTransform(count, (latest) => format(latest))
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, { duration, ease: "easeOut" })
      return () => controls.stop()
    }
  }, [isInView, to, duration, count])

  return <motion.span ref={ref}>{display}</motion.span>
}

function GeometricBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Grid lines */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #F97316 1px, transparent 1px),
            linear-gradient(to bottom, #F97316 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }}
      />

      {/* 3D Cube - top right */}
      <div className="absolute -right-20 -top-20 h-80 w-80 opacity-20">
        <div className="relative h-full w-full" style={{ transform: 'rotateX(15deg) rotateY(-15deg)', transformStyle: 'preserve-3d' }}>
          <div className="absolute inset-0 rounded-xl border border-primary/30 bg-primary/5" style={{ transform: 'translateZ(40px)' }} />
          <div className="absolute inset-0 rounded-xl border border-primary/20 bg-transparent" style={{ transform: 'translateZ(-40px)' }} />
        </div>
      </div>

      {/* Horizontal bar - left */}
      <div className="absolute left-0 top-1/3 h-px w-1/3 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      {/* Vertical bar - right */}
      <div className="absolute right-1/4 bottom-0 h-1/3 w-px bg-gradient-to-t from-transparent via-primary/30 to-transparent" />

      {/* Small prism */}
      <div className="absolute bottom-40 left-20 h-20 w-20 border border-primary/20 bg-primary/5 opacity-40"
        style={{ transform: 'rotate(45deg) skewX(-15deg)' }}
      />

      {/* Floating cube - bottom right */}
      <div className="absolute bottom-20 right-40 h-16 w-16 rounded-xl border border-primary/30 bg-card/50 opacity-30"
        style={{ transform: 'rotate(12deg)' }}
      />
    </div>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  // Parallax: imagem desliza levemente em direção contrária ao scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const imageOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.4])

  return (
    <section ref={sectionRef} className="relative min-h-[100dvh] overflow-hidden pt-16">
      {/* Character image — desktop only, anchored right; mobile keeps text-only */}
      <motion.div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{ y: imageY, scale: imageScale, opacity: imageOpacity }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <Image
            src="/character/v2-hero.png"
            alt="Operador autônomo Fetcherz orquestrando ligações, e-mails e WhatsApp"
            fill
            priority
            sizes="(min-width: 1024px) 100vw, 0px"
            className="object-cover object-right"
          />
          {/* Gradient mask: keeps left side dark for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/10" />
        </motion.div>
      </motion.div>

      <GeometricBackground />

      <div className="relative mx-auto flex min-h-[calc(100dvh-4rem)] max-w-6xl flex-col justify-center px-6 py-20 lg:px-8">
        <div className="max-w-3xl">
          {/* Mobile-only character image — top of hero, hidden on lg+ (desktop usa bg full) */}
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mb-8 aspect-[16/10] w-full overflow-hidden rounded-xl border border-border/40 shadow-xl shadow-primary/10 lg:hidden"
          >
            <Image
              src="/character/v2-hero.png"
              alt="Operador autônomo Fetcherz"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 0px"
              className="object-cover object-right"
            />
            {/* Gradient mask sutil pra integrar com o fundo */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </motion.div>

          {/* Badge — PRESERVADO (Camila veto: porta de entrada da página) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-2 text-xs font-medium uppercase tracking-widest text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Força de Vendas Autônoma
          </motion.div>

          {/* H1 — PRESERVADO (Camila veto: H1 é único elemento que importa) */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Reuniões qualificadas.
            <br />
            <span className="text-primary">Toda semana.</span>
          </motion.h1>

          {/* Subheadline — PRESERVADO */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
            className="mt-6 max-w-xl text-lg text-muted-foreground md:text-xl"
          >
            A Fetcherz opera sua prospecção B2B de ponta a ponta. Ligações, e-mails, WhatsApp. Você foca em fechar.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            {/* CTA primário: WhatsApp direto com especialista + bounce */}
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
            {/* CTA secundário FIX: âncora #processo (antes #how-it-works que não existia) */}
            <Button asChild size="lg" variant="outline" className="rounded-lg border-border text-foreground hover:bg-card">
              <Link href="#processo">Ver como funciona</Link>
            </Button>
          </motion.div>

          {/* Stats — REFINADO com fonte/janela temporal + count-up animado */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55, ease: "easeOut" }}
            className="mt-16 grid grid-cols-1 gap-8 border-t border-border pt-8 sm:grid-cols-3"
          >
            <div>
              <div className="text-3xl font-semibold text-foreground">
                <AnimatedNumber to={2} format={(n) => `+${n.toFixed(n < 1 ? 1 : 0)}M`} />
              </div>
              <div className="mt-1 text-sm text-muted-foreground">Contatos B2B verificados</div>
            </div>
            <div>
              <div className="text-3xl font-semibold text-foreground">
                <AnimatedNumber to={93} format={(n) => `${Math.round(n)}%`} />
              </div>
              <div className="mt-1 text-sm text-muted-foreground">Taxa de entrega · últimos 90 dias</div>
            </div>
            <div>
              <div className="text-3xl font-semibold text-foreground">
                <AnimatedNumber to={4.8} format={(n) => `${n.toFixed(1)}x`} />
              </div>
              <div className="mt-1 text-sm text-muted-foreground">ROI médio · base 2025 · clientes ativos</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
