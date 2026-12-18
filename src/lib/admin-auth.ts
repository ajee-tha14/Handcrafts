import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminSupabaseClient } from '@/lib/supabase/admin';

export async function requireAdminUser() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return {
      ok: false as const,
      response: NextResponse.json(
        {
          error:
            'Supabase is not configured in .env.local. Configure Supabase Auth and database before accessing Admin APIs.',
        },
        { status: 503 }
      ),
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      ok: false as const,
      response: NextResponse.json({ error: 'Authentication required.' }, { status: 401 }),
    };
  }

  const { data: adminRecord } = await supabase
    .from('admin_users')
    .select('id, role')
    .eq('user_id', user.id)
    .maybeSingle();

  if (!adminRecord) {
    return {
      ok: false as const,
      response: NextResponse.json(
        { error: 'Forbidden: administrator privileges required.' },
        { status: 403 }
      ),
    };
  }

  return {
    ok: true as const,
    user,
    adminRole: adminRecord.role,
    db: createAdminSupabaseClient() ?? supabase,
  };
}
