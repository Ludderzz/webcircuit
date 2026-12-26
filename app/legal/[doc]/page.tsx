import { notFound } from 'next/navigation';
import { policies } from '@/lib/policies';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(policies).map((doc) => ({ doc }));

export default async function Page({ params }: { params: Promise<{ doc: string }> }) {
  const policy = policies[(await params).doc];
  if (!policy) notFound();
  return (
    <article>
      <h1>{policy.title}</h1>
      {policy.parts.map(([h, t]) => <section key={h}><h3>{h}</h3><p>{t}</p></section>)}
    </article>
  );
}
