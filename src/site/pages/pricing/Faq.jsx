/* global React */

export function Faq() {
  const items = [
    { q: "Will my bill spike unexpectedly?", a: "Builder, Data Access, Managed, and BYOC have fixed monthly commitments. Launch is the usage-based plan, which is why it is best for prototyping and exploration." },
    { q: "Will I get throttled without warning?", a: "No. Fair-use limits exist to catch runaway loops and abnormal traffic patterns, not normal growth. If your usage consistently exceeds your tier, we'll talk to you first." },
    { q: "Do I have to re-integrate when I upgrade?", a: "No. The API surface is the same across tiers. Launch → Builder → Data Access → Managed is the normal path, and your code does not change." },
    { q: "What's the difference between Builder and Data Access?", a: "Builder is for apps using RPC, Horizon, and Lake REST at real volume. Data Access adds full DuckLake SQL access, more included requests, business-hours support, and a 99% availability target." },
    { q: "What's the difference between Data Access and Managed?", a: "Data Access gives you decoded Stellar data to query yourself. Managed adds scoped custom processor development and operations when you want Obsrvr to build and run the data product for you." },
    { q: "Is the open source version really free?", a: "Yes. nebu and flowctl are MIT-licensed and remain free to self-host. You pay Obsrvr when you want us to run the platform or build processors for you." },
    { q: "Do you offer annual pricing?", a: "Annual commitments get about 15% off on Data Access and Managed tiers. Contact sales for details." },
  ];
  return (
    <section className="pricing-faq">
      <div className="container">
        <div style={{maxWidth: '680px'}}>
          <span className="eyebrow">Will this get annoying?</span>
          <h2 className="h2" style={{marginTop: '16px'}}>The practical worries, answered.</h2>
        </div>
        <div className="faq-grid">
          <p className="lead">Pricing should tell you what you get, when you need to upgrade, and whether your team will get surprised later.</p>
          <div>
            {items.map((it, i) => (
              <div className="faq-item" key={i}>
                <h4>{it.q}</h4>
                <p>{it.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

