import { careConfirmed, plans, pricesConfirmed } from '@/lib/content';
import { getPrices } from '@/lib/settings';
import './pricing.css';

export default async function Pricing({ href }: { href: string }) {
  const prices = await getPrices();
  return (
    <section id="pricing">
      <h2>Pricing</h2>
      <p className="lead">One-off build prices to start from. Your written quote confirms the total before any work begins.</p>
      {!pricesConfirmed && <p className="note">Example prices, still to be confirmed.</p>}
      <div className="plans">
        {prices.map((p) => {
          const plan = plans.find((x) => x.name === p.name);
          return (
            <div key={p.name} className={plan?.featured ? 'plan featured' : 'plan'}>
              <h3>{p.name} {p.price && p.sale && <span className="sale">Sale</span>}</h3>
              <p className="price">
                {p.price ? (
                  <>
                    <small>{plan ? 'from ' : ''}</small>
                    {p.sale ? <><s>{p.price}</s> <ins>{p.sale}</ins></> : p.price}
                    {!plan && <small> a month</small>}
                  </>
                ) : <small>Monthly, ask for the price</small>}
              </p>
              <p>{plan ? plan.for : 'Looks after your site once it’s live. A share of the fee will go to our pay-it-forward fund.'}</p>
              {!plan && !careConfirmed && <p className="note">Details to be confirmed.</p>}
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <a className="btn" href={href} target="_blank" rel="noopener noreferrer">Ask about {p.name}</a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
