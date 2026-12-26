import PageShell from '@/components/PageShell';
import Founder from '@/components/Founder';
import Reviews from '@/components/Reviews';

export const metadata = { title: 'About us', description: 'Meet the person behind webCircuitUK and read what clients say.' };

export default function Page() {
  return <PageShell kind="about" tag="about" title="The person behind the code" intro="Who you’ll be talking to, and what clients say."><Founder /><Reviews /></PageShell>;
}
