import type { Project } from '@/lib/showcase';

export default function ProjectCard({ p }: { p: Project }) {
  const host = p.website_url.replace(/^https?:\/\/(www\.)?|\/$/g, '');
  return (
    <a className="card" href={p.website_url} target="_blank" rel="noopener noreferrer">
      <span className="window">
        <span className="bar">{host}</span>
        {p.screenshot_url
          ? <img className="shot" src={p.screenshot_url} alt="" loading="lazy" />
          : <span className="shot" />}
      </span>
      <span className="meta">
        {p.logo_url && <img src={p.logo_url} alt="" loading="lazy" />}
        <strong>{p.business_name ?? host}</strong>
      </span>
    </a>
  );
}
