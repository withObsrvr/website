const MAILGUN_ENDPOINTS = {
  US: "https://api.mailgun.net",
  EU: "https://api.eu.mailgun.net",
};

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(payload));
}

function getField(body, key) {
  const value = body && body[key];
  return typeof value === "string" ? value.trim() : "";
}

function clamp(value, max) {
  return value.length > max ? value.slice(0, max) : value;
}

function envValue(key) {
  const value = process.env[key] || "";
  return value.trim().replace(/^['\"]|['\"]$/g, "");
}

module.exports = async function contactHandler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { error: "Method not allowed" });
  }

  let body;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  } catch (_error) {
    return sendJson(res, 400, { error: "Invalid request body." });
  }

  const website = getField(body, "website");

  // Honeypot. Real users never see this field.
  if (website) {
    return sendJson(res, 200, { ok: true });
  }

  const name = clamp(getField(body, "name"), 120);
  const email = clamp(getField(body, "email"), 180);
  const company = clamp(getField(body, "company"), 160);
  const intent = clamp(getField(body, "intent"), 120);
  const message = clamp(getField(body, "message"), 4000);

  if (!name || !email || !message) {
    return sendJson(res, 400, { error: "Name, email, and message are required." });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return sendJson(res, 400, { error: "Enter a valid work email." });
  }

  const requiredEnv = ["MAILGUN_API_KEY", "MAILGUN_DOMAIN", "CONTACT_FROM_EMAIL", "CONTACT_TO_EMAIL"];
  const missingEnv = requiredEnv.filter((key) => !envValue(key));
  if (missingEnv.length) {
    console.error(`Missing contact form environment variables: ${missingEnv.join(", ")}`);
    return sendJson(res, 500, { error: "Contact form is not configured." });
  }

  const region = envValue("MAILGUN_REGION").toUpperCase() || "US";
  const baseUrl = MAILGUN_ENDPOINTS[region] || MAILGUN_ENDPOINTS.US;
  const params = new URLSearchParams();
  params.append("from", envValue("CONTACT_FROM_EMAIL"));
  params.append("to", envValue("CONTACT_TO_EMAIL"));
  params.append("h:Reply-To", `${name} <${email}>`);
  params.append("subject", `New Obsrvr contact from ${name}`);
  params.append("text", [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "N/A"}`,
    `Interest: ${intent || "N/A"}`,
    "",
    message,
  ].join("\n"));

  try {
    const response = await fetch(`${baseUrl}/v3/${envValue("MAILGUN_DOMAIN")}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`api:${envValue("MAILGUN_API_KEY")}`).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });

    if (!response.ok) {
      const text = await response.text();
      console.error("Mailgun contact send failed", response.status, text);
      return sendJson(res, 502, { error: "Unable to send message right now." });
    }

    return sendJson(res, 200, { ok: true });
  } catch (error) {
    console.error("Contact form failed", error);
    return sendJson(res, 500, { error: "Unable to send message right now." });
  }
};
