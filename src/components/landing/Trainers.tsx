import { Instagram } from "lucide-react"

const trainers = [
  { name: "Marc Rivera", role: "Head coach", specialty: "Powerlifting · Fuerza", initials: "MR" },
  { name: "Sara López", role: "HIIT specialist", specialty: "Cardio · Functional", initials: "SL" },
  { name: "Dani Torres", role: "Yoga & mobility", specialty: "Flexibilidad · Recuperación", initials: "DT" },
  { name: "Laia Vidal", role: "Performance coach", specialty: "Atletas · Endurance", initials: "LV" },
]

export function Trainers() {
  return (
    <section id="trainers" className="py-24 md:py-32 border-b-2 border-foreground">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end gap-6 mb-16">
          <span className="num-badge">04</span>
          <div className="pb-3 border-b-2 border-foreground flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Equipo
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-black tracking-tighter mt-1">
              ENTRENADORES
            </h2>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {trainers.map((t) => (
            <div key={t.name} className="group">
              <div className="relative aspect-[4/5] bg-secondary border-2 border-foreground overflow-hidden mb-4 group-hover:rotate-1 transition-transform duration-300">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-7xl font-black tracking-tighter text-primary/40">
                    {t.initials}
                  </span>
                </div>
                <div className="absolute top-3 left-3 bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-wider px-2 py-1">
                  {t.role}
                </div>
                <button className="absolute bottom-3 right-3 h-8 w-8 bg-card text-foreground border-2 border-foreground flex items-center justify-center hover:bg-foreground hover:text-background transition-colors">
                  <Instagram className="h-3.5 w-3.5" strokeWidth={2.5} />
                </button>
              </div>
              <h3 className="font-display text-xl font-black tracking-tight uppercase">{t.name}</h3>
              <p className="text-sm text-muted-foreground">{t.specialty}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
