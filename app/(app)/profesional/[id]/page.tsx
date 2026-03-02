"use client"

import { useState } from "react"
import { Star, MapPin, Clock, MessageCircle, AlertTriangle, ChevronLeft, Shield } from "lucide-react"
import Link from "next/link"
import { formatPrice } from "@/lib/utils"

const PRO = {
  id: "1", nombre: "Carlos Ramírez", oficio: "Plomero matriculado",
  rating: 4.9, reviews: 127, plan: "pro", zona: "Palermo, CABA",
  precio: 8500, emoji: "🔧", disponible: true, verificado: true,
  descripcion: "Plomero matriculado con más de 15 años de experiencia. Especializado en instalaciones domiciliarias, reparaciones de urgencia y obras nuevas. Trabajo con garantía escrita.",
  trabajos: 340, tiempoRespuesta: "< 30 min",
  servicios: [
    { nombre: "Destape de cañerías", precio: 5000 },
    { nombre: "Reparación de pérdidas", precio: 8500 },
    { nombre: "Instalación de calefón", precio: 15000 },
    { nombre: "Urgencia (fuera de horario)", precio: 12000 },
  ],
  reseñas: [
    { nombre: "María G.", rating: 5, comentario: "Excelente servicio, muy puntual y prolijo.", fecha: "hace 2 días" },
    { nombre: "Juan P.", rating: 5, comentario: "Resolvió el problema rápido y a buen precio.", fecha: "hace 1 semana" },
    { nombre: "Ana R.", rating: 4, comentario: "Muy buen trabajo, lo recomiendo.", fecha: "hace 2 semanas" },
  ],
}

export default function ProfesionalPage() {
  const [tab, setTab] = useState<"info"|"servicios"|"reseñas">("info")

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-40 flex items-center gap-3 border-b border-border bg-card/95 backdrop-blur-md px-4 py-3">
        <Link href="/buscar" className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
          <ChevronLeft className="h-4 w-4" />
        </Link>
        <span className="font-semibold text-foreground">Perfil del profesional</span>
      </div>

      <div className="bg-card border-b border-border px-4 py-5">
        <div className="flex gap-4">
          <div className="relative">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-4xl">{PRO.emoji}</div>
            {PRO.disponible && <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-card bg-green-500"><span className="h-2 w-2 rounded-full bg-white" /></span>}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg font-bold text-foreground">{PRO.nombre}</h1>
              {PRO.plan === "pro" && <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">PRO</span>}
            </div>
            <p className="text-sm text-muted-foreground">{PRO.oficio}</p>
            <div className="mt-1 flex items-center gap-1"><MapPin className="h-3 w-3 text-muted-foreground" /><span className="text-xs text-muted-foreground">{PRO.zona}</span></div>
            <div className="mt-1.5 flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-bold text-foreground">{PRO.rating}</span>
                <span className="text-xs text-muted-foreground">({PRO.reviews})</span>
              </div>
              {PRO.verificado && <div className="flex items-center gap-1"><Shield className="h-3.5 w-3.5 text-blue-400" /><span className="text-xs text-blue-400 font-medium">Verificado</span></div>}
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {[{label:"Trabajos",value:PRO.trabajos},{label:"Responde en",value:PRO.tiempoRespuesta},{label:"Desde",value:`$${formatPrice(PRO.precio)}`}].map(s => (
            <div key={s.label} className="rounded-xl bg-secondary/50 p-2.5 text-center">
              <p className="font-bold text-foreground text-sm">{s.value}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <Link href="/chat/conv-1" className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground">
            <MessageCircle className="h-4 w-4" />Contactar
          </Link>
          <Link href="/urgencias" className="flex items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-400">
            <AlertTriangle className="h-4 w-4" />Urgencia
          </Link>
        </div>
      </div>

      <div className="flex border-b border-border bg-card">
        {(["info","servicios","reseñas"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex-1 py-3 text-xs font-medium capitalize transition-colors ${tab === t ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}>
            {t === "reseñas" ? `Reseñas (${PRO.reviews})` : t === "info" ? "Info" : "Servicios"}
          </button>
        ))}
      </div>

      <div className="px-4 py-4">
        {tab === "info" && (
          <div className="space-y-4">
            <div>
              <h3 className="mb-2 font-semibold text-foreground text-sm">Sobre mí</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{PRO.descripcion}</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center gap-2 mb-2"><Clock className="h-4 w-4 text-primary" /><span className="text-sm font-medium text-foreground">Tiempo de respuesta</span></div>
              <p className="text-sm text-muted-foreground">Responde en promedio en <strong className="text-foreground">{PRO.tiempoRespuesta}</strong></p>
            </div>
          </div>
        )}
        {tab === "servicios" && (
          <div className="space-y-2">
            {PRO.servicios.map((s,i) => (
              <div key={i} className="flex items-center justify-between rounded-xl border border-border bg-card p-3.5">
                <span className="text-sm text-foreground">{s.nombre}</span>
                <span className="font-bold text-primary text-sm">${formatPrice(s.precio)}</span>
              </div>
            ))}
          </div>
        )}
        {tab === "reseñas" && (
          <div className="space-y-3">
            {PRO.reseñas.map((r,i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-3.5">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-foreground text-sm">{r.nombre}</span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({length:r.rating}).map((_,j) => <Star key={j} className="h-3 w-3 fill-yellow-400 text-yellow-400" />)}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{r.comentario}</p>
                <p className="mt-1.5 text-[10px] text-muted-foreground/60">{r.fecha}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
