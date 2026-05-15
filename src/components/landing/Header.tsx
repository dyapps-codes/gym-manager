import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Dumbbell } from "lucide-react"

export function Header() {
  return (
    <header className="border-b-2 border-foreground bg-background sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center bg-primary text-primary-foreground rounded-md group-hover:rotate-3 transition-transform">
            <Dumbbell className="h-4 w-4" strokeWidth={2.5} />
          </div>
          <span className="font-display text-lg font-black tracking-tight">GYMPRO</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wider">
          <a href="#plans" className="hover:text-primary transition-colors">Planes</a>
          <a href="#classes" className="hover:text-primary transition-colors">Clases</a>
          <a href="#trainers" className="hover:text-primary transition-colors">Entrenadores</a>
          <a href="#faq" className="hover:text-primary transition-colors">Faq</a>
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/login" className="hidden sm:block">
            <Button variant="ghost" size="sm" className="font-semibold uppercase tracking-wider">
              Acceso
            </Button>
          </Link>
          <a href="#join">
            <Button size="sm" className="btn-hero font-bold uppercase tracking-wider">
              Apúntate
            </Button>
          </a>
        </div>
      </div>
    </header>
  )
}
