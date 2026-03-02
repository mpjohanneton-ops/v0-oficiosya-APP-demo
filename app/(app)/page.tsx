"use client"

import Link from "next/link"
import { AlertTriangle, Star, ChevronRight, Zap, Shield, Clock, LogIn } from "lucide-react"
import { formatPrice } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"

const CATEGORIAS = [
  { emoji: "🔧", label: "Plomero", href: "/buscar?oficio=Plomero" },
  { emoji: "⚡", label: "Electricista", href: "/buscar?oficio=Electricista" },
  { emoji: "🖌️", label: "Pintor", href: "/buscar?oficio=Pintor" },
  { emoji: "🔥", label: "Gasista", href: "/buscar?oficio=Gasista" },
  { emoji: "🔑", label: "Cerrajero", href: "/buscar?oficio=Cerrajero" },
  { emoji: "🧱", label: "Albañil", href: "/buscar?oficio=Albanil" },
  { emoji: "🚗", label: "Mecánico", href: "/buscar?oficio=Mecanico" },
  { emoji: "📱", label: "Técnico PC", href: "/buscar?oficio=Tecnico" },
]

const PROS = [
  { id: "1", nombre: "Carlos Ramírez", oficio: "Plomero", rating: 4.9, reviews: 127, plan: "pro", zona: "Palermo", precio: 8500, emoji: "🔧" },
  { id: "2", nombre: "Laura Gómez", oficio: "Electricista", rating: 4.8, reviews: 89, plan: "pro", zona: "Belgrano", precio: 9000, emoji: "⚡" },
  { id: "3", nombre: "Martín Silva", oficio: "Pintor", rating: 4.7, reviews: 203, plan: "verified", zona: "Caballito", precio: 7000, emoji: "🖌️" },
]

export default function HomePage() {
  const { user } = useAuth()
  return (
    <div className="min-h-screen bg-background px-4 py-5">
      <div className="mb-6">
        {user ? (
          <>
            <p className="text-sm text-muted-foreground">Hola, {user.full_name.split(" ")[0]}!</p>
            <h1 className="text-2xl font-bold text-foreground">Que necesitas hoy?</h1>
          </>
        ) : (
          <>
            <p className="text-sm text-muted-foreground">Bienvenido a OficiosYa</p>
            <h1 className="text-2xl font-bold text-foreground">Que necesitas hoy?</h1>
            <Link href="/auth/login" className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground">
              <LogIn className="h-3.5 w-3.5" /> Ingresa o registrate
            </Link>
          </>
        )}
      </div>

      <Link href="/urgencias" className="mb-6 flex items-center gap-3 rounded-2xl bg-red-500/10 border border-red-500/20 p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/20">
          <AlertTriangle className="h-5 w-5 text-red-400" />
        </div>
        <div className="flex-1">
          <p className="font-semibold text-foreground text-sm">¿Tenés una urgencia?</p>
          <p className="text-xs text-muted-foreground">Profesional en tu puerta en menos de 60 min</p>
        </div>
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
      </Link>

      <div className="mb-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-semibold text-foreground">Categorías</h2>
          <Link href="/buscar" className="text-xs text-primary">Ver todo</Link>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {CATEGORIAS.map((cat) => (
            <Link key={cat.label} href={cat.href} className="flex flex-col items-center gap-1.5 rounded-xl bg-card border border-border p-3 transition-all active:scale-95">
              <span className="text-2xl">{cat.emoji}</span>
              <span className="text-center text-[10px] font-medium text-muted-foreground leading-tight">{cat.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mb-6 grid grid-cols-3 gap-2">
        {[
          { icon: Shield, label: "Verificados", color: "text-green-400", bg: "bg-green-400/10" },
          { icon: Zap, label: "Rápido", color: "text-yellow-400", bg: "bg-yellow-400/10" },
          { icon: Clock, label: "24/7", color: "text-blue-400", bg: "bg-blue-400/10" },
        ].map((v) => (
          <div key={v.label} className="flex flex-col items-center gap-1.5 rounded-xl border border-border bg-card p-3">
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${v.bg}`}>
              <v.icon className={`h-4 w-4 ${v.color}`} />
            </div>
            <span className="text-xs font-medium text-muted-foreground">{v.label}</span>
          </div>
        ))}
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-semibold text-foreground">Destacados</h2>
          <Link href="/buscar" className="text-xs text-primary">Ver más</Link>
        </div>
        <div className="space-y-3">
          {PROS.map((pro) => (
            <Link key={pro.id} href={`/profesional/${pro.id}`} className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition-all active:scale-[0.98]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl flex-shrink-0">{pro.emoji}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="font-semibold text-foreground text-sm truncate">{pro.nombre}</p>
                  {pro.plan === "pro" && <span className="rounded-full bg-primary/20 px-1.5 py-0.5 text-[9px] font-bold text-primary flex-shrink-0">PRO</span>}
                </div>
                <p className="text-xs text-muted-foreground">{pro.oficio} · {pro.zona}</p>
                <div className="mt-1 flex items-center gap-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-medium text-foreground">{pro.rating}</span>
                  <span className="text-xs text-muted-foreground">({pro.reviews})</span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs text-muted-foreground">desde</p>
                <p className="font-bold text-primary text-sm">${formatPrice(pro.precio)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
