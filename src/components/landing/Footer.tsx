import { Dumbbell, MapPin, Phone, Mail, Instagram, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="section-bold">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center bg-primary text-primary-foreground rounded-md">
                <Dumbbell className="h-4 w-4" strokeWidth={2.5} />
              </div>
              <span className="font-display text-xl font-black tracking-tight">GYMPRO</span>
            </div>
            <p className="text-sm text-secondary-foreground/70 leading-relaxed max-w-sm">
              Boutique fitness en el centro de Madrid. Entrenamiento serio, comunidad real,
              cero excusas.
            </p>
            <div className="flex gap-2 pt-2">
              <a
                href="#"
                className="h-9 w-9 flex items-center justify-center border border-secondary-foreground/30 hover:bg-accent hover:text-accent-foreground hover:border-accent transition-colors"
              >
                <Instagram className="h-4 w-4" strokeWidth={2} />
              </a>
              <a
                href="#"
                className="h-9 w-9 flex items-center justify-center border border-secondary-foreground/30 hover:bg-accent hover:text-accent-foreground hover:border-accent transition-colors"
              >
                <Youtube className="h-4 w-4" strokeWidth={2} />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-secondary-foreground/60">
              Contacto
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-accent mt-0.5 shrink-0" strokeWidth={2.5} />
                <span>Calle Fuerza 8, 28001 Madrid</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent shrink-0" strokeWidth={2.5} />
                <a href="tel:+34900000000" className="hover:text-accent transition-colors">
                  900 000 000
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent shrink-0" strokeWidth={2.5} />
                <a href="mailto:info@gympro.es" className="hover:text-accent transition-colors">
                  info@gympro.es
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-secondary-foreground/60">
              Horario
            </h4>
            <ul className="space-y-1 text-sm text-secondary-foreground/85">
              <li>Lun–Vie: 6–23h</li>
              <li>Sábado: 8–21h</li>
              <li>Domingo: 9–14h</li>
              <li className="text-accent text-xs uppercase font-bold tracking-wider pt-1">
                Annual: 24/7
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-secondary-foreground/60">
              Web
            </h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#plans" className="text-secondary-foreground/70 hover:text-accent transition-colors uppercase tracking-wider text-xs font-semibold">Planes</a></li>
              <li><a href="#classes" className="text-secondary-foreground/70 hover:text-accent transition-colors uppercase tracking-wider text-xs font-semibold">Clases</a></li>
              <li><a href="#trainers" className="text-secondary-foreground/70 hover:text-accent transition-colors uppercase tracking-wider text-xs font-semibold">Entrenadores</a></li>
              <li><a href="/login" className="text-secondary-foreground/70 hover:text-accent transition-colors uppercase tracking-wider text-xs font-semibold">Acceso</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-secondary-foreground/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span className="text-secondary-foreground/60">
            © {new Date().getFullYear()} GymPro. Todos los derechos reservados.
          </span>
          <div className="flex gap-5">
            <a href="#" className="text-secondary-foreground/60 hover:text-accent transition-colors">
              Aviso legal
            </a>
            <a href="#" className="text-secondary-foreground/60 hover:text-accent transition-colors">
              Privacidad
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
