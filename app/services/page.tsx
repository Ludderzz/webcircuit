import PageShell from '@/components/PageShell';
import { Process, Services } from '@/components/Details';

export const metadata = { title: 'Web design services', description: 'Business websites, web apps, local search and redesigns from webCircuitUK in Clevedon.' };

export default function Page() {
  return <PageShell kind="services" tag="services" title="What we build" intro="Websites and web apps, designed and coded around your business."><Services /><Process /></PageShell>;
}
