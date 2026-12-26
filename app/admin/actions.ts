'use server';
import { createClient } from '@supabase/supabase-js';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { COOKIE, isAdminEmail, requireAdmin } from '@/lib/admin';
import { capture } from '@/lib/screenshot';
import { db, getPrices } from '@/lib/settings';

const text = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const done = (message: string, tab = 'jobs'): never => {
  revalidatePath('/', 'layout');
  redirect(`/admin?tab=${tab}&msg=${encodeURIComponent(message)}`);
};

export async function login(f: FormData) {
  const auth = createClient(
    process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false } },
  ).auth;
  const { data } = await auth.signInWithPassword({ email: text(f, 'email'), password: String(f.get('password')) });
  if (!data.session || !isAdminEmail(data.user?.email)) redirect('/admin/login?failed=1');
  (await cookies()).set(COOKIE, data.session.access_token, {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: 3600,
  });
  redirect('/admin');
}

export async function logout() {
  (await cookies()).delete(COOKIE);
  redirect('/admin/login');
}

export async function savePrices(f: FormData) {
  await requireAdmin();
  const value = (await getPrices()).map((p, i) => ({
    name: p.name,
    price: text(f, `price${i}`),
    sale: text(f, `sale${i}`),
    items: text(f, `items${i}`).split('\n').map((s) => s.trim()).filter(Boolean),
  }));
  const { error } = await db().from('site_settings').upsert({ id: 'prices', value });
  done(error ? `Not saved: ${error.message}` : 'Prices saved', 'prices');
}

async function upload(file: FormDataEntryValue | null) {
  if (!(file instanceof File) || !file.size) return undefined;
  const ext = ({ 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' } as Record<string, string>)[file.type];
  if (!ext || file.size > 1_900_000) done('Images must be PNG, JPG or WebP and under 1.9 MB');
  const bucket = db().storage.from('site-assets');
  const path = `${crypto.randomUUID()}.${ext}`;
  const { error } = await bucket.upload(path, file, { contentType: file.type });
  if (error) done(`Upload failed: ${error.message}`);
  return bucket.getPublicUrl(path).data.publicUrl;
}

export async function saveJob(f: FormData) {
  const userId = await requireAdmin();
  const id = text(f, 'id');
  const logo_url = await upload(f.get('logo'));
  let screenshot_url = await upload(f.get('screenshot'));
  let problem = '';
  const site = text(f, 'website_url');
  if (f.get('snap') && site && !screenshot_url) {
    try {
      screenshot_url = await capture(site, Number(f.get('wait')) || 3);
    } catch (e) {
      problem = e instanceof Error ? e.message : 'unknown error';
    }
  }
  const row = {
    business_name: text(f, 'business_name') || null,
    website_url: text(f, 'website_url') || null, // empty hides it from the site
    ...(logo_url && { logo_url }),
    ...(screenshot_url && { screenshot_url }),
  };
  const { error } = id
    ? await db().from('jobs').update(row).eq('id', id)
    : await db().from('jobs').insert({ ...row, user_id: userId, title: row.business_name ?? 'Website' });
  done(error ? `Not saved: ${error.message}` : problem ? `Job saved, but no screenshot: ${problem}` : 'Job saved');
}

export async function saveAndSnap(f: FormData) {
  await requireAdmin();
  f.set('snap', '1');
  await saveJob(f);
}

export async function deleteJob(f: FormData) {
  await requireAdmin();
  if (f.get('confirm') !== 'on') done('Tick the box to confirm');
  const { error } = await db().from('jobs').delete().eq('id', text(f, 'id'));
  done(error ? `Not deleted: ${error.message}` : 'Job deleted');
}
