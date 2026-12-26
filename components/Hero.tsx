import { getProjects } from '@/lib/showcase';

const traces = ['M0 120H180L240 180V330', 'M1200 90H1010L950 150V300H880', 'M0 520H120L190 450H300', 'M1200 500H1060L990 570H860', 'M420 0V60L480 120', 'M780 0V80L720 140'];

export default async function Hero({ href }: { href: string }) {
  const shots = (await getProjects()).filter((p) => p.screenshot_url).slice(0, 3);
  return (
    <div className="hero">
      <svg className="traces" viewBox="0 0 1200 650" preserveAspectRatio="xMidYMid slice" aria-hidden>
        {traces.map((d, i) => (
          <g key={d}><path d={d} /><path className="pulse" d={d} pathLength={100} style={{ animationDelay: `${i * -0.7}s` }} /></g>
        ))}
      </svg>
      <a className="announce" href="#community"><span aria-hidden />Your new website can help a neighbour get back to work</a>
      <h1>Your business, switched on.</h1>
      <p>Websites designed and built in Clevedon, from £250. See a free demo before you decide.</p>
      <div className="actions">
        <a className="btn" href={href} target="_blank" rel="noopener noreferrer">Get your free demo</a>
        <a className="btn ghost" href="#pricing">See pricing</a>
      </div>
      <div className="deck" aria-hidden>
        {[0, 1, 2].map((i) => (
          <div key={i} className={`screen s${i}`}>
            <span className="dots">● ● ●</span>
            {shots[i]
              ? <img src={shots[i].screenshot_url!} alt="" />
              : <div className="mock"><b /><i /><i /><em /><span /><span /><span /></div>}
          </div>
        ))}
      </div>
    </div>
  );
}
