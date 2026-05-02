import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative h-6 w-6">
              {/* Logo refinado: paleta white + orange (consistente com Header) */}
              <svg viewBox="0 0 40 40" fill="none" className="h-full w-full">
                <path d="M6 6L34 6L30 12L10 12L6 6Z" fill="#F5F5F7" />
                <path d="M10 14L28 14L24 20L14 20L10 14Z" fill="#94A0BD" />
                <path d="M6 6L10 12L14 20L18 28L14 28L6 6Z" fill="#F5F5F7" />
                <path d="M14 28L22 28L18 36L14 28Z" fill="#F97316" />
              </svg>
            </div>
            <span className="font-semibold text-foreground">fetcherz</span>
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
