/* global React */

export function Tiers() {
  return (
    <section className="section" style={{paddingTop: '80px'}}>
      <div className="container">
        <div className="tier-grid">
          <div className="tier">
            <h3>Launch</h3>
            <p className="sub">Query Stellar data today while you figure out what you need.</p>
            <div className="price">~$99<span className="per">base + metered usage</span></div>
            <ul>
              <li>Access to RPC, Horizon, and Lake APIs</li>
              <li>No commitment, no setup project</li>
              <li>Shared infrastructure</li>
              <li>Community support</li>
            </ul>
            <a href="/contact" className="btn btn-secondary">Start building</a>
          </div>

          <div className="tier featured">
            <span className="flag">Recommended</span>
            <h3>Builder</h3>
            <p className="sub">Your app is live. You need Stellar data reliably, at a predictable base price.</p>
            <div className="price">$499<span className="per">per month</span></div>
            <ul>
              <li><b>10M requests/month</b> included</li>
              <li>RPC, Horizon, and structured Lake queries</li>
              <li>Limited DuckLake SQL access</li>
              <li>Email support when something breaks</li>
              <li>No custom processors</li>
            </ul>
            <a href="/contact" className="btn btn-primary">Start building</a>
          </div>

          <div className="tier">
            <h3>Data Access</h3>
            <p className="sub">Full SQL access to decoded Stellar history. Query it your way.</p>
            <div className="price">$1,800<span className="per">per month</span></div>
            <ul>
              <li><b>50M requests/month</b> included</li>
              <li>Full DuckLake SQL for token balances, DEX activity, contract events, and payments</li>
              <li>Build your own processors</li>
              <li>Business-hours support</li>
              <li>99% availability target</li>
            </ul>
            <a href="/contact" className="btn btn-secondary">Contact sales</a>
          </div>

          <div className="tier">
            <h3>Managed</h3>
            <p className="sub">Tell us what your app needs. We build the data pipelines. You get an API, not a project.</p>
            <div className="price">$5,500<span className="per">per month</span></div>
            <ul>
              <li>We scope, build, and operate 2–3 custom data processors</li>
              <li>High-volume usage included</li>
              <li>Priority support</li>
              <li>99% availability target, SLA available by contract</li>
            </ul>
            <a href="/contact" className="btn btn-secondary">Contact sales</a>
          </div>

          <div className="tier">
            <h3>BYOC Managed</h3>
            <p className="sub">Everything in Managed, deployed inside your cloud account.</p>
            <div className="price">From $3,500<span className="per">per month + infra + setup</span></div>
            <ul>
              <li>Your cloud account, our operators</li>
              <li>Useful for data residency, security, or cloud-account requirements</li>
              <li>Priority support</li>
              <li>Availability target scoped by deployment</li>
              <li>One-time setup scoped per deployment</li>
            </ul>
            <a href="/contact" className="btn btn-secondary">Contact sales</a>
          </div>
        </div>
      </div>
    </section>
  );
}

