export default async function handler(req, res) {
  try {
    if (req.method !== "POST") {
      return res.status(405).json({
        error: "POST only"
      });
    }

    const body = req.body || {};

    const url = body.url;
    const method = body.method || "POST";
    const payload = body.payload || {};

    if (!url) {
      return res.status(400).json({
        error: "Missing URL"
      });
    }

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0"
      },
      body: method === "GET" ? undefined : JSON.stringify(payload)
    });

    const text = await response.text();

    res.status(200).send(text);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
}