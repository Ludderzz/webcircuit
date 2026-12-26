// Server only: this uses the secret key, so never import it from a 'use client' file.
import { createClient } from '@supabase/supabase-js';

export type Project = {
  business_name: string | null;
  website_url: string;
  logo_url: string | null;
  screenshot_url: string | null;
};

// Prints the reason in the terminal running the site (or in your host's logs).
const report = (message: string) => { console.warn(`[showcase] ${message}`); return []; };

const isPublicKey = (key: string) => {
  if (key.startsWith('sb_publishable_')) return true;
  try { return JSON.parse(atob(key.split('.')[1])).role === 'anon'; } catch { return false; }
};

// "example.co.uk" becomes "https://example.co.uk"
const withScheme = (url: string) => (/^https?:\/\//i.test(url) ? url : `https://${url}`);

export async function getProjects(): Promise<Project[]> {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!url) return report('No SUPABASE_URL found. Check .env.local, then restart.');
  if (!key) return report('No SUPABASE_SERVICE_ROLE_KEY found. The anon key will not work here.');
  if (isPublicKey(key)) return report('That is the public key. Use the secret or service_role key.');

  const { data, error } = await createClient(url, key)
    .from('jobs')
    .select('business_name, website_url, logo_url, screenshot_url') // only these leave the server
    .order('created_at', { ascending: false });
  if (error) return report(`Supabase said: ${error.message}`);

  const projects = data
    .filter((p) => p.website_url?.trim())
    .map((p) => ({ ...p, website_url: withScheme(p.website_url.trim()) }));
  if (!projects.length) report(`Connected. ${data.length} jobs returned, none with a website_url.`);
  return projects;
}
