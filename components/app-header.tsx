"use client"

import Link from "next/link"
import { Bell, LogIn } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export function AppHeader() {
  const { user } = useAuth()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">OY</span>
          </div>
          <span className="text-lg font-bold text-foreground">
            Oficios<span className="text-primary">Ya</span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <button
                className="relative flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Notificaciones"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  3
                </span>
              </button>
              <Link
                href={user.role === "profesional" ? "/profesional/dashboard" : user.role === "admin" ? "/admin" : "/perfil"}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-primary text-xs font-bold"
              >
                {user.full_name.charAt(0).toUpperCase()}
              </Link>
            </>
          ) : (
            <Link
              href="/auth/login"
              className="flex items-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-xs font-bold text-primary-foreground"
            >
              <LogIn className="h-3.5 w-3.5" />
              Ingresar
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
