import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative h-6 w-6">
              <svg viewBox="0 0 40 40" fill="none" className="h-full w-full">
                {/* Faixa superior do F */}
                <path d="M6 6L34 6L30 12L10 12L6 6Z" fill="#2563EB" />
                {/* Faixa do meio do F */}
                <path d="M10 14L28 14L24 20L14 20L10 14Z" fill="#3B82F6" />
                {/* Barra vertical esquerda */}
                <path d="M6 6L10 12L14 20L18 28L14 28L6 6Z" fill="#1D4ED8" />
                {/* Triângulo laranja inferior */}
                <path d="M14 28L22 28L18 36L14 28Z" fill="#F97316" />
              </svg>
            </div>
            <span className="font-semibold text-foreground">fetcherz</span>
          </Link>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">Termos</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Privacidade</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Contato</Link>
          </div>

          <p className="text-sm text-muted-foreground">
            &copy; 2024 Fetcherz. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
