"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Users, Briefcase, Shield, CheckCircle, XCircle, Clock,
  TrendingUp, AlertTriangle, Eye, FileText, Mail, ChevronRight,
  Star, CreditCard
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { formatPrice } from "@/lib/utils"

const MOCK_PROFESIONALES = [
  { id: "1", nombre: "Carlos Ramirez", oficio: "Plomero", plan: "pro", antecedentes: "aprobado", rating: 4.9, activo: true },
  { id: "2", nombre: "Laura Gomez", oficio: "Electricista", plan: "verificado", antecedentes: "pendiente", rating: 4.8, activo: true },
  { id: "3", nombre: "Martin Silva", oficio: "Pintor", plan: "starter", antecedentes: "pendiente", rating: 4.7, activo: true },
  { id: "4", nombre: "Ana Martinez", oficio: "Gasista", plan: "pro", antecedentes: "rechazado", rating: 4.5, activo: false },
  { id: "5", nombre: "Pedro Garcia", oficio: "Cerrajero", plan: "verificado", antecedentes: "aprobado", rating: 4.6, activo: true },
  { id: "6", nombre: "Sofia Lopez", oficio: "Electricista", plan: "starter", antecedentes: "pendiente", rating: 0, activo: true },
]

const MOCK_STATS = {
  totalUsuarios: 1250,
  totalProfesionales: 342,
  totalClientes: 908,
  trabajosHoy: 47,
  ingresosMes: 485000,
  antecedentesPendientes: 3,
}

export default function AdminPage() {
  const { user } = useAuth()
  const [tab, setTab] = useState<"resumen" | "profesionales" | "antecedentes" | "pagos">("resumen")
  const [antFilter, setAntFilter] = useState<"todos" | "pendiente" | "aprobado" | "rechazado">("pendiente")
  const [profesionales, setProfesionales] = useState(MOCK_PROFESIONALES)

  if (!user || user.role !== "admin") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary mb-4">
          <Shield className="h-8 w-8 text-muted-foreground" />
        </div>
        <h2 className="text-lg font-bold text-foreground mb-1">Panel de administracion</h2>
        <p className="text-sm text-muted-foreground text-center mb-6">Necesitas una cuenta admin para acceder</p>
        <Link href="/auth/login" className="rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">
          Iniciar sesion
        </Link>
      </div>
    )
  }

  const handleAntecedentes = (id: string, action: "aprobado" | "rechazado") => {
    setProfesionales(prev => prev.map(p => p.id === id ? {...p, antecedentes: action} : p))
  }

  const filteredPros = antFilter === "todos" ? profesionales : profesionales.filter(p => p.antecedentes === antFilter)

  const planBadge = (plan: string) =>
    plan === "pro" ? "badge-pro" : plan === "verificado" ? "badge-verificado" : "badge-starter"

  const antIcon = (status: string) =>
    status === "aprobado" ? <CheckCircle className="h-4 w-4 text-green-400" /> :
    status === "rechazado" ? <XCircle className="h-4 w-4 text-red-400" /> :
    <Clock className="h-4 w-4 text-yellow-400" />

  return (
    <div className="min-h-screen bg-background px-4 py-5">
      <div className="mb-5">
        <h1 className="text-xl font-bold text-foreground">Panel CEO</h1>
        <p className="text-sm text-muted-foreground">OficiosYa - Administracion</p>
      </div>

      {/* Tabs */}
      <div className="mb-5 flex rounded-xl bg-card border border-border p-1 overflow-x-auto">
        {(["resumen", "profesionales", "antecedentes", "pagos"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex-1 rounded-lg py-2 text-[11px] font-semibold transition-all whitespace-nowrap px-2 ${tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
            {t === "resumen" ? "Resumen" : t === "profesionales" ? "Profesionales" : t === "antecedentes" ? "Antecedentes" : "Pagos"}
          </button>
        ))}
      </div>

      {/* Resumen Tab */}
      {tab === "resumen" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Users, label: "Usuarios totales", value: formatPrice(MOCK_STATS.totalUsuarios), color: "text-blue-400 bg-blue-400/10" },
              { icon: Briefcase, label: "Profesionales", value: String(MOCK_STATS.totalProfesionales), color: "text-primary bg-primary/10" },
              { icon: Users, label: "Clientes", value: String(MOCK_STATS.totalClientes), color: "text-green-400 bg-green-400/10" },
              { icon: TrendingUp, label: "Trabajos hoy", value: String(MOCK_STATS.trabajosHoy), color: "text-yellow-400 bg-yellow-400/10" },
            ].map(s => (
              <div key={s.label} className="rounded-xl border border-border bg-card p-3">
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${s.color} mb-2`}>
                  <s.icon className="h-4 w-4" />
                </div>
                <p className="text-lg font-bold text-foreground">{s.value}</p>
                <p className="text-[10px] text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-foreground">Ingresos del mes</h3>
              <span className="flex items-center gap-1 text-green-400 text-xs font-semibold">
                <TrendingUp className="h-3 w-3" /> +18%
              </span>
            </div>
            <p className="text-2xl font-bold text-primary">${formatPrice(MOCK_STATS.ingresosMes)}</p>
            <p className="text-xs text-muted-foreground">Suscripciones + comisiones</p>
          </div>

          {/* Pending alerts */}
          <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-yellow-400" />
              <h3 className="text-sm font-semibold text-foreground">Pendientes</h3>
            </div>
            <div className="space-y-2">
              <button onClick={() => setTab("antecedentes")} className="flex w-full items-center gap-3 rounded-lg bg-card border border-border p-2.5 text-left">
                <FileText className="h-4 w-4 text-yellow-400" />
                <span className="flex-1 text-xs text-foreground">{MOCK_STATS.antecedentesPendientes} antecedentes por revisar</span>
                <ChevronRight className="h-3 w-3 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Profesionales Tab */}
      {tab === "profesionales" && (
        <div className="space-y-3">
          {profesionales.map(pro => (
            <div key={pro.id} className="rounded-xl border border-border bg-card p-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary text-sm font-bold flex-shrink-0">
                  {pro.nombre.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-foreground truncate">{pro.nombre}</p>
                    <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-bold ${planBadge(pro.plan)}`}>
                      {pro.plan.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{pro.oficio}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {antIcon(pro.antecedentes)}
                  {pro.rating > 0 && (
                    <div className="flex items-center gap-0.5">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-foreground">{pro.rating}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Antecedentes Tab */}
      {tab === "antecedentes" && (
        <div className="space-y-4">
          <div className="flex rounded-lg bg-card border border-border p-1">
            {(["pendiente", "aprobado", "rechazado", "todos"] as const).map(f => (
              <button key={f} onClick={() => setAntFilter(f)}
                className={`flex-1 rounded-md py-1.5 text-[10px] font-semibold ${antFilter === f ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
                {f === "pendiente" ? "Pendientes" : f === "aprobado" ? "Aprobados" : f === "rechazado" ? "Rechazados" : "Todos"}
              </button>
            ))}
          </div>

          {filteredPros.length === 0 ? (
            <div className="flex flex-col items-center py-8 text-center">
              <CheckCircle className="h-8 w-8 text-green-400 mb-2" />
              <p className="text-sm text-foreground font-semibold">Sin pendientes</p>
              <p className="text-xs text-muted-foreground">No hay antecedentes para revisar</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredPros.map(pro => (
                <div key={pro.id} className="rounded-xl border border-border bg-card p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary text-sm font-bold flex-shrink-0">
                      {pro.nombre.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">{pro.nombre}</p>
                      <p className="text-xs text-muted-foreground">{pro.oficio} - Plan {pro.plan}</p>
                    </div>
                    {antIcon(pro.antecedentes)}
                  </div>

                  <div className="flex items-center gap-2 rounded-lg bg-secondary p-2.5 mb-3">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span className="text-xs text-foreground flex-1">certificado_antecedentes.pdf</span>
                    <button className="text-xs text-primary font-semibold">
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {pro.antecedentes === "pendiente" && (
                    <div className="flex gap-2">
                      <button onClick={() => handleAntecedentes(pro.id, "aprobado")}
                        className="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-green-500/10 border border-green-500/20 py-2 text-xs font-semibold text-green-400">
                        <CheckCircle className="h-3.5 w-3.5" /> Aprobar
                      </button>
                      <button onClick={() => handleAntecedentes(pro.id, "rechazado")}
                        className="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-red-500/10 border border-red-500/20 py-2 text-xs font-semibold text-red-400">
                        <XCircle className="h-3.5 w-3.5" /> Rechazar
                      </button>
                    </div>
                  )}

                  {pro.antecedentes === "aprobado" && (
                    <p className="text-xs text-green-400 font-semibold flex items-center gap-1">
                      <CheckCircle className="h-3.5 w-3.5" /> Aprobado
                    </p>
                  )}

                  {pro.antecedentes === "rechazado" && (
                    <div className="space-y-2">
                      <p className="text-xs text-red-400 font-semibold flex items-center gap-1">
                        <XCircle className="h-3.5 w-3.5" /> Rechazado
                      </p>
                      <button className="flex items-center justify-center gap-1.5 w-full rounded-lg bg-blue-500/10 border border-blue-500/20 py-2 text-xs font-semibold text-blue-400">
                        <Mail className="h-3.5 w-3.5" /> Enviar email al profesional
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Pagos Tab */}
      {tab === "pagos" && (
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">Resumen de suscripciones</h3>
            <div className="space-y-2">
              {[
                { plan: "Pro", count: 45, ingreso: 805500, badge: "badge-pro" },
                { plan: "Verificado", count: 89, ingreso: 1059100, badge: "badge-verificado" },
                { plan: "Starter", count: 208, ingreso: 1643200, badge: "badge-starter" },
              ].map(p => (
                <div key={p.plan} className="flex items-center gap-3 rounded-lg bg-secondary p-3">
                  <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${p.badge}`}>{p.plan}</span>
                  <span className="text-xs text-muted-foreground flex-1">{p.count} profesionales</span>
                  <span className="text-xs font-bold text-foreground">${formatPrice(p.ingreso)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 mb-3">
              <CreditCard className="h-5 w-5 text-muted-foreground" />
              <h3 className="text-sm font-semibold text-foreground">MercadoPago</h3>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              Integracion para cobros de suscripciones y split de pagos entre clientes y profesionales.
            </p>
            <button className="w-full rounded-lg bg-blue-500/10 border border-blue-500/20 py-2.5 text-xs font-semibold text-blue-400">
              Configurar MercadoPago (proximamente)
            </button>
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">Ultimas transacciones</h3>
            <div className="space-y-2">
              {[
                { desc: "Suscripcion Pro - Carlos Ramirez", monto: 17900, fecha: "02 Mar" },
                { desc: "Suscripcion Verificado - Laura Gomez", monto: 11900, fecha: "01 Mar" },
                { desc: "Comision trabajo #1247", monto: 2250, fecha: "28 Feb" },
                { desc: "Suscripcion Starter - Sofia Lopez", monto: 7900, fecha: "28 Feb" },
              ].map((tx, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg bg-secondary p-2.5">
                  <div>
                    <p className="text-xs text-foreground">{tx.desc}</p>
                    <p className="text-[10px] text-muted-foreground">{tx.fecha}</p>
                  </div>
                  <span className="text-xs font-bold text-green-400">+${formatPrice(tx.monto)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
