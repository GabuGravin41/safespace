import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://orhopinsmaolpproslca.supabase.co"
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9yaG9waW5zbWFvbHBwcm9zbGNhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI0NjgyMzQsImV4cCI6MjA2ODA0NDIzNH0.QK64nGbMbAWZCJ5XL2b2wpWksF1LzZycMBfeNlH48J0"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Server-side client for admin operations
export const createServerClient = () => {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!serviceRoleKey) {
    console.warn("Service role key not found, using anon key")
    return createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })
  }
  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}

// Types for our database
export interface Profile {
  user_id: string
  role: "admin" | "professional" | "general_user"
  first_name?: string | null
  last_name?: string | null
  email?: string | null
  phone?: string | null
  bio?: string | null
  specialties?: string[] | null
  location?: string | null
  availability?: string | null
  rating?: number | null
  created_at: string
  updated_at: string
}

export interface Document {
  id: number
  owner_id: string
  title: string
  content: string
  visibility: "private" | "professional" | "admin"
  created_at: string
  updated_at: string
}

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile
        Insert: Omit<Profile, "created_at" | "updated_at">
        Update: Partial<Omit<Profile, "user_id" | "created_at">>
      }
      documents: {
        Row: Document
        Insert: Omit<Document, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<Document, "id" | "owner_id" | "created_at">>
      }
    }
  }
}
