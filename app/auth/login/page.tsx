"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    const result = await login(email, password)
    if (!result.ok) {
      setError(result.error || "Error al iniciar sesion")
    } else {
      router.push("/")
    }
    setLoading(false)
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="flex items-center px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">OY</span>
          </div>
          <span className="text-lg font-bold text-foreground">Oficios<span className="text-primary">Ya</span></span>
        </Link>
      </div>

      <div className="flex flex-1 flex-col justify-center px-4 pb-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Iniciar sesion</h1>
          <p className="mt-1 text-sm text-muted-foreground">Bienvenido de vuelta</p>
        </div>

        {/* Demo credentials hint */}
        <div className="mb-6 rounded-xl border border-primary/20 bg-primary/5 p-4">
          <p className="text-xs font-semibold text-primary mb-2">Cuentas de demo:</p>
          <div className="space-y-1 text-xs text-muted-foreground">
            <p><span className="text-foreground font-medium">Cliente:</span> cliente@demo.com</p>
            <p><span className="text-foreground font-medium">Profesional:</span> profesional@demo.com</p>
            <p><span className="text-foreground font-medium">Admin:</span> admin@demo.com</p>
            <p className="text-muted-foreground/70 mt-1">Contrasena: cualquier texto</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
              className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Contrasena</label>
            <div className="relative">
              <input
                type={showPwd ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Cualquier texto"
                required
                className="w-full rounded-xl border border-border bg-card px-4 py-3 pr-11 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary"
              />
              <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-2 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center text-muted-foreground" aria-label={showPwd ? "Ocultar contrasena" : "Mostrar contrasena"}>
                {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3">
              <p className="text-xs text-red-400">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground disabled:opacity-60"
          >
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          No tenes cuenta?{" "}
          <Link href="/auth/registro" className="font-semibold text-primary">Registrate</Link>
        </p>
      </div>
    </div>
  )
}
