import { createAdminClient } from '@/lib/supabase/admin';
import type { AccountStatus, Invoice, Profile, Project, ServiceUnit, Subscription } from './types';
import { profileDisplayName } from './types';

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

export type AdminSearchItem = {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  type: 'cliente' | 'proyecto' | 'factura' | 'lead' | 'solicitud';
};

async function getAdminIdentitySet() {
  const admin = createAdminClient();
  const { data, error } = await admin.auth.admin.listUsers({ page: 1, perPage: 1000 });
  if (error) {
    console.error('[admin-hub] auth users:', error);
    return { ids: new Set<string>(), emails: new Set<string>() };
  }

  const ids = new Set<string>();
  const emails = new Set<string>();
  for (const user of data.users) {
    const role = (user.user_metadata?.role ?? user.app_metadata?.role) as string | undefined;
    if (role !== 'admin') continue;
    ids.add(user.id);
    if (user.email) emails.add(user.email.toLowerCase());
  }
  return { ids, emails };
}

export async function listAdminClients(): Promise<AdminClient[]> {
  const admin = createAdminClient();
  const [profilesRes, subscriptionsRes, projectsRes, invoicesRes, adminIdentities] = await Promise.all([
    admin.from('profiles').select('*').order('created_at', { ascending: false }),
    admin.from('subscriptions').select('*'),
    admin.from('projects').select('*'),
    admin.from('invoices').select('*'),
    getAdminIdentitySet(),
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

  return ((profilesRes.data ?? []) as Profile[])
    .filter((profile) =>
      !adminIdentities.ids.has(profile.id) &&
      !(profile.contact_email && adminIdentities.emails.has(profile.contact_email.toLowerCase())),
    )
    .map((profile) => ({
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
  const [{ data, error }, adminIdentities] = await Promise.all([
    admin
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false }),
    getAdminIdentitySet(),
  ]);

  if (error) {
    console.error('[admin-hub] leads:', error);
    return [];
  }
  return ((data ?? []) as ContactLead[]).filter(
    (lead) => !adminIdentities.emails.has(lead.email.toLowerCase()),
  );
}

export async function listServiceRequests(): Promise<ServiceRequest[]> {
  const admin = createAdminClient();
  const [{ data, error }, adminIdentities] = await Promise.all([
    admin
      .from('service_requests')
      .select('*')
      .order('created_at', { ascending: false }),
    getAdminIdentitySet(),
  ]);

  if (error) {
    console.error('[admin-hub] service_requests:', error);
    return [];
  }
  return ((data ?? []) as ServiceRequest[]).filter(
    (request) =>
      !(request.profile_id && adminIdentities.ids.has(request.profile_id)) &&
      !adminIdentities.emails.has(request.email.toLowerCase()),
  );
}

export async function listAdminSearchItems(): Promise<AdminSearchItem[]> {
  const [clients, leads, requests] = await Promise.all([
    listAdminClients(),
    listContactLeads(),
    listServiceRequests(),
  ]);

  const items: AdminSearchItem[] = [];
  for (const { profile, projects, invoices } of clients) {
    const clientName = profileDisplayName(profile);
    items.push({
      id: `client-${profile.id}`,
      title: clientName,
      subtitle: [profile.company_name, profile.contact_email].filter(Boolean).join(' · ') || 'Cliente',
      href: `/clients/${profile.id}`,
      type: 'cliente',
    });

    for (const project of projects) {
      items.push({
        id: `project-${project.id}`,
        title: project.name,
        subtitle: `${clientName} · ${project.status}`,
        href: `/projects/${project.id}`,
        type: 'proyecto',
      });
    }

    for (const invoice of invoices) {
      items.push({
        id: `invoice-${invoice.id}`,
        title: invoice.number,
        subtitle: `${clientName} · ${invoice.concept}`,
        href: `/billing?client=${profile.id}`,
        type: 'factura',
      });
    }
  }

  for (const lead of leads) {
    items.push({
      id: `lead-${lead.id}`,
      title: lead.name,
      subtitle: [lead.company, lead.email].filter(Boolean).join(' · ') || 'Lead',
      href: '/leads',
      type: 'lead',
    });
  }

  for (const request of requests) {
    items.push({
      id: `request-${request.id}`,
      title: request.client_name ?? request.email,
      subtitle: `${request.type === 'quote' ? 'Presupuesto' : 'Suscripción'} · ${request.unit}`,
      href: '/requests',
      type: 'solicitud',
    });
  }

  return items;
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
