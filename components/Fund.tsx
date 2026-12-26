import Link from 'next/link';
import Donate from './Donate';

export default function Fund() {
  return (
    <section id="community" className="fund">
      <div>
        <p className="status">Applications are closed for now</p>
        <h2>Pay it forward</h2>
        <p>A share of our monthly hosting and SEO retainers will go into a separate pot, to help people in Clevedon and Bristol with small, urgent costs that stand between them and work.</p>
        <p>That could be work boots or a uniform, a DBS check, a bus pass or an emergency phone top-up, usually £30 to £100.</p>
        <p>There’s no interest and no debt. If you’re back on your feet later and want to put something in, it helps the next person.</p>
        <p className="pledge"><strong>It’s not only for people who get in touch.</strong> We’ll also help people in need while we’re out and about, and we’ll share proof as we go, only with their permission.</p>
        <h3>How it will work</h3>
        <ul>
          <li>We pay the bus company, shop or phone provider directly, not cash.</li>
          <li>It depends on what’s in the pot. When it’s empty, it pauses until more comes in.</li>
          <li>We’ll ask for some checks to keep everyone safe.</li>
          <li>Anyone who abuses the fund will be banned.</li>
          <li>You need to be 18 or over, and help isn’t guaranteed.</li>
        </ul>
        <Donate />
      </div>
      <form aria-label="Application form, currently closed">
        <fieldset disabled>
          <legend>Apply for help (not open yet)</legend>
          <label>Your name<input autoComplete="name" /></label>
          <label>Phone or email<input /></label>
          <label>Town<select><option>Clevedon</option><option>Bristol</option></select></label>
          <label>Tell us about you<textarea rows={4} placeholder="Only share what you’re comfortable with" /></label>
          <label>What do you need?<textarea rows={3} /></label>
          <label>Roughly how much?<input type="number" min={30} max={100} /></label>
          <button type="button" className="btn">Applications closed</button>
        </fieldset>
      </form>
    </section>
  );
}

export function FundBadge() {
  return <Link href="/pay-it-forward" className="badge">A share of our retainers will fund local back-to-work help</Link>;
}
