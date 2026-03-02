"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { UserRole, PlanTier } from "./types"

export interface MockUser {
  id: string
  email: string
  full_name: string
  role: UserRole
  avatar_url: string
  phone: string
  provincia: string
  ciudad: string
  barrio: string
  /* Professional fields */
  oficio?: string
  zona?: string
  plan?: PlanTier
  descripcion?: string
  antecedentes_status?: "pendiente" | "aprobado" | "rechazado"
  antecedentes_url?: string
  disponible?: boolean
  precio_desde?: number
  precio_hasta?: number
}

interface AuthContextType {
  user: MockUser | null
  loading: boolean
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>
  register: (data: RegisterData) => Promise<{ ok: boolean; error?: string }>
  logout: () => void
  updateUser: (data: Partial<MockUser>) => void
}

interface RegisterData {
  nombre: string
  email: string
  password: string
  role: UserRole
  oficio?: string
  zona?: string
  plan?: PlanTier
}

const AuthContext = createContext<AuthContextType | null>(null)

const STORAGE_KEY = "oficiosya_user"
const USERS_KEY = "oficiosya_users"

function getStoredUsers(): MockUser[] {
  if (typeof window === "undefined") return []
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]")
  } catch {
    return []
  }
}

function storeUsers(users: MockUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

/* Demo users seeded on first load */
const DEMO_USERS: MockUser[] = [
  {
    id: "demo-cliente-1",
    email: "cliente@demo.com",
    full_name: "Juan Perez",
    role: "cliente",
    avatar_url: "",
    phone: "1155667788",
    provincia: "Buenos Aires",
    ciudad: "CABA",
    barrio: "Palermo",
  },
  {
    id: "demo-pro-1",
    email: "profesional@demo.com",
    full_name: "Carlos Ramirez",
    role: "profesional",
    avatar_url: "",
    phone: "1144556677",
    provincia: "Buenos Aires",
    ciudad: "CABA",
    barrio: "Belgrano",
    oficio: "Plomero",
    zona: "Palermo, Belgrano, Nunez",
    plan: "pro",
    descripcion: "Plomero matriculado con 15 anos de experiencia. Trabajo garantizado.",
    antecedentes_status: "aprobado",
    antecedentes_url: "",
    disponible: true,
    precio_desde: 8500,
    precio_hasta: 45000,
  },
  {
    id: "demo-admin-1",
    email: "admin@demo.com",
    full_name: "Admin OficiosYa",
    role: "admin",
    avatar_url: "",
    phone: "1100000000",
    provincia: "Buenos Aires",
    ciudad: "CABA",
    barrio: "Microcentro",
  },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    /* Seed demo users if empty */
    const stored = getStoredUsers()
    if (stored.length === 0) {
      storeUsers(DEMO_USERS)
    }
    /* Restore session */
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setUser(JSON.parse(saved))
    } catch { /* ignore */ }
    setLoading(false)
  }, [])

  const login = async (email: string, _password: string): Promise<{ ok: boolean; error?: string }> => {
    const users = getStoredUsers()
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase())
    if (!found) return { ok: false, error: "Email o contrasena incorrectos" }
    setUser(found)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(found))
    return { ok: true }
  }

  const register = async (data: RegisterData): Promise<{ ok: boolean; error?: string }> => {
    const users = getStoredUsers()
    if (users.find(u => u.email.toLowerCase() === data.email.toLowerCase())) {
      return { ok: false, error: "Ya existe una cuenta con ese email" }
    }
    const newUser: MockUser = {
      id: `user-${Date.now()}`,
      email: data.email,
      full_name: data.nombre,
      role: data.role,
      avatar_url: "",
      phone: "",
      provincia: "",
      ciudad: "",
      barrio: "",
      ...(data.role === "profesional" && {
        oficio: data.oficio,
        zona: data.zona,
        plan: data.plan || "starter",
        descripcion: "",
        antecedentes_status: "pendiente" as const,
        antecedentes_url: "",
        disponible: true,
        precio_desde: 0,
        precio_hasta: 0,
      }),
    }
    users.push(newUser)
    storeUsers(users)
    setUser(newUser)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser))
    return { ok: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  const updateUser = (data: Partial<MockUser>) => {
    if (!user) return
    const updated = { ...user, ...data }
    setUser(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    const users = getStoredUsers().map(u => u.id === updated.id ? updated : u)
    storeUsers(users)
  }

  /* Prevent hydration mismatch: render children only after client has loaded session.
     During SSR / first client render, show a minimal loading shell so server and client match. */
  if (loading) {
    return (
      <AuthContext.Provider value={{ user: null, loading: true, login, register, logout, updateUser }}>
        {children}
      </AuthContext.Provider>
    )
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider")
  return ctx
}
