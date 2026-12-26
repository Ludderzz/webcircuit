// Paste your payment link into NEXT_PUBLIC_DONATE_URL to switch donations on.
const url = process.env.NEXT_PUBLIC_DONATE_URL;

export default function Donate() {
  return (
    <div id="donate" className="donate">
      <h3>Add to the pot</h3>
      <p>Donations go only towards the small back-to-work costs described here. We pay the shop or provider directly.</p>
      <p><small>webCircuitUK is a business, not a registered charity, so Gift Aid can’t be claimed.</small></p>
      {url?.startsWith('https://')
        ? <a className="btn" href={url} target="_blank" rel="noopener noreferrer">Donate</a>
        : <button type="button" className="btn" disabled>Donations opening soon</button>}
    </div>
  );
}
