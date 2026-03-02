"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, User, Wrench } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

const OFICIOS = [
  "Plomero", "Electricista", "Pintor", "Gasista", "Cerrajero",
  "Albañil", "Carpintero", "Mecánico", "Técnico PC", "Fotógrafo", "Otro",
]

const PLANES = [
  { id: "starter", nombre: "Starter", precio: "$7.900/mes", desc: "Perfil básico, aparecer en búsquedas" },
  { id: "verificado", nombre: "Verificado", precio: "$11.900/mes", desc: "Badge verificado, más visibilidad" },
  { id: "pro", nombre: "Pro", precio: "$17.900/mes", desc: "Primero en resultados, todas las funciones" },
]

export default function RegistroPage() {
  const router = useRouter()
  const [tipo, setTipo] = useState<"cliente" | "profesional">("cliente")
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [form, setForm] = useState({
    nombre: "", email: "", password: "",
    oficio: "", zona: "", plan: "starter",
  })

  const update = (field: string, value: string) =>
    setForm(prev => ({ ...prev, [field]: value }))

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          data: {
            full_name: form.nombre,
            role: tipo,
            oficio: form.oficio,
            zona: form.zona,
            plan: form.plan,
          }
        }
      })
      if (error) {
        setError(error.message === "User already registered"
          ? "Ya existe una cuenta con ese email"
          : error.message)
      } else {
        router.push("/")
        router.refresh()
      }
    } catch {
      setError("Error de conexión. Verificá las variables de entorno en Vercel.")
    } finally {
      setLoading(false)
    }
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

      <div className="flex-1 px-4 pb-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Crear cuenta</h1>
          <p className="mt-1 text-sm text-muted-foreground">Elegí cómo querés usar OficiosYa</p>
        </div>

        {/* Tipo de usuario */}
        <div className="mb-6 grid grid-cols-2 gap-3">
          <button
            onClick={() => setTipo("cliente")}
            className={`flex flex-col items-center gap-2 rounded-xl border p-4 transition-all ${tipo === "cliente" ? "border-primary bg-primary/10" : "border-border bg-card"}`}
          >
            <User className={`h-6 w-6 ${tipo === "cliente" ? "text-primary" : "text-muted-foreground"}`} />
            <span className={`text-sm font-semibold ${tipo === "cliente" ? "text-primary" : "text-foreground"}`}>Soy cliente</span>
            <span className="text-[10px] text-muted-foreground text-center">Busco profesionales</span>
          </button>
          <button
            onClick={() => setTipo("profesional")}
            className={`flex flex-col items-center gap-2 rounded-xl border p-4 transition-all ${tipo === "profesional" ? "border-primary bg-primary/10" : "border-border bg-card"}`}
          >
            <Wrench className={`h-6 w-6 ${tipo === "profesional" ? "text-primary" : "text-muted-foreground"}`} />
            <span className={`text-sm font-semibold ${tipo === "profesional" ? "text-primary" : "text-foreground"}`}>Soy profesional</span>
            <span className="text-[10px] text-muted-foreground text-center">Ofrezco servicios</span>
          </button>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Nombre completo</label>
            <input type="text" value={form.nombre} onChange={e => update("nombre", e.target.value)}
              placeholder="Juan Pérez" required
              className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary" />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Email</label>
            <input type="email" value={form.email} onChange={e => update("email", e.target.value)}
              placeholder="tu@email.com" required
              className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary" />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Contraseña</label>
            <div className="relative">
              <input type={showPwd ? "text" : "password"} value={form.password}
                onChange={e => update("password", e.target.value)}
                placeholder="Mínimo 6 caracteres" required minLength={6}
                className="w-full rounded-xl border border-border bg-card px-4 py-3 pr-11 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary" />
              <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {tipo === "profesional" && (
            <>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Oficio / especialidad</label>
                <select value={form.oficio} onChange={e => update("oficio", e.target.value)} required
                  className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary">
                  <option value="">Seleccioná tu oficio</option>
                  {OFICIOS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Zona de trabajo</label>
                <input type="text" value={form.zona} onChange={e => update("zona", e.target.value)}
                  placeholder="ej: Palermo, CABA" required
                  className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary" />
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-muted-foreground">Plan</label>
                <div className="space-y-2">
                  {PLANES.map(plan => (
                    <button type="button" key={plan.id} onClick={() => update("plan", plan.id)}
                      className={`w-full flex items-center gap-3 rounded-xl border p-3 text-left transition-all ${form.plan === plan.id ? "border-primary bg-primary/10" : "border-border bg-card"}`}>
                      <div className={`h-4 w-4 rounded-full border-2 flex-shrink-0 ${form.plan === plan.id ? "border-primary bg-primary" : "border-muted-foreground"}`} />
                      <div className="flex-1">
                        <p className={`text-sm font-semibold ${form.plan === plan.id ? "text-primary" : "text-foreground"}`}>{plan.nombre}</p>
                        <p className="text-xs text-muted-foreground">{plan.desc}</p>
                      </div>
                      <span className="text-xs font-bold text-foreground flex-shrink-0">{plan.precio}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3">
              <p className="text-xs text-red-400">{error}</p>
            </div>
          )}

          <button type="submit" disabled={loading}
            className="w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground disabled:opacity-60">
            {loading ? "Creando cuenta..." : "Crear cuenta"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          ¿Ya tenés cuenta?{" "}
          <Link href="/auth/login" className="font-semibold text-primary">Iniciar sesión</Link>
        </p>
      </div>
    </div>
  )
}
