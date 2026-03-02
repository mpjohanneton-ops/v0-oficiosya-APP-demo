"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  Star, MapPin, Clock, Edit3, Upload, ChevronRight,
  Briefcase, TrendingUp, Eye, MessageCircle, LogOut,
  Shield, CreditCard, AlertTriangle, CheckCircle, XCircle
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { formatPrice } from "@/lib/utils"

const MOCK_JOBS = [
  { id: "1", titulo: "Reparacion de caneria", cliente: "Juan Perez", fecha: "28 Feb 2026", estado: "completado", precio: 15000 },
  { id: "2", titulo: "Instalacion de grifo", cliente: "Maria Lopez", fecha: "01 Mar 2026", estado: "en_progreso", precio: 8500 },
  { id: "3", titulo: "Destape de desague", cliente: "Pedro Garcia", fecha: "02 Mar 2026", estado: "pendiente", precio: 12000 },
]

const MOCK_REVIEWS = [
  { id: "1", cliente: "Juan Perez", rating: 5, comentario: "Excelente trabajo, muy puntual y prolijo.", fecha: "28 Feb 2026" },
  { id: "2", cliente: "Ana Martinez", rating: 4, comentario: "Buen servicio, llego un poco tarde pero resolvio todo.", fecha: "20 Feb 2026" },
  { id: "3", cliente: "Carlos Lopez", rating: 5, comentario: "Muy recomendable, precio justo y trabajo impecable.", fecha: "15 Feb 2026" },
]

export default function ProfesionalDashboard() {
  const { user, logout, updateUser } = useAuth()
  const router = useRouter()
  const [tab, setTab] = useState<"resumen" | "trabajos" | "perfil" | "plan">("resumen")
  const [editingProfile, setEditingProfile] = useState(false)
  const [proForm, setProForm] = useState({
    full_name: user?.full_name || "",
    oficio: user?.oficio || "",
    zona: user?.zona || "",
    descripcion: user?.descripcion || "",
    phone: user?.phone || "",
    precio_desde: user?.precio_desde || 0,
    precio_hasta: user?.precio_hasta || 0,
    disponible: user?.disponible ?? true,
  })

  if (!user || user.role !== "profesional") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary mb-4">
          <Briefcase className="h-8 w-8 text-muted-foreground" />
        </div>
        <h2 className="text-lg font-bold text-foreground mb-1">Acceso profesional</h2>
        <p className="text-sm text-muted-foreground text-center mb-6">Necesitas una cuenta profesional para acceder</p>
        <Link href="/auth/login" className="rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">
          Iniciar sesion
        </Link>
      </div>
    )
  }

  const plan = user.plan || "starter"
  const antStatus = user.antecedentes_status || "pendiente"

  const planBadge = plan === "pro" ? "badge-pro" : plan === "verificado" ? "badge-verificado" : "badge-starter"
  const planLabel = plan === "pro" ? "PRO" : plan === "verificado" ? "Verificado" : "Starter"

  const antBadge = antStatus === "aprobado"
    ? "text-green-400 bg-green-400/10"
    : antStatus === "rechazado"
    ? "text-red-400 bg-red-400/10"
    : "text-yellow-400 bg-yellow-400/10"
  const antLabel = antStatus === "aprobado" ? "Aprobado" : antStatus === "rechazado" ? "Rechazado" : "Pendiente"

  const statusColor = (s: string) =>
    s === "completado" ? "text-green-400 bg-green-400/10" :
    s === "en_progreso" ? "text-yellow-400 bg-yellow-400/10" :
    "text-blue-400 bg-blue-400/10"
  const statusLabel = (s: string) =>
    s === "completado" ? "Completado" : s === "en_progreso" ? "En progreso" : "Pendiente"

  const handleSaveProfile = () => {
    updateUser({
      full_name: proForm.full_name,
      oficio: proForm.oficio,
      zona: proForm.zona,
      descripcion: proForm.descripcion,
      phone: proForm.phone,
      precio_desde: proForm.precio_desde,
      precio_hasta: proForm.precio_hasta,
      disponible: proForm.disponible,
    })
    setEditingProfile(false)
  }

  const handleUploadAntecedentes = () => {
    updateUser({ antecedentes_status: "pendiente", antecedentes_url: "certificado_demo.pdf" })
  }

  return (
    <div className="min-h-screen bg-background px-4 py-5">
      {/* Header */}
      <div className="mb-4 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20 text-primary text-xl font-bold flex-shrink-0">
          {user.full_name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold text-foreground truncate">{user.full_name}</h1>
            <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${planBadge}`}>{planLabel}</span>
          </div>
          <p className="text-sm text-muted-foreground">{user.oficio} - {user.zona}</p>
        </div>
      </div>

      {/* Antecedentes alert */}
      {antStatus !== "aprobado" && (
        <div className={`mb-4 flex items-center gap-3 rounded-xl border p-3 ${antStatus === "pendiente" ? "border-yellow-500/20 bg-yellow-500/5" : "border-red-500/20 bg-red-500/5"}`}>
          {antStatus === "pendiente" ? <Clock className="h-4 w-4 text-yellow-400 flex-shrink-0" /> : <XCircle className="h-4 w-4 text-red-400 flex-shrink-0" />}
          <div className="flex-1">
            <p className="text-xs font-semibold text-foreground">
              {antStatus === "pendiente" ? "Antecedentes en revision" : "Antecedentes rechazados"}
            </p>
            <p className="text-[10px] text-muted-foreground">
              {antStatus === "pendiente" ? "Tu certificado esta siendo revisado por nuestro equipo." : "Subi un nuevo certificado para volver a intentar."}
            </p>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="mb-5 grid grid-cols-4 gap-2">
        {[
          { icon: Briefcase, label: "Trabajos", value: "47" },
          { icon: Star, label: "Rating", value: "4.9" },
          { icon: Eye, label: "Visitas", value: "312" },
          { icon: MessageCircle, label: "Chats", value: "8" },
        ].map(s => (
          <div key={s.label} className="flex flex-col items-center gap-1 rounded-xl border border-border bg-card p-2.5">
            <s.icon className="h-4 w-4 text-primary" />
            <p className="font-bold text-foreground text-sm">{s.value}</p>
            <p className="text-[9px] text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="mb-5 flex rounded-xl bg-card border border-border p-1">
        {(["resumen", "trabajos", "perfil", "plan"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex-1 rounded-lg py-2 text-[11px] font-semibold transition-all ${tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
            {t === "resumen" ? "Resumen" : t === "trabajos" ? "Trabajos" : t === "perfil" ? "Mi perfil" : "Plan"}
          </button>
        ))}
      </div>

      {/* Resumen Tab */}
      {tab === "resumen" && (
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-2">Ingresos del mes</h3>
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-end justify-between mb-3">
                <div>
                  <p className="text-2xl font-bold text-primary">${formatPrice(35500)}</p>
                  <p className="text-xs text-muted-foreground">Marzo 2026</p>
                </div>
                <div className="flex items-center gap-1 text-green-400 text-xs font-semibold">
                  <TrendingUp className="h-3.5 w-3.5" /> +12%
                </div>
              </div>
              <div className="flex gap-1">
                {[40, 65, 45, 80, 55, 70, 90].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full rounded-sm bg-primary/20 relative" style={{ height: `${h}px` }}>
                      <div className="absolute bottom-0 left-0 right-0 rounded-sm bg-primary" style={{ height: `${h * 0.7}%` }} />
                    </div>
                    <span className="text-[8px] text-muted-foreground">{["L","M","X","J","V","S","D"][i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-2">Ultimas resenas</h3>
            <div className="space-y-2">
              {MOCK_REVIEWS.slice(0, 2).map(r => (
                <div key={r.id} className="rounded-xl border border-border bg-card p-3">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-semibold text-foreground">{r.cliente}</p>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{r.comentario}</p>
                  <p className="mt-1 text-[10px] text-muted-foreground/60">{r.fecha}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Link href="/chat" className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-primary/10 border border-primary/20 py-3 text-xs font-semibold text-primary">
              <MessageCircle className="h-4 w-4" /> Ver chats
            </Link>
            <button onClick={() => { logout(); router.push("/") }} className="flex items-center justify-center gap-2 rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-xs font-semibold text-red-400">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Trabajos Tab */}
      {tab === "trabajos" && (
        <div className="space-y-3">
          {MOCK_JOBS.map(job => (
            <div key={job.id} className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-sm font-semibold text-foreground">{job.titulo}</p>
                  <p className="text-xs text-muted-foreground">Cliente: {job.cliente}</p>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${statusColor(job.estado)}`}>
                  {statusLabel(job.estado)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" /> {job.fecha}
                </div>
                <p className="text-sm font-bold text-primary">${formatPrice(job.precio)}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Mi Perfil Tab */}
      {tab === "perfil" && (
        <div className="space-y-4">
          {editingProfile ? (
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Nombre</label>
                <input value={proForm.full_name} onChange={e => setProForm(p => ({...p, full_name: e.target.value}))}
                  className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">Oficio</label>
                  <input value={proForm.oficio} onChange={e => setProForm(p => ({...p, oficio: e.target.value}))}
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">Zona</label>
                  <input value={proForm.zona} onChange={e => setProForm(p => ({...p, zona: e.target.value}))}
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Descripcion</label>
                <textarea value={proForm.descripcion} onChange={e => setProForm(p => ({...p, descripcion: e.target.value}))}
                  rows={3} placeholder="Describe tu experiencia y servicios..."
                  className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary resize-none" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Telefono</label>
                <input value={proForm.phone} onChange={e => setProForm(p => ({...p, phone: e.target.value}))}
                  className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">Precio desde</label>
                  <input type="number" value={proForm.precio_desde} onChange={e => setProForm(p => ({...p, precio_desde: Number(e.target.value)}))}
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">Precio hasta</label>
                  <input type="number" value={proForm.precio_hasta} onChange={e => setProForm(p => ({...p, precio_hasta: Number(e.target.value)}))}
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-3">
                <span className="text-sm text-foreground flex-1">Disponible para trabajos</span>
                <button onClick={() => setProForm(p => ({...p, disponible: !p.disponible}))}
                  className={`h-6 w-11 rounded-full transition-all ${proForm.disponible ? "bg-primary" : "bg-secondary"}`}>
                  <div className={`h-5 w-5 rounded-full bg-white transition-all ${proForm.disponible ? "translate-x-5" : "translate-x-0.5"}`} />
                </button>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setEditingProfile(false)} className="flex-1 rounded-xl border border-border py-3 text-sm font-semibold text-muted-foreground">Cancelar</button>
                <button onClick={handleSaveProfile} className="flex-1 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground">Guardar</button>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {[
                  { icon: Briefcase, label: "Oficio", value: user.oficio || "Sin definir" },
                  { icon: MapPin, label: "Zona", value: user.zona || "Sin definir" },
                  { icon: Star, label: "Descripcion", value: user.descripcion || "Sin descripcion" },
                ].map(item => (
                  <div key={item.label} className="flex items-start gap-3 rounded-xl border border-border bg-card p-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary flex-shrink-0 mt-0.5">
                      <item.icon className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] text-muted-foreground uppercase font-medium">{item.label}</p>
                      <p className="text-sm text-foreground">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Antecedentes */}
              <div className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-foreground">Antecedentes penales</h4>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${antBadge}`}>{antLabel}</span>
                </div>
                {antStatus === "aprobado" ? (
                  <div className="flex items-center gap-2 text-green-400">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-xs">Certificado aprobado</span>
                  </div>
                ) : (
                  <button onClick={handleUploadAntecedentes}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary/10 py-2.5 text-xs font-semibold text-primary">
                    <Upload className="h-4 w-4" /> Subir certificado
                  </button>
                )}
              </div>

              <button onClick={() => setEditingProfile(true)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card py-3 text-sm font-semibold text-foreground">
                <Edit3 className="h-4 w-4" /> Editar perfil
              </button>
            </>
          )}
        </div>
      )}

      {/* Plan Tab */}
      {tab === "plan" && (
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-foreground">Tu plan actual</h4>
              <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${planBadge}`}>{planLabel}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              {plan === "pro" ? "Tenes acceso a todas las funciones, prioridad en resultados y soporte prioritario." :
               plan === "verificado" ? "Tenes el badge verificado y mayor visibilidad en busquedas." :
               "Plan basico con perfil visible en busquedas."}
            </p>
          </div>

          <div className="space-y-2">
            {[
              { id: "starter" as const, nombre: "Starter", precio: "$7.900/mes", features: ["Perfil basico", "Aparecer en busquedas", "Chat con clientes"] },
              { id: "verificado" as const, nombre: "Verificado", precio: "$11.900/mes", features: ["Todo de Starter", "Badge verificado", "Mayor visibilidad"] },
              { id: "pro" as const, nombre: "Pro", precio: "$17.900/mes", features: ["Todo de Verificado", "Primero en resultados", "Soporte prioritario", "Estadisticas avanzadas"] },
            ].map(p => (
              <div key={p.id} className={`rounded-xl border p-4 ${plan === p.id ? "border-primary bg-primary/5" : "border-border bg-card"}`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-foreground">{p.nombre}</h4>
                    {plan === p.id && <span className="text-[10px] text-primary font-bold">ACTUAL</span>}
                  </div>
                  <span className="text-sm font-bold text-foreground">{p.precio}</span>
                </div>
                <ul className="space-y-1">
                  {p.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle className="h-3 w-3 text-primary flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                {plan !== p.id && (
                  <button onClick={() => updateUser({ plan: p.id })}
                    className="mt-3 w-full rounded-lg bg-primary py-2 text-xs font-bold text-primary-foreground">
                    Cambiar a {p.nombre}
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3 mb-2">
              <CreditCard className="h-5 w-5 text-muted-foreground" />
              <h4 className="text-sm font-semibold text-foreground">Metodo de pago</h4>
            </div>
            <p className="text-xs text-muted-foreground mb-3">Integracion con MercadoPago (proximamente)</p>
            <button className="w-full rounded-lg bg-blue-500/10 border border-blue-500/20 py-2.5 text-xs font-semibold text-blue-400">
              Configurar MercadoPago
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
