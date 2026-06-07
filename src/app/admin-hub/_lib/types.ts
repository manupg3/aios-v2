export type ClientStatus = 'active' | 'paused' | 'churned' | 'lead';
export type ProjectStatus = 'discovery' | 'in_progress' | 'review' | 'shipped' | 'on_hold';
export type ProjectHealth = 'on_track' | 'at_risk' | 'off_track';
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'void';
export type ServiceUnit = 'agents' | 'automations' | 'ai_apps' | 'products' | 'consulting' | 'web';
export type NotificationChannel = 'in_app' | 'email';
export type NotificationStatus = 'draft' | 'scheduled' | 'sent' | 'failed';
export type NotificationKind =
  | 'request_response'
  | 'project_update'
  | 'subscription_active'
  | 'billing_invoice'
  | 'billing_overdue'
  | 'billing_payment_failed'
  | 'payment_methods'
  | 'catalog_new_service';

export type Client = {
  id: string;
  name: string;
  contactName: string;
  contactEmail: string;
  industry: string;
  status: ClientStatus;
  mrr: number;
  ltv: number;
  servicesContracted: ServiceUnit[];
  startedAt: string;
  nextRenewal: string | null;
  notes?: string;
};

export type Project = {
  id: string;
  name: string;
  clientId: string;
  unit: ServiceUnit;
  status: ProjectStatus;
  health: ProjectHealth;
  progress: number;
  budget: number;
  spent: number;
  startedAt: string;
  dueAt: string;
  owner: string;
  description: string;
};

export type Invoice = {
  id: string;
  number: string;
  clientId: string;
  projectId?: string;
  status: InvoiceStatus;
  amount: number;
  currency: 'USD' | 'EUR' | 'ARS';
  issuedAt: string;
  dueAt: string;
  paidAt?: string;
  concept: string;
};

export type Notification = {
  id: string;
  title: string;
  body: string;
  href?: string;
  kind?: NotificationKind;
  entityId?: string;
  serviceUnit?: string;
  audience: 'all' | 'client';
  clientId?: string;
  channel: NotificationChannel;
  status: NotificationStatus;
  createdAt: string;
  scheduledAt?: string;
  sentAt?: string;
  openRate?: number;
};

export type ActivityEvent = {
  id: string;
  at: string;
  kind: 'project_update' | 'invoice_paid' | 'client_signed' | 'notification_sent' | 'project_shipped';
  clientId?: string;
  projectId?: string;
  invoiceId?: string;
  summary: string;
};

export type ConsultationStatus = 'unscheduled' | 'scheduled' | 'completed';

export type ConsultationResults = {
  summary: string;
  findings: string[];
  recommendations: { title: string; description: string }[];
  nextSteps: string[];
};

export type FreeConsultation = {
  clientId: string;
  topic: string;
  status: ConsultationStatus;
  scheduledAt?: string;
  agenda?: string;
  clientNotes?: string;
  completedAt?: string;
  results?: ConsultationResults;
};
