"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Search, MessageCircle, AlertTriangle, User, Briefcase, Shield } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"

export function BottomNav() {
  const pathname = usePathname()
  const { user } = useAuth()

  const profileHref = user?.role === "profesional"
    ? "/profesional/dashboard"
    : user?.role === "admin"
    ? "/admin"
    : "/perfil"

  const profileLabel = user?.role === "profesional"
    ? "Dashboard"
    : user?.role === "admin"
    ? "Admin"
    : "Perfil"

  const ProfileIcon = user?.role === "profesional"
    ? Briefcase
    : user?.role === "admin"
    ? Shield
    : User

  const tabs = [
    { href: "/", label: "Inicio", icon: Home },
    { href: "/buscar", label: "Buscar", icon: Search },
    { href: "/urgencias", label: "Urgencias", icon: AlertTriangle },
    { href: "/chat", label: "Chat", icon: MessageCircle },
    { href: profileHref, label: profileLabel, icon: ProfileIcon },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-lg items-center justify-around">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href || (tab.href !== "/" && pathname.startsWith(tab.href))
          const Icon = tab.icon
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex flex-1 flex-col items-center gap-0.5 py-2.5 text-xs transition-colors min-h-[44px] justify-center",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className={cn("h-5 w-5", tab.href === "/urgencias" && isActive && "text-red-500")} />
              <span className="font-medium">{tab.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
