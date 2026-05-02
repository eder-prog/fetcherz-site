"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

// Nav atualizada: "Quem usa" removido (WhoUses descontinuado), "Casos" e "FAQ" adicionados
const navItems = [
  { label: "O que fazemos", href: "#o-que-fazemos" },
  { label: "Processo", href: "#processo" },
  { label: "Por que funciona", href: "#por-que-funciona" },
  { label: "Casos", href: "#casos-de-uso" },
  { label: "FAQ", href: "#faq" },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="relative h-8 w-8">
            {/* Logo refinado: paleta white + orange (antes era 3 azuis #2563EB family que conflitavam com accent #F97316) */}
            <svg viewBox="0 0 40 40" fill="none" className="h-full w-full">
              {/* Faixa superior do F */}
              <path d="M6 6L34 6L30 12L10 12L6 6Z" fill="#F5F5F7" />
              {/* Faixa do meio do F */}
              <path d="M10 14L28 14L24 20L14 20L10 14Z" fill="#94A0BD" />
              {/* Barra vertical esquerda */}
              <path d="M6 6L10 12L14 20L18 28L14 28L6 6Z" fill="#F5F5F7" />
              {/* Triângulo laranja inferior — accent preservado */}
              <path d="M14 28L22 28L18 36L14 28Z" fill="#F97316" />
            </svg>
          </div>
          <span className="text-xl font-semibold tracking-tight text-foreground">fetcherz</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          {/* CTA padronizado: "Agendar demonstração" (antes "Agendar demo" — inconsistência micro com Hero/CTA final) */}
          <Button size="sm" className="rounded-lg bg-primary text-primary-foreground hover:bg-primary/90">
            Agendar demonstração
          </Button>
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-border/50 bg-background md:hidden">
          <div className="flex flex-col gap-4 px-6 py-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button size="sm" className="mt-2 w-full rounded-lg bg-primary text-primary-foreground hover:bg-primary/90">
              Agendar demonstração
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
