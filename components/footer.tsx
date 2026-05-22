import Link from "next/link"
import { Logo } from "@/components/logo"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Link href="/" aria-label="Fetcherz — início">
            <Logo className="h-7" wordmarkClassName="text-lg" />
          </Link>

          {/* Links — adicionados Contato (mailto) e LinkedIn */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <Link href="#" className="transition-colors hover:text-foreground">Termos</Link>
            <Link href="#" className="transition-colors hover:text-foreground">Privacidade</Link>
            <Link href="mailto:contato@fetcherz.com.br" className="transition-colors hover:text-foreground">Contato</Link>
            <Link href="https://linkedin.com/company/fetcherz" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">LinkedIn</Link>
          </div>

          {/* Copyright atualizado: 2024 → dinâmico (auto-atualiza) + CNPJ + LGPD compliant */}
          <p className="text-center text-sm text-muted-foreground sm:text-right">
            &copy; {new Date().getFullYear()} Fetcherz · CNPJ XX.XXX.XXX/0001-XX · LGPD compliant
          </p>
        </div>
      </div>
    </footer>
  )
}
