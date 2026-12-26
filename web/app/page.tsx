import { Activity, AlertTriangle, ArrowUpRight, Bell, ShieldCheck, Siren } from "lucide-react";

const categories = [
  { label: "Ransomware", count: "—" },
  { label: "Phishing & fraud", count: "—" },
  { label: "Critical infrastructure", count: "—" },
  { label: "Vulnerabilities", count: "—" },
  { label: "AI-enabled threats", count: "—" },
  { label: "Quebec watch", count: "—" }
];

export default function Home() {
  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><ShieldCheck size={22} /></span><span>CYBERWATCH <b>CANADA</b></span></a>
        <nav><a href="#feed">Threat feed</a><a href="#coverage">Coverage</a><a href="#about">About</a></nav>
        <span className="status"><i /> PUBLIC MONITOR</span>
      </header>

      <section className="hero">
        <div className="eyebrow"><span /> CANADIAN CYBER THREAT INTELLIGENCE</div>
        <h1>See the threat.<br /><em>Understand the risk.</em></h1>
        <p className="intro">A clear view of publicly reported cyber incidents, vulnerabilities, and security advisories affecting Canada.</p>
        <div className="hero-actions"><a className="primary" href="#feed">Explore threat feed <ArrowUpRight size={17} /></a><a className="secondary" href="#about">How verification works</a></div>
        <div className="hero-note"><Activity size={15} /> Public-source monitoring · Evidence-led reporting · Canadian focus</div>
      </section>

      <section className="metrics" aria-label="Threat feed status">
        <div><span className="metric-label">TRACKING STATUS</span><strong>Preparing launch</strong><small>Live sources not connected</small></div>
        <div><span className="metric-label">CONFIRMED INCIDENTS</span><strong>—</strong><small>No live data loaded</small></div>
        <div><span className="metric-label">LAST SOURCE CHECK</span><strong>Not started</strong><small>Will appear when feeds are connected</small></div>
      </section>

      <section id="coverage" className="section">
        <div className="section-heading"><div><div className="eyebrow">WHAT WE MONITOR</div><h2>One national picture.</h2></div><p>Coverage areas for the public threat feed. Counts will populate from verified source records.</p></div>
        <div className="category-grid">{categories.map((item) => <article className="category" key={item.label}><span>{item.label}</span><strong>{item.count}</strong><ArrowUpRight size={16} /></article>)}</div>
      </section>

      <section id="feed" className="feed-section">
        <div className="section-heading"><div><div className="eyebrow">LATEST REPORTS</div><h2>Threat intelligence feed</h2></div><span className="demo-label"><AlertTriangle size={14} /> AWAITING LIVE SOURCES</span></div>
        <div className="empty-feed"><div className="empty-icon"><Siren size={24} /></div><h3>The live feed is not connected yet.</h3><p>Incident cards will appear here after trusted Canadian and international public sources are integrated. We will not invent incidents or present sample data as real events.</p></div>
      </section>

      <section id="about" className="about">
        <div><div className="eyebrow">TRUST BY DESIGN</div><h2>Signal over noise.</h2></div>
        <p>Every report should show its source, publication time, affected region or sector, and verification level. Official advisories, confirmed incidents, vulnerability disclosures, and unverified claims will be clearly distinguished.</p>
        <div className="principles"><span><ShieldCheck size={16} /> Source-linked reporting</span><span><Bell size={16} /> Transparent timestamps</span><span><AlertTriangle size={16} /> Clear confidence labels</span></div>
      </section>
      <footer><a className="brand" href="#"><span className="brand-mark"><ShieldCheck size={18} /></span><span>CYBERWATCH <b>CANADA</b></span></a><span>Independent public-source awareness project · Canada</span></footer>
    </main>
  );
}
