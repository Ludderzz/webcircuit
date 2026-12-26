import Fund from '@/components/Fund';
import PageShell from '@/components/PageShell';

export const metadata = { title: 'Pay it forward', description: 'Our fund for small back-to-work costs in Clevedon and Bristol. Applications are closed for now.' };

export default function Page() {
  return (
    <PageShell kind="fund" tag="pay-it-forward" title="Pay it forward" intro="Every website we look after helps us give something back.">
      <Fund />
    </PageShell>
  );
}
