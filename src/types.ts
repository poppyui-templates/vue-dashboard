export interface NavItem {
  label: string
  icon: string
  path: string
}

export type StatTone = 'neutral' | 'primary' | 'success' | 'danger' | 'info'

export type ChartKind = 'bar' | 'line'
export type ChartTone = 'primary' | 'success' | 'neutral'

export type ProgressTone =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'info'
  | 'danger'

export interface ProjectMember {
  initials: string
  label: string
}

export interface ProjectRow {
  company: string
  logo: string
  logoTone: 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'neutral'
  members: ProjectMember[]
  budget: string
  completion: number
  progressTone: ProgressTone
}

export type OrderTone = 'success' | 'danger' | 'info' | 'warning' | 'primary'

export interface OrderEvent {
  title: string
  time: string
  icon: string
  tone: OrderTone
}

export interface Crumb {
  label: string
  href?: string
}
