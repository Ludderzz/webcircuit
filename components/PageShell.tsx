import type { ReactNode } from 'react';
import './pages.css';

type Props = { kind: string; tag: string; title: string; intro: string; children?: ReactNode };

export default function PageShell({ kind, tag, title, intro, children }: Props) {
  return (
    <div className={`page page-${kind}`}>
      <div className="page-hero">
        <span className="tag">&lt;{tag} /&gt;</span>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
      {children}
    </div>
  );
}
