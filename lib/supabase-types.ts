export type Event = {
  id: number
  title: string
  description: string
  date: string
  time: string
  location: string
  image_url: string
  content: string
  is_featured: boolean
  created_at: string
}

export interface Sermon {
  id: number
  title: string
  speaker: string
  date: string
  description?: string
  audioMackLink?: string
  googleDriveLink?: string
  created_at?: string
  updated_at?: string
}

export type Announcement = {
  id: number
  title: string
  content: string
  is_active: boolean
  expires_at: string
  created_at: string
}

export type TeamMember = {
  id: number
  name: string
  role: string
  bio: string
  image_url: string
  created_at: string
}

export type AdminUser = {
  id: string
  email: string
  role: "admin" | "editor"
  created_at: string
}

export type GalleryImage = {
  id: number
  gallery_id: string
  url: string
  caption?: string
  created_at: string
  updated_at?: string
}
