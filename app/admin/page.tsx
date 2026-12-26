import Link from 'next/link';
import { requireAdmin } from '@/lib/admin';
import { db, getPrices } from '@/lib/settings';
import { deleteJob, logout, savePrices } from './actions';
import JobForm from './JobForm';
import './admin.css';

export const dynamic = 'force-dynamic';
export const maxDuration = 60; // screenshots can be slow
export const metadata = { title: 'Admin', robots: { index: false } };

export default async function Admin({ searchParams }: { searchParams: Promise<{ msg?: string; tab?: string }> }) {
  await requireAdmin();
  const { msg, tab = 'prices' } = await searchParams;
  const prices = await getPrices();
  const { data: jobs, error } = await db().from('jobs')
    .select('id, title, business_name, website_url, logo_url, screenshot_url')
    .order('created_at', { ascending: false });

  return (
    <article className="admin">
      <div className="top">
        <h1>Dashboard</h1>
        <form action={logout}><button className="btn">Log out</button></form>
      </div>
      <nav className="tabs" aria-label="Admin sections">
        {[['prices', 'Prices'], ['jobs', 'Jobs'], ['add', 'Add job']].map(([id, label]) => (
          <Link key={id} href={`/admin?tab=${id}`} aria-current={tab === id ? 'page' : undefined}>{label}</Link>
        ))}
      </nav>
      {msg && <p role="status">{msg}</p>}

      {tab === 'prices' && (
      <form action={savePrices} className="prices">
        {prices.map((p, i) => (
          <fieldset key={p.name}>
            <legend>{p.name}</legend>
            <label>Price<input name={`price${i}`} defaultValue={p.price} placeholder="£250" /></label>
            <label>Sale price, leave empty for no sale<input name={`sale${i}`} defaultValue={p.sale ?? ''} placeholder="£200" /></label>
            <label>What’s included, one per line<textarea name={`items${i}`} rows={6} defaultValue={p.items.join('\n')} /></label>
          </fieldset>
        ))}
        <button className="btn">Save prices</button>
      </form>
      )}
      {tab === 'add' && <JobForm />}
      {tab === 'jobs' && (
        <>
      {error && <p role="alert">{error.message}</p>}
      {jobs?.map((j) => (
        <details key={j.id}>
          <summary>{j.business_name ?? j.title}</summary>
          <JobForm job={j} />
          <form action={deleteJob} className="danger">
            <input type="hidden" name="id" value={j.id} />
            <label><input type="checkbox" name="confirm" required /> Delete this whole job record for good</label>
            <button className="btn">Delete</button>
          </form>
        </details>
      ))}
        </>
      )}
    </article>
  );
}
