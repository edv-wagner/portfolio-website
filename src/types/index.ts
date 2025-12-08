// Content Block Types
export interface TextBlock {
  type: 'text'
  title?: string
  content: string
}

export interface WorkflowStep {
  number: number
  title: string
  description: string
  icon?: string
}

export interface WorkflowBlock {
  type: 'workflow'
  title?: string
  steps: WorkflowStep[]
}

export interface FeatureItem {
  icon: string
  title: string
  description: string
}

export interface FeaturesBlock {
  type: 'features'
  title?: string
  layout?: 'grid' | 'list'
  columns?: number
  items: FeatureItem[]
}

export interface MetricItem {
  icon: string
  label: string
  value: string
}

export interface MetricsBlock {
  type: 'metrics'
  title?: string
  columns?: number
  items: MetricItem[]
}

export interface CalloutBlock {
  type: 'callout'
  style?: 'info' | 'success' | 'warning' | 'error'
  title?: string
  content: string
}

export type ContentBlock = TextBlock | WorkflowBlock | FeaturesBlock | MetricsBlock | CalloutBlock

export interface Project {
  id: string
  title: string
  description: string
  longDescription?: string
  contentBlocks?: ContentBlock[]
  image: string
  images?: string[]
  icon?: string
  tags: string[]
  link?: string
  github?: string
  featured: boolean
  status?: 'live' | 'in-progress' | 'planned'
}

export interface TechStackItem {
  name: string
  icon: string
  category: 'frontend' | 'backend' | 'devops' | 'security' | 'database'
  proficiency: number
}

export interface Experience {
  id: string
  title: string
  company?: string
  period: string
  description: string | string[]
  current?: boolean
  tags?: string[]
}

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export interface SiteContent {
  hero: {
    name: string
    role: string
    tagline: string
    description: string
  }
  about: {
    short: string
    highlights: string[]
    experiences: Experience[]
  }
  contact: {
    email: string
    github?: string
    linkedin?: string
    twitter?: string
  }
}

export type Theme = 'light' | 'dark'

