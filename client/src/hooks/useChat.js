import { useState, useEffect, useCallback } from "react";

const API = "";

export function useChat() {
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Create session on mount
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API}/api/session`, { method: "POST" });
        const data = await res.json();
        setSessionId(data.sessionId);
      } catch {
        setError("Failed to connect to server. Make sure the backend is running.");
      }
    })();
  }, []);

  const sendMessage = useCallback(async (text) => {
    if (!sessionId || !text.trim()) return;

    const userMsg = { id: Date.now(), role: "user", content: text, ts: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, message: text }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Request failed");

      const aiMsg = {
        id: Date.now() + 1,
        role: "assistant",
        content: data.message,
        ts: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  const clearChat = useCallback(async () => {
    if (!sessionId) return;
    await fetch(`${API}/api/session/${sessionId}`, { method: "DELETE" });
    setMessages([]);
    setError(null);
  }, [sessionId]);

  return { messages, loading, error, sendMessage, clearChat, ready: !!sessionId };
}
