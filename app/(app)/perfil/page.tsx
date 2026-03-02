"use client"

import Link from "next/link"
import { User, Settings, Star, Briefcase, ChevronRight, LogOut, Bell, Shield, CreditCard } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export default function PerfilPage() {
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/auth/login")
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-background px-4 py-5">
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-4xl">👤</div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Mi perfil</h1>
          <p className="text-sm text-muted-foreground">Gestioná tu cuenta</p>
          <span className="mt-1 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">Cliente</span>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-3 gap-2">
        {[
          { icon: Briefcase, label: "Trabajos", value: "0" },
          { icon: Star, label: "Reseñas", value: "0" },
          { icon: CreditCard, label: "Plan", value: "Free" },
        ].map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-1 rounded-xl border border-border bg-card p-3">
            <s.icon className="h-4 w-4 text-primary" />
            <p className="font-bold text-foreground text-sm">{s.value}</p>
            <p className="text-[10px] text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-1">
        {[
          { icon: User, label: "Editar perfil", href: "#" },
          { icon: Bell, label: "Notificaciones", href: "#" },
          { icon: Shield, label: "Privacidad y seguridad", href: "#" },
          { icon: CreditCard, label: "Planes y pagos", href: "#" },
          { icon: Settings, label: "Configuración", href: "#" },
        ].map((item) => (
          <Link key={item.label} href={item.href} className="flex items-center gap-3 rounded-xl border border-border bg-card p-3.5 transition-colors active:bg-secondary">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
              <item.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <span className="flex-1 text-sm font-medium text-foreground">{item.label}</span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </Link>
        ))}

        <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-3.5 mt-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10">
            <LogOut className="h-4 w-4 text-red-400" />
          </div>
          <span className="flex-1 text-left text-sm font-medium text-red-400">Cerrar sesión</span>
        </button>
      </div>
    </div>
  )
}
