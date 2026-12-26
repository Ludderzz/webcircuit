// Server only. Prices saved in admin override the defaults in content.ts.
import { createClient } from '@supabase/supabase-js';
import { careItems, carePrice, plans } from './content';

export const db = () => createClient(
  process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY!,
  { auth: { persistSession: false } },
);

export type Price = { name: string; price: string; sale?: string; items: string[] };

export async function getPrices(): Promise<Price[]> {
  const defaults = [...plans, { name: 'Care plan', price: carePrice, items: careItems }]
    .map(({ name, price, items }) => ({ name, price, items }));
  try {
    const { data } = await db().from('site_settings').select('value').eq('id', 'prices').maybeSingle();
    const saved = (data?.value ?? []) as Price[];
    return defaults.map((d) => saved.find((s) => s.name === d.name) ?? d);
  } catch {
    return defaults;
  }
}
