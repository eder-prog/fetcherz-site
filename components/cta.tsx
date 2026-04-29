import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="relative py-24">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
      
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Transforme aquisição<br />em processo.
          </h2>
          
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Agende uma demonstração de 30 minutos. Sem compromisso, sem enrolação.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Agendar demonstração
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-card">
              Falar com especialista
            </Button>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            Resposta em até 24h. Reunião com quem entende do seu mercado.
          </p>
        </div>
      </div>
    </section>
  )
}
