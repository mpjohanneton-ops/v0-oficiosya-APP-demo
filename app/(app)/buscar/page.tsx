"use client"

import { useState } from "react"
import { Search, Star, X } from "lucide-react"
import Link from "next/link"
import { formatPrice } from "@/lib/utils"

const OFICIOS = ["Todos","Plomero","Electricista","Pintor","Gasista","Cerrajero","Albañil","Carpintero","Mecánico","Técnico PC"]

const PROS = [
  { id: "1", nombre: "Carlos Ramírez", oficio: "Plomero", rating: 4.9, reviews: 127, plan: "pro", zona: "Palermo, CABA", precio: 8500, emoji: "🔧", disponible: true, verificado: true },
  { id: "2", nombre: "Laura Gómez", oficio: "Electricista", rating: 4.8, reviews: 89, plan: "pro", zona: "Belgrano, CABA", precio: 9000, emoji: "⚡", disponible: true, verificado: true },
  { id: "3", nombre: "Martín Silva", oficio: "Pintor", rating: 4.7, reviews: 203, plan: "verified", zona: "Caballito, CABA", precio: 7000, emoji: "🖌️", disponible: false, verificado: true },
  { id: "4", nombre: "Roberto Díaz", oficio: "Gasista", rating: 4.6, reviews: 55, plan: "starter", zona: "Villa Urquiza", precio: 6500, emoji: "🔥", disponible: true, verificado: true },
  { id: "5", nombre: "Ana Torres", oficio: "Cerrajero", rating: 4.5, reviews: 38, plan: "starter", zona: "Flores, CABA", precio: 5500, emoji: "🔑", disponible: true, verificado: false },
]

export default function BuscarPage() {
  const [query, setQuery] = useState("")
  const [oficio, setOficio] = useState("Todos")

  const filtered = PROS.filter(p => {
    const matchOficio = oficio === "Todos" || p.oficio === oficio
    const matchQuery = !query || p.nombre.toLowerCase().includes(query.toLowerCase()) || p.zona.toLowerCase().includes(query.toLowerCase())
    return matchOficio && matchQuery
  })

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-[57px] z-30 bg-background/95 backdrop-blur-md border-b border-border px-4 py-3 space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input type="text" placeholder="Buscar por nombre o zona..." value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full rounded-xl border border-border bg-card pl-9 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary" />
          {query && <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2"><X className="h-4 w-4 text-muted-foreground" /></button>}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {OFICIOS.map(o => (
            <button key={o} onClick={() => setOficio(o)}
              className={`flex-shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${oficio === o ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground"}`}>
              {o}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4">
        <p className="mb-3 text-xs text-muted-foreground">{filtered.length} profesionales encontrados</p>
        <div className="space-y-3">
          {filtered.map(pro => (
            <Link key={pro.id} href={`/profesional/${pro.id}`} className="flex gap-3 rounded-xl border border-border bg-card p-3.5 transition-all active:scale-[0.98]">
              <div className="relative flex-shrink-0">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-2xl">{pro.emoji}</div>
                {pro.disponible && <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-card bg-green-500" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <p className="font-semibold text-foreground text-sm">{pro.nombre}</p>
                      {pro.plan === "pro" && <span className="rounded-full bg-primary/20 px-1.5 py-0.5 text-[9px] font-bold text-primary">PRO</span>}
                      {pro.verificado && <span className="text-blue-400 text-xs">✓</span>}
                    </div>
                    <p className="text-xs text-muted-foreground">{pro.oficio} · {pro.zona}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-bold text-primary text-sm">${formatPrice(pro.precio)}</p>
                    <p className="text-[10px] text-muted-foreground">por hora</p>
                  </div>
                </div>
                <div className="mt-1.5 flex items-center gap-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-medium text-foreground">{pro.rating}</span>
                  <span className="text-xs text-muted-foreground">({pro.reviews} reseñas)</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
