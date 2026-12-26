import { faqs, services, steps } from '@/lib/content';

export function Services() {
  return (
    <section id="services">
      <h2>What we build</h2>
      <dl className="offers">{services.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
    </section>
  );
}

export function Process() {
  return (
    <section id="process">
      <h2>How it works</h2>
      <ol className="steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq">
      <h2>Common questions</h2>
      {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </section>
  );
}
