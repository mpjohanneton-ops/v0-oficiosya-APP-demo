"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Star, ChevronLeft, Send } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

const MOCK_JOBS: Record<string, { titulo: string; profesional: string; oficio: string }> = {
  "1": { titulo: "Reparacion de caneria", profesional: "Carlos Ramirez", oficio: "Plomero" },
  "2": { titulo: "Instalacion electrica", profesional: "Laura Gomez", oficio: "Electricista" },
}

export default function NewReviewPage() {
  const { user } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const jobId = searchParams.get("job") || "1"
  const job = MOCK_JOBS[jobId] || MOCK_JOBS["1"]

  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [comentario, setComentario] = useState("")
  const [submitted, setSubmitted] = useState(false)

  if (!user) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <p className="text-sm text-muted-foreground mb-4">Necesitas iniciar sesion</p>
        <Link href="/auth/login" className="rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">
          Iniciar sesion
        </Link>
      </div>
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-400/10 mb-4">
          <Star className="h-8 w-8 text-green-400 fill-green-400" />
        </div>
        <h2 className="text-lg font-bold text-foreground mb-1">Resena enviada</h2>
        <p className="text-sm text-muted-foreground text-center mb-6">
          Gracias por tu opinion sobre {job.profesional}
        </p>
        <button onClick={() => router.push("/perfil")}
          className="rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">
          Volver a mi perfil
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background px-4 py-5">
      <div className="mb-5 flex items-center gap-3">
        <button onClick={() => router.back()} className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary">
          <ChevronLeft className="h-5 w-5 text-foreground" />
        </button>
        <h1 className="text-lg font-bold text-foreground">Dejar resena</h1>
      </div>

      <div className="mb-6 rounded-xl border border-border bg-card p-4">
        <p className="text-sm font-semibold text-foreground">{job.titulo}</p>
        <p className="text-xs text-muted-foreground">{job.profesional} - {job.oficio}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="text-center">
          <p className="text-sm font-semibold text-foreground mb-3">Como fue tu experiencia?</p>
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map(n => (
              <button key={n} type="button"
                onMouseEnter={() => setHoverRating(n)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(n)}
                className="transition-transform hover:scale-110"
              >
                <Star className={`h-10 w-10 ${(hoverRating || rating) >= n ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"}`} />
              </button>
            ))}
          </div>
          {rating > 0 && (
            <p className="mt-2 text-xs text-muted-foreground">
              {rating === 1 ? "Malo" : rating === 2 ? "Regular" : rating === 3 ? "Bueno" : rating === 4 ? "Muy bueno" : "Excelente"}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Tu comentario</label>
          <textarea
            value={comentario}
            onChange={e => setComentario(e.target.value)}
            rows={4}
            placeholder="Conta como fue el servicio, la puntualidad, la calidad del trabajo..."
            className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary resize-none"
          />
        </div>

        <button type="submit" disabled={rating === 0}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground disabled:opacity-40">
          <Send className="h-4 w-4" /> Enviar resena
        </button>
      </form>
    </div>
  )
}
