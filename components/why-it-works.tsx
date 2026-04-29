import { Check } from "lucide-react"

const reasons = [
  "Base própria com +2M de contatos B2B validados",
  "IA que aprende com cada interação e melhora a taxa de conversão",
  "Cadência multicanal integrada: e-mail, ligação, WhatsApp",
  "Qualificação real antes de agendar — nada de lead frio",
  "Setup em 48h, sem integração complexa",
  "Você paga por resultado, não por ferramenta"
]

export function WhyItWorks() {
  return (
    <section id="por-que-funciona" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left: 3D Glass Panel Effect */}
          <div className="relative">
            <div className="relative border border-border bg-card/30 p-8 backdrop-blur-sm lg:p-12">
              {/* Subtle glow */}
              <div className="absolute -inset-px bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-50" />
              
              {/* Corner accents */}
              <div className="absolute left-0 top-0 h-16 w-px bg-gradient-to-b from-primary/50 to-transparent" />
              <div className="absolute left-0 top-0 h-px w-16 bg-gradient-to-r from-primary/50 to-transparent" />
              <div className="absolute bottom-0 right-0 h-16 w-px bg-gradient-to-t from-primary/30 to-transparent" />
              <div className="absolute bottom-0 right-0 h-px w-16 bg-gradient-to-l from-primary/30 to-transparent" />

              <div className="relative">
                <p className="text-xs font-medium uppercase tracking-widest text-primary">Por que funciona</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  Prospecção que escala.<br />Sem escalar equipe.
                </h2>
                <p className="mt-6 text-muted-foreground">
                  A Fetcherz combina tecnologia proprietária com inteligência de mercado para entregar reuniões qualificadas de forma consistente.
                </p>
              </div>
            </div>

            {/* Floating element */}
            <div className="absolute -bottom-6 -right-6 h-24 w-24 border border-primary/20 bg-background" 
              style={{ transform: 'rotate(12deg)' }} 
            />
          </div>

          {/* Right: Bullet Points */}
          <div className="flex flex-col justify-center">
            <ul className="space-y-5">
              {reasons.map((reason, index) => (
                <li key={index} className="flex items-start gap-4">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-primary/30 bg-primary/10">
                    <Check className="h-3.5 w-3.5 text-primary" />
                  </span>
                  <span className="text-foreground">{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
