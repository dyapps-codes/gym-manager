import { Flame, Dumbbell, Activity, Zap, Heart, Bike } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type ClassItem = {
  name: string
  duration: string
  intensity: "Alta" | "Media" | "Baja"
  description: string
  icon: LucideIcon
}

const classes: ClassItem[] = [
  { name: "HIIT", duration: "45 min", intensity: "Alta", description: "Intervalos de alta intensidad. Quema máxima en mínimo tiempo.", icon: Flame },
  { name: "Power Lifting", duration: "60 min", intensity: "Alta", description: "Fuerza pura. Squat, bench, deadlift. Técnica + progresión.", icon: Dumbbell },
  { name: "Cycling", duration: "50 min", intensity: "Alta", description: "Ride con música. Sudor garantizado, articulaciones felices.", icon: Bike },
  { name: "Yoga Flow", duration: "60 min", intensity: "Media", description: "Movilidad, respiración, fuerza isométrica. Equilibrio mente-cuerpo.", icon: Heart },
  { name: "Functional", duration: "45 min", intensity: "Alta", description: "Movimientos compuestos. Fuerza aplicada a la vida real.", icon: Activity },
  { name: "Mobility", duration: "30 min", intensity: "Baja", description: "Recuperación activa. Estiramiento, foam roller, ROM.", icon: Zap },
]

const intensityColor = {
  Alta: "bg-primary text-primary-foreground",
  Media: "bg-accent text-accent-foreground",
  Baja: "bg-muted text-foreground border border-foreground",
}

export function Classes() {
  return (
    <section id="classes" className="py-24 md:py-32 border-b-2 border-foreground bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end gap-6 mb-16">
          <span className="num-badge">03</span>
          <div className="pb-3 border-b-2 border-foreground flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Programa
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-black tracking-tighter mt-1">
              CLASES SEMANALES
            </h2>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {classes.map((c) => {
            const Icon = c.icon
            return (
              <div
                key={c.name}
                className="card-brutal p-6 group"
              >
                <div className="flex items-start justify-between mb-5">
                  <Icon className="h-8 w-8 text-foreground group-hover:text-primary transition-colors" strokeWidth={2} />
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 ${intensityColor[c.intensity]}`}>
                    {c.intensity}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-black tracking-tight uppercase mb-1">
                  {c.name}
                </h3>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
                  {c.duration}
                </p>
                <p className="text-sm text-foreground/85 leading-relaxed">{c.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
