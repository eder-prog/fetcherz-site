const values = [
  { metric: "Zero contratação", desc: "Sem SDR, sem treinamento, sem turnover" },
  { metric: "Setup em 48h", desc: "Nada de projeto de meses" },
  { metric: "Resultado previsível", desc: "X reuniões por mês, todo mês" },
  { metric: "Custo por reunião", desc: "Você sabe exatamente quanto paga" },
  { metric: "Escala sob demanda", desc: "Aumenta ou reduz quando quiser" },
  { metric: "Foco no fechamento", desc: "Seu time só faz o que importa" }
]

export function Value() {
  return (
    <section className="relative py-24">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-card/30 to-transparent" />
      
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-primary">Valor</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            O que você ganha
          </h2>
        </div>

        <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {values.map((item, index) => (
            <div key={index} className="bg-background p-8">
              <div className="text-lg font-semibold text-foreground">{item.metric}</div>
              <div className="mt-2 text-sm text-muted-foreground">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
