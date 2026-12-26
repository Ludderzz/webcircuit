import PageShell from '@/components/PageShell';
import Showcase from '@/components/Showcase';

export const revalidate = 300;
export const metadata = { title: 'Our work', description: 'Websites webCircuitUK has designed and built for businesses.' };

export default function Page() {
  return <PageShell kind="work" tag="portfolio" title="Sites we’ve switched on" intro="Real websites for real businesses."><Showcase /></PageShell>;
}
