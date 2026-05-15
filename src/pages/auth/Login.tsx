import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dumbbell, Loader2, ArrowRight } from "lucide-react"
import { useAuth } from "@dypai-ai/client-sdk/react"
import { toast } from "sonner"

export function Login() {
  const navigate = useNavigate()
  const { signIn } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      toast.error("Completa email y contraseña")
      return
    }
    setLoading(true)
    const { error } = await signIn(email, password)
    setLoading(false)
    if (error) {
      toast.error(error.message ?? "Credenciales no válidas")
      return
    }
    navigate("/admin")
  }

  return (
    <div className="flex min-h-screen bg-background">

      {/* ── Left: bold brutalist panel ─────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-14 relative overflow-hidden bg-primary text-primary-foreground border-r-2 border-foreground">
        <div className="absolute -top-32 -right-32 h-[480px] w-[480px] rounded-full bg-accent/25 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 h-[420px] w-[420px] rounded-full bg-secondary/30 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center bg-primary-foreground text-primary border-2 border-primary-foreground">
            <Dumbbell className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <span className="font-display text-xl font-black tracking-tight uppercase">GymPro</span>
        </div>

        <div className="relative z-10 space-y-7 max-w-[480px]">
          <span className="inline-block bg-accent text-accent-foreground text-xs font-bold uppercase tracking-[0.2em] px-3 py-1.5">
            Acceso miembros
          </span>
          <h2 className="font-display text-5xl xl:text-6xl font-black leading-[0.95] tracking-tighter uppercase">
            Tu gym.<br />
            <span className="inline-block bg-accent text-accent-foreground px-3 mt-2 -rotate-1">
              Tu progreso.
            </span>
          </h2>
          <p className="text-base leading-relaxed text-primary-foreground/80 max-w-md">
            Consulta tus reservas, descarga facturas y gestiona tu plan desde un único panel.
          </p>
        </div>

        <div className="relative z-10 text-xs font-bold uppercase tracking-[0.25em] text-primary-foreground/50">
          Powered by DYPAI
        </div>
      </div>

      {/* ── Right: cream form panel ─────────────────────────── */}
      <div className="flex flex-1 flex-col items-center justify-center px-8 py-12">
        <div className="w-full max-w-[400px] animate-fade-in">

          {/* Mobile logo */}
          <div className="mb-12 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center bg-primary text-primary-foreground border-2 border-foreground">
              <Dumbbell className="h-4 w-4" strokeWidth={2.5} />
            </div>
            <span className="font-display text-lg font-black tracking-tight uppercase">GymPro</span>
          </div>

          <div className="mb-10">
            <span className="inline-block bg-foreground text-background text-[10px] font-bold uppercase tracking-[0.25em] px-2 py-1 mb-4">
              Entrar
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-black tracking-tighter uppercase leading-[0.95]">
              Bienvenido<br />de vuelta
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Accede a tu cuenta y sigue donde lo dejaste.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider">
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="tucorreo@gym.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                autoFocus
                className="h-12 border-2 border-foreground rounded-none"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-xs font-bold uppercase tracking-wider">
                  Contraseña
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-bold uppercase tracking-wider text-primary hover:underline"
                >
                  ¿Olvidada?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className="h-12 border-2 border-foreground rounded-none"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full h-12 btn-hero rounded-none font-bold uppercase tracking-wider"
              disabled={loading}
            >
              {loading ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Entrando...</>
              ) : (
                <>Entrar <ArrowRight className="ml-2 h-4 w-4" strokeWidth={3} /></>
              )}
            </Button>
          </form>

          <div className="mt-10 pt-6 border-t-2 border-foreground/10">
            <p className="text-center text-xs uppercase tracking-wider text-muted-foreground">
              DYPAI Auth · {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>

    </div>
  )
}
