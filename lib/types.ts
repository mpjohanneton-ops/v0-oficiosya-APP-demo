export type UserRole = 'profesional' | 'cliente' | 'admin'
export type PlanTier = 'starter' | 'verificado' | 'pro'
export type AntecedentesStatus = 'pendiente' | 'aprobado' | 'rechazado'
export type JobStatus = 'pendiente' | 'aceptado' | 'en_progreso' | 'completado' | 'cancelado'
export type UrgencyStatus = 'buscando' | 'aceptado' | 'en_camino' | 'en_progreso' | 'completado' | 'cancelado'

export interface Profile {
  id: string
  role: UserRole
  full_name: string
  email: string
  phone: string
  avatar_url: string
  provincia: string
  ciudad: string
  barrio: string
  created_at: string
  updated_at: string
}

export interface Profesional {
  id: string
  user_id: string | null
  nombre: string
  oficio: string
  categoria: string
  descripcion: string
  plan: PlanTier
  rating: number
  total_reviews: number
  total_trabajos: number
  precio_desde: number
  precio_hasta: number
  moneda: string
  disponible: boolean
  verificado: boolean
  antecedentes_url: string
  antecedentes_status: AntecedentesStatus
  provincia: string
  ciudad: string
  barrio: string
  telefono: string
  whatsapp: string
  avatar_url: string
  galeria: string[]
  horario: string
  created_at: string
  updated_at: string
}

export interface Service {
  id: string
  profesional_id: string
  nombre: string
  descripcion: string
  precio: number
  created_at: string
}

export interface Work {
  id: string
  profesional_id: string
  titulo: string
  descripcion: string
  imagen_url: string
  created_at: string
}

export interface Review {
  id: string
  profesional_id: string
  user_id: string
  rating: number
  comentario: string
  created_at: string
  profiles?: Profile
}

export interface Conversation {
  id: string
  profesional_id: string
  client_id: string
  last_message: string
  last_message_at: string
  created_at: string
  profesionales?: Profesional
  profiles?: Profile
}

export interface Message {
  id: string
  conversation_id: string
  sender_id: string
  content: string
  read: boolean
  created_at: string
}

export interface Job {
  id: string
  profesional_id: string
  client_id: string
  titulo: string
  descripcion: string
  estado: JobStatus
  precio: number
  fecha_programada: string | null
  created_at: string
  updated_at: string
  profesionales?: Profesional
}

export interface UrgencyRequest {
  id: string
  client_id: string
  profesional_id: string | null
  categoria: string
  descripcion: string
  direccion: string
  provincia: string
  ciudad: string
  estado: UrgencyStatus
  precio_ofrecido: number
  created_at: string
  updated_at: string
}

export const CATEGORIAS = [
  { id: 'hogar', label: 'Hogar', icon: 'Home' },
  { id: 'auto', label: 'Auto', icon: 'Car' },
  { id: 'empresa', label: 'Empresa', icon: 'Building2' },
] as const

export const OFICIOS_HOGAR = [
  'Plomero', 'Electricista', 'Pintor', 'Gasista', 'Cerrajero',
  'Albanil', 'Carpintero', 'Vidriero', 'Techista', 'Fumigador',
]
export const OFICIOS_AUTO = [
  'Mecanico', 'Electricista Automotriz', 'Chapista', 'Cerrajero Automotriz',
  'Gomero', 'Vidriero Automotriz', 'Tapicero',
]
export const OFICIOS_EMPRESA = [
  'Contadora', 'Tecnico en PC', 'Disenadora Grafica', 'Abogado',
  'Community Manager', 'Desarrollador Web', 'Fotografo',
]

export const PROVINCIAS_ARG = [
  'Buenos Aires', 'CABA', 'Catamarca', 'Chaco', 'Chubut', 'Cordoba',
  'Corrientes', 'Entre Rios', 'Formosa', 'Jujuy', 'La Pampa', 'La Rioja',
  'Mendoza', 'Misiones', 'Neuquen', 'Rio Negro', 'Salta', 'San Juan',
  'San Luis', 'Santa Cruz', 'Santa Fe', 'Santiago del Estero',
  'Tierra del Fuego', 'Tucuman',
]
