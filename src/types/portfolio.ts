export interface CVLinks {
  available: boolean
  filename: string | null
  /** Formatos realmente publicados: "pdf" para leitura, "docx" para edição. */
  formats: string[]
  view_url: string | null
  download_url: string | null
  pdf_view_url: string | null
  pdf_download_url: string | null
}

export interface Profile {
  id: string
  personal_data: string
  personal_show: string | null
  cv: CVLinks
  cv_updated_at: string | null
  created_at: string
  updated_at: string
}

export interface Experience {
  id: string
  profissional_exp: string
  priority: number
  created_at: string
  updated_at: string
}

export interface Education {
  id: string
  institution: string
  course: string
  level: string
  start_year: number | null
  end_year: number | null
  description: string
  priority: number
  created_at: string
  updated_at: string
}

export interface Skill {
  id: string
  name: string
  category: string
  level: string
  description: string
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  title: string
  description: string
  technologies: string
  repository_url: string
  deploy_url: string
  secondary_url: string
  secondary_label: string
  is_featured: boolean
  image_url: string | null
  image_alt: string
  priority: number
  created_at: string
  updated_at: string
}

export interface Certification {
  id: string
  name: string
  issuer: string
  issue_date: string | null
  credential_url: string
  description: string
  priority: number
  created_at: string
  updated_at: string
}

export interface AssistantState {
  ready: boolean
  chat_endpoint: string
  chat_method: string
  status_endpoint: string
  configured: boolean
  provider: string
  model: string
  profile_from_database: boolean
}

export interface KnowledgeState {
  indexed: boolean
  stale: boolean
  sources: number
  chunks: number
  embedding_model: string
  sections: { kind: string; title: string; chars: number }[]
  warnings: string[]
  last_run: {
    id: string
    status: string
    sources: number
    chunks: number
    embedding_model: string
    finished_at: string | null
    warning: string
  } | null
}

export interface Portfolio {
  candidate: {
    profile: Profile | null
    cv: CVLinks
  }
  sections: {
    experience: Experience[]
    education: Education[]
    skills: Skill[]
    projects: Project[]
    certifications: Certification[]
  }
  assistant: AssistantState
  knowledge: KnowledgeState
}

export interface Source {
  kind: string
  title: string
  ref: string
  page: number | null
  snippet: string
  distance: number | null
  coverage: number
}

export interface ChatAnswer {
  session_id: string
  question: string
  answer: string
  refused: boolean
  model: string
  search_question: string | null
  sources: Source[]
  history_url: string
}

export interface Turn {
  id: string
  question: string
  answer: string
  sources: Source[]
  created_at: string
}

export interface SessionHistory {
  session_id: string
  count: number
  turns: Turn[]
  cv: CVLinks
}
