const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname)));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, keyConfigured: Boolean(GEMINI_API_KEY) });
});

app.post("/api/chat", async (req, res) => {
  if (!GEMINI_API_KEY) {
    return res.status(503).json({ error: "Server-এ GEMINI_API_KEY সেট করা হয়নি।" });
  }

  const { systemInstruction, contents } = req.body || {};
  if (!Array.isArray(contents) || contents.length === 0) {
    return res.status(400).json({ error: "মেসেজ পাওয়া যায়নি।" });
  }

  try {
    const model = "gemini-3.5-flash-lite"; 
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

    const upstream = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": GEMINI_API_KEY
      },
      body: JSON.stringify({ systemInstruction, contents })
    });

    const data = await upstream.json();

    if (!upstream.ok) {
      const message = data?.error?.message || "Gemini API অনুরোধ ব্যর্থ হয়েছে।";
      return res.status(upstream.status).json({ error: message });
    }

    const text = data?.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("") || "Gemini কোনো উত্তর দেয়নি।";

    return res.json({ text });
  } catch (error) {
    return res.status(500).json({ error: "সার্ভারের সঙ্গে সংযোগ করা যায়নি।" });
  }
});

app.listen(PORT, () => {
  console.log(`Blue Bunny AI running on port ${PORT}`);
});
