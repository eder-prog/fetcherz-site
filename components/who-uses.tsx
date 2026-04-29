const segments = [
  {
    title: "SaaS B2B",
    description: "Escale pipeline sem inflar o CAC. Foco em product-led growth enquanto a Fetcherz gera demanda."
  },
  {
    title: "Consultorias",
    description: "Prospecção previsível para serviços de alto ticket. Reuniões com decisores, não estagiários."
  },
  {
    title: "Agências",
    description: "Pare de depender de indicação. Construa um canal de aquisição escalável e mensurável."
  },
  {
    title: "Scale-ups",
    description: "Acelere o crescimento sem multiplicar headcount. Time comercial focado em fechar."
  }
]

export function WhoUses() {
  return (
    <section id="quem-usa" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16">
          <p className="text-xs font-medium uppercase tracking-widest text-primary">Quem usa</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Feito para quem vende B2B
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {segments.map((segment, index) => (
            <div 
              key={index}
              className="group relative border border-border bg-card/20 p-8 transition-all hover:border-primary/30"
            >
              {/* Number */}
              <span className="absolute right-6 top-6 text-5xl font-bold text-border transition-colors group-hover:text-primary/20">
                {String(index + 1).padStart(2, '0')}
              </span>
              
              <h3 className="text-xl font-semibold text-foreground">{segment.title}</h3>
              <p className="mt-3 text-muted-foreground">{segment.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
