"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  User, Settings, LogOut, ChevronRight, Star, Clock,
  MapPin, Phone, Mail, Edit3, Shield, CreditCard, History
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { formatPrice } from "@/lib/utils"

const MOCK_HISTORY = [
  { id: "1", titulo: "Reparacion de caneria", profesional: "Carlos Ramirez", oficio: "Plomero", fecha: "28 Feb 2026", estado: "completado", precio: 15000 },
  { id: "2", titulo: "Instalacion electrica", profesional: "Laura Gomez", oficio: "Electricista", fecha: "15 Feb 2026", estado: "completado", precio: 22000 },
  { id: "3", titulo: "Pintura interior", profesional: "Martin Silva", oficio: "Pintor", fecha: "01 Mar 2026", estado: "en_progreso", precio: 35000 },
]

export default function PerfilPage() {
  const { user, logout, updateUser } = useAuth()
  const router = useRouter()
  const [editing, setEditing] = useState(false)
  const [tab, setTab] = useState<"perfil" | "historial" | "config">("perfil")
  const [form, setForm] = useState({
    full_name: user?.full_name || "",
    phone: user?.phone || "",
    provincia: user?.provincia || "",
    ciudad: user?.ciudad || "",
    barrio: user?.barrio || "",
  })

  if (!user) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary mb-4">
          <User className="h-8 w-8 text-muted-foreground" />
        </div>
        <h2 className="text-lg font-bold text-foreground mb-1">Inicia sesion</h2>
        <p className="text-sm text-muted-foreground text-center mb-6">Para ver tu perfil y gestionar tus servicios</p>
        <Link href="/auth/login" className="rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">
          Iniciar sesion
        </Link>
      </div>
    )
  }

  const handleSave = () => {
    updateUser(form)
    setEditing(false)
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const statusColor = (s: string) =>
    s === "completado" ? "text-green-400 bg-green-400/10" :
    s === "en_progreso" ? "text-yellow-400 bg-yellow-400/10" :
    "text-muted-foreground bg-secondary"

  const statusLabel = (s: string) =>
    s === "completado" ? "Completado" : s === "en_progreso" ? "En progreso" : "Pendiente"

  return (
    <div className="min-h-screen bg-background px-4 py-5">
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/20 text-primary text-2xl font-bold flex-shrink-0">
          {user.full_name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-lg font-bold text-foreground truncate">{user.full_name}</h1>
          <p className="text-sm text-muted-foreground">{user.email}</p>
          <span className="mt-1 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary uppercase">
            {user.role}
          </span>
        </div>
      </div>

      <div className="mb-6 flex rounded-xl bg-card border border-border p-1">
        {(["perfil", "historial", "config"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-all ${tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
            {t === "perfil" ? "Mi perfil" : t === "historial" ? "Historial" : "Config"}
          </button>
        ))}
      </div>

      {tab === "perfil" && (
        <div className="space-y-4">
          {editing ? (
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Nombre</label>
                <input value={form.full_name} onChange={e => setForm(p => ({...p, full_name: e.target.value}))}
                  className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Telefono</label>
                <input value={form.phone} onChange={e => setForm(p => ({...p, phone: e.target.value}))}
                  placeholder="1155667788"
                  className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">Provincia</label>
                  <input value={form.provincia} onChange={e => setForm(p => ({...p, provincia: e.target.value}))}
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">Ciudad</label>
                  <input value={form.ciudad} onChange={e => setForm(p => ({...p, ciudad: e.target.value}))}
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Barrio</label>
                <input value={form.barrio} onChange={e => setForm(p => ({...p, barrio: e.target.value}))}
                  className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary" />
              </div>
              <div className="flex gap-3">
                <button onClick={() => setEditing(false)} className="flex-1 rounded-xl border border-border py-3 text-sm font-semibold text-muted-foreground">Cancelar</button>
                <button onClick={handleSave} className="flex-1 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground">Guardar</button>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {[
                  { icon: Mail, label: "Email", value: user.email },
                  { icon: Phone, label: "Telefono", value: user.phone || "Sin definir" },
                  { icon: MapPin, label: "Ubicacion", value: [user.barrio, user.ciudad, user.provincia].filter(Boolean).join(", ") || "Sin definir" },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-3 rounded-xl border border-border bg-card p-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary flex-shrink-0">
                      <item.icon className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] text-muted-foreground uppercase font-medium">{item.label}</p>
                      <p className="text-sm text-foreground truncate">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => setEditing(true)}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card py-3 text-sm font-semibold text-foreground">
                <Edit3 className="h-4 w-4" /> Editar perfil
              </button>
            </>
          )}
        </div>
      )}

      {tab === "historial" && (
        <div className="space-y-3">
          {MOCK_HISTORY.map(job => (
            <div key={job.id} className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-sm font-semibold text-foreground">{job.titulo}</p>
                  <p className="text-xs text-muted-foreground">{job.profesional} - {job.oficio}</p>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${statusColor(job.estado)}`}>
                  {statusLabel(job.estado)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {job.fecha}
                </div>
                <p className="text-sm font-bold text-primary">${formatPrice(job.precio)}</p>
              </div>
              {job.estado === "completado" && (
                <Link href={`/reviews/new?job=${job.id}`}
                  className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-primary/10 py-2 text-xs font-semibold text-primary">
                  <Star className="h-3.5 w-3.5" /> Dejar resena
                </Link>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "config" && (
        <div className="space-y-2">
          {[
            { icon: Shield, label: "Seguridad", desc: "Cambiar contrasena" },
            { icon: CreditCard, label: "Metodos de pago", desc: "MercadoPago (pronto)" },
            { icon: History, label: "Transacciones", desc: "Historial de pagos" },
            { icon: Settings, label: "Preferencias", desc: "Notificaciones, idioma" },
          ].map(item => (
            <button key={item.label} className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3 text-left">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary flex-shrink-0">
                <item.icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </button>
          ))}

          <button onClick={handleLogout}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-red-500/10 border border-red-500/20 py-3 text-sm font-bold text-red-400">
            <LogOut className="h-4 w-4" /> Cerrar sesion
          </button>
        </div>
      )}
    </div>
  )
}
