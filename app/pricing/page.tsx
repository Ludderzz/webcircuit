import PageShell from '@/components/PageShell';
import { Faq } from '@/components/Details';
import Pricing from '@/components/Pricing';

export const revalidate = 300;
export const metadata = { title: 'Website prices', description: 'Website build prices and our monthly care plan, with answers to common questions.' };

export default function Page() {
  return <PageShell kind="pricing" tag="pricing" title="Clear prices" intro="Know where you stand before you start."><Pricing href="https://www.facebook.com/webcircuituk/" /><Faq /></PageShell>;
}
