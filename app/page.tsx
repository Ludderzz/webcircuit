import Reviews from '@/components/Reviews';
import Founder from '@/components/Founder';
import Fund from '@/components/Fund';
import Hero from '@/components/Hero';
import Pricing from '@/components/Pricing';
import { Faq, Process, Services } from '@/components/Details';
import Showcase from '@/components/Showcase';

export const revalidate = 300;
const FB = 'https://www.facebook.com/webcircuituk/';
const offers = [
  ['Free demo', 'See your new site before you commit.'],
  ['Free hosting', 'We keep your website online at no extra charge.'],
  ['Free support', 'Talk to the people who built it.'],
  ['Changes included', 'A set number of edits, free.'],
];

export default function Home() {
  return (
    <>
      <Hero href={FB} />
      <Services />
      <Showcase />
      <Reviews />
      <Pricing href={FB} />
      <Process />
      <section id="why">
        <h2>What comes with it</h2>
        <dl className="offers">{offers.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>
      <Faq />
      <Founder />
      <Fund />
      <section id="start" className="start">
        <h2>Your business, plugged in</h2>
        <p>Send us a message and we’ll talk through your demo.</p>
        <a className="btn" href={FB} target="_blank" rel="noopener noreferrer">Message us on Facebook</a>
      </section>
    </>
  );
}
