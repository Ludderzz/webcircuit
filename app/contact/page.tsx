import PageShell from '@/components/PageShell';
export const metadata = { title: 'Contact', description: 'Message webCircuitUK on Facebook for a free website demo.' };

export default function Page() {
  return (
    <PageShell kind="contact" tag="contact" title="Get your free demo" intro="Tell us your business name and what you do.">
      <section className="start">
        <p>Message us and we’ll talk it through.</p>
        <a className="btn" href="https://www.facebook.com/webcircuituk/" target="_blank" rel="noopener noreferrer">Message us on Facebook</a>
      </section>
    </PageShell>
  );
}
