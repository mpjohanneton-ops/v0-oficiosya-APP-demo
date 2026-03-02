"use client"

import { useState } from "react"
import { AlertTriangle, Clock, Zap, ChevronRight, MapPin } from "lucide-react"

const CATEGORIAS = [
  { emoji: "🔧", label: "Plomería", desc: "Pérdida de agua, caño roto" },
  { emoji: "⚡", label: "Electricidad", desc: "Sin luz, cortocircuito" },
  { emoji: "🔥", label: "Gas", desc: "Pérdida de gas, calefón" },
  { emoji: "🔑", label: "Cerrajería", desc: "Me quedé afuera" },
  { emoji: "🚗", label: "Auto", desc: "Batería, rueda, auxilio" },
  { emoji: "🧱", label: "Obra", desc: "Pared, techo, humedad" },
]

type Step = "elegir" | "buscando" | "encontrado" | "en_camino"

export default function UrgenciasPage() {
  const [step, setStep] = useState<Step>("elegir")
  const [categoria, setCategoria] = useState("")
  const [eta] = useState(18)

  const iniciar = (cat: string) => {
    setCategoria(cat)
    setStep("buscando")
    setTimeout(() => setStep("encontrado"), 3000)
  }

  return (
    <div className="min-h-screen bg-background px-4 py-5">
      {step === "elegir" && (
        <>
          <div className="mb-6">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/20">
                <AlertTriangle className="h-4 w-4 text-red-400" />
              </div>
              <h1 className="text-xl font-bold text-foreground">Urgencias</h1>
            </div>
            <p className="text-sm text-muted-foreground">Profesional verificado en tu puerta en menos de 60 minutos</p>
          </div>
          <div className="mb-4 rounded-2xl border border-yellow-500/20 bg-yellow-500/10 p-3">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-yellow-400 flex-shrink-0" />
              <p className="text-xs text-yellow-300">Disponible 24/7 · Cobro solo si lo aceptás</p>
            </div>
          </div>
          <h2 className="mb-3 font-semibold text-foreground text-sm">¿Qué tipo de urgencia tenés?</h2>
          <div className="grid grid-cols-2 gap-3">
            {CATEGORIAS.map((cat) => (
              <button key={cat.label} onClick={() => iniciar(cat.label)}
                className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4 text-left transition-all active:scale-95 hover:border-primary/50">
                <span className="text-3xl">{cat.emoji}</span>
                <div>
                  <p className="font-semibold text-foreground text-sm">{cat.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{cat.desc}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground self-end" />
              </button>
            ))}
          </div>
        </>
      )}

      {step === "buscando" && (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <div className="relative mb-6">
            <div className="h-24 w-24 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center text-3xl">🔍</div>
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">Buscando profesional...</h2>
          <p className="text-sm text-muted-foreground">Contactando {categoria.toLowerCase()}s verificados cerca tuyo</p>
          <div className="mt-6 flex gap-2">
            {[1,2,3].map(i => <div key={i} className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{animationDelay:`${i*0.15}s`}} />)}
          </div>
        </div>
      )}

      {step === "encontrado" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-green-500/20 bg-green-500/10 p-4 text-center">
            <p className="text-2xl mb-1">✅</p>
            <p className="font-bold text-green-400">¡Profesional encontrado!</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-3xl">🔧</div>
              <div>
                <p className="font-bold text-foreground">Carlos Ramírez</p>
                <p className="text-sm text-muted-foreground">{categoria} · Verificado ✓</p>
                <span className="text-yellow-400 text-xs">⭐ 4.9 (127 trabajos)</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="rounded-lg bg-secondary/50 p-2.5 text-center">
                <div className="flex items-center justify-center gap-1 mb-0.5"><Clock className="h-3.5 w-3.5 text-primary" /><span className="font-bold text-foreground text-sm">{eta} min</span></div>
                <p className="text-[10px] text-muted-foreground">Tiempo estimado</p>
              </div>
              <div className="rounded-lg bg-secondary/50 p-2.5 text-center">
                <div className="flex items-center justify-center gap-1 mb-0.5"><MapPin className="h-3.5 w-3.5 text-primary" /><span className="font-bold text-foreground text-sm">1.2 km</span></div>
                <p className="text-[10px] text-muted-foreground">Distancia</p>
              </div>
            </div>
            <div className="rounded-lg border border-border p-3 mb-4">
              <p className="text-xs text-muted-foreground mb-1">Precio estimado</p>
              <p className="font-bold text-primary text-lg">$12.000 - $18.000</p>
              <p className="text-[10px] text-muted-foreground">El precio final se acuerda en el lugar</p>
            </div>
            <button onClick={() => setStep("en_camino")} className="w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground">
              Confirmar y llamar al profesional
            </button>
            <button onClick={() => setStep("elegir")} className="w-full mt-2 rounded-xl border border-border py-3 text-sm font-medium text-muted-foreground">
              Cancelar
            </button>
          </div>
        </div>
      )}

      {step === "en_camino" && (
        <div className="space-y-4">
          <div className="mb-2">
            <h1 className="text-xl font-bold text-foreground">Profesional en camino 🚗</h1>
            <p className="text-sm text-muted-foreground">Seguí su ubicación en tiempo real</p>
          </div>
          {/* Mapa simulado */}
          <div className="relative h-56 w-full rounded-2xl bg-secondary/50 border border-border overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              {[1,2,3,4].map(i => <div key={i} className="absolute left-0 right-0 h-px bg-foreground" style={{top:`${i*25}%`}} />)}
              {[1,2,3,4].map(i => <div key={i} className="absolute top-0 bottom-0 w-px bg-foreground" style={{left:`${i*25}%`}} />)}
            </div>
            <div className="absolute bottom-8 right-8 flex flex-col items-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 shadow-lg text-white text-xs font-bold">Yo</div>
              <div className="w-px h-2 bg-blue-500" /><div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            </div>
            <div className="absolute top-10 left-10 flex flex-col items-center animate-pulse">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary shadow-lg text-lg">🔧</div>
              <div className="w-px h-2 bg-primary" /><div className="h-1.5 w-1.5 rounded-full bg-primary" />
            </div>
            <div className="absolute top-3 left-1/2 -translate-x-1/2 rounded-full bg-card/95 backdrop-blur border border-border px-3 py-1.5 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-bold text-foreground">{eta} min aprox.</span>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl">🔧</div>
              <div className="flex-1">
                <p className="font-bold text-foreground">Carlos Ramírez</p>
                <p className="text-sm text-muted-foreground">{categoria}</p>
              </div>
              <a href="tel:+5491112345678" className="flex items-center gap-1.5 rounded-xl bg-green-500/10 border border-green-500/20 px-3 py-2 text-green-400 text-sm font-medium">
                📞 Llamar
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
