"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { WHATSAPP_URL } from "@/lib/site"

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
  const [scrolled, setScrolled] = useState(false)

  // Header glass adaptativo: transparente sobre o hero, glass sólido ao scrollar.
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24)
        raf = 0
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border/60 bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        {/* Logo morph: wordmark "Fetcherz" colapsa para só o ícone ao scrollar */}
        <Link href="/" aria-label="Fetcherz — início">
          <Logo className="h-8" collapsed={scrolled} priority />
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
          {/* CTA WhatsApp — sem bounce (âncora fixa no topo) */}
          <Button
            asChild
            size="sm"
            className="rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />
              Falar com especialista
            </a>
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
            <Button
              asChild
              size="sm"
              className="mt-2 w-full rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
              >
                <MessageCircle className="h-4 w-4" />
                Falar com especialista
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
