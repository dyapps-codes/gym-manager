const testimonials = [
  {
    name: "Andrea G.",
    role: "Miembro · 2 años",
    quote: "He probado 4 gyms en Madrid y este es el único donde realmente me siento parte de algo. Los coaches conocen tu progreso, no eres un número.",
    progress: "−12kg en 8 meses",
  },
  {
    name: "Pablo M.",
    role: "Miembro · 1 año",
    quote: "Levanto el doble que hace un año. Sin trucos, sin suplementos raros. Programación seria y un equipo que te empuja a estar mejor cada semana.",
    progress: "+40kg en sentadilla",
  },
  {
    name: "Inés F.",
    role: "Miembro · 6 meses",
    quote: "Pensaba que el HIIT no era para mí. Después de probar la clase de Sara, no he faltado un solo lunes. Adicción sana.",
    progress: "Maratón sub 4h",
  },
]

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 border-b-2 border-foreground section-bold">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end gap-6 mb-16">
          <span className="num-badge text-accent">05</span>
          <div className="pb-3 border-b-2 border-secondary-foreground flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary-foreground/60">
              Historias reales
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-black tracking-tighter mt-1">
              ESTO ES LO QUE PASA AQUÍ
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="border-2 border-secondary-foreground/20 p-7 hover:border-accent hover:bg-secondary-foreground/[0.04] transition-all duration-200 group"
            >
              <div className="mb-5 inline-block bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wider px-2 py-1">
                {t.progress}
              </div>
              <p className="font-display text-xl md:text-2xl font-bold leading-snug tracking-tight mb-6">
                "{t.quote}"
              </p>
              <div className="pt-5 border-t border-secondary-foreground/15">
                <div className="font-bold text-sm">{t.name}</div>
                <div className="text-xs uppercase tracking-wider text-secondary-foreground/60 mt-0.5">
                  {t.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
