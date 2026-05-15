import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Day pass",
    price: "15€",
    period: "/día",
    description: "Para probar antes de entrar.",
    features: ["Acceso 1 día", "Vestuario y duchas", "Material incluido"],
    cta: "Empezar",
    featured: false,
  },
  {
    name: "Monthly",
    price: "59€",
    period: "/mes",
    description: "El más popular. Sin contrato.",
    features: [
      "Acceso ilimitado",
      "Todas las clases incluidas",
      "App seguimiento progreso",
      "Asesoría inicial gratis",
    ],
    cta: "Apuntarme",
    featured: true,
  },
  {
    name: "Annual",
    price: "499€",
    period: "/año",
    description: "2 meses gratis. La elección de los serios.",
    features: [
      "Todo el plan mensual",
      "PT 1 sesión / mes",
      "Plan de nutrición trimestral",
      "Invitados gratis",
    ],
    cta: "Comprometerme",
    featured: false,
  },
]

export function Plans() {
  return (
    <section id="plans" className="py-24 md:py-32 border-b-2 border-foreground">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end gap-6 mb-16">
          <span className="num-badge">02</span>
          <div className="pb-3 border-b-2 border-foreground flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Planes
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-black tracking-tighter mt-1">
              ELIGE TU NIVEL
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative border-2 border-foreground p-8 flex flex-col transition-all duration-200 hover:-translate-y-1 ${
                plan.featured ? "bg-primary text-primary-foreground shadow-brutal" : "bg-card"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-6 bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wider px-3 py-1 border-2 border-foreground">
                  Más elegido
                </div>
              )}

              <div className="mb-6">
                <h3 className={`font-display text-2xl font-black uppercase tracking-tight mb-1 ${plan.featured ? "text-primary-foreground" : ""}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm ${plan.featured ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                  {plan.description}
                </p>
              </div>

              <div className="mb-8 flex items-end gap-1">
                <span className="font-display text-6xl font-black tracking-tighter leading-none">
                  {plan.price}
                </span>
                <span className={`text-sm pb-2 ${plan.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check
                      className={`h-4 w-4 mt-0.5 shrink-0 ${plan.featured ? "text-accent" : "text-primary"}`}
                      strokeWidth={3}
                    />
                    <span className={plan.featured ? "text-primary-foreground/90" : "text-foreground/85"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                size="lg"
                className={
                  plan.featured
                    ? "btn-accent w-full font-bold uppercase tracking-wider"
                    : "btn-hero w-full font-bold uppercase tracking-wider"
                }
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
