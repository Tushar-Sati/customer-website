import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase-server';

// Username → email mapping for simple login
const USERNAME_MAP: Record<string, string> = {
  'dinesh': 'admin@dineshelectronics.in',
  'admin':  'admin@dineshelectronics.in',
};

// Short password → actual Supabase password mapping
// (Supabase requires min 6 chars; user types "8080" which maps to the real stored password)
const PASSWORD_MAP: Record<string, string> = {
  '8080': '808080',
};

const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(4),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, password } = loginSchema.parse(body);

    // Resolve username to email (case-insensitive), or treat as raw email
    const resolvedEmail =
      USERNAME_MAP[username.toLowerCase()] ||
      (username.includes('@') ? username : null);

    if (!resolvedEmail) {
      return NextResponse.json({ error: 'Invalid username or password' }, { status: 401 });
    }

    // Resolve short password alias if applicable
    const resolvedPassword = PASSWORD_MAP[password] || password;

    const supabase = createSupabaseServerClient();

    // Authenticate with Supabase Auth using resolved email + password
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: resolvedEmail,
      password: resolvedPassword,
    });

    if (authError || !authData.user) {
      return NextResponse.json({ error: 'Invalid username or password' }, { status: 401 });
    }

    // Verify user is in admin_users table
    const { data: adminUser, error: dbError } = await supabase
      .from('admin_users')
      .select('*')
      .eq('id', authData.user.id)
      .single();

    if (dbError || !adminUser) {
      await supabase.auth.signOut();
      return NextResponse.json({ error: 'Access Denied: Not an authorized admin user' }, { status: 403 });
    }

    return NextResponse.json({ success: true, redirect: '/admin/dashboard' });
  } catch (error) {
    console.error("Login route error:", error);
    return NextResponse.json({ error: 'Bad Request' }, { status: 400 });
  }
}
