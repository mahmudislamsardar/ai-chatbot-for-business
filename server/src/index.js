require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const { v4: uuidv4 } = require("uuid");
const Anthropic = require("@anthropic-ai/sdk");

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:3000" }));
app.use(express.json({ limit: "10kb" }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: "Too many requests. Please try again later." },
});
app.use("/api/", limiter);

// Anthropic client
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// In-memory session store (use Redis in production)
const sessions = new Map();

const SYSTEM_PROMPT = `You are a professional AI business assistant. You help business clients with:
- Strategic planning and business analysis
- Customer support and service inquiries
- Scheduling, task management, and productivity
- Data insights and reporting questions
- General business operations

Keep responses concise, professional, and actionable. Use bullet points for lists.
Always maintain a courteous, executive-level tone appropriate for business clients.`;

// Create new session
app.post("/api/session", (req, res) => {
  const sessionId = uuidv4();
  sessions.set(sessionId, { messages: [], createdAt: Date.now() });
  res.json({ sessionId });
});

// Send message
app.post("/api/chat", async (req, res) => {
  const { sessionId, message } = req.body;

  if (!sessionId || !message?.trim()) {
    return res.status(400).json({ error: "sessionId and message are required." });
  }

  if (!sessions.has(sessionId)) {
    return res.status(404).json({ error: "Session not found. Please refresh and try again." });
  }

  const session = sessions.get(sessionId);

  // Append user message
  session.messages.push({ role: "user", content: message.trim() });

  try {
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: session.messages,
    });

    const assistantMessage = response.content[0].text;
    session.messages.push({ role: "assistant", content: assistantMessage });

    // Keep only last 20 messages to manage context
    if (session.messages.length > 20) {
      session.messages = session.messages.slice(-20);
    }

    res.json({
      message: assistantMessage,
      usage: response.usage,
    });
  } catch (err) {
    console.error("Anthropic API error:", err.message);
    res.status(500).json({ error: "AI service unavailable. Please try again." });
  }
});

// Clear session history
app.delete("/api/session/:sessionId", (req, res) => {
  const { sessionId } = req.params;
  if (sessions.has(sessionId)) {
    sessions.get(sessionId).messages = [];
  }
  res.json({ success: true });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
