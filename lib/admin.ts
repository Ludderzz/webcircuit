// Server only. Every admin page and action must call requireAdmin().
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { db } from './settings';

export const COOKIE = 'admin_token';

export const isAdminEmail = (email?: string) =>
  !!email && email.toLowerCase() === process.env.ADMIN_EMAIL?.toLowerCase();

export async function requireAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (token) {
    const { data } = await db().auth.getUser(token);
    if (data.user && isAdminEmail(data.user.email)) return data.user.id;
  }
  redirect('/admin/login');
}
