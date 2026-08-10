/* Netlify serverless function.
   Keeps the Anthropic API key on the server — it must never reach the
   browser, where anyone could read it from the page source.
   Set ANTHROPIC_API_KEY in Netlify: Site configuration → Environment variables. */

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Use POST" }) };
  }
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "ANTHROPIC_API_KEY is not set. Add it in Netlify under Environment variables.",
      }),
    };
  }
  try {
    const { messages } = JSON.parse(event.body || "{}");
    if (!Array.isArray(messages)) {
      return { statusCode: 400, body: JSON.stringify({ error: "messages array required" }) };
    }
    const upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({ model: "claude-sonnet-4-6", max_tokens: 1000, messages }),
    });
    const data = await upstream.json();
    return {
      statusCode: upstream.status,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    };
  } catch (e) {
    console.error(e);
    return { statusCode: 500, body: JSON.stringify({ error: "Could not reach the model." }) };
  }
};
