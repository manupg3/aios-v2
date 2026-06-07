import { createAdminClient } from '@/lib/supabase/admin';
import { createClient } from '@/lib/supabase/server';
import { isAdminUser } from '@/lib/auth/admin';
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
  client_need: string | null;
  client_context: string | null;
  quote_file_url: string | null;
  quote_file_name: string | null;
  admin_message: string | null;
  meeting_url: string | null;
  meeting_scheduled_at: string | null;
  last_admin_action_at: string | null;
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
  if (status === 'won') {
    const fulfilled = await fulfillServiceRequest(admin, id);
    if (!fulfilled.ok) return fulfilled;
  }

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

export async function updateServiceRequestFollowUp(
  id: string,
  input: {
    quoteFileUrl?: string | null;
    quoteFileName?: string | null;
    adminMessage?: string | null;
    meetingUrl?: string | null;
    meetingScheduledAt?: string | null;
  },
) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!isAdminUser(user)) return { ok: false as const, error: 'No autorizado' };

  const patch = {
    quote_file_url: input.quoteFileUrl ?? null,
    quote_file_name: input.quoteFileName ?? null,
    admin_message: input.adminMessage ?? null,
    meeting_url: input.meetingUrl ?? null,
    meeting_scheduled_at: input.meetingScheduledAt || null,
    last_admin_action_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const admin = createAdminClient();
  const { error } = await admin
    .from('service_requests')
    .update(patch as unknown as never)
    .eq('id', id);
  if (error) {
    console.error('[admin-hub] updateServiceRequestFollowUp:', error);
    if (isMissingWorkflowMigrationError(error)) {
      return {
        ok: false as const,
        error: 'Falta aplicar la migración 0008 en Supabase para guardar seguimiento de solicitudes.',
      };
    }
    return { ok: false as const, error: `No pudimos guardar el seguimiento: ${error.message}` };
  }
  return { ok: true as const };
}

function isMissingWorkflowMigrationError(error: { code?: string; message: string }) {
  const message = error.message.toLowerCase();
  return (
    error.code === '42703' ||
    error.code === 'PGRST204' ||
    message.includes('schema cache') ||
    message.includes('column') ||
    message.includes('quote_file_url') ||
    message.includes('admin_message') ||
    message.includes('meeting_url')
  );
}

async function fulfillServiceRequest(admin: ReturnType<typeof createAdminClient>, id: string) {
  const { data, error } = await admin
    .from('service_requests')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    console.error('[admin-hub] fulfill request lookup:', error);
    return { ok: false as const, error: 'No pudimos leer la solicitud.' };
  }
  if (!data) return { ok: false as const, error: 'Solicitud no encontrada.' };

  const request = data as ServiceRequest;
  if (request.status === 'won') return { ok: true as const };
  if (!request.profile_id) {
    return {
      ok: false as const,
      error: 'La solicitud no tiene perfil App asociado. Creá o vinculá el cliente antes de ganarla.',
    };
  }

  if (request.type === 'subscribe') {
    const { data: existing, error: existingError } = await admin
      .from('subscriptions')
      .select('id')
      .eq('profile_id', request.profile_id)
      .eq('unit', request.unit)
      .eq('status', 'active')
      .limit(1);
    if (existingError) {
      console.error('[admin-hub] fulfill subscription lookup:', existingError);
      return { ok: false as const, error: 'No pudimos revisar suscripciones existentes.' };
    }
    if (!existing || existing.length === 0) {
      const { error: insertError } = await admin
        .from('subscriptions')
        .insert({
          profile_id: request.profile_id,
          unit: request.unit,
          status: 'active',
        } as unknown as never);
      if (insertError) {
        console.error('[admin-hub] fulfill subscription insert:', insertError);
        return { ok: false as const, error: 'No pudimos crear la suscripción en App.' };
      }
    }
    return { ok: true as const };
  }

  const { data: existing, error: existingError } = await admin
    .from('projects')
    .select('id')
    .eq('profile_id', request.profile_id)
    .eq('unit', request.unit)
    .neq('status', 'shipped')
    .limit(1);
  if (existingError) {
    console.error('[admin-hub] fulfill project lookup:', existingError);
    return { ok: false as const, error: 'No pudimos revisar proyectos existentes.' };
  }
  if (!existing || existing.length === 0) {
    const { error: insertError } = await admin
      .from('projects')
      .insert({
        profile_id: request.profile_id,
        name: serviceRequestProjectName(request),
        unit: request.unit,
        status: 'discovery',
        health: 'on_track',
        progress: 0,
        description: [request.client_need, request.client_context].filter(Boolean).join('\n\n') || request.notes,
        spent: 0,
      } as unknown as never);
    if (insertError) {
      console.error('[admin-hub] fulfill project insert:', insertError);
      return { ok: false as const, error: 'No pudimos crear el proyecto en App.' };
    }
  }
  return { ok: true as const };
}

function serviceRequestProjectName(request: ServiceRequest) {
  const base = request.unit
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
  return `${base} · ${request.client_name ?? request.company ?? request.email}`;
}

export async function deleteAdminClient(id: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!isAdminUser(user)) {
    return { ok: false as const, error: 'No autorizado' };
  }

  const admin = createAdminClient();
  const { data: profile, error: profileError } = await admin
    .from('profiles')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (profileError) {
    console.error('[admin-hub] delete profile lookup:', profileError);
    return { ok: false as const, error: 'No pudimos buscar el cliente.' };
  }
  if (!profile) {
    return { ok: false as const, error: 'Cliente no encontrado.' };
  }

  const identities = await getAdminIdentitySet();
  const typedProfile = profile as Profile;
  const contactEmail = typedProfile.contact_email?.toLowerCase() ?? null;
  if (identities.ids.has(id) || (contactEmail && identities.emails.has(contactEmail))) {
    return { ok: false as const, error: 'No se puede borrar un usuario admin desde clientes.' };
  }

  const authUser = await findAuthUserByIdOrEmail(id, contactEmail);
  const emails = new Set<string>();
  if (contactEmail) emails.add(contactEmail);
  if (authUser?.email) emails.add(authUser.email.toLowerCase());

  const cleanupErrors: string[] = [];
  const run = async (label: string, action: () => PromiseLike<{ error: { message: string } | null }>) => {
    const { error } = await action();
    if (error) {
      console.error(`[admin-hub] delete ${label}:`, error);
      cleanupErrors.push(label);
    }
  };

  await run('service_requests profile', () => admin.from('service_requests').delete().eq('profile_id', id));
  await run('bookings profile', () => admin.from('bookings').delete().eq('profile_id', id));
  await run('client_logins user', () => admin.from('client_logins').delete().eq('user_id', id));

  for (const email of emails) {
    await run('service_requests email', () => admin.from('service_requests').delete().eq('email', email));
    await run('bookings email', () => admin.from('bookings').delete().eq('client_email', email));
    await run('client_logins email', () => admin.from('client_logins').delete().eq('email', email));
    await run('leads email', () => admin.from('leads').delete().eq('email', email));
  }

  if (authUser?.id) {
    const { error } = await admin.auth.admin.deleteUser(authUser.id);
    if (error) {
      console.error('[admin-hub] delete auth user:', error);
      return { ok: false as const, error: 'No pudimos borrar el usuario Auth del cliente.' };
    }
  } else {
    await run('profile', () => admin.from('profiles').delete().eq('id', id));
  }

  if (cleanupErrors.length > 0) {
    return {
      ok: false as const,
      error: `El usuario fue eliminado, pero falló limpiar: ${cleanupErrors.join(', ')}.`,
    };
  }

  return { ok: true as const };
}

async function findAuthUserByIdOrEmail(id: string, email: string | null) {
  const admin = createAdminClient();
  const { data, error } = await admin.auth.admin.listUsers({ page: 1, perPage: 1000 });
  if (error) {
    console.error('[admin-hub] auth lookup:', error);
    return null;
  }
  return data.users.find((user) =>
    user.id === id || (!!email && user.email?.toLowerCase() === email),
  ) ?? null;
}

export const ACCOUNT_STATUS_LABEL: Record<AccountStatus, string> = {
  active: 'Activo',
  lead: 'Lead',
  paused: 'Pausado',
  churned: 'Baja',
};
