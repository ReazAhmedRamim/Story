// src/lib/auth/admin.ts
import { createClient } from '@/lib/supabase/server';

export async function requireAdminUser() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { ok: false as const, supabase, user: null };
  }

  const { data: adminRow } = await supabase
    .from('admin_users')
    .select('id, role')
    .eq('id', user.id)
    .maybeSingle();

  if (!adminRow) {
    return { ok: false as const, supabase, user };
  }

  return { ok: true as const, supabase, user };
}