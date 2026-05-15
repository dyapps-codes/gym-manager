import { Button } from "@/components/ui/button"
import { ArrowRight, Flame } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b-2 border-foreground">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32 grid lg:grid-cols-12 gap-10 items-end">
        {/* Editorial number badge top-left */}
        <div className="lg:col-span-12 flex items-end gap-6 mb-2 animate-reveal">
          <span className="num-badge">01</span>
          <div className="pb-3 border-b-2 border-foreground flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Boutique fitness · Madrid
            </p>
          </div>
        </div>

        {/* Headline */}
        <div className="lg:col-span-8 space-y-8 animate-entrance">
          <h1 className="font-display font-black tracking-tighter leading-[0.95] text-6xl sm:text-7xl lg:text-[8rem]">
            TRAIN<br />
            <span className="text-primary">HARD.</span><br />
            LIVE <span className="inline-block bg-accent text-accent-foreground px-3 -rotate-1">STRONG.</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/75 max-w-xl leading-relaxed">
            Entrenamientos intensos, comunidad real y resultados visibles. Sin contratos largos, sin
            excusas. Solo tú, el peso y la decisión.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a href="#join">
              <Button size="lg" className="btn-hero font-bold uppercase tracking-wider w-full sm:w-auto">
                Prueba gratis 7 días
                <ArrowRight className="h-4 w-4 ml-1" strokeWidth={2.5} />
              </Button>
            </a>
            <a href="#plans">
              <Button size="lg" className="btn-outline-bold font-bold uppercase tracking-wider w-full sm:w-auto">
                Ver planes
              </Button>
            </a>
          </div>
        </div>

        {/* Right column: stat block */}
        <div className="lg:col-span-4 space-y-4 animate-fade-in">
          <div className="border-2 border-foreground bg-card p-6 hover-lift">
            <div className="flex items-start justify-between mb-3">
              <Flame className="h-7 w-7 text-primary" strokeWidth={2.5} />
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Activos hoy
              </span>
            </div>
            <div className="font-display text-5xl font-black tracking-tighter">142</div>
            <p className="text-xs text-muted-foreground mt-1">Miembros entrenando ahora</p>
          </div>

          <div className="bg-primary text-primary-foreground p-6 transition-transform hover:-rotate-1">
            <p className="font-display text-3xl font-black leading-tight tracking-tight mb-3">
              "Los primeros 30 días<br />cambian todo."
            </p>
            <p className="text-xs uppercase tracking-wider opacity-80">— Coach principal</p>
          </div>
        </div>
      </div>
    </section>
  )
}
