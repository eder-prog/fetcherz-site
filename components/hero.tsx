"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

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
  return (
    <section className="relative min-h-[100dvh] pt-16">
      <GeometricBackground />

      <div className="relative mx-auto flex min-h-[calc(100dvh-4rem)] max-w-6xl flex-col justify-center px-6 py-20 lg:px-8">
        <div className="max-w-3xl">
          {/* Badge — PRESERVADO (Camila veto: porta de entrada da página) */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Força de Vendas Autônoma
          </div>

          {/* H1 — PRESERVADO (Camila veto: H1 é único elemento que importa) */}
          <h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Reuniões qualificadas.
            <br />
            <span className="text-primary">Toda semana.</span>
          </h1>

          {/* Subheadline — PRESERVADO */}
          <p className="mt-6 max-w-xl text-lg text-muted-foreground md:text-xl">
            A Fetcherz opera sua prospecção B2B de ponta a ponta. Ligações, e-mails, WhatsApp. Você foca em fechar.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button size="lg" className="rounded-lg bg-primary text-primary-foreground hover:bg-primary/90">
              Agendar demonstração
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            {/* CTA secundário FIX: âncora #processo (antes #how-it-works que não existia) */}
            <Button asChild size="lg" variant="outline" className="rounded-lg border-border text-foreground hover:bg-card">
              <Link href="#processo">Ver como funciona</Link>
            </Button>
          </div>

          {/* Stats — REFINADO com fonte/janela temporal (antes sem contexto) */}
          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-border pt-8 sm:grid-cols-3">
            <div>
              <div className="text-3xl font-semibold text-foreground">+2M</div>
              <div className="mt-1 text-sm text-muted-foreground">Contatos B2B verificados</div>
            </div>
            <div>
              <div className="text-3xl font-semibold text-foreground">93%</div>
              <div className="mt-1 text-sm text-muted-foreground">Taxa de entrega · últimos 90 dias</div>
            </div>
            <div>
              <div className="text-3xl font-semibold text-foreground">4.8x</div>
              <div className="mt-1 text-sm text-muted-foreground">ROI médio · base 2025 · clientes ativos</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
