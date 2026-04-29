export function Positioning() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative border border-border bg-card/30 p-12 lg:p-16">
          {/* Corner decorations */}
          <div className="absolute left-0 top-0 h-20 w-px bg-gradient-to-b from-primary to-transparent" />
          <div className="absolute left-0 top-0 h-px w-20 bg-gradient-to-r from-primary to-transparent" />
          
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-widest text-primary">Posicionamento</p>
            
            <blockquote className="mt-8 text-2xl font-semibold leading-relaxed text-foreground sm:text-3xl lg:text-4xl">
              &ldquo;Não vendemos ferramenta.<br />
              Vendemos reuniões.&rdquo;
            </blockquote>

            <div className="mt-10 space-y-4 text-muted-foreground">
              <p>
                A Fetcherz não é mais uma plataforma de automação que você precisa aprender a usar.
              </p>
              <p>
                É uma força de vendas que opera por você. Você define o ICP, a gente entrega as reuniões.
              </p>
              <p>
                Sem promessas mirabolantes. Sem &ldquo;revolucionar&rdquo; nada. Só resultado consistente.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
