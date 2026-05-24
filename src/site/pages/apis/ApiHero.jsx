/* global React */

export function ApiHero() {
  return (
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow">APIs</span>
        <h1>Stellar data APIs for developers.</h1>
        <p className="lead">
          Skip the indexing, skip the XDR decoding, skip the infrastructure. Obsrvr delivers structured Stellar and Soroban data through REST APIs that work the way developers expect.
        </p>
        <div className="hero-cta">
          <a href="/contact" className="btn btn-primary">Request access</a>
          <a href="https://docs.withobsrvr.com/docs/lake/api/overview" className="btn btn-secondary">View API reference</a>
        </div>
      </div>
    </section>
  );
}

