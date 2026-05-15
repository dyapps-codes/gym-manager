import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const faqs = [
  {
    q: "¿Hay contrato de permanencia?",
    a: "Cero permanencia. Pagas mes a mes y puedes cancelar cuando quieras desde la app, sin penalizaciones ni llamadas raras.",
  },
  {
    q: "¿Qué incluye la prueba gratis de 7 días?",
    a: "Acceso ilimitado al gym + todas las clases + asesoría inicial con un coach. Sin tarjeta, sin compromiso, sin trucos.",
  },
  {
    q: "¿Tenéis duchas y vestuario?",
    a: "Sí. Vestuarios separados, taquillas, duchas y secadores. Trae solo tu toalla (o cómprala en recepción).",
  },
  {
    q: "¿A qué hora abrís?",
    a: "Lunes a viernes 6:00 – 23:00. Sábados 8:00 – 21:00. Domingos 9:00 – 14:00. Miembros annual tienen acceso 24/7 con tarjeta.",
  },
  {
    q: "¿Hay parking?",
    a: "Parking propio gratuito para miembros (40 plazas). También metro a 3 minutos.",
  },
  {
    q: "¿Puedo congelar mi membresía si me voy de viaje?",
    a: "Sí, gratis hasta 2 meses al año. Avisas con 7 días y se reanuda sola.",
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 md:py-32 border-b-2 border-foreground">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex items-end gap-6 mb-16">
          <span className="num-badge">06</span>
          <div className="pb-3 border-b-2 border-foreground flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Preguntas
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-black tracking-tighter mt-1">
              LO QUE NOS PREGUNTAN
            </h2>
          </div>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div
                key={f.q}
                className={`border-2 border-foreground overflow-hidden transition-all ${
                  isOpen ? "bg-card" : "bg-transparent"
                }`}
              >
                <button
                  className="w-full flex items-center justify-between text-left px-6 py-5 hover:bg-muted/40 transition-colors"
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="font-display text-lg font-bold pr-4 uppercase tracking-tight">
                    {f.q}
                  </span>
                  {isOpen ? (
                    <Minus className="h-5 w-5 shrink-0 text-primary" strokeWidth={3} />
                  ) : (
                    <Plus className="h-5 w-5 shrink-0 text-foreground" strokeWidth={3} />
                  )}
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-foreground/85 leading-relaxed animate-fade-in">
                    {f.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
