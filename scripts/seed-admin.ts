/**
 * Bootstrap the Aios admin user.
 *
 *   pnpm tsx scripts/seed-admin.ts
 *
 * Requires SUPABASE_SERVICE_ROLE_KEY + NEXT_PUBLIC_SUPABASE_URL in .env.local.
 * Re-running is idempotent: if the user already exists we just bump their
 * metadata to ensure role=admin, without touching their password.
 */

import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';
import { resolve } from 'node:path';

config({ path: resolve(process.cwd(), '.env.local') });

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? 'forexdarwin01@gmail.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? 'Aios.Hub#2026!7xK9pRvQ';
const ADMIN_NAME = process.env.ADMIN_NAME ?? 'Admin Aios';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !serviceKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function main() {
  const { data: list, error: listErr } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
  if (listErr) {
    console.error('listUsers failed:', listErr.message);
    process.exit(1);
  }

  const existing = list.users.find((u) => u.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase());

  if (existing) {
    const { error } = await supabase.auth.admin.updateUserById(existing.id, {
      user_metadata: { ...existing.user_metadata, role: 'admin', name: ADMIN_NAME },
      email_confirm: true,
    });
    if (error) {
      console.error('updateUserById failed:', error.message);
      process.exit(1);
    }
    console.log(`✓ Existing user promoted to admin: ${ADMIN_EMAIL}`);
    console.log('  (Password unchanged — use existing one or reset via Supabase dashboard.)');
    return;
  }

  const { data: created, error: createErr } = await supabase.auth.admin.createUser({
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    email_confirm: true,
    user_metadata: { role: 'admin', name: ADMIN_NAME },
  });
  if (createErr || !created.user) {
    console.error('createUser failed:', createErr?.message ?? 'unknown error');
    process.exit(1);
  }

  console.log('✓ Admin user created');
  console.log(`  Email:    ${ADMIN_EMAIL}`);
  console.log(`  Password: ${ADMIN_PASSWORD}`);
  console.log('  Role:     admin');
  console.log('  Login:    https://hub.aioshq.cloud/login');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
