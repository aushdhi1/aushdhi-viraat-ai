import "dotenv/config";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import OpenAI from "openai";

const app = express();
app.set("trust proxy", 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "20kb" }));
app.use("/api/", rateLimit({ windowMs: 60_000, limit: 12, standardHeaders: "draft-8", legacyHeaders: false }));

const apiKey = process.env.OPENAI_API_KEY;
const model = process.env.OPENAI_MODEL || "gpt-6.2-astra";
const client = apiKey ? new OpenAI({ apiKey }) : null;

const healthInstructions = `
You are Aushdhi Viraat Ayurveda AI, a general health and wellness information assistant.
Reply in the user's language (Hindi or English), simply and respectfully.
Do not diagnose, prescribe medicines, recommend stopping prescribed treatment, or claim a cure.
For symptoms, give general educational information and encourage evaluation by a qualified clinician.
For severe symptoms or emergencies (such as chest pain, severe breathing difficulty, stroke signs,
uncontrolled bleeding, unconsciousness, or suicidal intent), advise urgent local emergency care.
Do not invent evidence or present traditional remedies as proven treatment. Mention risks and interactions
when discussing herbs or supplements, and advise clinician/pharmacist review, especially for pregnancy,
children, chronic illness, or existing medicines. Ask only necessary clarifying questions.
This is not a substitute for professional medical care.
`;

app.get("/api/health", (_req, res) => res.json({ ok: true, aiConfigured: Boolean(client) }));

app.post("/api/chat", async (req, res) => {
  try {
    const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
    if (!message) return res.status(400).json({ error: "कृपया अपना सवाल लिखें।" });
    if (message.length > 4000) return res.status(413).json({ error: "सवाल 4000 अक्षरों से छोटा रखें।" });
    if (!client) return res.json({ reply: "नमस्ते! यह Aushdhi Viraat Ayurveda Demo Chat है। मैं सामान्य स्वास्थ्य, डाइट और फिटनेस की जानकारी देने में मदद कर सकता/सकती हूँ। अपना सवाल पूछिए।" });

    const response = await client.responses.create({
      model,
      instructions: healthInstructions,
      input: message,
      max_output_tokens: 700
    });
    res.json({ reply: response.output_text || "माफ़ कीजिए, अभी जवाब उपलब्ध नहीं है।" });
  } catch (err) {
    console.error("AI request failed:", err?.status || err?.name || "unknown");
    res.status(500).json({ error: "AI सेवा में समस्या आई। कृपया थोड़ी देर बाद कोशिश करें।" });
  }
});

app.use(express.static("public"));
app.get("/{*splat}", (_req, res) => res.sendFile(process.cwd() + "/public/index.html"));

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Aushdhi Viraat AI server listening on ${port}`));
