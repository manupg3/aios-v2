'use server';

import { revalidatePath } from 'next/cache';
import {
  createTeamMember,
  setTeamMemberActive,
  replaceAvailabilityRules,
  type AvailabilityRule,
} from '@/lib/db/bookings';

export async function addTeamMember(form: FormData) {
  const name = String(form.get('name') ?? '').trim();
  const email = String(form.get('email') ?? '').trim();
  const role = String(form.get('role') ?? '').trim();
  if (!name || !email) return { ok: false as const, error: 'Nombre y email son obligatorios' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false as const, error: 'Email inválido' };
  }
  const result = await createTeamMember({ name, email, role });
  if (result.ok) revalidatePath('/admin-hub/team');
  return result;
}

export async function toggleTeamMemberActive(id: string, active: boolean) {
  const result = await setTeamMemberActive(id, active);
  if (result.ok) revalidatePath('/admin-hub/team');
  return result;
}

export type RuleInput = Omit<AvailabilityRule, 'id' | 'team_member_id' | 'active'>;

export async function saveAvailabilityRules(
  teamMemberId: string,
  rules: RuleInput[],
) {
  const cleaned = rules
    .filter((r) => Number.isInteger(r.day_of_week) && r.day_of_week >= 0 && r.day_of_week <= 6)
    .filter((r) => r.start_time && r.end_time && r.start_time < r.end_time)
    .map((r) => ({
      day_of_week: r.day_of_week,
      start_time: r.start_time,
      end_time: r.end_time,
      slot_minutes: r.slot_minutes >= 15 ? r.slot_minutes : 60,
    }));
  const result = await replaceAvailabilityRules(teamMemberId, cleaned);
  if (result.ok) revalidatePath('/admin-hub/team');
  return result;
}
