export type ServiceUnit =
  // Project (presupuestado): scope cerrado, cobranza adelantada.
  | 'agents'
  | 'automations'
  | 'ai_apps'
  | 'products'
  | 'web'
  | 'ecommerce'
  | 'crm_erp'
  | 'ai_audit'
  | 'discovery'
  | 'sprint'
  | 'workshop'
  | 'roadmap'
  // Subscription (mensual): valor continuo + mantenimiento + soporte.
  | 'ai_ops'
  | 'ai_cost_optim'
  | 'ai_monitoring'
  | 'cto_fractional'
  | 'cto_advisor'
  | 'team_training'
  | 'team_workshops'
  | 'support_sla'
  | 'support_premium'
  | 'maint_updates'
  | 'security_audit'
  | 'quality_audit'
  | 'consulting'

export type AccountStatus = 'lead' | 'active' | 'paused' | 'churned'
export type SubscriptionStatus = 'active' | 'paused' | 'cancelled'
export type ProjectStatus = 'discovery' | 'in_progress' | 'review' | 'shipped' | 'on_hold'
export type ProjectHealth = 'on_track' | 'at_risk' | 'off_track'
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'void'
export type InvoiceCurrency = 'USD' | 'EUR' | 'ARS'

export type Profile = {
  id: string
  created_at: string
  updated_at: string
  first_name: string | null
  last_name: string | null
  contact_email: string | null
  phone: string | null
  country: string | null
  company_name: string | null
  industry: string | null
  account_status: AccountStatus
  started_at: string | null
  next_renewal: string | null
  onboarding_completed_at: string | null
}

export type Subscription = {
  id: string
  profile_id: string
  unit: ServiceUnit
  status: SubscriptionStatus
  started_at: string
  cancelled_at: string | null
  created_at: string
}

export type Project = {
  id: string
  profile_id: string
  name: string
  unit: ServiceUnit
  status: ProjectStatus
  health: ProjectHealth
  progress: number
  description: string | null
  started_at: string
  due_at: string | null
  budget: number | null
  spent: number
  owner: string | null
  created_at: string
}

export type Invoice = {
  id: string
  profile_id: string
  project_id: string | null
  number: string
  status: InvoiceStatus
  amount: number
  currency: InvoiceCurrency
  concept: string
  issued_at: string
  due_at: string
  paid_at: string | null
  created_at: string
}

export function profileDisplayName(p: Pick<Profile, 'first_name' | 'last_name' | 'company_name' | 'contact_email'>): string {
  const full = [p.first_name, p.last_name].filter(Boolean).join(' ').trim()
  if (full) return full
  if (p.company_name) return p.company_name
  if (p.contact_email) return p.contact_email.split('@')[0]
  return 'Cliente'
}
