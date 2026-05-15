import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section id="join" className="py-24 md:py-32 border-b-2 border-foreground bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-accent/30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-secondary/40 blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 text-center space-y-8">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary-foreground/70">
          Última parada
        </p>
        <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.95]">
          DEJA DE PENSARLO.<br />
          <span className="inline-block bg-accent text-accent-foreground px-4 mt-3 -rotate-1">
            EMPIEZA HOY.
          </span>
        </h2>
        <p className="text-lg md:text-xl text-primary-foreground/80 max-w-xl mx-auto leading-relaxed">
          7 días gratis. Sin tarjeta. Sin compromiso. Solo la decisión.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <a href="#join">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent-light font-bold uppercase tracking-wider w-full sm:w-auto shadow-brutal"
            >
              Empezar ahora
              <ArrowRight className="h-4 w-4 ml-1" strokeWidth={3} />
            </Button>
          </a>
          <a href="tel:+34900000000">
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary font-bold uppercase tracking-wider w-full sm:w-auto"
            >
              900 000 000
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
