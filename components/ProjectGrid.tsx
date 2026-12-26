'use client';
import { useState } from 'react';
import type { Project } from '@/lib/showcase';
import ProjectCard from './ProjectCard';

const STEP = 6; // how many show at first, and how many each click adds

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [count, setCount] = useState(STEP);
  return (
    <>
      <div className="grid">
        {projects.slice(0, count).map((p, i) => <ProjectCard key={`${p.website_url}-${i}`} p={p} />)}
      </div>
      {count < projects.length && (
        <button type="button" className="btn more" onClick={() => setCount(count + STEP)}>View more</button>
      )}
    </>
  );
}
