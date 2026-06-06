import { createAdminClient } from '@/lib/supabase/admin';
import type { AccountStatus, Invoice, Profile, Project, ServiceUnit, Subscription } from './types';

export type ContactLead = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  company: string | null;
  role: string | null;
  budget: string | null;
  message: string;
  source: string;
};

export type ServiceRequestStatus = 'new' | 'contacted' | 'won' | 'lost';
export type ServiceRequestType = 'subscribe' | 'quote';

export type ServiceRequest = {
  id: string;
  created_at: string;
  updated_at: string;
  profile_id: string | null;
  email: string;
  client_name: string | null;
  company: string | null;
  unit: ServiceUnit;
  type: ServiceRequestType;
  status: ServiceRequestStatus;
  notes: string | null;
};

export type AdminClient = {
  profile: Profile;
  subscriptions: Subscription[];
  projects: Project[];
  invoices: Invoice[];
};

export type AdminProject = {
  project: Project;
  profile: Profile;
  invoices: Invoice[];
};

export type AdminInvoice = {
  invoice: Invoice;
  profile: Profile;
};

export async function listAdminClients(): Promise<AdminClient[]> {
  const admin = createAdminClient();
  const [profilesRes, subscriptionsRes, projectsRes, invoicesRes] = await Promise.all([
    admin.from('profiles').select('*').order('created_at', { ascending: false }),
    admin.from('subscriptions').select('*'),
    admin.from('projects').select('*'),
    admin.from('invoices').select('*'),
  ]);

  if (profilesRes.error) {
    console.error('[admin-hub] profiles:', profilesRes.error);
    return [];
  }
  if (subscriptionsRes.error) console.error('[admin-hub] subscriptions:', subscriptionsRes.error);
  if (projectsRes.error) console.error('[admin-hub] projects:', projectsRes.error);
  if (invoicesRes.error) console.error('[admin-hub] invoices:', invoicesRes.error);

  const subscriptions = (subscriptionsRes.data ?? []) as Subscription[];
  const projects = (projectsRes.data ?? []) as Project[];
  const invoices = (invoicesRes.data ?? []) as Invoice[];

  return ((profilesRes.data ?? []) as Profile[]).map((profile) => ({
    profile,
    subscriptions: subscriptions.filter((sub) => sub.profile_id === profile.id),
    projects: projects.filter((project) => project.profile_id === profile.id),
    invoices: invoices.filter((invoice) => invoice.profile_id === profile.id),
  }));
}

export async function getAdminClient(id: string): Promise<AdminClient | null> {
  const clients = await listAdminClients();
  return clients.find(({ profile }) => profile.id === id) ?? null;
}

export async function listAdminProjects(): Promise<AdminProject[]> {
  const clients = await listAdminClients();
  return clients.flatMap(({ profile, projects, invoices }) =>
    projects.map((project) => ({
      project,
      profile,
      invoices: invoices.filter((invoice) => invoice.project_id === project.id),
    })),
  );
}

export async function getAdminProject(id: string): Promise<AdminProject | null> {
  const projects = await listAdminProjects();
  return projects.find(({ project }) => project.id === id) ?? null;
}

export async function listAdminInvoices(): Promise<AdminInvoice[]> {
  const clients = await listAdminClients();
  return clients.flatMap(({ profile, invoices }) =>
    invoices.map((invoice) => ({
      invoice,
      profile,
    })),
  );
}

export async function listContactLeads(): Promise<ContactLead[]> {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[admin-hub] leads:', error);
    return [];
  }
  return (data ?? []) as ContactLead[];
}

export async function listServiceRequests(): Promise<ServiceRequest[]> {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from('service_requests')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[admin-hub] service_requests:', error);
    return [];
  }
  return (data ?? []) as ServiceRequest[];
}

export async function countAdminInbox() {
  const [clients, leads, requests] = await Promise.all([
    listAdminClients(),
    listContactLeads(),
    listServiceRequests(),
  ]);
  const projects = clients.flatMap((client) => client.projects);
  const invoices = clients.flatMap((client) => client.invoices);

  return {
    clients: clients.filter(({ profile }) => profile.account_status === 'active').length,
    profileLeads: clients.filter(({ profile }) => profile.account_status === 'lead').length,
    contactLeads: leads.length,
    requests: requests.filter((request) => request.status === 'new').length,
    activeProjects: projects.filter((project) => project.status !== 'shipped').length,
    openInvoices: invoices.filter((invoice) => invoice.status === 'sent' || invoice.status === 'overdue').length,
  };
}

export async function updateServiceRequestStatus(id: string, status: ServiceRequestStatus) {
  const admin = createAdminClient();
  const { error } = await admin
    .from('service_requests')
    .update({ status, updated_at: new Date().toISOString() } as unknown as never)
    .eq('id', id);
  if (error) {
    console.error('[admin-hub] updateServiceRequestStatus:', error);
    return { ok: false as const, error: error.message };
  }
  return { ok: true as const };
}

export const ACCOUNT_STATUS_LABEL: Record<AccountStatus, string> = {
  active: 'Activo',
  lead: 'Lead',
  paused: 'Pausado',
  churned: 'Baja',
};
