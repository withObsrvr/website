/* global React */

export function PricingHero() {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="pricing-intro">
          <span className="eyebrow" style={{marginBottom: '20px', display: 'inline-block'}}>Pricing</span>
          <h1>Pick a plan. Get Stellar data. Don't think about infrastructure.</h1>
          <p className="lead" style={{textAlign: 'center'}}>
            Same API surface on every tier. Start small, upgrade when your scale demands it, and bring us in when you want Obsrvr to operate the data layer for you.
          </p>
        </div>
      </div>
    </section>
  );
}

