import { useState } from "react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dumbbell, Loader2, ArrowLeft, Mail } from "lucide-react"
import { useAuth } from "@dypai-ai/client-sdk/react"
import { toast } from "sonner"

export function ForgotPassword() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const { resetPassword } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) {
      toast.error("Introduce tu email")
      return
    }
    setLoading(true)
    const { error } = await resetPassword(email)
    setLoading(false)
    if (error) {
      toast.error(error.message ?? "No pudimos enviar el email")
      return
    }
    setSent(true)
  }

  return (
    <div className="flex min-h-screen bg-background">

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
          <div className="flex h-14 w-14 items-center justify-center bg-accent text-accent-foreground border-2 border-primary-foreground">
            <Mail className="h-7 w-7" strokeWidth={2.5} />
          </div>
          <h2 className="font-display text-5xl xl:text-6xl font-black leading-[0.95] tracking-tighter uppercase">
            ¿Olvidaste<br />
            <span className="inline-block bg-accent text-accent-foreground px-3 mt-2 -rotate-1">
              tu pass?
            </span>
          </h2>
          <p className="text-base leading-relaxed text-primary-foreground/80 max-w-md">
            Te enviamos un link seguro al correo para que crees una nueva. Sin liarte.
          </p>
        </div>

        <div className="relative z-10 text-xs font-bold uppercase tracking-[0.25em] text-primary-foreground/50">
          Powered by DYPAI
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-8 py-12">
        <div className="w-full max-w-[400px] animate-fade-in">

          <div className="mb-12 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center bg-primary text-primary-foreground border-2 border-foreground">
              <Dumbbell className="h-4 w-4" strokeWidth={2.5} />
            </div>
            <span className="font-display text-lg font-black tracking-tight uppercase">GymPro</span>
          </div>

          {!sent ? (
            <>
              <div className="mb-10">
                <span className="inline-block bg-foreground text-background text-[10px] font-bold uppercase tracking-[0.25em] px-2 py-1 mb-4">
                  Recuperar
                </span>
                <h1 className="font-display text-4xl md:text-5xl font-black tracking-tighter uppercase leading-[0.95]">
                  Reset<br />password
                </h1>
                <p className="mt-3 text-sm text-muted-foreground">
                  Indícanos tu email y te mandamos un link de recuperación.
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

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-12 btn-hero rounded-none font-bold uppercase tracking-wider"
                  disabled={loading}
                >
                  {loading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Enviando...</>
                  ) : (
                    "Enviar link"
                  )}
                </Button>
              </form>
            </>
          ) : (
            <div className="space-y-6">
              <div className="flex h-14 w-14 items-center justify-center bg-accent text-accent-foreground border-2 border-foreground">
                <Mail className="h-7 w-7" strokeWidth={2.5} />
              </div>
              <div>
                <span className="inline-block bg-foreground text-background text-[10px] font-bold uppercase tracking-[0.25em] px-2 py-1 mb-4">
                  Hecho
                </span>
                <h1 className="font-display text-4xl font-black tracking-tighter uppercase leading-[0.95]">
                  Mira el<br />buzón
                </h1>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Hemos enviado el link a{" "}
                  <span className="font-bold text-foreground">{email}</span>.
                  Revisa también spam por si acaso.
                </p>
              </div>
              <div className="border-2 border-foreground bg-card p-4">
                <p className="text-xs leading-relaxed">
                  El link expira en{" "}
                  <span className="font-bold uppercase tracking-wider">60 min</span>.
                  Si no llega, puedes reenviar.
                </p>
              </div>
              <button
                onClick={() => setSent(false)}
                className="text-xs font-bold uppercase tracking-wider text-primary hover:underline"
              >
                Reenviar email
              </button>
            </div>
          )}

          <div className="mt-10 pt-6 border-t-2 border-foreground/10">
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={3} />
              Volver a entrar
            </Link>
          </div>
        </div>
      </div>

    </div>
  )
}
