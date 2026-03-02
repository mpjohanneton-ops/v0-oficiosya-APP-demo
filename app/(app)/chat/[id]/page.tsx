"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronLeft, Send, CheckCircle, X, Calendar } from "lucide-react"
import Link from "next/link"
import { formatPrice } from "@/lib/utils"

interface Msg {
  id: string; sender: "me"|"pro"; type: "text"|"quote"|"system"; content: string; time: string
  quote?: { monto: number; desc: string; estado: "pendiente"|"aceptado"|"rechazado" }
}

const INIT: Msg[] = [
  { id:"1", sender:"pro", type:"text", content:"Hola! ¿Podés contarme más sobre el problema?", time:"10:15" },
  { id:"2", sender:"me", type:"text", content:"Tengo una pérdida en la cañería del baño", time:"10:17" },
  { id:"3", sender:"pro", type:"text", content:"Entendido. Te mando un presupuesto:", time:"10:18" },
  { id:"4", sender:"pro", type:"quote", content:"", time:"10:20", quote:{ monto:8500, desc:"Reparación de pérdida + mano de obra + materiales básicos incluidos", estado:"pendiente" } },
]

export default function ChatDetail() {
  const [msgs, setMsgs] = useState<Msg[]>(INIT)
  const [input, setInput] = useState("")
  const [showDate, setShowDate] = useState(false)
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const bottom = useRef<HTMLDivElement>(null)

  useEffect(() => { bottom.current?.scrollIntoView({ behavior:"smooth" }) }, [msgs])

  const send = () => {
    if (!input.trim()) return
    setMsgs(p => [...p, { id:Date.now().toString(), sender:"me", type:"text", content:input, time:new Date().toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"}) }])
    setInput("")
  }

  const acceptQuote = (id: string) => {
    setMsgs(p => p.map(m => m.id===id&&m.quote ? {...m, quote:{...m.quote, estado:"aceptado"}} : m))
    setMsgs(p => [...p, { id:Date.now().toString(), sender:"me", type:"system", content:"✅ Presupuesto aceptado. Acordá la fecha.", time:new Date().toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"}) }])
    setTimeout(() => setShowDate(true), 400)
  }

  const rejectQuote = (id: string) => {
    setMsgs(p => p.map(m => m.id===id&&m.quote ? {...m, quote:{...m.quote, estado:"rechazado"}} : m))
  }

  const confirmDate = () => {
    if (!date||!time) return
    setMsgs(p => [...p, { id:Date.now().toString(), sender:"me", type:"system", content:`📅 Trabajo agendado para el ${date} a las ${time}`, time:new Date().toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"}) }])
    setShowDate(false)
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      <div className="sticky top-0 z-40 flex items-center gap-3 border-b border-border bg-card/95 backdrop-blur-md px-4 py-3">
        <Link href="/chat" className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary"><ChevronLeft className="h-4 w-4" /></Link>
        <div className="flex items-center gap-2.5 flex-1">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xl">🔧</div>
          <div>
            <p className="font-semibold text-foreground text-sm">Carlos Ramírez</p>
            <p className="text-[10px] text-green-400">● En línea</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {msgs.map(msg => (
          <div key={msg.id} className={`flex ${msg.sender==="me"?"justify-end":msg.type==="system"?"justify-center":"justify-start"}`}>
            {msg.type==="system" ? (
              <div className="rounded-full bg-secondary px-3 py-1.5 text-xs text-muted-foreground max-w-[80%] text-center">{msg.content}</div>
            ) : msg.type==="quote"&&msg.quote ? (
              <div className="max-w-[85%] rounded-2xl border border-border bg-card p-4">
                <p className="text-xs font-semibold text-muted-foreground mb-1">💰 Presupuesto</p>
                <p className="text-2xl font-bold text-primary mb-1">${formatPrice(msg.quote.monto)}</p>
                <p className="text-xs text-muted-foreground mb-3">{msg.quote.desc}</p>
                {msg.quote.estado==="pendiente" && (
                  <div className="flex gap-2">
                    <button onClick={() => acceptQuote(msg.id)} className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-green-500/10 border border-green-500/30 py-2 text-xs font-semibold text-green-400">
                      <CheckCircle className="h-3.5 w-3.5" />Aceptar
                    </button>
                    <button onClick={() => rejectQuote(msg.id)} className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-red-500/10 border border-red-500/30 py-2 text-xs font-semibold text-red-400">
                      <X className="h-3.5 w-3.5" />Rechazar
                    </button>
                  </div>
                )}
                {msg.quote.estado==="aceptado" && <div className="rounded-lg bg-green-500/10 border border-green-500/20 px-3 py-2 text-center text-xs font-semibold text-green-400">✅ Presupuesto aceptado</div>}
                {msg.quote.estado==="rechazado" && <div className="rounded-lg bg-red-500/10 border border-red-500/20 px-3 py-2 text-center text-xs font-semibold text-red-400">❌ Presupuesto rechazado</div>}
                <p className="mt-2 text-right text-[10px] text-muted-foreground">{msg.time}</p>
              </div>
            ) : (
              <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 ${msg.sender==="me"?"bg-primary text-primary-foreground":"bg-card border border-border text-foreground"}`}>
                <p className="text-sm">{msg.content}</p>
                <p className={`mt-1 text-right text-[10px] ${msg.sender==="me"?"text-primary-foreground/60":"text-muted-foreground"}`}>{msg.time}</p>
              </div>
            )}
          </div>
        ))}
        <div ref={bottom} />
      </div>

      <div className="flex gap-2 border-t border-border bg-background px-4 py-2">
        <button onClick={() => setShowDate(true)} className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
          <Calendar className="h-3.5 w-3.5" />Fijar fecha
        </button>
      </div>

      <div className="flex items-end gap-2 border-t border-border bg-background px-4 py-3">
        <textarea value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key==="Enter"&&!e.shiftKey) { e.preventDefault(); send() } }}
          placeholder="Escribí un mensaje..." rows={1}
          className="flex-1 resize-none rounded-xl border border-border bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary" />
        <button onClick={send} disabled={!input.trim()} className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground disabled:opacity-40">
          <Send className="h-4 w-4" />
        </button>
      </div>

      {showDate && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/60 backdrop-blur-sm" onClick={() => setShowDate(false)}>
          <div className="w-full rounded-t-2xl border-t border-border bg-card p-5" onClick={e => e.stopPropagation()}>
            <h3 className="font-bold text-foreground mb-4">Fijar fecha y hora</h3>
            <div className="space-y-3 mb-4">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Fecha</label>
                <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full rounded-xl border border-border bg-secondary px-3 py-2.5 text-sm text-foreground outline-none" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Hora</label>
                <input type="time" value={time} onChange={e => setTime(e.target.value)} className="w-full rounded-xl border border-border bg-secondary px-3 py-2.5 text-sm text-foreground outline-none" />
              </div>
            </div>
            <button onClick={confirmDate} disabled={!date||!time} className="w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground disabled:opacity-40">
              Confirmar fecha
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
