import { useState, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dumbbell, Loader2, Eye, EyeOff, ArrowLeft, KeyRound, ShieldCheck } from "lucide-react"
import { useAuth } from "@dypai-ai/client-sdk/react"
import { toast } from "sonner"

export function ResetPassword() {
  const navigate = useNavigate()
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [loading, setLoading] = useState(false)
  const [show, setShow] = useState(false)
  const [validSession, setValidSession] = useState(false)
  const [checking, setChecking] = useState(true)
  const { setPassword: doSetPassword, isAuthenticated, authEvent } = useAuth()

  useEffect(() => {
    if (authEvent === "PASSWORD_RECOVERY" || isAuthenticated) {
      setValidSession(true)
    }
    setChecking(false)
  }, [authEvent, isAuthenticated])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!password || !confirm) {
      toast.error("Completa todos los campos")
      return
    }
    if (password.length < 8) {
      toast.error("Mínimo 8 caracteres")
      return
    }
    if (password !== confirm) {
      toast.error("Las contraseñas no coinciden")
      return
    }
    setLoading(true)
    const { error } = await doSetPassword(password)
    setLoading(false)
    if (error) {
      toast.error(error.message ?? "No pudimos actualizar la contraseña")
      return
    }
    toast.success("Contraseña actualizada")
    navigate("/admin")
  }

  if (checking) return null

  const strength = password.length === 0 ? 0 : password.length < 8 ? 1 : password.length < 12 ? 2 : 3
  const strengthLabel = ["", "Débil", "Bien", "Fuerte"][strength]
  const strengthColor = ["", "bg-destructive", "bg-accent", "bg-primary"][strength]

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
            <KeyRound className="h-7 w-7" strokeWidth={2.5} />
          </div>
          <h2 className="font-display text-5xl xl:text-6xl font-black leading-[0.95] tracking-tighter uppercase">
            Nueva<br />
            <span className="inline-block bg-accent text-accent-foreground px-3 mt-2 -rotate-1">
              contraseña
            </span>
          </h2>
          <p className="text-base leading-relaxed text-primary-foreground/80 max-w-md">
            Elige una contraseña segura y única para proteger tu cuenta.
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

          {!validSession ? (
            <div className="space-y-6">
              <div className="flex h-14 w-14 items-center justify-center bg-destructive text-destructive-foreground border-2 border-foreground">
                <ShieldCheck className="h-7 w-7" strokeWidth={2.5} />
              </div>
              <div>
                <span className="inline-block bg-foreground text-background text-[10px] font-bold uppercase tracking-[0.25em] px-2 py-1 mb-4">
                  Caducado
                </span>
                <h1 className="font-display text-4xl font-black tracking-tighter uppercase leading-[0.95]">
                  Link<br />expirado
                </h1>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Este link ya no es válido. Solicita uno nuevo desde aquí.
                </p>
              </div>
              <Link to="/forgot-password">
                <Button
                  size="lg"
                  className="w-full h-12 btn-hero rounded-none font-bold uppercase tracking-wider"
                >
                  Solicitar nuevo
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-10">
                <span className="inline-block bg-foreground text-background text-[10px] font-bold uppercase tracking-[0.25em] px-2 py-1 mb-4">
                  Nueva
                </span>
                <h1 className="font-display text-4xl md:text-5xl font-black tracking-tighter uppercase leading-[0.95]">
                  Elige tu<br />password
                </h1>
                <p className="mt-3 text-sm text-muted-foreground">
                  Mínimo 8 caracteres. Mezcla letras y números.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label htmlFor="password" className="text-xs font-bold uppercase tracking-wider">
                    Nueva contraseña
                  </label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={show ? "text" : "password"}
                      placeholder="Mín. 8 caracteres"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoFocus
                      className="h-12 border-2 border-foreground rounded-none pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShow(!show)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {password.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <div className="flex gap-1">
                        {[1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className={`h-1.5 flex-1 transition-all duration-300 ${
                              i <= strength ? strengthColor : "bg-foreground/10"
                            }`}
                          />
                        ))}
                      </div>
                      <p className={`text-xs font-bold uppercase tracking-wider ${
                        strength === 1 ? "text-destructive" : strength === 2 ? "text-foreground" : "text-primary"
                      }`}>
                        {strengthLabel}
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="confirm" className="text-xs font-bold uppercase tracking-wider">
                    Confirmar
                  </label>
                  <Input
                    id="confirm"
                    type="password"
                    placeholder="Repite la contraseña"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    className="h-12 border-2 border-foreground rounded-none"
                  />
                  {confirm.length > 0 && password !== confirm && (
                    <p className="text-xs font-bold uppercase tracking-wider text-destructive">
                      No coinciden
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-12 btn-hero rounded-none font-bold uppercase tracking-wider"
                  disabled={loading}
                >
                  {loading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Actualizando...</>
                  ) : (
                    "Actualizar contraseña"
                  )}
                </Button>
              </form>
            </>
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
