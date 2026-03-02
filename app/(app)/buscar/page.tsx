"use client"

import { useState } from "react"
import { Search, Star, X, SlidersHorizontal } from "lucide-react"
import Link from "next/link"
import { formatPrice } from "@/lib/utils"

const OFICIOS = ["Todos","Plomero","Electricista","Pintor","Gasista","Cerrajero","Albanil","Carpintero","Mecanico","Tecnico PC"]
const ZONAS = ["Todas","Palermo","Belgrano","Caballito","Villa Urquiza","Flores","Recoleta","San Telmo"]

/* Ordered by plan priority: pro > verificado > starter */
const PROS = [
  { id: "1", nombre: "Carlos Ramirez", oficio: "Plomero", rating: 4.9, reviews: 127, plan: "pro", zona: "Palermo, CABA", precio: 8500, emoji: "🔧", disponible: true, verificado: true, antecedentes: "aprobado" },
  { id: "2", nombre: "Laura Gomez", oficio: "Electricista", rating: 4.8, reviews: 89, plan: "pro", zona: "Belgrano, CABA", precio: 9000, emoji: "⚡", disponible: true, verificado: true, antecedentes: "aprobado" },
  { id: "5", nombre: "Pedro Garcia", oficio: "Cerrajero", rating: 4.6, reviews: 38, plan: "verificado", zona: "Flores, CABA", precio: 5500, emoji: "🔑", disponible: true, verificado: true, antecedentes: "aprobado" },
  { id: "3", nombre: "Martin Silva", oficio: "Pintor", rating: 4.7, reviews: 203, plan: "verificado", zona: "Caballito, CABA", precio: 7000, emoji: "🖌️", disponible: false, verificado: true, antecedentes: "aprobado" },
  { id: "4", nombre: "Roberto Diaz", oficio: "Gasista", rating: 4.6, reviews: 55, plan: "starter", zona: "Villa Urquiza", precio: 6500, emoji: "🔥", disponible: true, verificado: true, antecedentes: "aprobado" },
  { id: "6", nombre: "Sofia Lopez", oficio: "Electricista", rating: 4.3, reviews: 12, plan: "starter", zona: "Recoleta, CABA", precio: 7500, emoji: "⚡", disponible: true, verificado: false, antecedentes: "pendiente" },
]

const PLAN_ORDER: Record<string, number> = { pro: 0, verificado: 1, starter: 2 }

export default function BuscarPage() {
  const [query, setQuery] = useState("")
  const [oficio, setOficio] = useState("Todos")
  const [zona, setZona] = useState("Todas")
  const [minRating, setMinRating] = useState(0)
  const [showFilters, setShowFilters] = useState(false)

  const filtered = PROS
    .filter(p => {
      if (p.antecedentes !== "aprobado") return false
      const matchOficio = oficio === "Todos" || p.oficio === oficio
      const matchZona = zona === "Todas" || p.zona.toLowerCase().includes(zona.toLowerCase())
      const matchQuery = !query || p.nombre.toLowerCase().includes(query.toLowerCase()) || p.zona.toLowerCase().includes(query.toLowerCase()) || p.oficio.toLowerCase().includes(query.toLowerCase())
      const matchRating = p.rating >= minRating
      return matchOficio && matchQuery && matchZona && matchRating
    })
    .sort((a, b) => (PLAN_ORDER[a.plan] ?? 9) - (PLAN_ORDER[b.plan] ?? 9))

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-[57px] z-30 bg-background/95 backdrop-blur-md border-b border-border px-4 py-3 space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input type="text" placeholder="Buscar por nombre, oficio o zona..." value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full rounded-xl border border-border bg-card pl-9 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary" />
            {query && <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2"><X className="h-4 w-4 text-muted-foreground" /></button>}
          </div>
          <button onClick={() => setShowFilters(!showFilters)}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border flex-shrink-0 ${showFilters ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground"}`}>
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {OFICIOS.map(o => (
            <button key={o} onClick={() => setOficio(o)}
              className={`flex-shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${oficio === o ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground"}`}>
              {o}
            </button>
          ))}
        </div>

        {showFilters && (
          <div className="space-y-3 rounded-xl border border-border bg-card p-3">
            <div>
              <label className="mb-1 block text-[10px] font-medium text-muted-foreground uppercase">Zona</label>
              <div className="flex gap-1.5 flex-wrap">
                {ZONAS.map(z => (
                  <button key={z} onClick={() => setZona(z)}
                    className={`rounded-full border px-2.5 py-1 text-[10px] font-medium ${zona === z ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"}`}>
                    {z}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-medium text-muted-foreground uppercase">Rating minimo</label>
              <div className="flex gap-1.5">
                {[0, 3, 4, 4.5].map(r => (
                  <button key={r} onClick={() => setMinRating(r)}
                    className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-medium ${minRating === r ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"}`}>
                    {r === 0 ? "Todos" : <><Star className="h-2.5 w-2.5 fill-yellow-400 text-yellow-400" /> {r}+</>}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="px-4 py-4">
        <p className="mb-3 text-xs text-muted-foreground">{filtered.length} profesionales encontrados {oficio !== "Todos" && `en ${oficio}`}</p>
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
                      {pro.plan === "pro" && <span className="badge-pro rounded-full px-1.5 py-0.5 text-[9px] font-bold">PRO</span>}
                      {pro.plan === "verificado" && <span className="badge-verificado rounded-full px-1.5 py-0.5 text-[9px] font-bold">VERIFICADO</span>}
                    </div>
                    <p className="text-xs text-muted-foreground">{pro.oficio} - {pro.zona}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-bold text-primary text-sm">${formatPrice(pro.precio)}</p>
                    <p className="text-[10px] text-muted-foreground">por hora</p>
                  </div>
                </div>
                <div className="mt-1.5 flex items-center gap-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-medium text-foreground">{pro.rating}</span>
                  <span className="text-xs text-muted-foreground">({pro.reviews} resenas)</span>
                  {!pro.disponible && <span className="ml-2 text-[10px] text-red-400">No disponible</span>}
                </div>
              </div>
            </Link>
          ))}
          {filtered.length === 0 && (
            <div className="flex flex-col items-center py-12 text-center">
              <Search className="h-8 w-8 text-muted-foreground/30 mb-3" />
              <p className="text-sm font-semibold text-foreground">Sin resultados</p>
              <p className="text-xs text-muted-foreground mt-1">Proba con otros filtros o busqueda</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
