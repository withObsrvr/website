/* global React */

const { useState } = React;

const intentOptions = [
  "Data APIs",
  "Compliance",
  "Prism",
  "Managed infrastructure",
  "Something else",
];

function ContactApp() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    intent: intentOptions[0],
    message: "",
    website: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(payload.error || "Unable to send message.");
      }

      setStatus("success");
      setForm({
        name: "",
        email: "",
        company: "",
        intent: intentOptions[0],
        message: "",
        website: "",
      });
    } catch (err) {
      setStatus("idle");
      setError(err.message || "Unable to send message.");
    }
  };

  return (
    <div>
      <window.SharedNav active="contact" />
      <main>
        <section className="contact-hero">
          <div className="container contact-grid">
            <div className="contact-copy">
              <span className="eyebrow coral">Contact</span>
              <h1>Tell us what you need to see on Stellar.</h1>
              <p className="lead">
                Reach the Obsrvr team for API access, compliance workflows, Prism partnerships, or managed data infrastructure.
              </p>
              <div className="contact-routes" aria-label="Common contact routes">
                <div>
                  <span>01</span>
                  <b>Access</b>
                  <p>Keys, trials, pricing, and production onboarding.</p>
                </div>
                <div>
                  <span>02</span>
                  <b>Architecture</b>
                  <p>Data pipelines, BYOC deployments, and warehouse design.</p>
                </div>
                <div>
                  <span>03</span>
                  <b>Compliance</b>
                  <p>Stablecoin monitoring, issuer reporting, and flow intelligence.</p>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={submit}>
              <input
                className="contact-hp"
                type="text"
                name="website"
                value={form.website}
                onChange={update}
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
              />

              <label>
                <span>Name</span>
                <input name="name" value={form.name} onChange={update} required autoComplete="name" />
              </label>

              <label>
                <span>Work email</span>
                <input name="email" type="email" value={form.email} onChange={update} required autoComplete="email" />
              </label>

              <label>
                <span>Company</span>
                <input name="company" value={form.company} onChange={update} autoComplete="organization" />
              </label>

              <label>
                <span>What are you interested in?</span>
                <select name="intent" value={form.intent} onChange={update}>
                  {intentOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>

              <label className="contact-message">
                <span>Message</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={update}
                  required
                  rows="7"
                  placeholder="A few details about your use case, timeline, or data needs."
                />
              </label>

              {error && <div className="contact-alert error" role="alert">{error}</div>}
              {status === "success" && <div className="contact-alert success" role="status">Thanks. We received your message and will reply from hello@withobsrvr.com.</div>}

              <button className="btn btn-primary" type="submit" disabled={status === "loading"}>
                {status === "loading" ? "Sending..." : "Send message"}
              </button>
            </form>
          </div>
        </section>
      </main>
      <window.SharedFooter />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<ContactApp />);
