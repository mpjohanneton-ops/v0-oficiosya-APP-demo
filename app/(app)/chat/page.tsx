"use client"

import Link from "next/link"
import { MessageCircle } from "lucide-react"

const CONVS = [
  { id: "conv-1", pro: { nombre: "Carlos Ramírez", emoji: "🔧", oficio: "Plomero" }, lastMessage: "Perfecto, el lunes a las 10 entonces", time: "10:32", unread: 0 },
  { id: "conv-2", pro: { nombre: "Laura Gómez", emoji: "⚡", oficio: "Electricista" }, lastMessage: "Te mando el presupuesto ahora", time: "Ayer", unread: 2 },
  { id: "conv-3", pro: { nombre: "Martín Silva", emoji: "🖌️", oficio: "Pintor" }, lastMessage: "Trabajo completado ✓", time: "Lun", unread: 0 },
]

export default function ChatPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="px-4 py-4">
        <h1 className="text-xl font-bold text-foreground mb-4">Mensajes</h1>
        {CONVS.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
            <MessageCircle className="h-12 w-12 text-muted-foreground/30 mb-3" />
            <p className="font-semibold text-foreground">Sin conversaciones</p>
            <p className="text-sm text-muted-foreground mt-1">Contactá un profesional para empezar</p>
            <Link href="/buscar" className="mt-4 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">Buscar profesionales</Link>
          </div>
        ) : (
          <div className="space-y-1">
            {CONVS.map(conv => (
              <Link key={conv.id} href={`/chat/${conv.id}`} className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-card active:bg-card">
                <div className="relative flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-2xl">{conv.pro.emoji}</div>
                  {conv.unread > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">{conv.unread}</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-foreground text-sm">{conv.pro.nombre}</p>
                    <p className="text-[10px] text-muted-foreground flex-shrink-0">{conv.time}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">{conv.pro.oficio}</p>
                  <p className={`text-xs mt-0.5 truncate ${conv.unread > 0 ? "font-medium text-foreground" : "text-muted-foreground"}`}>{conv.lastMessage}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
