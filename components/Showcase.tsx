import { getProjects } from '@/lib/showcase';
import ProjectGrid from './ProjectGrid';

export default async function Showcase() {
  const projects = await getProjects();
  return (
    <section id="work">
      <h2>Sites we’ve switched on</h2>
      {projects.length ? (
        <ProjectGrid projects={projects} />
      ) : <p>New work is on its way. Ask us for a free demo in the meantime.</p>}
    </section>
  );
}
