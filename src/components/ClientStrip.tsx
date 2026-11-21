const clients = [
  { name: "Synergylabs", detail: "Imagine.bo · AI app builder" },
  { name: "Krinos AI", detail: "Dental diagnostics platform" },
  { name: "Mythyaverse", detail: "ECG prediction system" },
  { name: "Sharda University", detail: "Fake-review detection" },
];

export default function ClientStrip() {
  const loop = [...clients, ...clients, ...clients];
  return (
    <section className="wrap section-gap" aria-labelledby="clients-heading">
      <div className="panel reveal">
        <div className="split-head">
          <p className="dot-label">Who we work with</p>
          <h2>From AI startups and healthcare platforms to university research teams — we build for people who need software that does real work.</h2>
        </div>
        <p className="clients-caption" id="clients-heading">Clients we’ve built for</p>
        <div className="marquee client-marquee">
          <ul className="marquee-track">
            {loop.map((c, i) => (
              <li key={i} aria-hidden={i >= clients.length ? true : undefined}>
                <span className="client-name"><strong>{c.name}</strong><small>{c.detail}</small></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
