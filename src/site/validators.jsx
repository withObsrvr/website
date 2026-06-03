/* global React */

const deployGroups = [
  {
    label: "Infrastructure",
    items: [
      "Terraform environment for your cloud provider",
      "Firewall and network configuration",
      "3 provisioned validator servers",
      "SSH key pair and Ansible inventory",
    ],
  },
  {
    label: "Runtime",
    items: [
      "Nomad job specs per validator node",
      "Stellar Core container and config",
      "PostgreSQL co-location",
      "Quorum set and home domain configured",
      "Verified participation on Stellar mainnet",
    ],
  },
  {
    label: "Operations",
    items: [
      "Upgrade automation script",
      "Health check and log access runbook",
      "Protocol upgrade voting guide",
      "Troubleshooting runbook",
      "30-day post-deploy support window",
    ],
  },
];

const services = [
  {
    num: "01",
    name: "Deploy",
    desc: "We stand up your validator quorum in your cloud account using battle-tested infrastructure-as-code. You own every config file.",
    price: "From $3,500",
    cadence: "one-time",
    groups: deployGroups,
    note: "All IaC delivered to your GitHub repo. You own it, with no lock-in if you cancel maintenance later.",
  },
  {
    num: "02",
    name: "Maintain",
    desc: "After a Deploy engagement, we handle ongoing operations, keeping your quorum healthy, current, and participating.",
    price: "$599",
    cadence: "/ month",
    items: [
      "Protocol upgrade management",
      "Catchup and restart procedures",
      "Configuration changes",
      "Quorum health checks",
      "Requires prior Deploy engagement",
    ],
  },
  {
    num: "03",
    name: "Managed",
    desc: "Fully hosted. We own the infrastructure and handle all operations. Nothing for your team to run or maintain.",
    price: "$1,999",
    cadence: "/ month",
    items: [
      "Obsrvr-hosted infrastructure",
      "Full 3-node quorum",
      "All maintenance included",
      "Protocol upgrades included",
      "Network health reporting",
      "Month-to-month, no contract",
    ],
  },
];

const nodes = [
  ["Dedicated RPC", "$799", "Isolated Stellar RPC endpoint. No shared rate limits."],
  ["Validator Quorum", "$1,999", "Dedicated 3-node validator with quorum set management."],
  ["Complete Stack", "$3,299", "Dedicated RPC and Validator, operated together as one deployment."],
  ["Validator Maintenance", "$599", "We operate your existing validator. Requires prior Deploy engagement."],
];

const reasons = [
  {
    label: "Stellar-native",
    title: "We run validators ourselves.",
    body: "Obsrvr operates its own Stellar validator quorum as part of our core infrastructure. This is not a side service, it is how we run our own platform. We hit the same upgrade windows and edge cases your validators will.",
  },
  {
    label: "Protocol depth",
    title: "Upgrades handled before they break things.",
    body: "Stellar protocol upgrades require precise timing and quorum coordination. We track SDF's release schedule, test upgrades on our own nodes first, and handle the process proactively.",
  },
  {
    label: "Cloud-agnostic",
    title: "Your cloud or ours.",
    body: "We have deployed on DigitalOcean, Hetzner, and AWS. If your organization has existing cloud accounts or compliance requirements around where infrastructure runs, we work inside them.",
  },
  {
    label: "IaC foundation",
    title: "Reproducible, auditable, yours.",
    body: "Every deployment uses infrastructure-as-code. Your validator configuration is version-controlled and reproducible, in your repo, not ours.",
  },
];

function Terminal() {
  const lines = [
    ["t-dim", "$ ", "t-white", "./upgrade-stellar-core.sh v19.15.0 all"],
    ["", ""],
    ["t-teal", "Stellar Core Upgrade"],
    ["t-dim", "  Version: v19.15.0"],
    ["t-dim", "  Targets: nyc1 sfo3 tor1"],
    ["", ""],
    ["t-dim", "============================"],
    ["t-white", "  Upgrading validator: nyc1"],
    ["t-dim", "============================"],
    ["", ""],
    ["t-dim", "[14:32:01] ", "t-white", "Backing up stellar-core.nomad"],
    ["t-dim", "[14:32:01] ", "t-white", "Updating image tag to v19.15.0"],
    ["t-dim", "[14:32:02] ", "t-white", "Deploying in sleep mode..."],
    ["t-dim", "[14:32:18] ", "t-green", "Allocation is running"],
    ["t-dim", "[14:32:18] ", "t-white", "Running new-db on alloc a3f2..."],
    ["t-dim", "[14:32:44] ", "t-green", "new-db completed"],
    ["t-dim", "[14:32:44] ", "t-white", "Redeploying in normal mode..."],
    ["t-dim", "[14:33:01] ", "t-green", "Allocation is running"],
    ["t-dim", "[14:33:12] ", "t-green", "✓ nyc1 upgraded to v19.15.0"],
    ["", ""],
    ["t-yellow", "Proceed to sfo3? (y/n) ", "t-white", "y"],
  ];

  return (
    <div className="validator-terminal" aria-label="Validator upgrade terminal output">
      <div className="validator-terminal-bar">
        <i /><i /><i />
        <span>obsrvr-ops · nyc1</span>
      </div>
      <pre>
        {lines.map((line, index) => (
          <React.Fragment key={index}>
            {line[0] ? <><span className={line[0]}>{line[1]}</span>{line[2] && <span className={line[2]}>{line[3]}</span>}</> : ""}
            {"\n"}
          </React.Fragment>
        ))}
      </pre>
    </div>
  );
}

function ValidatorsHero() {
  return (
    <section className="validators-hero">
      <div className="container validators-hero-grid">
        <div>
          <span className="eyebrow coral">Validator Services</span>
          <h1>Stellar validators, run by people who run them.</h1>
          <p className="lead">We deploy and maintain Stellar validator infrastructure for organizations that invest in and support the Stellar ecosystem. Keep your focus on your product, we handle the nodes.</p>
          <div className="hero-cta">
            <a href="/contact" className="btn btn-primary">Schedule a call</a>
            <a href="#services" className="btn btn-secondary">See services</a>
          </div>
          <div className="validator-tags">
            {[
              "Running since 2023",
              "DigitalOcean · Hetzner · AWS",
              "IaC-based deploys",
              "Protocol upgrades managed",
              "SCF-funded",
            ].map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </div>
        <Terminal />
      </div>
    </section>
  );
}

function ValidatorServices() {
  return (
    <section className="section validators-services" id="services">
      <div className="container">
        <span className="eyebrow">How we work together</span>
        <h2 className="h2" style={{marginTop: "16px"}}>Three ways to run a Stellar validator.</h2>
        <p className="lead" style={{marginTop: "18px"}}>Pick the engagement that fits how your organization wants to operate, from full ownership to full offload.</p>
        <div className="validator-service-grid">
          {services.map((service) => (
            <article className="validator-service" key={service.name}>
              <div className="validator-service-num">{service.num}</div>
              <h3>{service.name}</h3>
              <p>{service.desc}</p>
              <div className="validator-price">{service.price} <span>{service.cadence}</span></div>
              {service.groups ? (
                <div className="validator-deliverables">
                  {service.groups.map((group) => (
                    <div key={group.label}>
                      <b>{group.label}</b>
                      <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="validator-items">{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
              )}
              {service.note && <div className="validator-note">{service.note}</div>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ValidatorNodes() {
  return (
    <section className="section section-top-hr validator-nodes-section">
      <div className="container">
        <span className="eyebrow">Dedicated infrastructure</span>
        <h2 className="h2" style={{marginTop: "16px"}}>RPC and validator nodes on dedicated hardware.</h2>
        <p className="lead" style={{marginTop: "18px"}}>Isolated endpoints with no shared rate limits. For teams that need guaranteed throughput or validator participation in the Stellar network.</p>
        <div className="nodes-table validator-nodes-table">
          <table>
            <thead><tr><th>Service</th><th>Monthly</th><th>Description</th></tr></thead>
            <tbody>
              {nodes.map(([service, monthly, description]) => (
                <tr key={service}><td>{service}</td><td className="price-cell">{monthly}</td><td>{description}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function ValidatorReasons() {
  return (
    <section className="section section-top-hr">
      <div className="container">
        <span className="eyebrow">Why Obsrvr</span>
        <h2 className="h2" style={{marginTop: "16px"}}>Not a generic infrastructure provider. A Stellar operator.</h2>
        <p className="lead" style={{marginTop: "18px"}}>The difference between someone who has deployed Stellar validators and someone who runs them in production every day.</p>
        <div className="validator-reasons">
          {reasons.map((reason) => (
            <article className="validator-reason" key={reason.label}>
              <div>{reason.label}</div>
              <h3>{reason.title}</h3>
              <p>{reason.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ValidatorsCta() {
  return (
    <section className="validator-cta">
      <div className="container">
        <span className="eyebrow coral">Get started</span>
        <h2>Tell us what you're running or planning.</h2>
        <p>We schedule 20-minute calls to understand your setup, existing validators, net-new quorum, or just evaluating. We'll scope the right approach before any commitment.</p>
        <div className="hero-cta">
          <a href="/contact" className="btn btn-primary">Schedule a call</a>
          <a href="mailto:tillman@withobsrvr.com" className="btn btn-secondary">Email directly</a>
        </div>
      </div>
    </section>
  );
}

function ValidatorsApp() {
  return (
    <div>
      <window.SharedNav active="products" />
      <main>
        <ValidatorsHero />
        <ValidatorServices />
        <ValidatorNodes />
        <ValidatorReasons />
        <ValidatorsCta />
      </main>
      <window.SharedFooter />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<ValidatorsApp />);
